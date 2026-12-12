/* UIE I-B candidate: trusted host policy; not an authentication or sandbox system. */
"use strict";
const {req,str,clone,same,stable}=require("./identity.js");
const actions=new Set(["type-check","graph-guard","convert","replay"]);
function createAuthority({principal,build,grants=[],clock=()=>Date.now()}){
 req(str(principal)&&str(build)&&Array.isArray(grants)&&typeof clock==="function","Invalid host authority");
 // Host supplies grants at construction. No minting API, no grants from imported data.
 const rules=clone(grants);
 for(const g of rules){
  req(g.gate==="G2"&&g.principal===principal&&g.build===build&&actions.has(g.action)&&str(g.capability)&&Number.isInteger(g.version)&&g.version>0&&Array.isArray(g.refs)&&g.refs.every(str)&&g.effect==="review-only"&&Number.isFinite(g.expires),"Invalid scoped G2 grant");
 }
 let active=true;
 return Object.freeze({
  authorize(request){
   if(!active||request.gate!=="G2"||request.effect!=="review-only"||!actions.has(request.action))return false;
   const now=clock();if(!Number.isFinite(now))return false;
   return rules.some(g=>g.action===request.action&&g.capability===request.capability&&g.version===request.version&&g.expires>now&&same([...new Set(g.refs)].sort(),[...new Set(request.refs)].sort())&&g.refs.length===request.refs.length);
  },
  revoke(){active=false}
 });
}
module.exports={createAuthority};
