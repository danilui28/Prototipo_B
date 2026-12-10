import {createFileRoute} from '@tanstack/react-router';
import {useSuspenseQuery} from '@tanstack/react-query';
import {z} from 'zod';
import {workspaceOptions} from '@/services/gestion';
import {ModuleView} from '@/components/gestion/module-view';
export const Route=createFileRoute('/_authenticated/historial')({
 validateSearch:z.object({q:z.string().optional(),page:z.number().optional(),estado:z.string().optional(),cliente:z.string().optional(),vendedor:z.string().optional(),producto:z.string().optional(),desde:z.string().optional(),hasta:z.string().optional(),nuevo:z.string().optional()}),
 loaderDeps:({search})=>search,
 loader:({context,deps})=>context.queryClient.ensureQueryData(workspaceOptions('historial',deps)),
 head:()=>({meta:[{title:'Historial de actas | Gestión de Entregas e Inventario'},{name:'description',content:'Gestión y seguimiento de Historial de actas.'},{property:'og:title',content:'Historial de actas'},{property:'og:description',content:'Sistema de Gestión de Entregas e Inventario.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),
 errorComponent:({error})=><div className="panel p-8"><h1>No se pudo cargar la información</h1><p className="mt-4">{error instanceof Error?error.message:'No se pudo cargar la información.'}</p></div>,
 notFoundComponent:()=> <p>No se encontró esta sección.</p>,
 component:Page,
});
function Page(){const filters=Route.useSearch();const navigate=Route.useNavigate();const {data}=useSuspenseQuery(workspaceOptions('historial',filters));return <ModuleView module="historial" data={data} filters={filters} onFilters={next=>navigate({to:'.',search:next,replace:true})}/>;}
