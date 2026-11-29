import {LoopbackEngine} from "./loopback-engine.mjs";
import {ScopeBridge} from "../scope-bridge.mjs";

export const ENGINES=Object.freeze({
 "local-control":Object.freeze({id:"local-control",label:"Contrôle WebRTC local (sans IA)",kind:"control",requiresExternalEngine:false}),
 "scope":Object.freeze({id:"scope",label:"Daydream Scope (V2V externe, non validé)",kind:"external-candidate",requiresExternalEngine:true})
});
export function createEngine(id,handlers){
 if(id==="local-control")return new LoopbackEngine(handlers);
 if(id==="scope")return new ScopeBridge(handlers);
 throw new RangeError("Moteur inconnu : "+id);
}
