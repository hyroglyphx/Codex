/* Genesis v7: read-only guidance and exact 5/4 live-clock adapter. */
(function(root){"use strict";
const RATE=1.25,UNITS=4000;
function step(ms,carry=0,cap=28800){if(!Number.isSafeInteger(ms)||ms<0||!Number.isInteger(carry)||carry<0||carry>=UNITS||!Number.isSafeInteger(cap)||cap<1)throw Error("Invalid clock input");const n=Math.min(ms,Math.ceil(cap*800))+0;const total=n*5+carry,seconds=Math.min(cap,Math.floor(total/UNITS));return {seconds,carry:seconds===cap?0:total%UNITS}}
function offline(ms,cap=28800){return Number.isFinite(ms)?Math.min(cap,Math.max(0,Math.floor(ms/1000))):0}
const has=(r,n)=>r.nodes.some(x=>x.name===n),mind=(G,id)=>G.MINDS.find(m=>m[0]===id)?.[1]||id;
function guide(G,r,o,mode){const out=[];if(!o.roles.some(id=>r.assigned.includes(id)))out.push("Assign "+o.roles.map(id=>mind(G,id)+(r.roles.includes(id)?"":" (not yet recruited)")).join(" or ")+".");
if(mode==="synthesis"){o.inputs.forEach((a,i)=>{if(!a.some(n=>has(r,n)))out.push("Ingredient "+(i+1)+": discover "+a.join(" or ")+".")});if(r.nodes.filter(n=>n.reg===o.reg&&n.valence===1).length<2)out.push("Develop two V1 concepts in "+G.REGS[o.reg]+".")}
if(mode==="composition"){const choices=o.inputs.map(t=>r.nodes.filter(n=>G.typed(n)?.type===t));choices.forEach((a,i)=>{if(!a.length)out.push("Input "+(i+1)+": complete a synthesis with type "+o.inputs[i]+".")});if(choices.every(a=>a.length)&&!choices[0].some(a=>choices[1].some(b=>a.id!==b.id)))out.push("Complete a second distinct compatible construct.");}
if(mode==="return"&&!r.nodes.some(n=>n.reg===o.reg&&n.valence>=2&&G.typed(n)?.type===o.input))out.push("Complete a "+G.REGS[o.reg]+" V2+ construct of type "+o.input+".");
return out}
function council(G,r){return G.RECIPES.filter(q=>!has(r,q[0])&&!r.jobs.some(j=>j.name===q[0])).map(q=>({name:q[0],role:mind(G,q[3]),assigned:r.assigned.includes(q[3]),missing:q[4].filter(n=>!has(r,n)),valence:q[2]})).sort((a,b)=>a.missing.length-b.missing.length||a.valence-b.valence||Number(b.assigned)-Number(a.assigned)).slice(0,5)}
function epoch(s,r){const ns=r.nodes.filter(n=>n.kind!=="seed");return [{name:"Simulation time",have:Math.min(1800,s.time-r.entered),need:1800},{name:"Discoveries",have:ns.length,need:6},{name:"Registers developed",have:new Set(ns.map(n=>n.reg)).size,need:4},{name:"Institutions",have:r.buildings.length,need:2},{name:"Glyph",have:Number(has(r,"Glyph")),need:1}].map(x=>({...x,met:x.have>=x.need}))}
function building(r,b){if(r.buildings.includes(b[0]))return "Built";if(r.epoch<b[4])return "Requires Age of Inscription";if(r.jobs.some(j=>j.building===b[0]))return "Under construction";if(r.jobs.length>=5)return "Project queue full";if(r.resources.Material<35||r.resources.Insight<15)return "Requires 35 Material + 15 Insight";return "Available"}
root.GenesisPacing=Object.freeze({RATE,step,offline,guide,council,epoch,building});
})(typeof module!=="undefined"&&module.exports?module.exports:globalThis);