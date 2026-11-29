// Two browser peers, no STUN/TURN configuration, no AI, no backend.
function waitForIce(pc,signal,timeoutMs){
 if(signal.aborted)return Promise.reject(signal.reason);
 if(pc.iceGatheringState==="complete")return Promise.resolve();
 return new Promise((resolve,reject)=>{
  const finish=err=>{
   clearTimeout(timer);
   pc.removeEventListener("icegatheringstatechange",changed);
   signal.removeEventListener("abort",aborted);
   err?reject(err):resolve();
  };
  const changed=()=>{if(pc.iceGatheringState==="complete")finish();};
  const aborted=()=>finish(signal.reason||new Error("Contrôle interrompu."));
  const timer=setTimeout(()=>finish(new Error("Délai ICE local dépassé.")),timeoutMs);
  pc.addEventListener("icegatheringstatechange",changed);
  signal.addEventListener("abort",aborted,{once:true});
  if(signal.aborted)aborted();else changed();
 });
}

export class LoopbackEngine{
 constructor({onTrack=()=>{},onStatus=()=>{},onStopped=()=>{},peerFactory=cfg=>new RTCPeerConnection(cfg),iceTimeoutMs=10000}={}){
  Object.assign(this,{onTrack,onStatus,onStopped,peerFactory,iceTimeoutMs});
  this.sender=null;this.receiver=null;this.controller=null;
 }
 async start(stream){
  this.stop();
  if(!stream?.getVideoTracks()?.length)throw new Error("Caméra non disponible.");
  const controller=new AbortController();this.controller=controller;
  const active=()=>this.controller===controller&&!controller.signal.aborted;
  const check=()=>{if(!active())throw new Error("Contrôle interrompu.");};
  try{
   const sender=this.sender=this.peerFactory({iceServers:[]});
   const receiver=this.receiver=this.peerFactory({iceServers:[]});
   const terminate=reason=>{if(active()){this.stop();this.onStopped(reason);}};
   for(const pc of [sender,receiver])pc.onconnectionstatechange=()=>{
    if(!active())return;
    if(["failed","closed"].includes(pc.connectionState))terminate("Contrôle WebRTC terminé : "+pc.connectionState);
   };
   receiver.ontrack=e=>{if(active()&&e.track.kind==="video")this.onTrack(e.streams?.[0]||new MediaStream([e.track]));};
   for(const track of stream.getVideoTracks())sender.addTrack(track,stream);
   await sender.setLocalDescription(await sender.createOffer());check();
   await waitForIce(sender,controller.signal,this.iceTimeoutMs);check();
   await receiver.setRemoteDescription(sender.localDescription);check();
   await receiver.setLocalDescription(await receiver.createAnswer());check();
   await waitForIce(receiver,controller.signal,this.iceTimeoutMs);check();
   await sender.setRemoteDescription(receiver.localDescription);check();
   this.onStatus("Contrôle WebRTC local négocié ; aucune transformation IA.");
  }catch(error){if(active())this.stop();throw error;}
 }
 async getStats(){return this.receiver?.getStats?this.receiver.getStats():null;}
 stop(){
  const controller=this.controller;this.controller=null;controller?.abort();
  const peers=[this.sender,this.receiver];this.sender=null;this.receiver=null;
  for(const pc of peers)if(pc){pc.onconnectionstatechange=null;pc.ontrack=null;pc.close();}
 }
}
