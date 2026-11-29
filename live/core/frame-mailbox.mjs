// Contract for future local V2V/perception workers, not connected to Scope's opaque stream.
function validSession(s){return typeof s==="string"&&s.length>0&&s.length<=128;}
export class LatestFrameMailbox{
 constructor(sessionId,{dispose=frame=>frame.payload?.close?.()}={}){
  if(!validSession(sessionId)||typeof dispose!=="function")throw new TypeError("Session/dispose invalide.");
  this.dispose=dispose;this.sessionId=sessionId;this.pending=null;this.lastId=-1;this.lastTime=-Infinity;this.replaced=0;
 }
 offer(frame){
  if(!frame||frame.sessionId!==this.sessionId||!Number.isSafeInteger(frame.frameId)||frame.frameId<0||!Number.isFinite(frame.capturedAtMs)||frame.capturedAtMs<0||!Number.isInteger(frame.width)||!Number.isInteger(frame.height)||frame.width<=0||frame.height<=0)throw new TypeError("Métadonnées frame invalides ou session étrangère.");
  if(frame.frameId<=this.lastId||frame.capturedAtMs<this.lastTime)return false; // ownership remains with caller
  const previous=this.pending;this.pending=frame;this.lastId=frame.frameId;this.lastTime=frame.capturedAtMs;
  if(previous){this.replaced++;this.dispose(previous);}
  return true; // mailbox owns accepted payload until take()
 }
 take(){const f=this.pending;this.pending=null;return f;}
 reset(sessionId){
  if(!validSession(sessionId))throw new TypeError("Session invalide.");
  const previous=this.pending;this.pending=null;this.sessionId=sessionId;this.lastId=-1;this.lastTime=-Infinity;this.replaced=0;
  if(previous)this.dispose(previous);
 }
}
