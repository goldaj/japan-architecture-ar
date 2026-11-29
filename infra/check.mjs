import {readdirSync} from "node:fs";
import {resolve,dirname} from "node:path";
import {fileURLToPath} from "node:url";
import {spawnSync} from "node:child_process";
const root=resolve(dirname(fileURLToPath(import.meta.url)),"..");
function walk(dir){return readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(resolve(dir,e.name)):[resolve(dir,e.name)]);}
const paths=[...walk(resolve(root,"live")),...walk(resolve(root,"infra"))].filter(p=>p.endsWith(".mjs"));
for(const file of paths){const r=spawnSync(process.execPath,["--check",file],{stdio:"inherit"});if(r.status!==0)process.exit(r.status||1);}
console.log("Syntaxe vérifiée :",paths.length,"modules actifs.");
