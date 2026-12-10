import {queryOptions} from '@tanstack/react-query';
import {getWorkspace,getChoices} from '@/lib/gestion.functions';
import type {Module,Filters} from '@/types/gestion';
export const workspaceOptions=(module:Module,filters:Filters={})=>queryOptions({queryKey:['gestion',module,filters],queryFn:()=>getWorkspace({data:{module,...filters}}),staleTime:15000});
export const choicesOptions=()=>queryOptions({queryKey:['gestion','choices'],queryFn:()=>getChoices(),staleTime:15000});
