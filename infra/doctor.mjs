import {spawnSync} from "node:child_process";
import {readRuntimeConfig} from "../live/config.mjs";
const config=readRuntimeConfig();
const major=Number(process.versions.node.split(".")[0]);
const gpu=spawnSync("nvidia-smi",["--query-gpu=name,memory.total,driver_version","--format=csv,noheader,nounits"],{encoding:"utf8",timeout:5000,windowsHide:true});
const result={node:process.version,nodeSupported:major>=22,platform:process.platform,architecture:process.arch,appPort:config.port,scopePort:config.scopePort,
 nvidiaGpu:gpu.status===0?gpu.stdout.trim().split(/\r?\n/).filter(Boolean).map(line=>{const [name,vramMiB,driver]=line.split(",").map(s=>s.trim());return {name,vramMiB:Number(vramMiB),driver};}):null,
 scopeProbe:"non demandé",note:"Absence de nvidia-smi ≠ absence de GPU. Aucun modèle installé ou validé ; aucune compatibilité déduite automatiquement."};
if(process.argv.includes("--probe-scope")){
 result.scopeProbe={};
 for(const [name,path] of [["health","/health"],["pipelineStatus","/api/v1/pipeline/status"]]){
  try{const r=await fetch(config.scopeOrigin+path,{redirect:"error",signal:AbortSignal.timeout(3000)});result.scopeProbe[name]={httpStatus:r.status,reachable:true};await r.body?.cancel();}
  catch{result.scopeProbe[name]={reachable:false};}
 }
 result.scopeProbe.modelValidated=false;
}
console.log(JSON.stringify(result,null,2));if(major<22)process.exitCode=1;
