/* UIE Phase I v0.1 — review-only, dependency-free kernel. Not adopted.
 * Trusted local adapters only; no external execution, storage or installation API.
 */
(function(root){"use strict";
const req=(x,m)=>{if(!x)throw Error(m)}, obj=x=>x!==null&&typeof x==="object"&&!Array.isArray(x), str=x=>typeof x==="string"&&x.trim().length>0;
function stable(x){
 if(x===null||typeof x==="boolean"||typeof x==="string")return JSON.stringify(x);
 if(typeof x==="number"){req(Number.isFinite(x),"Nonfinite number");return JSON.stringify(x)}
 if(Array.isArray(x)){req(Object.keys(x).length===x.length,"Sparse/decorated array");return "["+x.map(stable).join(",")+"]"}
 req(obj(x)&&(Object.getPrototypeOf(x)===Object.prototype||Object.getPrototypeOf(x)===null),"Not plain JSON");
 return "{"+Object.keys(x).sort().map(k=>{req(k!=="__proto__"&&k!=="constructor","Unsafe key: "+k);return JSON.stringify(k)+":"+stable(x[k])}).join(",")+"}";
}
const clone=x=>JSON.parse(stable(x)),same=(a,b)=>stable(a)===stable(b);
function ref(domain,kind,id,version=1){req([domain,kind,id].every(str)&&Number.isInteger(version)&&version>0,"Invalid reference");return {domain,kind,id,version}}
const key=r=>stable([r.domain,r.kind,r.id,r.version]),tk=r=>stable([r.domain,r.kind,r.version]);
const empty=()=>({format:"uie-review-graph",version:1,nodes:[],edges:[]});
function createKernel(){
 const types=new Map(),adapters=new Map(),graphGuards=new Map();
 function registerType(d,check){const k=tk(ref(d.domain,d.kind,"type",d.version));req(!types.has(k)&&["source","derived"].includes(d.role)&&typeof check==="function","Invalid/duplicate type");types.set(k,{role:d.role,check})}
 function checkRef(r){req(obj(r)&&same(r,ref(r.domain,r.kind,r.id,r.version))&&types.has(tk(r)),"Unknown/invalid record reference or version")}
 function typed(r,p){checkRef(r);req(types.get(tk(r)).check(clone(p),clone(r))===true,"Rejected payload: "+key(r))}
 function registerAdapter(d,convert,guard){
  req(obj(d)&&str(d.id)&&Number.isInteger(d.version)&&d.version>0&&Array.isArray(d.inputs)&&d.inputs.length&&obj(d.output)&&str(d.purpose)&&!adapters.has(d.id)&&typeof convert==="function"&&typeof guard==="function","Invalid/duplicate adapter");
  for(const t of [...d.inputs,d.output])checkRef(ref(t.domain,t.kind,"type",t.version));
  req(types.get(tk(d.output)).role==="derived","Adapter output must be derived");
  adapters.set(d.id,{d:clone(d),convert,guard});
 }
 function registerGraphGuard(id,guard){req(str(id)&&!graphGuards.has(id)&&typeof guard==="function","Invalid/duplicate graph guard");graphGuards.set(id,guard)}
 function derive(a,inputs,id){
  req(inputs.length===a.d.inputs.length&&inputs.every((n,i)=>tk(n.ref)===tk(a.d.inputs[i])),"Adapter input contract mismatch");
  const payload=clone(a.convert(clone(inputs),id)),r=ref(a.d.output.domain,a.d.output.kind,id,a.d.output.version);
  typed(r,payload);req(a.guard(clone(inputs),clone(payload))===true,"First-principle guard rejected");
  return {ref:r,payload,provenance:{kind:"adapter",adapter:a.d.id,version:a.d.version,inputs:inputs.map(n=>clone(n.ref))}}
 }
 function validate(g){
  stable(g);req(obj(g)&&g.format==="uie-review-graph"&&g.version===1&&Array.isArray(g.nodes)&&Array.isArray(g.edges),"Unsupported graph");
  const ns=new Map(),es=new Set(),adj=new Map();
  for(const n of g.nodes){req(obj(n)&&obj(n.provenance),"Invalid node");typed(n.ref,n.payload);const k=key(n.ref),p=n.provenance;req(!ns.has(k),"Duplicate node");ns.set(k,n);adj.set(k,[]);
   if(p.kind==="source")req(types.get(tk(n.ref)).role==="source"&&str(p.artifact)&&str(p.revision)&&str(p.scope),"Source role/provenance invalid");
   else req(types.get(tk(n.ref)).role==="derived"&&p.kind==="adapter"&&str(p.adapter)&&Number.isInteger(p.version)&&Array.isArray(p.inputs),"Invalid adapter provenance");
  }
  for(const e of g.edges){
   req(obj(e)&&["adapted-from","representation-of","derived-from"].includes(e.kind),"Unknown relationship; no implicit equivalence");
   checkRef(e.from);checkRef(e.to);const f=key(e.from),t=key(e.to),ek=stable([e.kind,f,t]);
   req(ns.has(f)&&ns.has(t)&&f!==t&&!es.has(ek),"Dangling/self/duplicate relationship");es.add(ek);adj.get(f).push(t);
   if(e.kind==="derived-from")req(obj(e.evidence)&&str(e.evidence.operator)&&str(e.evidence.at),"Missing lineage evidence");
   if(e.kind!=="adapted-from")req(ns.get(f).provenance.kind==="source"&&ns.get(t).provenance.kind==="source","Source edges require source nodes");
  }
  const marks=new Map();function visit(k){req(marks.get(k)!==1,"Provenance cycle");if(marks.get(k)===2)return;marks.set(k,1);for(const t of adj.get(k))visit(t);marks.set(k,2)}
  for(const k of ns.keys())visit(k);
  for(const n of ns.values()){
   const p=n.provenance,links=g.edges.filter(e=>e.kind==="adapted-from"&&key(e.from)===key(n.ref));
   if(p.kind==="source"){req(!links.length,"Source cannot be adapter output");continue}
   const a=adapters.get(p.adapter);req(a&&a.d.version===p.version,"Unknown adapter/version");
   const inputs=p.inputs.map(r=>{checkRef(r);const v=ns.get(key(r));req(v,"Missing adapter input");return v});
   req(new Set(inputs.map(i=>key(i.ref))).size===inputs.length,"Duplicate adapter inputs");
   req(same(n,derive(a,inputs,n.ref.id)),"Adapter replay mismatch");
   req(links.length===inputs.length&&inputs.every(i=>links.some(e=>key(e.to)===key(i.ref))),"Missing/extra adaptation edge");
  }
  for(const [id,guard] of graphGuards)req(guard(clone(g))===true,"Graph guard rejected: "+id);
  return true;
 }
 function append(g,nodes,edges){
  validate(g);const out=clone(g);
  for(const n of nodes){const old=out.nodes.find(x=>key(x.ref)===key(n.ref));if(old)req(same(old,n),"Identity/version conflict; no overwrite");else out.nodes.push(clone(n))}
  for(const e of edges){const old=out.edges.find(x=>x.kind===e.kind&&key(x.from)===key(e.from)&&key(x.to)===key(e.to));if(old)req(same(old,e),"Relationship conflict");else out.edges.push(clone(e))}
  validate(out);return out
 }
 function ingest(g,nodes,edges=[]){req(Array.isArray(nodes)&&nodes.every(n=>n.provenance?.kind==="source")&&edges.every(e=>e.kind!=="adapted-from"),"Source ingestion only");return append(g,nodes,edges)}
 function stage(g,adapterId,inputRefs,outputId){
  try{validate(g);const a=adapters.get(adapterId);req(a,"Unknown capability");
   req(Array.isArray(inputRefs)&&new Set(inputRefs.map(key)).size===inputRefs.length,"Duplicate inputs");
   const inputs=inputRefs.map(r=>{checkRef(r);const n=g.nodes.find(x=>key(x.ref)===key(r));req(n,"Unresolved input");return n});
   const n=derive(a,inputs,outputId),edges=inputs.map(i=>({kind:"adapted-from",from:n.ref,to:i.ref}));
   return {status:"review-candidate",graph:append(g,[n],edges),output:clone(n),holds:clone(n.payload.holds??[])};
  }catch(e){return {status:"held",reason:String(e.message),output:null,graph:null}}
 }
 return Object.freeze({empty,registerType,registerAdapter,registerGraphGuard,validate,ingest,stage,capabilities:()=>[...adapters.values()].map(a=>clone(a.d)),exportGraph:g=>{validate(g);return stable(g)},importGraph:s=>{const g=JSON.parse(s);validate(g);return clone(g)}});
}
root.UIE=Object.freeze({createKernel,ref,key,stable,clone,same});
})(typeof module!=="undefined"&&module.exports?module.exports:globalThis);
