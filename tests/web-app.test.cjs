const test=require("node:test");
const assert=require("node:assert/strict");
const vm=require("node:vm");
const fs=require("node:fs");
const path=require("node:path");
const source=fs.readFileSync(path.join(__dirname,"../web/app.js"),"utf8");

function harness({videoCallbacks=true,acquire}={}){
 const elements=new Map(),pending=new Map(),raf=new Map();
 let id=0,estimates=0,reportBlob,stops=0;
 const noop=()=>{};
 const ctx=new Proxy({getImageData:()=>({data:new Uint8Array(160*90*4)})},{get:(target,key)=>target[key]??noop});
 function element(key){
  if(!elements.has(key))elements.set(key,{textContent:"",disabled:false,click:noop,remove:noop});
  return elements.get(key);
 }
 const video=element("camera");
 Object.assign(video,{readyState:2,play:async()=>{},srcObject:null});
 if(videoCallbacks)Object.assign(video,{
  requestVideoFrameCallback:cb=>{const n=++id;pending.set(n,cb);return n;},
  cancelVideoFrameCallback:n=>pending.delete(n)
 });
 Object.assign(element("screen"),{width:960,height:540,getContext:()=>ctx});
 const modes=["raw","screen","tracked"].map(mode=>({dataset:{mode},disabled:false}));
 const track={stop:()=>stops++,addEventListener:noop};
 const stream={getTracks:()=>[track],getVideoTracks:()=>[track]};
 const doc={getElementById:element,querySelector:()=>modes[2],querySelectorAll:()=>modes,
 createElement:()=>({getContext:()=>ctx,click:noop,remove:noop}),body:{appendChild:noop}};
 const sandbox={document:doc,window:{addEventListener:noop},navigator:{mediaDevices:{getUserMedia:acquire||(()=>Promise.resolve(stream))}},
  performance:{now:()=>1},requestAnimationFrame:cb=>{const n=++id;raf.set(n,cb);return n;},cancelAnimationFrame:n=>raf.delete(n),
  JapanTracking:{gray:()=>new Uint8Array(160*90),estimate:()=>{estimates++;return {dx:0,dy:0};},summarize:a=>({count:a.length,p95:0})},
  Blob,URL:{createObjectURL:blob=>{reportBlob=blob;return "blob:test";},revokeObjectURL:noop},setTimeout:noop};
 vm.runInNewContext(source,sandbox);
 function tick(queue,now){assert.equal(queue.size,1);const [n,cb]=queue.entries().next().value;queue.delete(n);cb(now);}
 return {element,modes,pending,raf,stream,get estimates(){return estimates;},get stops(){return stops;},tickVideo:n=>tick(pending,n),tickRender:n=>tick(raf,n),report:async()=>{element("report").onclick();return JSON.parse(await reportBlob.text());}};
}
test("suivi seulement sur les callbacks vidéo, pas sur les dessins écran ; mesures par mode",async()=>{
 const h=harness();
 await h.element("start").onclick();
 h.modes[2].onclick();
 assert.equal(h.raf.size,0);
 h.tickVideo(100);h.tickVideo(200);h.tickVideo(300);
 assert.equal(h.estimates,2);
 const r=await h.report();
 assert.equal(r.sampling_method,"video_frame_callback");assert.equal(r.processed_callbacks,3);assert.equal(r.tracking_success,2);
 h.modes[0].onclick();h.tickVideo(400);
 const reset=await h.report();assert.equal(reset.processed_callbacks,1);assert.equal(reset.tracking_success,0);
 h.element("stop").onclick();assert.equal(h.pending.size,0);assert.equal(h.stops,1);
});
test("fallback sans callback vidéo ne prétend pas suivre des images distinctes",async()=>{
 const h=harness({videoCallbacks:false});
 await h.element("start").onclick();
 assert.equal(h.modes[2].disabled,true);h.modes[2].onclick();
 h.tickRender(100);h.tickRender(200);
 const r=await h.report();assert.equal(r.sampling_method,"animation_frame_render_only");assert.equal(r.mode,"raw");assert.equal(h.estimates,0);
 h.element("stop").onclick();assert.equal(h.raf.size,0);
});
test("arrêt pendant permission caméra : piste acquise tardivement libérée",async()=>{
 let resolve;const h=harness({acquire:()=>new Promise(r=>resolve=r)});
 const opening=h.element("start").onclick();
 h.element("stop").onclick();resolve(h.stream);await opening;
 assert.equal(h.stops,1);assert.equal(h.pending.size,0);assert.equal(h.element("camera").srcObject,null);
});
