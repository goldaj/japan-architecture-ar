import { StageState } from "./stage-state.mjs";
import { ScopeBridge, DEFAULT_PROMPT } from "./scope-bridge.mjs";

const $=s=>document.querySelector(s);
const input=$("#input"), generated=$("#generated"), stage=$("#stage");
const ctx=stage.getContext("2d",{alpha:false});
const state=new StageState();
const prompt=$("#prompt"),status=$("#status"),stats=$("#stats");
const camBtn=$("#camera"),stopCamBtn=$("#stop-camera"),connectBtn=$("#connect"),disconnectBtn=$("#disconnect"),
  japanBtn=$("#japan"),revealBtn=$("#reveal"),fullscreenBtn=$("#fullscreen");
prompt.value=DEFAULT_PROMPT;
let cameraStream=null,openingCamera=false,cameraGeneration=0,bridge=null,lastTick=performance.now(),renderCount=0;
let outputCount=0,previousOutputCount=0;
const note=m=>{status.textContent=m;};

function setButtons(){
  connectBtn.disabled=!cameraStream || !!bridge;
  disconnectBtn.disabled=!bridge;
  japanBtn.disabled=!bridge || state.effectEnabled;
  revealBtn.disabled=!cameraStream || !state.effectEnabled;
  camBtn.disabled=!!cameraStream||openingCamera;
  stopCamBtn.disabled=!cameraStream&&!openingCamera;
}
function clearOutput(){
  state.clearGenerated();generated.srcObject=null;outputCount=0;previousOutputCount=0;
}
function stopEngine(reason,expected=bridge){
  if(expected!==bridge)return;
  const old=bridge;bridge=null;old?.stop();
  state.reveal();clearOutput();setButtons();note(reason);
}
function reveal(){state.reveal();setButtons();note("Réalité : caméra brute. Le moteur peut rester actif en arrière-plan.");}
function enableJapan(){
  if(!bridge)return;
  state.enable();setButtons();
  note(state.degraded(performance.now())
    ?"Mode Japon demandé, mais aucune sortie moteur fraîche : caméra brute affichée."
    :"Sortie du moteur visible : transformation et persistance à vérifier.");
}
function stopCamera(){
  ++cameraGeneration;openingCamera=false;
  stopEngine("Arrêt du moteur et de la caméra.");
  const old=cameraStream;cameraStream=null;input.srcObject=null;
  old?.getTracks().forEach(t=>t.stop());
  setButtons();note("Caméra arrêtée, pistes média fermées.");
}
camBtn.addEventListener("click",async()=>{
  if(cameraStream||openingCamera)return;
  openingCamera=true;const generation=++cameraGeneration;setButtons();
  try{
    const acquired=await navigator.mediaDevices.getUserMedia({
      audio:false,video:{width:{ideal:640},height:{ideal:360},frameRate:{ideal:15,max:20}}
    });
    if(generation!==cameraGeneration){acquired.getTracks().forEach(t=>t.stop());return;}
    cameraStream=acquired;input.srcObject=acquired;await input.play();
    if(generation!==cameraGeneration){acquired.getTracks().forEach(t=>t.stop());return;}
    for(const track of acquired.getVideoTracks())track.addEventListener("ended",()=>{
      if(generation===cameraGeneration)stopCamera();
    },{once:true});
    note("Caméra ouverte. Démarrer Scope et charger un modèle V2V avant la connexion.");
  }catch(e){
    if(generation!==cameraGeneration)return;
    stopCamera();note("Accès caméra impossible : "+e.message);
  }finally{
    if(generation===cameraGeneration){openingCamera=false;setButtons();}
  }
});
stopCamBtn.addEventListener("click",stopCamera);
connectBtn.addEventListener("click",async()=>{
  if(!cameraStream || bridge)return;
  clearOutput();
  const candidate=new ScopeBridge({
    onStatus:m=>{if(bridge===candidate)note(m);},
    onStopped:reason=>stopEngine(reason+" ; retour au brut.",candidate),
    onTrack:stream=>{
      if(bridge!==candidate)return;
      clearOutput();generated.srcObject=stream;
      generated.play().catch(e=>{if(bridge===candidate&&generated.srcObject===stream)stopEngine("Sortie Scope non lisible : "+e.message,candidate);});
      if(typeof generated.requestVideoFrameCallback!=="function"){
        note("Le navigateur ne permet pas de vérifier la fraîcheur des images ; retour brut conservé.");
      }else{
        const watch=()=>{
          if(bridge!==candidate||generated.srcObject!==stream)return;
          generated.requestVideoFrameCallback(now=>{
            if(bridge!==candidate||generated.srcObject!==stream)return;
            state.onGeneratedFrame(now);outputCount++;watch();
          });
        };
        watch();
      }
    }
  });
  bridge=candidate;setButtons();note("Ouverture WebRTC vers Scope...");
  try{await candidate.start(cameraStream,prompt.value);}
  catch(e){if(bridge===candidate)stopEngine("Échec connexion : "+e.message,candidate);}
});
disconnectBtn.addEventListener("click",()=>stopEngine("Scope arrêté ; caméra brute active."));
japanBtn.addEventListener("click",enableJapan);
revealBtn.addEventListener("click",reveal);
fullscreenBtn.addEventListener("click",()=>stage.requestFullscreen().catch(e=>note(e.message)));
document.addEventListener("keydown",e=>{
  if(["TEXTAREA","INPUT","SELECT"].includes(e.target?.tagName))return;
  const key=e.key.toLowerCase();
  if(key==="r"||e.code==="Space"){e.preventDefault();reveal();}
  if(key==="j"){e.preventDefault();enableJapan();}
});
function render(now){
  const showOutput=state.source(now)==="generated" && generated.readyState>=2;
  const src=showOutput?generated:input;
  if(src.readyState>=2){
    ctx.drawImage(src,0,0,stage.width,stage.height);
  }else{
    ctx.fillStyle="#0e151e";ctx.fillRect(0,0,stage.width,stage.height);
    ctx.fillStyle="white";ctx.font="20px sans-serif";ctx.fillText("Caméra indisponible",24,42);
  }
  renderCount++;
  if(now-lastTick>=1000){
    const elapsed=now-lastTick;
    stats.textContent="Source affichée : "+(!cameraStream?"Aucune":showOutput?"Sortie moteur (contenu non validé)":"Réalité (brute)")+
      " · Dessin écran : "+Math.round(renderCount*1000/elapsed)+" i/s"+
      " · Images moteur présentées : "+outputCount+" (cumul session), "+Math.round((outputCount-previousOutputCount)*1000/elapsed)+" i/s"+
      (state.degraded(now)?" · Sortie moteur absente ou périmée":"");
    previousOutputCount=outputCount;lastTick=now;renderCount=0;
  }
  requestAnimationFrame(render);
}
requestAnimationFrame(render);setButtons();
window.addEventListener("pagehide",stopCamera);
