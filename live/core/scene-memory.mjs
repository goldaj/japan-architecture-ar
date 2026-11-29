// Bounded pose-indexed metadata store. It does NOT estimate poses, extract images or perform SLAM.
const vector=(v,n)=>Array.isArray(v)&&v.length===n&&v.every(Number.isFinite);
function pose(p){
 if(!p||!vector(p.position,3)||!vector(p.orientation,4)||p.units!=="m"||typeof p.coordinateFrame!=="string"||!p.coordinateFrame||!Number.isFinite(p.confidence)||p.confidence<0||p.confidence>1)throw new TypeError("Pose métrique, repère et confiance requis.");
 const norm=Math.hypot(...p.orientation);if(norm<1e-8)throw new TypeError("Quaternion invalide.");
 return Object.freeze({position:Object.freeze([...p.position]),orientation:Object.freeze(p.orientation.map(x=>x/norm)),units:"m",coordinateFrame:p.coordinateFrame,confidence:p.confidence});
}
function separation(a,b){
 const distance=Math.hypot(...a.position.map((x,i)=>x-b.position[i]));
 const dot=Math.abs(a.orientation.reduce((s,x,i)=>s+x*b.orientation[i],0));
 return {distanceM:distance,angleDeg:2*Math.acos(Math.min(1,dot))*180/Math.PI};
}
export class SceneMemory{
 constructor({capacity=128,minConfidence=.7}={}){
  if(!Number.isInteger(capacity)||capacity<1||capacity>4096||!Number.isFinite(minConfidence)||minConfidence<0||minConfidence>1)throw new RangeError("Configuration mémoire invalide.");
  this.capacity=capacity;this.minConfidence=minConfidence;this.entries=new Map();this.coordinateFrame=null;
 }
 put({id,referenceId,pose:input}={}){
  if(typeof id!=="string"||!id||id.length>128||typeof referenceId!=="string"||!referenceId||referenceId.length>128)throw new TypeError("Identifiants opaques requis.");
  const p=pose(input);
  if(p.confidence<this.minConfidence)return false;
  if(this.coordinateFrame!==null&&p.coordinateFrame!==this.coordinateFrame)return false;
  this.coordinateFrame=p.coordinateFrame;
  this.entries.delete(id);this.entries.set(id,Object.freeze({id,referenceId,pose:p}));
  while(this.entries.size>this.capacity)this.entries.delete(this.entries.keys().next().value);
  return true;
 }
 query(input,{radiusM=2,maxAngleDeg=35,limit=Math.min(3,this.capacity)}={}){
  const p=pose(input);
  if(!Number.isFinite(radiusM)||radiusM<=0||!Number.isFinite(maxAngleDeg)||maxAngleDeg<=0||maxAngleDeg>180||!Number.isInteger(limit)||limit<1||limit>this.capacity)throw new RangeError("Seuils de recherche invalides.");
  if(p.confidence<this.minConfidence||p.coordinateFrame!==this.coordinateFrame)return [];
  return [...this.entries.values()].map((e,index)=>({...e,...separation(p,e.pose),index}))
   .filter(e=>e.distanceM<=radiusM&&e.angleDeg<=maxAngleDeg)
   .sort((a,b)=>(a.distanceM/radiusM+a.angleDeg/maxAngleDeg)-(b.distanceM/radiusM+b.angleDeg/maxAngleDeg)||b.index-a.index)
   .slice(0,limit).map(({index,...e})=>e);
 }
 reset(){this.entries.clear();this.coordinateFrame=null;}
 get size(){return this.entries.size;}
}
