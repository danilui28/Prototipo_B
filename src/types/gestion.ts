export type Module = 'dashboard'|'clientes'|'vendedores'|'productos'|'inventario'|'actas'|'entregas'|'historial'|'eliminadas'|'reportes';
export type Value = string | number | boolean | null | Value[] | { [key:string]:Value|undefined };
export type Row = {id:string; [key:string]:Value|undefined};
export interface Workspace { role:string; profile:{nombre:string;apellido:string;correo:string}; stats:Record<string,number>; rows:Row[]; total:number; movements:Row[]; lowStock:Row[] }
export interface Filters {q?:string|undefined;page?:number|undefined;estado?:string|undefined;cliente?:string|undefined;vendedor?:string|undefined;producto?:string|undefined;desde?:string|undefined;hasta?:string|undefined}
export const moduleTitles:Record<Module,string>={dashboard:'Dashboard',clientes:'Clientes',vendedores:'Vendedores',productos:'Productos',inventario:'Inventario',actas:'Actas de entrega',entregas:'Entregas',historial:'Historial de actas',eliminadas:'Actas eliminadas',reportes:'Reportes'};
export function text(r:Row,key:string):string{return String(r[key]??'');}
export function nested(r:Row,key:string):Row { const v=r[key]; return v && typeof v==='object' && !Array.isArray(v) ? v as Row : {id:''}; }
export function actaNumber(n:unknown){return `ACT-${String(n??'').padStart(4,'0')}`;}
export function dateLabel(v:unknown){return v?new Date(String(v)).toLocaleDateString('es-EC',{day:'2-digit',month:'short',year:'numeric'}):'—';}
