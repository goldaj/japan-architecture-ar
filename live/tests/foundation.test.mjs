import test from "node:test";
import assert from "node:assert/strict";
import {readRuntimeConfig,localScopeOrigin} from "../config.mjs";
import {ENGINES,createEngine} from "../core/engines.mjs";
import {LoopbackEngine} from "../core/loopback-engine.mjs";
import {Telemetry,sanitizeRtcStats} from "../core/telemetry.mjs";
import {LatestFrameMailbox} from "../core/frame-mailbox.mjs";
import {SceneMemory} from "../core/scene-memory.mjs";
import {containRect} from "../core/geometry.mjs";

test("local config validates ports, rejects remote or credential URLs",()=>{
 assert.equal(readRuntimeConfig({}).port,8766);
 assert.equal(readRuntimeConfig({JAPAN_AR_PORT:"8888",JAPAN_AR_SCOPE_PORT:"8001"}).scopeOrigin,"http://127.0.0.1:8001");
 for(const bad of ["0","65536","abc","8000"])assert.throws(()=>readRuntimeConfig({JAPAN_AR_PORT:bad}));
 for(const bad of ["http://example.org","https://127.0.0.1","http://user@localhost","http://localhost/path"])assert.throws(()=>localScopeOrigin(bad));
});
test("registry distinguishes a control from an unverified external engine",()=>{
 assert.equal(ENGINES["local-control"].kind,"control");assert.equal(ENGINES.scope.kind,"external-candidate");
 assert.ok(createEngine("local-control") instanceof LoopbackEngine);assert.throws(()=>createEngine("unimplemented"));
});
test("loopback negotiates two local peers, receives video and stops without stopping input",async()=>{
 const peers=[],tracks=[],stops=[];
 const factory=cfg=>{
  assert.deepEqual(cfg,{iceServers:[]});
  const p={connectionState:"new",iceGatheringState:"complete",addTrack:()=>{},createOffer:async()=>({type:"offer",sdp:"o"}),createAnswer:async()=>({type:"answer",sdp:"a"}),setLocalDescription:async d=>{p.localDescription=d;},setRemoteDescription:async d=>{p.remoteDescription=d;},close:()=>{p.closed=true;},getStats:async()=>new Map()};
  peers.push(p);return p;
 };
 const b=new LoopbackEngine({peerFactory:factory,onTrack:s=>tracks.push(s),onStopped:r=>stops.push(r)});
 const input={getVideoTracks:()=>[{}]};
 await b.start(input);assert.equal(peers.length,2);
 assert.equal(peers[1].remoteDescription.type,"offer");assert.equal(peers[0].remoteDescription.type,"answer");
 peers[1].ontrack({track:{kind:"video"},streams:[input]});assert.deepEqual(tracks,[input]);
 const late=peers[1].ontrack;peers[0].connectionState="failed";peers[0].onconnectionstatechange();
 assert.ok(peers.every(p=>p.closed));assert.equal(stops.length,1);late({track:{kind:"video"},streams:[input]});assert.equal(tracks.length,1);
});
test("telemetry separates presentation callbacks, draw delay and sanitizes RTC stats",()=>{
 const t=new Telemetry(0);t.frame("raw",10);t.frame("raw",110);assert.equal(t.frame("raw",110),false);
 t.frame("output",20);t.frame("output",70);t.requestReveal(80,"output");t.drawn("original",90);
 t.requestReveal(100,"original");t.drawn("original",110);t.fallback();
 t.setRtc(new Map([["id",{type:"inbound-rtp",kind:"video",framesDecoded:12,jitterBufferDelay:1,jitterBufferEmittedCount:20,id:"secret",ip:"private"}]]));
 const s=t.snapshot(120);assert.equal(s.raw.callbackFps,10);assert.equal(s.output.callbackFps,20);
 assert.equal(s.revealRequestToRawDrawMs.count,1);assert.equal(s.revealRequestToRawDrawMs.p95,10);assert.equal(s.automaticFallbacks,1);
 assert.deepEqual(s.rtcInboundVideo,[{framesDecoded:12,jitterBufferDelay:1,jitterBufferEmittedCount:20,meanJitterBufferMs:50}]);assert.equal(sanitizeRtcStats(new Map()),null);
});
test("bounded mailbox replaces frames, rejects stale IDs, disposes on reset",()=>{
 const disposed=[];const m=new LatestFrameMailbox("a",{dispose:f=>disposed.push(f.frameId)});
 const f=(id,sessionId="a")=>({sessionId,frameId:id,capturedAtMs:id*10,width:640,height:360});
 assert.equal(m.offer(f(1)),true);assert.equal(m.offer(f(3)),true);assert.equal(m.offer(f(2)),false);assert.deepEqual(disposed,[1]);
 assert.equal(m.take().frameId,3);assert.equal(m.take(),null);
 m.offer(f(4));m.reset("b");assert.deepEqual(disposed,[1,4]);assert.throws(()=>m.offer(f(5)));assert.equal(m.offer(f(1,"b")),true);
});
test("scene memory uses external metric pose, same coordinate frame, confidence and bounded size",()=>{
 const m=new SceneMemory({capacity:2});
 const p=(x=0,orientation=[0,0,0,1],coordinateFrame="world",confidence=.9)=>({position:[x,0,0],orientation,coordinateFrame,confidence,units:"m"});
 assert.ok(m.put({id:"a",referenceId:"ref-a",pose:p()}));
 assert.ok(m.put({id:"b",referenceId:"ref-b",pose:p(1)}));
 assert.equal(m.put({id:"weak",referenceId:"weak",pose:p(0,[0,0,0,1],"world",.1)}),false);
 assert.equal(m.put({id:"foreign",referenceId:"foreign",pose:p(0,[0,0,0,1],"other")}),false);
 assert.deepEqual(m.query(p(.1,[0,0,0,-1]),{limit:2}).map(e=>e.id),["a","b"]);
 assert.deepEqual(m.query(p(0,[0,0,1,0]),{limit:2}),[]);
 m.put({id:"c",referenceId:"ref-c",pose:p(5)});assert.equal(m.size,2);assert.equal(m.entries.has("a"),false);m.reset();assert.equal(m.size,0);
});
test("portrait and landscape are contained without stretching",()=>{
 assert.deepEqual(containRect(360,640,640,360),{x:218.75,y:0,width:202.5,height:360});assert.equal(containRect(0,0,1,1),null);
 assert.deepEqual(containRect(640,360,640,360),{x:0,y:0,width:640,height:360});
});
