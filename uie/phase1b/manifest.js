/* UIE I-B candidate: proposed bindings only. No identity merge, grant or installation. */
"use strict";
const {req,str,clone,checkRef,key,identityKey}=require("./identity.js");
function reviewBinding(g,m){
 try{
  checkRef(m.source);checkRef(m.target);req(identityKey(m.source)!==identityKey(m.target),"Use state revision for same identity");
  const nodes=new Map(g.nodes.map(n=>[key(n.ref),n]));req(nodes.has(key(m.source))&&nodes.has(key(m.target)),"Binding target/source absent");
  req(["representation","capability-bridge","identity-candidate"].includes(m.relation)&&str(m.evidence)&&str(m.reviewer),"Incomplete manifest");
  return {status:"held-for-approval",manifest:clone(m),equivalence:false,installed:false};
 }catch(e){return {status:"held",reason:String(e.message),installed:false}}
}
module.exports={reviewBinding};
