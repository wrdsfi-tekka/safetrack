import { infiniteQueryOptions, queryOptions } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export type RecordedPoint = { id: string; latitude: number; longitude: number; accuracy: number | null; recorded_at: string; tracking_session_id?: string; segment?: number };
export type Dwell = { started_at: string; ended_at: string; latitude: number; longitude: number; accuracy: number; point_count: number };
export type Overview = { count: number; distance_meters: number; movement_seconds: number; unknown_seconds: number; route: RecordedPoint[]; dwells: Dwell[] };
export const HISTORY_PAGE_SIZE = 100;
export function localRange(date: Date, start: string, end: string) {
  const day = `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
  const from = new Date(`${day}T${start}:00`);
  const to = end === '24:00' ? new Date(date.getFullYear(), date.getMonth(), date.getDate()+1) : new Date(`${day}T${end}:00`);
  if (!Number.isFinite(from.getTime()) || !Number.isFinite(to.getTime()) || to <= from) throw new Error('End time must be after start time.');
  return { start: from.toISOString(), end: to.toISOString() };
}
export const historyOverviewQuery = (device: string, start: string, end: string) => queryOptions({
  queryKey: ['family','history',device,start,end,'overview'], enabled: !!device && !!start && !!end,
  queryFn: async (): Promise<Overview> => {
    const {data,error} = await supabase.rpc('family_history_overview',{p_device:device,p_start:start,p_end:end});
    if (error) throw new Error(error.message);
    return data as unknown as Overview;
  }, staleTime: 60_000,
});
export const historyPointsQuery = (device: string, start: string, end: string) => infiniteQueryOptions({
  queryKey: ['family','history',device,start,end,'points'], enabled: !!device && !!start && !!end,
  initialPageParam: null as string | null,
  queryFn: async ({pageParam,signal}) => {
    let query = supabase.from('location_history').select('id,latitude,longitude,accuracy,recorded_at,tracking_session_id').eq('device_id',device).gte('recorded_at',start).lt('recorded_at',end).order('recorded_at').limit(HISTORY_PAGE_SIZE + 1);
    if (pageParam) query = query.gt('recorded_at',pageParam);
    const {data,error} = await query.abortSignal(signal);
    if (error) throw new Error(error.message);
    const rows = data ?? [];
    return { points: rows.slice(0,HISTORY_PAGE_SIZE), next: rows.length > HISTORY_PAGE_SIZE ? rows[HISTORY_PAGE_SIZE-1]?.recorded_at : undefined };
  }, getNextPageParam: page => page.next, staleTime:60_000,
});
export const historyDevicesQuery = (family: string) => queryOptions({
  queryKey:['family',family,'history-devices'],
  queryFn: async () => {
    const {data,error} = await supabase.from('devices').select('id,label,subject_id,platform').eq('family_id',family).order('label');
    if(error) throw new Error(error.message);
    return data ?? [];
  },
});
