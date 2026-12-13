/* GTCC-1.0 phase 2: player-learning and counselor-card kernel.
 * All game mutations are explicit existing engine actions. */
(function(root){"use strict";
const clone=x=>JSON.parse(JSON.stringify(x)),esc=x=>String(x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])),req=(v,m)=>{if(!v)throw Error(m)},safe=n=>Number.isSafeInteger(n)&&n>=0;
const SYMBOLS={res:{Observation:"◎",Insight:"✦",Memory:"▤",Rigor:"⊢",Transmission:"⇄",Harmony:"♫",Innovation:"✧",Material:"▣"},reg:{Number:"#",Space:"△",Change:"↻",Logic:"⊨",Information:"▥",Matter:"◆",Music:"♪"},op:{research:"⌕",assign:"⊞",synthesize:"⊕",compose:"∘",return:"↶",transmit:"➜"},doc:{Balanced:"⚖",Foundationalist:"⊥",Expansionist:"↗",Synthesist:"⋈",Harmonist:"≋",Archivist:"▧"},phase:{0:"→",90:"↑",180:"←",270:"↓"}};
const CARDS=[["story","Archivist","Narrative","▤"],["drum","Harmonist","Rhythm","♫"],["survey","Foundationalist","Measure","△"],["astro","Harmonist","Periodicity","✷"],["scribe","Archivist","Encoding","▥"],["merchant","Synthesist","Proportion","⚖"],["architect","Expansionist","Structure","∠"],["metal","Synthesist","Transformation","⚒"],["nav","Expansionist","Orientation","✥"],["heal","Balanced","Balance","❧"],["imhotep","Expansionist","Geometric order","▟"],["enheduanna","Archivist","Symbolic harmony","☾"]].map(([id,affinity,aspect,mark])=>({id,affinity,aspect,mark}));
const ROWS=[
["ratio",["merchant"],"survey",3,4],["ratio",["merchant"],"drum",3,8],["ratio",["merchant"],"astro",5,8],
["similarity",["architect","imhotep"],"survey",2,1],["similarity",["architect","imhotep"],"nav",0,2],["similarity",["architect","imhotep"],"merchant",3,0],
["phase",["astro","nav"],"drum",12,5],["phase",["astro","nav"],"merchant",12,4],["phase",["astro","nav"],"survey",8,3],
["mirror",["story"],"drum",12,3],["mirror",["story"],"scribe",8,4],["mirror",["story"],"heal",9,2],
["encode",["scribe","enheduanna"],"story",8,3],["encode",["scribe","enheduanna"],"merchant",10,7],["encode",["scribe","enheduanna"],"drum",4,2],
["mixture",["metal"],"merchant",2,3],["mixture",["metal"],"heal",1,1],["mixture",["metal"],"architect",3,5],
["rhythm",["drum"],"astro",5,7],["rhythm",["drum"],"story",3,6],["rhythm",["drum"],"nav",4,6]];
const PAIRS=ROWS.flatMap(([op,leads,partner,a,b])=>leads.map(lead=>({id:[op,lead,partner].join(":"),op,lead,partner,params:[a,b]})));
const DOCTRINES=Object.keys(SYMBOLS.doc),PANELS=["overview","council","autonomy","observatory","labs","knowledge","world","archive","journal","cards","tour"];
const ACTIONS=["open","read","press","select","tour"],OUTCOMES=["viewed","staged","accepted","held","cancelled","skipped"];
const CONTROLS=["nav","read-resource","read-path","read-phase","read-archive","assign","research","synthesis","send","auto-apply","auto-pause","geometry-apply","quadrant","suggest","ratio-preset","preview","comp-preview","compose","return-preview","return","expand","build","epoch","region","detail","export","reset","reset-confirm","reset-cancel","scenario","scenario-confirm","scenario-cancel","import","motion","card-pick","card-seat","card-confirm","card-cancel","pair-select","pair-check","pair-load","pair-queue","guide-focus","tour-start","tour-resume","tour-dismiss","tour-skip","tour-restart","tour-revisit","clear-history","clear-confirm","clear-cancel","lab-choice","policy-choice","transfer-choice","scenario-choice"];
const STEPS=[
["overview","Read resource","Inspect a resource gauge and its production rate."],
["cards","Assign / swap","Choose an acquired card. If all seats are filled, explicitly swap a featured mind."],
["council","Research","Queue an eligible authored discovery."],
["council","Inspect path","Inspect an unfinished recipe and its dependency path."],
["labs","Queue synthesis","Choose inputs and parameters, check, then explicitly queue an admissible synthesis."],
["world","Send","Choose a completed local construct, destination and medium; send it."],
["autonomy","Apply policy","If desired, enable the council and Apply; manual-only players can skip."],
["observatory","Read phase","Select a quadrant and inspect an actual live phase observation."],
["archive","Read archive warning","Read about replacement, export and reset. No destructive action is required."]];
const freshTour=()=>({version:"GTCC-1.0",status:"not-started",step:0,done:Array(9).fill("pending"),evidence:Array(9).fill(null)});
function fresh(){return {run:1,nextSeq:1,journal:[],tour:freshTour(),seats:{},labs:{},feedback:{}}}
const str=(v,max=240)=>typeof v==="string"?v.slice(0,max):"";
function validEntry(e){return e&&safe(e.seq)&&e.seq>0&&safe(e.run)&&e.run>0&&safe(e.simTime)&&(e.region===null||["river","nile","indus"].includes(e.region))&&PANELS.includes(e.panel)&&ACTIONS.includes(e.kind)&&OUTCOMES.includes(e.outcome)&&CONTROLS.includes(e.control)&&typeof e.target==="string"&&e.target.length<=240&&typeof e.detail==="string"&&e.detail.length<=240}
function clean(raw){const x=fresh(),seen=new Set();if(!raw||typeof raw!=="object")return x;x.run=safe(raw.run)&&raw.run>0?raw.run:1;
 x.journal=(Array.isArray(raw.journal)?raw.journal:[]).filter(e=>validEntry(e)&&e.run<=x.run&&!seen.has(e.seq)&&seen.add(e.seq)).sort((a,b)=>a.seq-b.seq).slice(-200).map(e=>({seq:e.seq,run:e.run,simTime:e.simTime,region:e.region,panel:e.panel,kind:e.kind,control:e.control,target:e.target,outcome:e.outcome,detail:e.detail}));
 const max=x.journal.at(-1)?.seq||0;x.nextSeq=Math.max(max+1,safe(raw.nextSeq)?raw.nextSeq:1);
 const t=raw.tour;if(t?.version==="GTCC-1.0"&&Array.isArray(t.done)&&t.done.length===9&&t.done.every(v=>["pending","done","skipped"].includes(v))){x.tour.done=t.done.slice();x.tour.evidence=t.done.map((v,i)=>v==="done"&&safe(t.evidence?.[i])&&t.evidence[i]>0&&t.evidence[i]<x.nextSeq?t.evidence[i]:null);x.tour.done=x.tour.done.map((v,i)=>v==="done"&&!x.tour.evidence[i]?"pending":v);x.tour.step=x.tour.done.indexOf("pending");if(x.tour.step<0){x.tour.step=9;x.tour.status="complete"}else {x.tour.status=["running","dismissed","not-started"].includes(t.status)?t.status:"not-started";if(Number.isInteger(t.step)&&t.step>=0&&t.step<9&&x.tour.done[t.step]==="pending")x.tour.step=t.step}}
 for(const id of ["river","nile","indus"]){if(Array.isArray(raw.seats?.[id]))x.seats[id]=raw.seats[id].slice(0,3).map(v=>CARDS.some(c=>c.id===v)?v:null);
 if(raw.labs?.[id]&&typeof raw.labs[id]==="object")x.labs[id]=clone(raw.labs[id]);
 const f=raw.feedback?.[id];if(f&&typeof f==="object"){x.feedback[id]={};for(const k of CONTROLS)if(safe(f[k]?.n)&&f[k].n>0){x.feedback[id][k]={n:f[k].n,text:str(f[k].text,1200)};if(k==="send"&&validTransfer(f[k].transfer,id))x.feedback[id][k].transfer=clone(f[k].transfer)}}}return x}
function advanceTour(t,e){if(t.status!=="running"||t.step>=9)return;const yes=e.outcome==="accepted",view=e.outcome==="viewed";const done=[view&&e.control==="read-resource",yes&&(["assign","card-confirm"].includes(e.control))&&e.detail.includes("assigned true"),yes&&e.control==="research",view&&e.control==="read-path",yes&&["synthesis","pair-queue"].includes(e.control),yes&&e.control==="send",yes&&e.control==="auto-apply"&&e.detail.includes("enabled true"),view&&e.control==="read-phase",view&&e.control==="read-archive"][t.step];if(done){t.done[t.step]="done";t.evidence[t.step]=e.seq;next(t)}}
function next(t){const i=t.done.indexOf("pending");t.step=i<0?9:i;if(i<0)t.status="complete"}
function record(m,e){req(safe(m.nextSeq)&&m.nextSeq<Number.MAX_SAFE_INTEGER,"Journal sequence limit");const x={seq:m.nextSeq,run:m.run,simTime:e.simTime,region:e.region??null,panel:e.panel,kind:e.kind,control:e.control,target:str(e.target),outcome:e.outcome,detail:str(e.detail)};req(validEntry(x),"Invalid journal entry");m.nextSeq++;m.journal=[...m.journal,x].slice(-200);advanceTour(m.tour,x);return x}
function tour(m,a,index){const t=m.tour;if(a==="revisit"){req(Number.isInteger(index)&&index>=0&&index<9&&t.done[index]==="skipped","Choose a skipped tour step");t.done[index]="pending";t.evidence[index]=null;t.step=index;t.status="running"}else if(a==="restart"){m.tour=freshTour();m.tour.status="running"}else if(a==="start"||a==="resume"){if(t.step<9)t.status="running"}else if(a==="dismiss"){if(t.step<9)t.status="dismissed"}else if(a==="skip"){if(t.status==="running"&&t.step<9){t.done[t.step]="skipped";next(t)}}}
function boundary(m){req(m.run<Number.MAX_SAFE_INTEGER,"Run limit");m.run++;m.seats={};m.labs={};m.feedback={}}
function validTransfer(t,region){return t&&typeof t.source==="string"&&t.source.length<=128&&t.source.startsWith(region+":")&&["river","nile","indus"].includes(t.to)&&t.to!==region&&safe(t.depart)&&safe(t.due)&&t.due>t.depart}
function feedback(m,id,k,text,transfer=null){const f=m.feedback[id]??(m.feedback[id]={}),n=(f[k]?.n||0)+1;return f[k]={n,text:str(text,1200),...(k==="send"&&validTransfer(transfer,id)?{transfer:clone(transfer)}:{})}}
function transferCount(n){return n+" completed transmission"+(n===1?"":"s")+"."}
function transferLabel(s,region,f,journal=[],run=1){
 if(!f)return "";
 let t=f.transfer;
 // Legacy saves only stored dispatch text; recover exact witness if uniquely identifiable.
 if(!validTransfer(t,region)){
  if(!/^Scheduled duration \d+s · Remaining \d+s$/.test(f.text))return f.text;
  const e=[...journal].reverse().find(x=>x.run===run&&x.region===region&&x.control==="send");
  const duration=Number(f.text.match(/^Scheduled duration (\d+)s/)[1]);
  if(e?.outcome==="accepted"&&e.detail===f.text){
   const possible=[...s.regions.flatMap(d=>d.jobs.filter(j=>j.kind==="send"&&j.from===region&&j.depart===e.simTime&&j.due-j.depart===duration).map(j=>({source:j.source,to:d.id,depart:j.depart,due:j.due}))),...s.links.filter(l=>l.from.startsWith(region+":")&&l.depart===e.simTime&&l.arrive-l.depart===duration).map(l=>({source:l.from,to:l.to.split(":")[0],depart:l.depart,due:l.arrive}))];
   if(possible.length===1)t=possible[0];
  }
  if(!validTransfer(t,region))return "Scheduled duration "+duration+"s · Historical dispatch record; see current transfers below.";
 }
 const link=s.links.find(l=>l.from===t.source&&l.to.startsWith(t.to+":")&&l.depart===t.depart&&l.arrive===t.due);
 if(link)return "Completed · Duration "+(link.arrive-link.depart)+"s";
 const d=s.regions.find(r=>r.id===t.to),job=d?.jobs.find(j=>j.kind==="send"&&j.source===t.source&&j.from===region&&j.depart===t.depart&&j.due===t.due);
 if(job)return "Scheduled duration "+(job.due-job.depart)+"s · Remaining "+Math.max(0,job.due-s.time)+"s";
 return "Scheduled duration "+(t.due-t.depart)+"s · Transfer not present in current state.";
}
function attemptLabel(f,label,empty){return f?label+" #"+f.n+" · "+f.text:empty}
function seats(r,raw=[]){const a=Array(3).fill(null),used=new Set();for(let i=0;i<3;i++){const id=raw[i];if(r.roles.includes(id)&&r.assigned.includes(id)&&!used.has(id)){a[i]=id;used.add(id)}}for(const id of r.assigned){if(!r.roles.includes(id)||used.has(id)||!a.includes(null))continue;a[a.indexOf(null)]=id;used.add(id)}return a}
function cardSwap(G,s,id,raw,slot,incoming){const r=s.regions.find(x=>x.id===id);req(r&&Number.isInteger(slot)&&slot>=0&&slot<3&&r.roles.includes(incoming),"Invalid card/seat");const a=seats(r,raw),out=a[slot],oldIndex=a.indexOf(incoming);if(out===incoming)return {state:s,seats:a,added:false};let state=s,added=false;
 if(r.assigned.includes(incoming)){if(oldIndex>=0)a[oldIndex]=out;else if(out===null){}a[slot]=incoming}
 else{if(out)state=G.act(state,{type:"assign",region:id,role:out,active:false});state=G.act(state,{type:"assign",region:id,role:incoming,active:true});a[slot]=incoming;added=true}
 return {state,seats:seats(state.regions.find(x=>x.id===id),a),added}}
function routes(r,raw,a,b){const s=seats(r,raw);if(a===b||!s.includes(a)||!s.includes(b)||!r.assigned.includes(a)||!r.assigned.includes(b))return [];return PAIRS.filter(p=>p.lead===a&&p.partner===b||p.lead===b&&p.partner===a)}
function checkPair(G,P,r,raw,a,b,mapping){const q=routes(r,raw,a,b).find(p=>p.id===mapping);if(!q)return {status:"held",reason:"Choose two distinct featured assigned cards and a valid route",checks:0};const o=G.OPS.find(x=>x.id===q.op),lists=o.inputs.map(names=>r.nodes.filter(n=>names.includes(n.name)).sort((x,y)=>x.ordinal-y.ordinal||x.id.localeCompare(y.id))),parents=lists[0].flatMap(x=>lists[1].filter(y=>x.id!==y.id).map(y=>[x.id,y.id]));let count=0,reason="";
 if(!parents.length)return {status:"held",reason:"Missing two distinct local ingredients · "+P.guide(G,r,o,"synthesis").join(" · "),checks:count};
 function attempt(params){for(const p of parents){const event={type:"synthesis",region:r.id,op:q.op,role:q.lead,parents:p,params:[...params]},preview=G.preview(r,event);count++;if(preview.status==="admissible")return {status:"admissible",event,preview,mapping:q.id,pair:[a,b],preferred:JSON.stringify(params)===JSON.stringify(q.params),checks:count};if(!reason)reason=preview.reason;if(/Assign eligible mind|Need two V1 supports|capacity full|Queue full|Need 90 Insight/.test(preview.reason))return {status:"held",reason:preview.reason+" · "+P.guide(G,r,o,"synthesis").join(" · "),checks:count}}}
 let x=attempt(q.params);if(x)return x;for(let i=o.lo[0];i<=o.hi[0];i++)for(let j=o.lo[1];j<=o.hi[1];j++){if(i===q.params[0]&&j===q.params[1])continue;x=attempt([i,j]);if(x)return x}return {status:"held",reason:"No admissible bounded pair · "+reason+" · "+P.guide(G,r,o,"synthesis").join(" · "),checks:count}}
function queuePair(G,s,id,raw,p){const r=s.regions.find(x=>x.id===id);req(p?.status==="admissible"&&p.event.region===id,"Check combination first");const q=routes(r,raw,...p.pair).find(x=>x.id===p.mapping);req(q&&q.op===p.event.op&&q.lead===p.event.role,"Combination no longer seated or valid");const x=G.preview(r,p.event);req(x.status==="admissible",x.reason);return {state:G.act(s,p.event),name:x.name,duration:x.duration}}
function guide(G,C,R,r,policy){const eligible=new Set(r.jobs.length<5?G.candidates(r).map(q=>q[0]):[]),rows=R.guidance(G,r),rank=new Map(G.RECIPES.map((q,i)=>[q[0],i])),plan=C.plan(G,r,policy?.goal||""),order=new Map(plan.map((x,i)=>[x.name,i])),score=q=>order.has(q.name)?order.get(q.name):-1;
 const a=rows.filter(q=>eligible.has(q.name)).sort((x,y)=>(score(x)<0?999:score(x))-(score(y)<0?999:score(y))||rank.get(x.name)-rank.get(y.name));
 const queued=rows.filter(q=>q.queued).sort((x,y)=>rank.get(x.name)-rank.get(y.name)),held=rows.filter(q=>!q.queued&&!eligible.has(q.name)).sort((x,y)=>x.why.length-y.why.length||x.valence-y.valence||rank.get(x.name)-rank.get(y.name));return {eligible:a,queued,held,plan,next:a[0]||held[0]||null}}
function lab(G,R,r,x){const o=G.OPS.find(q=>q.id===x?.op)||G.OPS[0],p=[x?.a,x?.b].map((id,i)=>r.nodes.some(n=>n.id===id&&o.inputs[i].includes(n.name))?id:"");return {op:o.id,a:p[0],b:p[1],role:o.roles.includes(x?.role)&&r.assigned.includes(x.role)?x.role:"",params:o.lo.map((lo,i)=>{const n=R.integer(x?.params?.[i]??(i+2));return n===null?Math.max(lo,Math.min(o.hi[i],i+2)):Math.max(lo,Math.min(o.hi[i],n))})}}
function counts(s,r){const ns=r.nodes.filter(n=>n.kind!=="seed");return {T:r.nodes.length,D:ns.length,registers:new Set(ns.map(n=>n.reg)).size,elapsed:Math.max(0,s.time-r.entered),institutions:r.buildings.length,glyph:Number(r.nodes.some(n=>n.name==="Glyph"))}}
function avatar(id){const i=CARDS.findIndex(c=>c.id===id),j=DOCTRINES.indexOf(id),k=i>=0?i:j>=0?j+12:-1;if(k<0)return "";const mark=i>=0?CARDS[i].mark:SYMBOLS.doc[id],colors=["#bc946a","#b1c8cf","#cc8b76","#d2b378","#a8b2cc","#c69baf"];return '<svg class="gt-face" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#243344" stroke="#E5BD76"/><path d="M8 60Q12 43 25 42H39Q52 43 56 60Z" fill="'+colors[k%6]+'"/><ellipse cx="32" cy="26" rx="13" ry="17" fill="#D9B398"/><path d="M18 24Q16 '+(3+k%6)+' 32 7Q48 8 46 24L38 16H25Z" fill="'+(k%2?"#574039":"#d6ceba")+'"/><circle cx="27" cy="25" r="1.5" fill="#302329"/><circle cx="37" cy="25" r="1.5" fill="#302329"/><path d="M28 35Q32 37 36 35" stroke="#76513e" fill="none"/><circle cx="48" cy="49" r="12" fill="#741F3F" stroke="#E5BD76"/><text x="48" y="53" font-size="12" text-anchor="middle" fill="#fff">'+esc(mark)+'</text></svg>'}
root.GenesisGuided=Object.freeze({SYMBOLS,CARDS,ROWS,PAIRS,STEPS,PANELS,CONTROLS,fresh,clean,record,tour,boundary,feedback,transferCount,transferLabel,attemptLabel,seats,cardSwap,routes,checkPair,queuePair,guide,lab,counts,avatar,esc});
})(typeof module!=="undefined"&&module.exports?module.exports:globalThis);