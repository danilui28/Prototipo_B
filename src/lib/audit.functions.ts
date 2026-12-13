import {createServerFn} from '@tanstack/react-start';
import type {SupabaseClient} from '@supabase/supabase-js';
import {z} from 'zod';
import {requireSupabaseAuth} from '@/integrations/supabase/auth-middleware';

const filtersSchema=z.object({q:z.string().optional(),entidad:z.string().optional(),accion:z.string().optional(),desde:z.string().optional(),hasta:z.string().optional(),page:z.number().int().min(1).optional()});
export type AuditFilters=z.infer<typeof filtersSchema>;
export type AuditEvent={id:string;usuario_id:string|null;usuario_email:string|null;accion:string;entidad:string;registro_id:string|null;antes:Record<string,unknown>|null;despues:Record<string,unknown>|null;creado_en:string};
export type AuditPage={rows:AuditEvent[];total:number};

export const getAuditLog=createServerFn({method:'GET'}).middleware([requireSupabaseAuth]).validator(filtersSchema).handler(async({context,data}):Promise<AuditPage>=>{
 const role=await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'administrador'});
 if(role.error||!role.data)throw new Error('Acceso exclusivo del administrador');
 // The audit table is provisioned in Lovable Cloud; keep the generated Supabase types managed there.
 const db=context.supabase as unknown as SupabaseClient;
 const page=Math.max(1,Math.min(data.page??1,100000));
 const start=(page-1)*20;
 let query=db.from('audit_logs').select('id,usuario_id,usuario_email,accion,entidad,registro_id,antes,despues,creado_en',{count:'exact'});
 if(data.entidad)query=query.eq('entidad',data.entidad);
 if(data.accion)query=query.eq('accion',data.accion);
 if(data.desde)query=query.gte('creado_en',data.desde);
 if(data.hasta)query=query.lte('creado_en',`${data.hasta}T23:59:59`);
 if(data.q){const q=data.q.trim().replace(/[^a-zA-Z0-9_\-\s]/g,'').slice(0,100);if(q)query=query.or(`entidad.ilike.%${q}%,accion.ilike.%${q}%,registro_id.ilike.%${q}%`);}
 const result=await query.order('creado_en',{ascending:false}).range(start,start+19);
 if(result.error){
  if(result.error.code==='PGRST205')throw new Error('La API de esta app no detecta public.audit_logs. Confirma que SQL Editor esté en el entorno de producción conectado a la app y ejecuta NOTIFY pgrst, \'reload schema\'.');
  if(result.error.code==='42P01')throw new Error('No existe public.audit_logs en la base de datos que está consultando la app. Confirma que SQL Editor y la app usan el mismo proyecto y entorno.');
  if(result.error.code==='PGRST204'||result.error.code==='42703')throw new Error('La tabla audit_logs existe, pero no tiene todas las columnas que usa la pantalla. En Lovable, alinea sus columnas con la consulta de auditoría.');
  if(result.error.code==='PGRST200')throw new Error('No se pudo resolver una relación consultada por la auditoría. Revisa el esquema y las relaciones en Lovable.');
  if(result.error.code==='42501')throw new Error('La tabla existe, pero las reglas RLS no permiten que un administrador la consulte. Revisa la política de lectura en Lovable.');
  throw new Error(`No se pudo cargar la bitácora (${result.error.code??'error de base de datos'}). Revisa el esquema y los permisos en Lovable.`);
 }
 return {rows:(result.data??[]) as unknown as AuditEvent[],total:result.count??0};
});
