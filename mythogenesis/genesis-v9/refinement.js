/* Genesis v8 stable controls and read-only refinement helpers. */
(function(root){"use strict";
const esc=x=>String(x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const isParam=e=>/^g2param[01]$/.test(e?.id||"");
function bindSelection(host){
 host.addEventListener("focusin",e=>{if(isParam(e.target))e.target.select()});
 host.addEventListener("click",e=>{if(isParam(e.target))e.target.select()});
}
function setOptions(el,choices,value){
 const key=JSON.stringify(choices);
 if(el.dataset.options!==key){el.replaceChildren();for(const [id,name] of choices){const o=el.ownerDocument.createElement("option");o.value=id;o.textContent=name;el.append(o)}el.dataset.options=key}
 el.value=value;
}
function syncLab(host,G,r,lab){
 const o=G.OPS.find(x=>x.id===lab.op),inputs=o.inputs.map(a=>r.nodes.filter(n=>a.includes(n.name))),roles=o.roles.filter(id=>r.assigned.includes(id));
 if(!inputs[0].some(n=>n.id===lab.a))lab.a=inputs[0][0]?.id||"";if(!inputs[1].some(n=>n.id===lab.b))lab.b=inputs[1][0]?.id||"";if(!roles.includes(lab.role))lab.role=roles[0]||"";
 if(!host.querySelector("#g2op")){
 host.innerHTML='<div class="v8-labfields"><label>Operator<select id="g2op"></select></label><label>Assigned mind<select id="g2role"></select></label><label>Ingredient 1<select id="g2ingredient0"></select></label><label>Ingredient 2<select id="g2ingredient1"></select></label><label><span id="g2paramlabel0"></span><input type="text" inputmode="numeric" autocomplete="off" spellcheck="false" id="g2param0"></label><label><span id="g2paramlabel1"></span><input type="text" inputmode="numeric" autocomplete="off" spellcheck="false" id="g2param1"></label></div><div class="bar"><button data-action="preview">Check candidate</button><button data-action="synthesis">Queue synthesis</button></div><p id="g2queuefeedback" role="status" aria-live="polite" class="muted">Queue feedback appears here.</p>';
 bindSelection(host);
 }
 const q=id=>host.querySelector("#g2"+id);
 setOptions(q("op"),G.OPS.map(x=>[x.id,x.name]),lab.op);
 setOptions(q("role"),roles.map(id=>[id,G.MINDS.find(m=>m[0]===id)[1]]),lab.role);
 inputs.forEach((a,i)=>setOptions(q("ingredient"+i),a.map(n=>[n.id,n.name]),i?lab.b:lab.a));
 o.labels.forEach((name,i)=>{q("paramlabel"+i).textContent=name+" ["+o.lo[i]+"…"+o.hi[i]+"]";const el=q("param"+i);if(host.dataset.op!==lab.op||el!==host.ownerDocument.activeElement){const val=String(lab.params[i]);if(el.value!==val)el.value=val}});
 host.dataset.op=lab.op;
}
function guidance(G,r){
 const has=n=>r.nodes.some(x=>x.name===n),queued=n=>r.jobs.some(j=>j.name===n);
 const occ=(k,v)=>r.nodes.filter(n=>n.reg===k&&n.valence===v&&!n.backfill).length+r.jobs.filter(j=>j.reg===k&&j.valence===v&&j.kind!=="return"&&!j.returnSlot).length;
 const available=new Set(G.candidates(r).map(q=>q[0]));
 return G.RECIPES.filter(q=>!has(q[0])).map(q=>{const missing=q[4].filter(n=>!has(n)),why=[];if(queued(q[0]))why.push("Queued — awaiting completion");else{if(!r.assigned.includes(q[3]))why.push("Assign "+G.MINDS.find(m=>m[0]===q[3])[1]);if(missing.length)why.push("Missing: "+missing.join(", "));if(occ(q[1],q[2])>=G.CAP)why.push("Ordinary cell full");if(q[2]&&r.nodes.filter(n=>n.reg===q[1]&&n.valence===q[2]-1).length<2)why.push("Need two V"+(q[2]-1)+" supports");if(r.resources.Insight<[10,30,80][q[2]]||r.resources.Rigor<[10,10,45][q[2]])why.push("Need research resources");if(r.jobs.length>=5)why.push("Project queue full");if(!why.length)why.push(available.has(q[0])?"Eligible now":"Held by engine")};return {name:q[0],reg:G.REGS[q[1]],valence:q[2],queued:queued(q[0]),why}}).sort((a,b)=>Number(b.queued)-Number(a.queued)||a.why.length-b.why.length||a.valence-b.valence);
}
function cleanLog(a){return Array.isArray(a)?a.filter(x=>x&&Number.isSafeInteger(x.time)&&x.time>=0&&typeof x.text==="string").slice(-30).map(x=>({time:x.time,text:x.text.slice(0,2000)})):[]}
function record(log,time,notice){if(!notice||log.at(-1)?.text===notice)return log;return cleanLog([...log,{time,text:notice}])}
function exportArchive(state,doc=document){const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=doc.createElement("a");a.href=url;a.download="genesis-council-save.json";doc.body.append(a);try{a.click()}finally{a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)}return blob.size}
function toggleMotion(root,button,on){root.dataset.motion=on?"on":"off";button.textContent=on?"Pause ambient motion":"Resume ambient motion";button.setAttribute("aria-pressed",String(!on));return on}
function readLab(host,lab){const q=id=>host.querySelector("#g2"+id);lab.op=q("op").value;lab.role=q("role").value;lab.a=q("ingredient0").value;lab.b=q("ingredient1").value;lab.params=[q("param0").value,q("param1").value];return lab}
function integer(x){return /^[+-]?\d+$/.test(String(x).trim())?Number(String(x).trim()):null}
function queueSynthesis(G,s,ev){const r=s.regions.find(x=>x.id===ev.region),p=G.preview(r,ev);if(p.status!=="admissible")throw Error(p.reason);const state=G.act(s,ev);return {state,message:"Queued: "+p.name+" · "+p.duration+" simulation seconds"}}
function formatProof(x){return JSON.stringify(x,null,2)}
root.GenesisRefinement=Object.freeze({syncLab,guidance,cleanLog,record,exportArchive,toggleMotion,formatProof,integer,queueSynthesis,readLab});
})(typeof module!=="undefined"&&module.exports?module.exports:globalThis);