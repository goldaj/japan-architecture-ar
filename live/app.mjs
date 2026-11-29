import {StageState} from "./stage-state.mjs";
import {DEFAULT_PROMPT} from "./scope-bridge.mjs";
import {ENGINES,createEngine} from "./core/engines.mjs";
import {Telemetry} from "./core/telemetry.mjs";
import {containRect} from "./core/geometry.mjs";

const $=s=>document.querySelector(s);
const input=$("#input"),generated=$("#generated"),stage=$("#stage"),ctx=stage.getContext("2d",{alpha:false});
const state=new StageState(),telemetry=new Telemetry(performance.now());
const prompt=$("#prompt"),status=$("#status"),stats=$("#stats"),engineSelect=$("#engine");
const camBtn=$("#camera"),stopCamBtn=$("#stop-camera"),connectBtn=$("#connect"),disconnectBtn=$("#disconnect");
const outputBtn=$("#japan"),revealBtn=$("#reveal"),fullscreenBtn=$("#fullscreen"),reportBtn=$("#report");
const cameraFacing=$("#camera-facing"),resolution=$("#resolution"),fpsSelect=$("#fps-target");
for(const e of Object.values(ENGINES)){const option=document.createElement("option");option.value=e.id;option.textContent=e.label;engineSelect.append(option);}
prompt.value=DEFAULT_PROMPT;
let cameraStream=null,openingCamera=false,cameraGeneration=0,engine=null,lastEngineId=null,rawWatch=null,outWatch=null,statsInFlight=false,lastTick=performance.now(),renderCount=0,lastDrawSource="none",captureSettings=null;
const note=m=>{status.textContent=m;};
const hasFrames=v=>typeof v.requestVideoFrameCallback==="function";
function setButtons(){
 connectBtn.disabled=!cameraStream||openingCamera||!!engine;
 disconnectBtn.disabled=!engine;outputBtn.disabled=!engine||state.effectEnabled;
 revealBtn.disabled=!cameraStream||!state.effectEnabled;
 camBtn.disabled=!!cameraStream||openingCamera;stopCamBtn.disabled=!cameraStream&&!openingCamera;
 engineSelect.disabled=!!engine;prompt.disabled=!!engine||engineSelect.value!=="scope";
 for(const e of [cameraFacing,resolution,fpsSelect])e.disabled=!!cameraStream||openingCamera;
 reportBtn.disabled=captureSettings===null;
 $("#engine-note").textContent=engineSelect.value==="scope"?"Scope reçoit la vidéo après connexion explicite. Selon sa configuration ICE, STUN/TURN externe peut être utilisé. Installer et charger un modèle V2V séparément ; aucune transformation validée.":"Deux pairs WebRTC dans ce navigateur, sans serveur STUN/TURN configuré. Contrôle du transport uniquement, sans IA.";
}
function cancelWatch(video,handle){if(handle!==null&&typeof video.cancelVideoFrameCallback==="function")video.cancelVideoFrameCallback(handle);}
function clearOutput(){
 cancelWatch(generated,outWatch);outWatch=null;state.clearGenerated();generated.srcObject=null;
}
function stopEngine(reason,expected=engine){
 if(expected!==engine)return;
 const old=engine;engine=null;old?.stop();
 state.reveal();clearOutput();setButtons();note(reason);
}
function reveal(){
 telemetry.requestReveal(performance.now(),lastDrawSource);
 state.reveal();setButtons();note("Réalité : caméra brute. Le moteur peut rester actif ; l'arrêter séparément si nécessaire.");
}
function enableOutput(){
 if(!engine)return;
 state.enable();setButtons();note(state.degraded(performance.now())?"Sortie demandée, aucune image moteur fraîche : caméra brute.":"Sortie du moteur sélectionnée ; "+ENGINES[lastEngineId].label);
}
function stopCamera(){
 ++cameraGeneration;openingCamera=false;
 stopEngine("Arrêt du moteur et de la caméra.");
 cancelWatch(input,rawWatch);rawWatch=null;
 const old=cameraStream;cameraStream=null;input.srcObject=null;old?.getTracks().forEach(t=>t.stop());
 setButtons();note("Caméra arrêtée, pistes média locales fermées.");
}
function watchRaw(generation){
 if(!hasFrames(input))return;
 const callback=now=>{
  if(generation!==cameraGeneration||!cameraStream)return;
  telemetry.frame("raw",now);rawWatch=input.requestVideoFrameCallback(callback);
 };
 rawWatch=input.requestVideoFrameCallback(callback);
}
camBtn.addEventListener("click",async()=>{
 if(cameraStream||openingCamera)return;
 openingCamera=true;const generation=++cameraGeneration;setButtons();
 try{
  const [width,height]=resolution.value.split("x").map(Number),fps=Number(fpsSelect.value);
  const video={width:{ideal:width},height:{ideal:height},frameRate:{ideal:fps,max:fps}};
  if(cameraFacing.value!=="default")video.facingMode={ideal:cameraFacing.value};
  const acquired=await navigator.mediaDevices.getUserMedia({audio:false,video});
  if(generation!==cameraGeneration){acquired.getTracks().forEach(t=>t.stop());return;}
  cameraStream=acquired;input.srcObject=acquired;await input.play();
  if(generation!==cameraGeneration){acquired.getTracks().forEach(t=>t.stop());return;}
  const track=acquired.getVideoTracks()[0],actual=track.getSettings?.()||{};
  captureSettings={requested:{width,height,fps,facingMode:cameraFacing.value},actual:{width:actual.width??null,height:actual.height??null,frameRate:actual.frameRate??null}};
  stage.width=width;stage.height=height;telemetry.reset(performance.now());lastEngineId=null;
  for(const t of acquired.getVideoTracks())t.addEventListener("ended",()=>{if(generation===cameraGeneration)stopCamera();},{once:true});
  watchRaw(generation);note("Caméra ouverte. Sélectionner un moteur de contrôle ou un moteur externe.");
 }catch(e){if(generation===cameraGeneration){stopCamera();note("Accès caméra impossible : "+e.message);}}
 finally{if(generation===cameraGeneration){openingCamera=false;setButtons();}}
});
stopCamBtn.addEventListener("click",stopCamera);engineSelect.addEventListener("change",setButtons);
connectBtn.addEventListener("click",async()=>{
 if(!cameraStream||openingCamera||engine)return;
 clearOutput();telemetry.resetEngine();lastEngineId=engineSelect.value;
 const candidate=createEngine(lastEngineId,{
  onStatus:m=>{if(engine===candidate)note(m);},
  onStopped:reason=>stopEngine(reason+" ; retour au brut.",candidate),
  onTrack:stream=>{
   if(engine!==candidate)return;
   clearOutput();generated.srcObject=stream;
   for(const track of stream.getVideoTracks())track.addEventListener("ended",()=>{if(engine===candidate&&generated.srcObject===stream)stopEngine("Piste moteur terminée.",candidate);},{once:true});
   generated.play().catch(e=>{if(engine===candidate&&generated.srcObject===stream)stopEngine("Sortie non lisible : "+e.message,candidate);});
   if(!hasFrames(generated)){note("Callbacks vidéo indisponibles : sortie moteur non sélectionnable en sécurité.");return;}
   const watch=now=>{
    if(engine!==candidate||generated.srcObject!==stream)return;
    state.onGeneratedFrame(now);telemetry.frame("output",now);
    outWatch=generated.requestVideoFrameCallback(watch);
   };
   outWatch=generated.requestVideoFrameCallback(watch);
  }
 });
 engine=candidate;setButtons();note("Connexion à "+ENGINES[lastEngineId].label+"...");
 try{await candidate.start(cameraStream,prompt.value);}
 catch(e){if(engine===candidate)stopEngine("Échec connexion : "+e.message,candidate);}
});
disconnectBtn.addEventListener("click",()=>stopEngine("Moteur arrêté localement ; caméra brute active."));
outputBtn.addEventListener("click",enableOutput);revealBtn.addEventListener("click",reveal);
fullscreenBtn.addEventListener("click",()=>stage.requestFullscreen().catch(e=>note(e.message)));
document.addEventListener("keydown",e=>{
 if(["TEXTAREA","INPUT","SELECT","BUTTON"].includes(e.target?.tagName))return;
 const key=e.key.toLowerCase();
 if(key==="r"||e.code==="Space"){e.preventDefault();reveal();}
 if(key==="j"){e.preventDefault();enableOutput();}
});
function draw(src){
 const rect=src.readyState>=2?containRect(src.videoWidth,src.videoHeight,stage.width,stage.height):null;
 ctx.fillStyle="#000";ctx.fillRect(0,0,stage.width,stage.height);
 if(!rect)return false;
 ctx.drawImage(src,rect.x,rect.y,rect.width,rect.height);return true;
}
function snapshot(now){
 return {schemaVersion:1,experimental:true,engine:lastEngineId,engineKind:lastEngineId?ENGINES[lastEngineId].kind:null,camera:captureSettings,frameCallbacksSupported:hasFrames(input)&&hasFrames(generated),displaySource:lastDrawSource,engineConnected:!!engine,metrics:telemetry.snapshot(now)};
}
reportBtn.addEventListener("click",()=>{
 const url=URL.createObjectURL(new Blob([JSON.stringify(snapshot(performance.now()),null,2)],{type:"application/json"}));
 const a=document.createElement("a");a.href=url;a.download="japan-ar-session-metrics.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
 note("Rapport de métriques local exporté, sans image ni identifiant réseau.");
});
function render(now){
 const wantsOutput=state.source(now)==="generated";
 let source="none";
 if(cameraStream){
  if(wantsOutput&&draw(generated))source="output";
  else if(draw(input))source="original";
 }else{ctx.fillStyle="#0e151e";ctx.fillRect(0,0,stage.width,stage.height);}
 if(lastDrawSource==="output"&&source==="original"&&state.effectEnabled)telemetry.fallback();
 telemetry.drawn(source,now);lastDrawSource=source;stage.dataset.source=source;
 const label=source==="none"?"Aucune":source==="original"?"Réalité brute":ENGINES[lastEngineId]?.label||"Sortie moteur";
 $("#source-label").textContent=label;
 renderCount++;
 if(now-lastTick>=1000){
  const elapsed=now-lastTick,m=telemetry.snapshot(now);
  stats.textContent="Dessin écran : "+Math.round(renderCount*1000/elapsed)+" i/s · Caméra : "+(m.raw.callbackFps??"—")+" callbacks/s · Sortie : "+(m.output.callbackFps??"—")+" callbacks/s, "+m.output.presentedCallbacks+" cumulés · Révélations mesurées : "+m.revealRequestToRawDrawMs.count+
   (state.degraded(now)?" · Sortie absente ou périmée":"");
  lastTick=now;renderCount=0;
  if(engine&&!statsInFlight){
   const current=engine;statsInFlight=true;
   Promise.resolve(current.getStats()).then(report=>{if(engine===current)telemetry.setRtc(report);}).catch(()=>{}).finally(()=>{statsInFlight=false;});
  }
 }
 requestAnimationFrame(render);
}
requestAnimationFrame(render);setButtons();window.addEventListener("pagehide",stopCamera);
