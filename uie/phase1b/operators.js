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
module.exports={getMatrix,contract,registry};
