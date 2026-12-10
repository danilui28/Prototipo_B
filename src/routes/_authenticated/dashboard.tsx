import {createFileRoute} from '@tanstack/react-router';
import {useSuspenseQuery} from '@tanstack/react-query';
import {workspaceOptions} from '@/services/gestion';
import {Dashboard} from '@/components/gestion/dashboard';
export const Route=createFileRoute('/_authenticated/dashboard')({loader:({context})=>context.queryClient.ensureQueryData(workspaceOptions('dashboard')),head:()=>({meta:[{title:'Dashboard | Gestión de Entregas e Inventario'},{name:'description',content:'Resumen general de clientes, entregas e inventario.'},{property:'og:title',content:'Dashboard'},{property:'og:description',content:'Control de la operación en un solo lugar.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),errorComponent:({error})=><div className="panel p-8"><h1>Acceso pendiente</h1><p className="mt-4">{error instanceof Error?error.message:'No se pudo cargar la información.'}</p></div>,notFoundComponent:()=> <p>Panel no encontrado.</p>,component:Page});
function Page(){const {data}=useSuspenseQuery(workspaceOptions('dashboard'));return <Dashboard data={data}/>;}
