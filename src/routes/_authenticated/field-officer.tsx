import { createFileRoute } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { createServerFn } from '@tanstack/react-start';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { guardArea } from '@/lib/auth/guard';
import { pageMeta } from '@/components/site/InfoPage';
import { AccountActions } from '@/components/auth/AccountActions';
const getVisits = createServerFn({method:'GET'}).middleware([requireSupabaseAuth]).handler(async({context})=>{
  const {data:access,error:accessError}=await context.supabase.rpc('account_access');
  if(accessError || !access || typeof access !== 'object' || Array.isArray(access) || access['status']!=='active' || !Array.isArray(access['roles']) || !access['roles'].includes('FIELD_OFFICER')) throw new Error('Unauthorized');
  const {data,error}=await context.supabase.from('visits').select('id,client_name,scheduled_at,status').eq('officer_id',context.userId).order('scheduled_at'); if(error) throw new Error('Unable to load your visits'); return data;
});
const options = {queryKey:['my-visits'],queryFn:()=>getVisits()};
export const Route=createFileRoute('/_authenticated/field-officer')({head:()=>pageMeta('Field officer dashboard','Your SafeTrack visits and assignments.'),beforeLoad:()=>guardArea('field-officer'),loader:({context})=>context.queryClient.ensureQueryData(options),component:Officer});
function Officer(){const {data}=useSuspenseQuery(options);return <div className="mx-auto max-w-4xl p-6"><header className="flex flex-wrap items-center justify-between gap-4 border-b pb-5"><h1 className="text-2xl font-semibold">My field dashboard</h1><AccountActions/></header><h2 className="mt-8 text-lg font-semibold">My visits</h2>{data.length===0?<p className="mt-4 text-muted-foreground">No visits assigned yet.</p>:<ul className="mt-4 divide-y">{data.map(v=><li key={v.id} className="py-4"><p className="font-medium">{v.client_name}</p><p className="text-sm text-muted-foreground">{new Date(v.scheduled_at).toLocaleString()} · {v.status}</p></li>)}</ul>}</div>}
