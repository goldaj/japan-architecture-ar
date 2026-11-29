import test from "node:test";
import assert from "node:assert/strict";
import {ScopeBridge} from "../scope-bridge.mjs";

test("arrêt distant et reconnexion ignorent les callbacks d'une ancienne session",async()=>{
 const originalFetch=globalThis.fetch, originalPeer=globalThis.RTCPeerConnection;
 const peers=[];
 class Peer {
   constructor(){this.connectionState="new";peers.push(this);}
   createDataChannel(){return this.dc={close(){this.closed=true;}};}
   addTrack(){}
   async createOffer(){return {sdp:"v=0",type:"offer"};}
   async setLocalDescription(v){this.localDescription=v;}
   async setRemoteDescription(){}
   close(){this.closed=true;}
 }
 globalThis.RTCPeerConnection=Peer;
 globalThis.fetch=async url=>({ok:true,json:async()=>url.endsWith("ice-servers")?{iceServers:[]}:{sessionId:"session",sdp:"v=0",type:"answer"}});
 try{
   const stopped=[],tracks=[];
   const b=new ScopeBridge({onStopped:r=>stopped.push(r),onTrack:s=>tracks.push(s)});
   const input={getVideoTracks:()=>[{}]};
   await b.start(input,"Japon");
   const first=peers[0],oldMessage=first.dc.onmessage,oldTrack=first.ontrack;
   oldMessage({data:JSON.stringify({type:"stream_stopped",error_message:"GPU"})});
   assert.equal(first.closed,true);assert.equal(b.pc,null);assert.match(stopped[0],/GPU/);
   await b.start(input,"Japon");
   const second=peers[1];
   oldMessage({data:JSON.stringify({type:"stream_stopped"})});
   oldTrack({track:{kind:"video"},streams:[{}]});
   assert.equal(b.pc,second);assert.equal(stopped.length,1);assert.equal(tracks.length,0);
   second.ontrack({track:{kind:"audio"},streams:[{}]});assert.equal(tracks.length,0);
   second.ontrack({track:{kind:"video"},streams:[{}]});assert.equal(tracks.length,1);
   second.connectionState="failed";second.onconnectionstatechange();
   assert.equal(second.closed,true);assert.equal(b.pc,null);assert.equal(stopped.length,2);
 }finally{globalThis.fetch=originalFetch;globalThis.RTCPeerConnection=originalPeer;}
});
