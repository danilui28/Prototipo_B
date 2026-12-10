import {createServerFn} from '@tanstack/react-start';
import {z} from 'zod';
import {requireSupabaseAuth} from '@/integrations/supabase/auth-middleware';
import type {Workspace,Row} from '@/types/gestion';
const moduleSchema=z.enum(['dashboard','clientes','vendedores','productos','inventario','actas','entregas','historial','eliminadas','reportes']);
const filterSchema=z.object({module:moduleSchema,q:z.string().optional(),page:z.number().optional(),estado:z.string().optional(),cliente:z.string().optional(),vendedor:z.string().optional(),producto:z.string().optional(),desde:z.string().optional(),hasta:z.string().optional()});
export const getWorkspace=createServerFn({method:'GET'}).middleware([requireSupabaseAuth]).inputValidator(filterSchema).handler(async({data,context}):Promise<Workspace>=>{
 const db=context.supabase;
 const {data:roles,error:re}=await db.from('user_roles').select('role').eq('user_id',context.userId); if(re)throw new Error('No se pudo comprobar el acceso');
 const {data:profile}=await db.from('profiles').select('nombre,apellido,correo,activo').eq('id',context.userId).single();
 const role=profile?.activo?roles?.find(r=>r.role==='administrador')?.role??roles?.[0]?.role??'sin acceso':'sin acceso';
 if(role==='sin acceso')throw new Error('Tu cuenta aún no tiene un rol asignado. Contacta al administrador.');
 if(role!=='administrador'&&!['dashboard','entregas','historial'].includes(data.module))throw new Error('Acceso exclusivo del administrador');
 const {data:stats,error:se}=await db.rpc('dashboard_stats'); if(se)throw new Error('No se pudo cargar el resumen');
 const page=Math.max(1,Math.min(data.page??1,100000)), start=(page-1)*20;
 let rows:Row[]=[];let total=0;
 if(data.module==='clientes'){
 let query=db.from('clientes').select('*',{count:'exact'});if(data.q)query=query.or(`nombre.ilike.%${data.q.replace(/[,()%]/g,'')}%,cedula_ruc.ilike.%${data.q.replace(/[,()%]/g,'')}%`);const r=await query.order('creado_en',{ascending:false}).range(start,start+19);if(r.error)throw new Error('No se pudieron cargar los clientes');rows=r.data??[];total=r.count??0;
 }else if(data.module==='vendedores'){
 const r=await db.from('vendedores').select('*,profiles(nombre,apellido,correo)',{count:'exact'}).order('creado_en',{ascending:false}).range(start,start+19);if(r.error)throw new Error('No se pudieron cargar los vendedores');rows=r.data??[];total=r.count??0;
 }else if(data.module==='productos'){
 let query=db.from('productos').select('*',{count:'exact'});if(data.q)query=query.ilike('nombre',`%${data.q}%`);const r=await query.order('creado_en',{ascending:false}).range(start,start+19);if(r.error)throw new Error('No se pudieron cargar los productos');rows=r.data??[];total=r.count??0;
 }else if(data.module==='inventario'){
 let query=db.from('movimientos_inventario').select('*,productos(nombre),profiles(nombre,apellido)',{count:'exact'});if(data.producto)query=query.eq('producto_id',data.producto);if(data.desde)query=query.gte('creado_en',data.desde);if(data.hasta)query=query.lte('creado_en',data.hasta+'T23:59:59');const r=await query.order('creado_en',{ascending:false}).range(start,start+19);if(r.error)throw new Error('No se pudieron cargar los movimientos');rows=r.data??[];total=r.count??0;
 }else{
 let query=db.from('actas').select('*,clientes(nombre),vendedores(profiles(nombre,apellido)),detalle_actas(producto_id,nombre_producto,cantidad)',{count:'exact'}).eq('eliminado',data.module==='eliminadas');
 if(data.estado)query=query.eq('estado',data.estado);if(data.cliente)query=query.eq('cliente_id',data.cliente);if(data.vendedor)query=query.eq('vendedor_id',data.vendedor);if(data.desde)query=query.gte('fecha',data.desde);if(data.hasta)query=query.lte('fecha',data.hasta+'T23:59:59');
 if(data.producto){const d=await db.from('detalle_actas').select('acta_id').eq('producto_id',data.producto).limit(1000);query=query.in('id',d.data?.map(i=>i.acta_id)??[]);}
 if(data.q){const n=Number(data.q.replace('ACT-',''));if(Number.isFinite(n))query=query.eq('numero',n);else {const c=await db.from('clientes').select('id').ilike('nombre',`%${data.q}%`).limit(100);query=query.in('cliente_id',c.data?.map(i=>i.id)??[]);}}
 const r=await query.order('fecha',{ascending:false}).range(start,start+(data.module==='dashboard'?4:19));if(r.error)throw new Error('No se pudieron cargar las actas');rows=r.data??[];total=r.count??0;
 }
 let movements:Row[]=[];let lowStock:Row[]=[];
 if(role==='administrador'&&data.module==='dashboard') {const m=await db.from('movimientos_inventario').select('*,productos(nombre)').order('creado_en',{ascending:false}).limit(4);movements=m.data??[];const l=await db.from('productos').select('*').eq('activo',true).lte('existencias',10).order('existencias').limit(4);lowStock=l.data??[];}
 return {role,profile:profile??{nombre:'',apellido:'',correo:''},stats:stats as Record<string,number>,rows,total,movements,lowStock};
});
export const getChoices=createServerFn({method:'GET'}).middleware([requireSupabaseAuth]).handler(async({context})=>{
 const db=context.supabase;
 const c=await db.from('clientes').select('id,nombre,razon_social,cedula_ruc,direccion').order('nombre').limit(100);
 const v=await db.from('vendedores').select('id,profiles(nombre,apellido)').eq('activo',true).order('creado_en').limit(100);
 const p=await db.from('productos').select('id,nombre,existencias').eq('activo',true).order('nombre').limit(100);
 if(c.error||v.error||p.error)throw new Error('No se pudieron cargar las opciones');return {clientes:c.data??[],vendedores:v.data??[],productos:p.data??[]};
});
const actionSchema=z.discriminatedUnion('action',[
 z.object({action:z.literal('cliente'),id:z.string().uuid().optional(),nombre:z.string().trim().min(1),razon_social:z.string().trim().min(1),cedula_ruc:z.string().trim().min(1),direccion:z.string().trim().min(1)}),
 z.object({action:z.literal('producto'),id:z.string().uuid().optional(),nombre:z.string().trim().min(1),descripcion:z.string(),activo:z.boolean()}),
 z.object({action:z.literal('delete_cliente'),id:z.string().uuid()}),
 z.object({action:z.literal('vendedor'),id:z.string().uuid().optional(),perfil_id:z.string().uuid().optional(),nombre:z.string().trim().min(1),apellido:z.string().trim().min(1),correo:z.string().email(),telefono:z.string(),activo:z.boolean(),origin:z.string().url()}),
 z.object({action:z.literal('movimiento'),producto:z.string().uuid(),tipo:z.enum(['entrada','ajuste positivo','ajuste negativo']),cantidad:z.number().int().positive(),comentario:z.string().trim().min(1)}),
 z.object({action:z.literal('acta'),cliente:z.string().uuid(),vendedor:z.string().uuid(),observaciones:z.string(),productos:z.array(z.object({producto_id:z.string().uuid(),cantidad:z.number().int().positive()})).min(1)}),
 z.object({action:z.literal('estado'),id:z.string().uuid(),estado:z.enum(['pendiente','por entregar','entregado'])}),z.object({action:z.literal('delete_acta'),id:z.string().uuid()})]);
export type ActionInput=z.infer<typeof actionSchema>;
export const saveRecord=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(actionSchema).handler(async({context,data})=>{
 const db=context.supabase;
 if(data.action!=='estado'){const r=await db.rpc('has_role',{_user_id:context.userId,_role:'administrador'});if(r.error||!r.data)throw new Error('Acceso exclusivo del administrador');}
 let result:{error:{message:string;code?:string}|null}={error:null};
 switch(data.action){
 case 'cliente':{const {action,id,...values}=data;result=id?await db.from('clientes').update(values).eq('id',id):await db.from('clientes').insert(values);break;}
 case 'producto':{const {action,id,...values}=data;result=id?await db.from('productos').update(values).eq('id',id):await db.from('productos').insert(values);break;}
 case 'delete_cliente':result=await db.from('clientes').delete().eq('id',data.id);break;
 case 'movimiento':result=await db.rpc('register_movement',{p_producto:data.producto,p_tipo:data.tipo,p_cantidad:data.cantidad,p_comentario:data.comentario});break;
 case 'acta':result=await db.rpc('create_acta',{p_cliente:data.cliente,p_vendedor:data.vendedor,p_observaciones:data.observaciones,p_productos:data.productos});break;
 case 'estado':result=await db.rpc('change_delivery',{p_acta:data.id,p_estado:data.estado});break;
 case 'delete_acta':result=await db.rpc('delete_acta',{p_acta:data.id});break;
 case 'vendedor':{
 let profileId=data.perfil_id;
 if(!data.id){
 const allowed=[import.meta.env['VITE_SUPABASE_URL'],import.meta.env['VITE_APP_ORIGIN']].filter(Boolean); // invitation redirect is constrained to configured public app origins
 const urls=new Set(['http://localhost:8080','https://id-preview--d844f531-a50d-4e4c-a984-6173f07fed97.lovable.app',...allowed]);
 const requested=new URL(data.origin);if(!urls.has(requested.origin))throw new Error('Dirección de invitación no permitida');
 const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
 const invite=await supabaseAdmin.auth.admin.inviteUserByEmail(data.correo,{data:{nombre:data.nombre,apellido:data.apellido},redirectTo:requested.origin+'/auth'});if(invite.error)throw new Error('No se pudo invitar al vendedor. Comprueba que el correo no tenga una cuenta.');profileId=invite.data.user?.id;if(!profileId)throw new Error('No se pudo crear la cuenta');
 const role=await supabaseAdmin.from('user_roles').insert({user_id:profileId,role:'encargado'});if(role.error)throw new Error('No se pudo asignar el rol');
 }
 if(!profileId)throw new Error('Perfil no encontrado');
 const p=await db.from('profiles').update({nombre:data.nombre,apellido:data.apellido,activo:data.activo}).eq('id',profileId);if(p.error)throw new Error('No se pudo actualizar el perfil');
 result=data.id?await db.from('vendedores').update({telefono:data.telefono,activo:data.activo}).eq('id',data.id):await db.from('vendedores').insert({perfil_id:profileId,telefono:data.telefono,activo:data.activo});break;
 }}
 if(result.error){if(result.error.code==='23505')throw new Error('Ya existe un registro con esos datos.');if(result.error.code==='23503')throw new Error('Este registro tiene actas relacionadas y no se puede eliminar.');throw new Error(result.error.message);}
 return {ok:true};
});
export const getActaDetail=createServerFn({method:'GET'}).middleware([requireSupabaseAuth]).inputValidator(z.object({id:z.string().uuid()})).handler(async({context,data})=>{
 const a=await context.supabase.from('actas').select('*,vendedores(profiles(nombre,apellido)),detalle_actas(*),archivos_actas(*),historial_estados(*)').eq('id',data.id).single();if(a.error)throw new Error('No se pudo consultar el acta');return a.data;
});
