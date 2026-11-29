function port(value,fallback,name){
 const raw=value??String(fallback);
 if(!/^\d+$/.test(String(raw))||Number(raw)<1||Number(raw)>65535)throw new RangeError(name+" doit être un port entre 1 et 65535");
 return Number(raw);
}
export function readRuntimeConfig(env=process.env){
 const appPort=port(env.JAPAN_AR_PORT,8766,"JAPAN_AR_PORT");
 const scopePort=port(env.JAPAN_AR_SCOPE_PORT,8000,"JAPAN_AR_SCOPE_PORT");
 if(appPort===scopePort)throw new RangeError("Le client et Scope doivent utiliser deux ports distincts.");
 return Object.freeze({host:"127.0.0.1",port:appPort,scopePort,scopeOrigin:"http://127.0.0.1:"+scopePort});
}
export function localScopeOrigin(value){
 const u=new URL(value);
 if(u.protocol!=="http:"||!["127.0.0.1","localhost"].includes(u.hostname)||u.username||u.password||u.pathname!=="/"||u.search||u.hash)throw new TypeError("Scope doit utiliser une origine HTTP loopback.");
 return u.origin;
}
