/* Reuse the pinned I-A native source extraction and adapter implementation.
 * Native state labels are assigned by the caller for reviewed snapshots, not inferred.
 */
"use strict";
const I=require("./identity.js"),{UIEMythogenesis:M}=require("../phase1/mythogenesis-adapters.js");
function install(k){
 // The I-A guard validates native IDs. I-B additionally checks snapshot labels.
 // A source observation of a card/lineage edge must not silently reference
 // a different observation of the same native ID.
 const facade={...k,registerGraphGuard:(id,guard)=>k.registerGraphGuard(id,g=>{
  if(!guard(g))return false;
  return g.edges.filter(e=>e.from.domain===M.GAME&&["representation-of","derived-from"].includes(e.kind)).every(e=>e.to.domain===M.GAME&&e.from.state===e.to.state);
 })};
 M.install(I,facade)
}
function batch(store,ids,provenance,state){
 if(!I.str(state))throw Error("Explicit state label required");
 const shim={...I,ref:(domain,kind,id,version=1)=>I.ref(domain,kind,id,version,state)};
 return M.first72Batch(shim,store,ids,provenance)
}
module.exports={install,batch,GAME:M.GAME,DOC:M.DOC,REVIEW:M.REVIEW};
