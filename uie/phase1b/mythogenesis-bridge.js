/* Reuse the pinned I-A native source extraction and adapter implementation.
 * Native state labels are assigned by the caller for reviewed snapshots, not inferred.
 */
"use strict";
const I=require("./identity.js"),{UIEMythogenesis:M}=require("../phase1/mythogenesis-adapters.js");
function install(k){M.install(I,k)}
function batch(store,ids,provenance,state){
 if(!I.str(state))throw Error("Explicit state label required");
 const shim={...I,ref:(domain,kind,id,version=1)=>I.ref(domain,kind,id,version,state)};
 return M.first72Batch(shim,store,ids,provenance)
}
module.exports={install,batch,GAME:M.GAME,DOC:M.DOC,REVIEW:M.REVIEW};
