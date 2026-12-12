/* UIE I-B candidate: typed identity and immutable state refs. */
"use strict";
const req=(x,m)=>{if(!x)throw Error(m)},obj=x=>x!==null&&typeof x==="object"&&!Array.isArray(x),str=x=>typeof x==="string"&&x.trim().length>0;
function stable(x){
 if(x===null||typeof x==="boolean"||typeof x==="string")return JSON.stringify(x);
 if(typeof x==="number"){req(Number.isFinite(x),"Nonfinite number");return JSON.stringify(x)}
 if(Array.isArray(x)){req(Object.keys(x).length===x.length,"Sparse/decorated array");return "["+x.map(stable).join(",")+"]"}
 req(obj(x)&&(Object.getPrototypeOf(x)===Object.prototype||Object.getPrototypeOf(x)===null),"Not plain JSON");
 return "{"+Object.keys(x).sort().map(k=>{req(k!=="__proto__"&&k!=="constructor","Unsafe key: "+k);return JSON.stringify(k)+":"+stable(x[k])}).join(",")+"}";
}
const clone=x=>JSON.parse(stable(x)),same=(a,b)=>stable(a)===stable(b);
function ref(domain,kind,id,version=1,state="s0"){req([domain,kind,id,state].every(str)&&Number.isInteger(version)&&version>0,"Invalid state reference");return {domain,kind,id,version,state}}
function checkRef(r){req(obj(r)&&same(r,ref(r.domain,r.kind,r.id,r.version,r.state)),"Invalid reference shape");return r}
const identityKey=r=>stable([r.domain,r.kind,r.id]),typeKey=r=>stable([r.domain,r.kind,r.version]),key=r=>stable([r.domain,r.kind,r.id,r.version,r.state]);
module.exports={req,obj,str,stable,clone,same,ref,checkRef,identityKey,typeKey,key};
