import { useEffect, useRef, useState } from 'react';
import { loadGoogleMaps } from '@/lib/map/loader';
import type { RecordedPoint } from '@/lib/history/data';
import { Button } from '@/components/ui/button';

export function HistoryMap({points,selected,onSelect}:{points:RecordedPoint[];selected:RecordedPoint|null;onSelect:(point:RecordedPoint)=>void}) {
  const container=useRef<HTMLDivElement>(null);
  const map=useRef<google.maps.Map|null>(null);
  const [ready,setReady]=useState(false);
  const [error,setError]=useState('');
  const [attempt,setAttempt]=useState(0);
  useEffect(()=>{
    let cancelled=false;
    setError('');
    loadGoogleMaps().then(()=>{
      if(cancelled || !container.current) return;
      map.current=new google.maps.Map(container.current,{center:{lat:points[0]?.latitude??0,lng:points[0]?.longitude??0},zoom:4,clickableIcons:false,mapTypeControl:false,streetViewControl:false});
      setReady(true);
    }).catch(e=>{if(!cancelled)setError(e.message);});
    return ()=>{cancelled=true;map.current=null;};
  },[attempt]);
  useEffect(()=>{
    if(!ready || !map.current)return;
    const current=map.current;
    const tokens=getComputedStyle(document.documentElement);
    const color=tokens.getPropertyValue('--primary').trim();
    const surface=tokens.getPropertyValue('--card').trim();
    const groups=new Map<number,RecordedPoint[]>();
    for(const point of points){const key=point.segment??0;groups.set(key,[...(groups.get(key)??[]),point]);}
    const lines=[...groups.values()].map(group=>new google.maps.Polyline({map:current,path:group.map(p=>({lat:p.latitude,lng:p.longitude})),strokeColor:color,strokeOpacity:0.75,strokeWeight:3}));
    const markers=points.map(point=>{
      const marker=new google.maps.Marker({map:current,position:{lat:point.latitude,lng:point.longitude},title:new Date(point.recorded_at).toLocaleTimeString(),icon:{path:google.maps.SymbolPath.CIRCLE,scale:4,fillColor:color,fillOpacity:1,strokeColor:surface,strokeWeight:1}});
      marker.addListener('click',()=>onSelect(point));return marker;
    });
    if(points.length){const bounds=new google.maps.LatLngBounds();points.forEach(p=>bounds.extend({lat:p.latitude,lng:p.longitude}));current.fitBounds(bounds,45);if(points.length===1)current.setZoom(16);}
    return ()=>{lines.forEach(l=>l.setMap(null));markers.forEach(m=>m.setMap(null));};
  },[points,ready,onSelect]);
  useEffect(()=>{
    if(!ready||!map.current||!selected)return;
    const center={lat:selected.latitude,lng:selected.longitude};
    map.current.panTo(center);
    const color=getComputedStyle(document.documentElement).getPropertyValue('--primary').trim();
    const marker=new google.maps.Marker({map:map.current,position:center,title:'Selected recorded point'});
    const circle=selected.accuracy===null?null:new google.maps.Circle({map:map.current,center,radius:selected.accuracy,fillColor:color,fillOpacity:0.12,strokeColor:color,strokeOpacity:0.5,clickable:false});
    return ()=>{marker.setMap(null);circle?.setMap(null);};
  },[selected,ready]);
  return <div className="relative border rounded-lg overflow-hidden" aria-label="Recorded route map" role="region">
    <div ref={container} className="h-[420px] w-full bg-muted" />
    {(!ready||error)&&<div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-background/90 p-4 text-sm">{error||'Loading route map…'}{error&&<Button variant="outline" onClick={()=>setAttempt(a=>a+1)}>Try again</Button>}</div>}
  </div>;
}
