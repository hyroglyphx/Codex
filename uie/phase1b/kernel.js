/* UIE I-B candidate. Host-configured, review-only. No installation or live writes. */
"use strict";
const I=require("./identity.js"),{req,obj,str,stable,clone,same,ref,checkRef,key,identityKey,typeKey}=I;
const empty=()=>({format:"uie-review-graph",version:2,nodes:[],edges:[]});
function createKernel(authority){
 const types=new Map(),ops=new Map(),guards=new Map();let sealed=false;
 const open=()=>req(!sealed,"Registry sealed"),ready=()=>req(sealed,"Seal registry first");
 function authorize(action,capability,version,refs){
  req(authority?.authorize?.({gate:"G2",action,capability,version,refs:refs.map(key),effect:"review-only"})===true,"Authority denied: "+action+" "+capability);
 }
 function registerType(d,f){open();const k=typeKey(ref(d.domain,d.kind,"type",d.version));req(!types.has(k)&&["source","derived"].includes(d.role)&&typeof f==="function","Invalid type");types.set(k,{d:clone(d),f})}
 function registerAdapter(d,convert,guard){
  open();req(str(d.id)&&Number.isInteger(d.version)&&d.version>0&&Array.isArray(d.inputs)&&d.inputs.length>0&&obj(d.output)&&str(d.purpose)&&!ops.has(d.id)&&typeof convert==="function"&&typeof guard==="function","Invalid adapter");
  for(const t of [...d.inputs,d.output])req(types.has(typeKey(t)),"Unknown type");
  req(types.get(typeKey(d.output)).d.role==="derived","Output must be derived");
  ops.set(d.id,{d:clone(d),convert,guard});
 }
 function registerGraphGuard(id,f){open();req(str(id)&&!guards.has(id)&&typeof f==="function","Invalid graph guard");guards.set(id,f)}
 function typed(r,p){const t=types.get(typeKey(r));req(t,"Unknown type");authorize("type-check",typeKey(r),r.version,[r]);req(t.f(clone(p),clone(r))===true,"Invalid payload")}
 function derive(a,inputs,out,action){
  req(inputs.length===a.d.inputs.length&&inputs.every((n,i)=>typeKey(n.ref)===typeKey(a.d.inputs[i]))&&typeKey(out)===typeKey(a.d.output),"Contract mismatch");
  // Gate conversion and its postcondition before either callback runs.
  authorize(action,a.d.id,a.d.version,[...inputs.map(n=>n.ref),out]);
  const p=clone(a.convert(clone(inputs),out.id));typed(out,p);
  req(a.guard(clone(inputs),clone(p))===true,"Invariant rejected");
  return {ref:clone(out),payload:p,provenance:{kind:"adapter",adapter:a.d.id,version:a.d.version,inputs:inputs.map(n=>clone(n.ref))}};
 }
 // Pure structure inspection never invokes registered callbacks.
 function inspect(g){
  ready();stable(g);req(obj(g)&&g.format==="uie-review-graph"&&g.version===2&&Array.isArray(g.nodes)&&Array.isArray(g.edges),"Unsupported graph");
  const ns=new Map(),es=new Set(),adj=new Map(),groups=new Map();
  for(const n of g.nodes){req(obj(n)&&obj(n.provenance),"Invalid node");checkRef(n.ref);const t=types.get(typeKey(n.ref)),p=n.provenance,k=key(n.ref);req(t&&!ns.has(k),"Unknown type/duplicate state");ns.set(k,n);adj.set(k,[]);const ik=identityKey(n.ref);if(!groups.has(ik))groups.set(ik,[]);groups.get(ik).push(n);
   if(p.kind==="source")req(t.d.role==="source"&&str(p.artifact)&&str(p.revision)&&str(p.scope),"Invalid source provenance");
   else{const a=ops.get(p.adapter);req(t.d.role==="derived"&&p.kind==="adapter"&&a&&a.d.version===p.version&&Array.isArray(p.inputs)&&typeKey(n.ref)===typeKey(a.d.output),"Invalid adapter provenance/version")}
  }
  for(const e of g.edges){
   req(obj(e)&&["adapted-from","representation-of","derived-from","revision-of"].includes(e.kind),"Unknown relationship; no implicit equivalence");checkRef(e.from);checkRef(e.to);
   const f=key(e.from),t=key(e.to),ek=stable([e.kind,f,t]);req(ns.has(f)&&ns.has(t)&&f!==t&&!es.has(ek),"Dangling/self/duplicate edge");es.add(ek);adj.get(f).push(t);
   if(e.kind==="revision-of")req(identityKey(e.from)===identityKey(e.to)&&e.from.version===e.to.version&&obj(e.evidence)&&str(e.evidence.basis),"Invalid continuity; schema migrations held");
   if(e.kind==="derived-from")req(identityKey(e.from)!==identityKey(e.to)&&obj(e.evidence)&&str(e.evidence.operator)&&str(e.evidence.at),"Invalid generative lineage");
   if(["representation-of","derived-from"].includes(e.kind))req(ns.get(f).provenance.kind==="source"&&ns.get(t).provenance.kind==="source","Native relationship requires sources");
  }
  const marks=new Map();function visit(k){req(marks.get(k)!==1,"Provenance cycle");if(marks.get(k)===2)return;marks.set(k,1);for(const t of adj.get(k))visit(t);marks.set(k,2)}
  for(const k of ns.keys())visit(k);
  for(const group of groups.values()){let roots=0;for(const n of group){const parents=g.edges.filter(e=>e.kind==="revision-of"&&key(e.from)===key(n.ref));req(parents.length<=1,"Revision merges held");if(!parents.length)roots++}req(roots===1,"Disconnected states of same identity")}
  for(const n of ns.values()){const p=n.provenance,links=g.edges.filter(e=>e.kind==="adapted-from"&&key(e.from)===key(n.ref));
   if(p.kind==="source"){req(!links.length,"Source cannot be adapter output");continue}
   const a=ops.get(p.adapter);req(p.inputs.length===a.d.inputs.length&&new Set(p.inputs.map(key)).size===p.inputs.length,"Invalid adapter input arity");
   p.inputs.forEach((r,i)=>{checkRef(r);req(ns.has(key(r))&&typeKey(r)===typeKey(a.d.inputs[i]),"Invalid adapter input reference")});
   req(links.length===p.inputs.length&&p.inputs.every(r=>links.some(e=>key(e.to)===key(r))),"Missing/extra adaptation edge");
  }
  return {status:"structural-only",nodes:ns.size,edges:es.size};
 }
 function validate(g){
  inspect(g);const ns=new Map(g.nodes.map(n=>[key(n.ref),n]));
  for(const n of g.nodes)typed(n.ref,n.payload);
  for(const n of g.nodes){const p=n.provenance;if(p.kind==="adapter"){const expected=derive(ops.get(p.adapter),p.inputs.map(r=>ns.get(key(r))),n.ref,"replay");req(same(n,expected),"Adapter replay mismatch")}}
  for(const [id,f] of guards){authorize("graph-guard",id,1,g.nodes.map(n=>n.ref));req(f(clone(g))===true,"Graph guard rejected: "+id)}
  return true;
 }
 function append(g,nodes,edges){
  validate(g);const out=clone(g);
  for(const n of nodes){const old=out.nodes.find(x=>key(x.ref)===key(n.ref));if(old)req(same(old,n),"Immutable state conflict");else out.nodes.push(clone(n))}
  for(const e of edges){const old=out.edges.find(x=>x.kind===e.kind&&key(x.from)===key(e.from)&&key(x.to)===key(e.to));if(old)req(same(old,e),"Relationship conflict");else out.edges.push(clone(e))}
  validate(out);return out;
 }
 function ingest(g,nodes,edges=[]){req(nodes.every(n=>n.provenance?.kind==="source")&&edges.every(e=>e.kind!=="adapted-from"),"Source ingestion only");return append(g,nodes,edges)}
 function stage(g,id,inputRefs,out){
  try{validate(g);checkRef(out);const a=ops.get(id);req(a,"Unknown capability");req(new Set(inputRefs.map(key)).size===inputRefs.length,"Duplicate inputs");
   const inputs=inputRefs.map(r=>{checkRef(r);const n=g.nodes.find(n=>key(n.ref)===key(r));req(n,"Unresolved input");return n});
   const n=derive(a,inputs,out,"convert"),edges=inputs.map(i=>({kind:"adapted-from",from:n.ref,to:i.ref}));
   return {status:"review-candidate",graph:append(g,[n],edges),output:clone(n)};
  }catch(e){return {status:"held",reason:String(e.message),graph:null,output:null}}
 }
 return Object.freeze({empty,registerType,registerAdapter,registerGraphGuard,seal:()=>{sealed=true},inspect,validate,ingest,stage,capabilities:()=>[...ops.values()].map(a=>clone(a.d)),exportGraph:g=>{validate(g);return stable(g)},importGraph:s=>{const g=JSON.parse(s);validate(g);return clone(g)}});
}
module.exports={createKernel};
