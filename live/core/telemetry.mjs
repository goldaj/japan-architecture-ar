const LIMIT=1800;
const finite=n=>typeof n==="number"&&Number.isFinite(n)&&n>=0;
const round=n=>Math.round(n*100)/100;
function push(a,n){a.push(n);if(a.length>LIMIT)a.shift();}
export function summarize(a){
 if(!a.length)return {count:0,p50:null,p95:null,p99:null,mean:null};
 const sorted=[...a].sort((x,y)=>x-y);
 const q=p=>round(sorted[Math.ceil(sorted.length*p)-1]);
 return {count:a.length,p50:q(.5),p95:q(.95),p99:q(.99),mean:round(a.reduce((s,n)=>s+n,0)/a.length)};
}
function track(){return {count:0,last:null,intervals:[]};}
export function sanitizeRtcStats(report){
 if(!report?.values)return null;
 const streams=[];
 for(const item of report.values()){
  if(item.type!=="inbound-rtp"||(item.kind??item.mediaType)!=="video")continue;
  const row={};
  for(const key of ["framesDecoded","framesDropped","framesPerSecond","freezeCount","totalFreezesDuration","packetsLost","jitter","bytesReceived","jitterBufferDelay","jitterBufferEmittedCount"]){
   if(finite(item[key]))row[key]=item[key];
  }
  if(finite(row.jitterBufferDelay)&&row.jitterBufferEmittedCount>0)row.meanJitterBufferMs=round(1000*row.jitterBufferDelay/row.jitterBufferEmittedCount);
  streams.push(row);
 }
 return streams.length?streams:null;
}
export class Telemetry{
 constructor(now=0){this.reset(now);}
 reset(now){this.startedAt=now;this.raw=track();this.resetEngine();}
 resetEngine(){this.output=track();this.reveals=[];this.pendingReveal=null;this.rtc=null;this.fallbacks=0;}
 frame(kind,now){
  if(!["raw","output"].includes(kind)||!finite(now))return false;
  const t=this[kind];
  if(t.last!==null&&now<=t.last)return false;
  if(t.last!==null)push(t.intervals,now-t.last);
  t.last=now;t.count++;return true;
 }
 requestReveal(now,visibleSource){this.pendingReveal=visibleSource==="output"&&finite(now)?now:null;}
 drawn(source,now){
  if(source==="original"&&this.pendingReveal!==null&&finite(now)&&now>=this.pendingReveal){
   push(this.reveals,now-this.pendingReveal);this.pendingReveal=null;
  }
 }
 fallback(){this.fallbacks++;}
 setRtc(report){this.rtc=sanitizeRtcStats(report);}
 snapshot(now){
  const summary=t=>{
   const intervals=summarize(t.intervals);
   return {presentedCallbacks:t.count,callbackIntervalsMs:intervals,callbackFps:intervals.mean>0?round(1000/intervals.mean):null,lastCallbackAgeMs:t.last===null?null:round(Math.max(0,now-t.last))};
  };
  return {elapsedMs:round(Math.max(0,now-this.startedAt)),windowLimit:LIMIT,raw:summary(this.raw),output:summary(this.output),revealRequestToRawDrawMs:summarize(this.reveals),automaticFallbacks:this.fallbacks,rtcInboundVideo:this.rtc,limitations:["Callbacks de présentation, pas FPS capteur ou nombre d'images générées uniques.","Reveal : demande locale vers appel de dessin brut, pas mesure photon à photon ni délai distant.","Statistiques RTP cumulées ; aucune preuve de contenu IA."]};
 }
}
