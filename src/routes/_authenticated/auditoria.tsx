import {createFileRoute} from '@tanstack/react-router';
import {useSuspenseQuery} from '@tanstack/react-query';
import {z} from 'zod';
import {auditOptions} from '@/services/audit';
import {AuditView} from '@/components/gestion/audit-view';

export const Route=createFileRoute('/_authenticated/auditoria')({
 validateSearch:z.object({q:z.string().optional(),entidad:z.string().optional(),accion:z.string().optional(),desde:z.string().optional(),hasta:z.string().optional(),page:z.number().optional()}),
 loaderDeps:({search})=>search,
 loader:({context,deps})=>context.queryClient.ensureQueryData(auditOptions(deps)),
 head:()=>({meta:[{title:'Auditoría general | Gestión de Entregas e Inventario'},{name:'description',content:'Bitácora de solo lectura de los cambios en el sistema.'}]}),
 errorComponent:({error})=><div className="panel p-8"><h1>No se pudo cargar la auditoría</h1><p className="mt-4">{error instanceof Error?error.message:'No se pudo cargar la información.'}</p></div>,
 component:Page,
});

function Page(){const filters=Route.useSearch();const navigate=Route.useNavigate();const {data}=useSuspenseQuery(auditOptions(filters));return <AuditView filters={filters} onFilters={next=>navigate({to:'.',search:next,replace:true})}/>;}
