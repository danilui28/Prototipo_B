import {queryOptions} from '@tanstack/react-query';
import {getAuditLog,type AuditFilters} from '@/lib/audit.functions';

export const auditOptions=(filters:AuditFilters={})=>queryOptions({queryKey:['audit-log',filters],queryFn:()=>getAuditLog({data:filters}),staleTime:15000});
