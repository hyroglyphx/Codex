/* UIE I-B candidate: corrected roster and typed declarative contracts.
 * Theseus identities reported by Jethro ACK 7642166686; gameplay semantics proposed.
 */
"use strict";
const {req,str,clone}=require("./identity.js");
const roster=[
["Procrustes","Metric Violence"],["Ariadne's Thread","External Path Memory"],["The Black Sail","State-Report Failure"],["Sciron's Cliff","Edge Asymmetry"],["Periphetes' Club","Capability Capture"],["Sinis","Stored-Energy Reversal"],
["Cercyon's Wrestling","Contest-Domain Control"],["The Poisoned Cup","Recognition Under Adversarial Framing"],["The Athenian Tribute","Periodic Extraction"],["The Minotaur","Containment Without Resolution"],["The Ship of Theseus","Identity Under Replacement"],["The Dangerous Road","Route Selection as Public Proof"]];
const transforms=["inversion","reflection","fusion","amplification","recursion","bifurcation","compression","transmutation"];
// A = analogy, C = governing constraint, G = gap. All cells are proposals, not equivalences.
const rows=[
["G","C","C","A","G","A","A","C","G","G","C","G"],
["C","C","C","A","G","G","A","C","G","G","C","G"],
["C","C","C","C","A","G","G","C","G","C","C","G"],
["C","G","C","A","A","A","A","G","A","C","C","G"],
["C","A","C","G","G","G","G","C","A","A","C","C"],
["C","C","C","A","G","G","G","C","G","G","C","A"],
["A","C","C","G","A","G","G","C","G","A","C","G"],
["C","C","C","G","A","A","G","A","G","C","C","G"]];
function getMatrix(){return {status:"proposed",roster:clone(roster),transforms:[...transforms],cells:clone(rows),legend:{A:"structural analogy",C:"governing constraint",G:"gap"},notes:["Ship: preserve or explicitly bifurcate identity under replacement; never infer sameness from a shared name.","Dangerous Road: record ordered route and evidence; bifurcation is a route analogy, not a generator equivalence.","Poisoned Cup: recognition guard/reclassification analogy; no Medea card substitution."]}}
function contract(d){req(str(d.id)&&Number.isInteger(d.version)&&d.version>0&&Array.isArray(d.inputs)&&d.inputs.length>0&&d.inputs.every(str)&&str(d.output)&&Array.isArray(d.preconditions)&&d.preconditions.every(str)&&Array.isArray(d.invariants)&&d.invariants.length&&d.invariants.every(str)&&Array.isArray(d.residue)&&d.residue.every(str)&&["reversible","conditional","irreversible","unknown"].includes(d.reversibility)&&d.authority==="G2"&&str(d.provenance),"Invalid operator declaration");return clone(d)}
function registry(){const m=new Map();return Object.freeze({register:d=>{const c=contract(d);req(!m.has(c.id),"Duplicate operator");m.set(c.id,c)},list:()=>[...m.values()].map(clone),get:id=>m.has(id)?clone(m.get(id)):null})}
const rules=[
 ["A measure and an entity","Reject destructive normalization","Whether a metric is justified remains contextual"],
 ["An ordered path and its recorded steps","Preserve path order and source references","A trace is not proof of an inverse"],
 ["Reported state and observed state","Reject disagreement between report and state","Observation authenticity is external"],
 ["Two boundary roles and their constraints","Preserve directed asymmetry","No assumed symmetric reversal"],
 ["Capability and original holder","Preserve acquisition provenance; authority remains separate","Capture does not grant invocation rights"],
 ["Stored resource and release direction","Account for resource before and after release","No asserted physical equivalence"],
 ["Contest and governing rules","Identify and preserve declared contest domain","Fairness requires separate evaluation"],
 ["Identity claim and recognition evidence","Hold unsupported reclassification","Recognition is not identity equivalence"],
 ["Repeated transfer schedule and state","Preserve iteration and extraction record","No assumption of conservation without a resource model"],
 ["Contained state and unresolved liability","Do not mark containment as resolution","Unresolved residue remains visible"],
 ["Prior and subsequent states","Require explicit continuity evidence or distinct identity","No automatic identity judgment from replacement"],
 ["Candidate routes and ordered evidence","Preserve route choices and outcomes","Choice of route does not prove general merit"]
];
function seedRegistry(){
 const r=registry();roster.forEach(([figure,name],i)=>r.register({id:"theseus."+String(i+1).padStart(2,"0"),version:1,figure,name,inputs:["declared evidence bundle"],output:"review finding",preconditions:[rules[i][0]],invariants:[rules[i][1]],residue:[rules[i][2]],reversibility:"unknown",authority:"G2",provenance:"Jethro ACK 7642166686; contract semantics proposed",execution:"not implemented"}));return r
}
module.exports={getMatrix,contract,registry,seedRegistry};
