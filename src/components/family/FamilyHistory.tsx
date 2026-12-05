import { useCallback, useState } from 'react';
import { useInfiniteQuery, useQuery, useSuspenseQuery } from '@tanstack/react-query';
import { format } from 'date-fns';
import { CalendarIcon, Clock, MapPin, Navigation, Route as RouteIcon } from 'lucide-react';
import { myFamilyQuery, rosterQuery, type Family } from '@/lib/family/data';
import { historyDevicesQuery, historyOverviewQuery, historyPointsQuery, localRange, type RecordedPoint } from '@/lib/history/data';
import { HistoryMap } from '@/components/map/HistoryMap';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { EmptyState, ErrorState, LoadingRows, PageHeader, StatCard } from '@/components/app/ui';

const time=(iso:string)=>new Date(iso).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
const duration=(seconds:number)=>`${Math.floor(seconds/3600)} h ${Math.floor(seconds%3600/60)} min`;
const coords=(p:{latitude:number;longitude:number})=>`${p.latitude.toFixed(5)}, ${p.longitude.toFixed(5)}`;
export function FamilyHistoryPage(){
  const {data:family}=useSuspenseQuery(myFamilyQuery);
  return <div className="mx-auto max-w-6xl space-y-6"><PageHeader title="Location history" />{family?<HistoryFilters family={family}/>:<EmptyState icon={MapPin} title="No family available" body="History is available for devices shared with your family."/>}</div>;
}
function HistoryFilters({family}:{family:Family}){
  const {data:devices}=useSuspenseQuery(historyDevicesQuery(family.id));
  const {data:roster}=useSuspenseQuery(rosterQuery(family.id));
  const [device,setDevice]=useState(devices[0]?.id??'');
  const [date,setDate]=useState<Date>(new Date());
  const [start,setStart]=useState('00:00');
  const [end,setEnd]=useState('24:00');
  let range:{start:string;end:string}|null=null;let invalid='';
  try{range=localRange(date,start,end);}catch(e){invalid=e instanceof Error?e.message:'Invalid time range';}
  return <>
    <div className="grid gap-4 border-b pb-6 sm:grid-cols-2 lg:grid-cols-4">
      <div className="space-y-2"><Label htmlFor="history-device">Person / device</Label><Select value={device} onValueChange={setDevice}><SelectTrigger id="history-device" className="w-full"><SelectValue placeholder="Select device"/></SelectTrigger><SelectContent>{devices.map(d=><SelectItem key={d.id} value={d.id}>{roster.find(m=>m.user_id===d.subject_id)?.display_name??'Family member'} — {d.label}</SelectItem>)}</SelectContent></Select></div>
      <div className="space-y-2"><Label>Date</Label><Popover><PopoverTrigger asChild><Button variant="outline" className="w-full justify-start"><CalendarIcon/>{format(date,'PPP')}</Button></PopoverTrigger><PopoverContent className="w-auto p-0" align="start"><Calendar mode="single" selected={date} onSelect={d=>{if(d)setDate(d);}} disabled={{after:new Date()}} className="pointer-events-auto p-3"/></PopoverContent></Popover></div>
      <div className="space-y-2"><Label htmlFor="history-start">From</Label><Input id="history-start" type="time" value={start} onChange={e=>setStart(e.target.value)}/></div>
      <div className="space-y-2"><Label htmlFor="history-end">Until</Label><div className="flex gap-2"><Input id="history-end" aria-label="Until" type="time" value={end==='24:00'?'':end} placeholder="End of day" onChange={e=>setEnd(e.target.value)}/><Button variant={end==='24:00'?'secondary':'outline'} onClick={()=>setEnd('24:00')}>End of day</Button></div></div>
    </div>
    <p className="text-xs text-muted-foreground">Times in {Intl.DateTimeFormat().resolvedOptions().timeZone}. End time is exclusive.</p>
    {invalid?<p role="alert" className="text-sm text-destructive">{invalid}</p>:!device?<EmptyState icon={MapPin} title="No devices" body="No registered devices are visible in this family."/>:range&&<HistoryResults key={`${device}-${range.start}-${range.end}`} device={device} start={range.start} end={range.end}/>}
  </>;
}
function HistoryResults({device,start,end}:{device:string;start:string;end:string}){
  const overview=useQuery(historyOverviewQuery(device,start,end));
  const records=useInfiniteQuery(historyPointsQuery(device,start,end));
  const [selected,setSelected]=useState<RecordedPoint|null>(null);
  const select=useCallback((p:RecordedPoint)=>setSelected(p),[]);
  if(overview.isPending||records.isPending)return <LoadingRows/>;
  if(overview.error||records.error)return <ErrorState body={(overview.error??records.error)?.message??'History could not be loaded.'} onRetry={()=>{void overview.refetch();void records.refetch();}}/>;
  const data=overview.data;
  if(!data?.count)return <EmptyState icon={MapPin} title="No recorded history" body="No points are available for this device and time range. History requires active sharing consent."/>;
  const points=records.data?.pages.flatMap(page=>page.points)??[];
  const timeline=[...points.map(point=>({at:point.recorded_at,point,dwell:null})),...data.dwells.map(dwell=>({at:dwell.started_at,point:null,dwell}))].sort((a,b)=>a.at.localeCompare(b.at));
  return <>
    <div className="grid gap-4 sm:grid-cols-3"><StatCard label="Distance travelled · estimate" value={`${(data.distance_meters/1000).toFixed(2)} km`} hint="Qualified GPS intervals only" icon={RouteIcon}/><StatCard label="Movement duration · inferred" value={duration(data.movement_seconds)} icon={Navigation}/><StatCard label="Stay duration · inferred" value={duration(data.dwells.reduce((sum,d)=>sum+(Date.parse(d.ended_at)-Date.parse(d.started_at))/1000,0))} hint={`${data.dwells.length} inferred stays`} icon={Clock}/></div>
    <section className="space-y-3"><h2 className="font-semibold">Recorded route</h2><HistoryMap points={data.route} selected={selected} onSelect={select}/><p className="text-xs text-muted-foreground">{data.route.length} actual recorded points shown of {data.count}. Lines connect displayed samples, not a verified travelled path. Recording gaps over 10 minutes and session changes are not joined.</p>{selected&&<div className="border-l-2 border-primary pl-4 text-sm"><strong>{time(selected.recorded_at)} — Recorded point</strong><p className="text-muted-foreground">{coords(selected)} · GPS accuracy: {selected.accuracy===null?'not supplied':`±${Math.round(selected.accuracy)} m`}</p></div>}</section>
    <section className="space-y-3 border-t pt-6"><h2 className="font-semibold">Chronological timeline</h2><p className="text-xs text-muted-foreground">Stays are inferred from consecutive points within 50 m for at least 5 minutes, with GPS accuracy of 50 m or better. Distance and movement exclude GPS uncertainty and gaps; {duration(data.unknown_seconds)} unclassified. Place names are not inferred.</p><ol className="divide-y">{timeline.map(item=><li key={item.point?.id??`dwell-${item.at}`} className="grid gap-2 py-4 sm:grid-cols-[80px_1fr_auto]"><time className="text-sm tabular-nums text-muted-foreground">{time(item.at)}</time><div className="min-w-0 text-sm"><p className="font-medium">{item.point?'Recorded GPS point':'Inferred stay'}</p><p className="break-words text-muted-foreground">{item.point?coords(item.point):item.dwell?`${coords(item.dwell)} · Until ${time(item.dwell.ended_at)} · ${item.dwell.point_count} supporting points`:''}</p><p className="text-xs text-muted-foreground">GPS accuracy: {(item.point?.accuracy??item.dwell?.accuracy)==null?'not supplied':`±${Math.round(item.point?.accuracy??item.dwell?.accuracy??0)} m`}</p></div>{item.point&&<Button variant="ghost" size="icon" aria-label={`Show recorded point ${time(item.at)}`} title="Show recorded point" onClick={()=>{if(item.point)select(item.point);}}><MapPin/></Button>}</li>)}</ol><div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4"><span className="text-xs text-muted-foreground">{points.length} of {data.count} recorded points loaded</span>{records.hasNextPage&&<Button variant="outline" disabled={records.isFetchingNextPage} onClick={()=>void records.fetchNextPage()}>{records.isFetchingNextPage?'Loading…':'Load next 100 points'}</Button>}</div>{records.isFetchNextPageError&&<p role="alert" className="text-sm text-destructive">More points could not be loaded. Try again.</p>}</section>
  </>;
}
