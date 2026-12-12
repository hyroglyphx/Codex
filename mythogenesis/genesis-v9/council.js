/* Genesis v9: opt-in bounded council, unchanged replayable engine actions. */
(function(root){"use strict";
const DOCTRINES=["Balanced","Foundationalist","Expansionist","Synthesist","Harmonist","Archivist"],PULSE=5,MAX_LIVE=60;
const defaults=()=>({enabled:false,doctrine:"Balanced",goal:"",reserveInsight:60,reserveRigor:30,limit:2,fillVacancies:false});
const int=(x,d,min,max)=>Number.isSafeInteger(x)&&x>=min&&x<=max?x:d;
function normalize(G,p){p=p||{};const d=defaults();return {enabled:p.enabled===true,doctrine:DOCTRINES.includes(p.doctrine)?p.doctrine:d.doctrine,goal:G.RECIPES.some(q=>q[0]===p.goal)?p.goal:"",reserveInsight:int(p.reserveInsight,d.reserveInsight,0,G.MAX),reserveRigor:int(p.reserveRigor,d.reserveRigor,0,G.MAX),limit:int(p.limit,d.limit,1,3),fillVacancies:p.fillVacancies===true}}
function policies(G,p){return Object.fromEntries(G.REGIONS.map(([id])=>[id,normalize(G,p?.[id])]))}
function plan(G,r,goal){const known=new Set(r.nodes.map(n=>n.name)),queued=new Set(r.jobs.map(j=>j.name)),by=new Map(G.RECIPES.map(q=>[q[0],q])),seen=new Set(),list=[];
 function visit(n){if(known.has(n)||seen.has(n)||!by.has(n))return;seen.add(n);const q=by.get(n);q[4].forEach(visit);list.push({name:n,role:q[3],reg:q[1],valence:q[2],queued:queued.has(n),missing:q[4].filter(x=>!known.has(x))})}
 visit(goal);return list;
}
function rank(G,r,q,p,path){const known=new Set(r.nodes.map(n=>n.name)),planned=new Set(path.map(x=>x.name)),regCount=r.nodes.filter(n=>n.reg===q[1]).length;
 const unlock=G.RECIPES.filter(x=>!known.has(x[0])&&x[4].includes(q[0])).reduce((n,x)=>n+(x[4].every(k=>k===q[0]||known.has(k))?3:1),0);
 let score=unlock*3+Math.max(0,8-regCount)*2,why=["unlocks "+unlock+" weighted dependencies"];
 if(p.doctrine==="Foundationalist")score+=30*(2-q[2]);
 if(p.doctrine==="Expansionist")score+=30*q[2];
 if(p.doctrine==="Synthesist"){const n=G.OPS.filter(o=>o.inputs.some(a=>a.includes(q[0]))).length;score+=25*n+5*q[2]}
 if(p.doctrine==="Harmonist"&&[0,2,6].includes(q[1]))score+=40;
 if(p.doctrine==="Archivist"&&q[1]===4)score+=45;
 if(planned.has(q[0])){score+=200;why.push("target dependency")}
 return {q,score,reason:p.doctrine+" · "+why.join(" · ")};
}
function decide(G,r,raw){const p=normalize(G,raw),path=plan(G,r,p.goal);
 if(!p.enabled)return {reason:"Council paused",path};
 if(p.goal&&r.nodes.some(n=>n.name===p.goal))return {reason:"Objective complete — council holding",path};
 if(r.jobs.length>=p.limit)return {reason:"Project limit reached ("+p.limit+")",path};
 const affordable=q=>r.resources.Insight-[10,30,80][q[2]]>=p.reserveInsight&&r.resources.Rigor-[10,10,45][q[2]]>=p.reserveRigor;
 const ranked=G.candidates(r).filter(affordable).map(q=>rank(G,r,q,p,path)).sort((a,b)=>b.score-a.score||G.RECIPES.indexOf(a.q)-G.RECIPES.indexOf(b.q));
 if(ranked.length){const x=ranked[0];return {action:{type:"research",region:r.id,name:x.q[0]},reason:x.reason,path,score:x.score}}
 if(p.fillVacancies&&r.assigned.length<3+r.buildings.length){const options=[];for(const id of r.roles.filter(x=>!r.assigned.includes(x))){const view={...r,assigned:[...r.assigned,id]};for(const q of G.candidates(view).filter(affordable)){const x=rank(G,r,q,p,path);options.push({...x,id})}}options.sort((a,b)=>b.score-a.score||G.RECIPES.indexOf(a.q)-G.RECIPES.indexOf(b.q));if(options.length){const x=options[0];return {action:{type:"assign",region:r.id,role:x.id,active:true},reason:"Fill vacant seat for "+x.q[0],path}}}
 return {reason:G.candidates(r).length?"Protecting resource reserves":"Awaiting prerequisites or assigned minds",path};
}
function advance(G,state,seconds,raw,live=true){if(!Number.isSafeInteger(seconds)||seconds<0||seconds>G.OFFLINE)throw Error("Invalid council interval");const ps=policies(G,raw);let s=state,log=[];
 const tick=n=>{if(n)s=G.act(s,{type:"tick",seconds:n})};
 if(!live||!Object.values(ps).some(p=>p.enabled)){tick(seconds);return {state:s,log}}
 // No retroactive council actions on long suspended intervals. Only last 60 simulated seconds considered.
 if(seconds>MAX_LIVE){tick(seconds-MAX_LIVE);seconds=MAX_LIVE}
 const end=s.time+seconds;
 while(s.time<end){const next=Math.min(end,(Math.floor(s.time/PULSE)+1)*PULSE);tick(next-s.time);if(s.time%PULSE!==0)continue;
 for(const [id] of G.REGIONS){const r=s.regions.find(x=>x.id===id),d=decide(G,r,ps[id]);if(!d.action)continue;try{s=G.act(s,d.action);log.push({time:s.time,region:id,action:d.action,reason:d.reason})}catch(err){log.push({time:s.time,region:id,action:null,reason:"Held: "+err.message})}}
 }
 return {state:s,log};
}
function cleanLog(log){return Array.isArray(log)?log.filter(x=>x&&Number.isSafeInteger(x.time)&&x.time>=0&&["river","nile","indus"].includes(x.region)&&typeof x.reason==="string").slice(-40).map(x=>({time:x.time,region:x.region,action:x.action&&["research","assign"].includes(x.action.type)?{type:x.action.type,name:String(x.action.name||x.action.role||"").slice(0,100)}:null,reason:x.reason.slice(0,200)})):[]}
root.GenesisCouncil=Object.freeze({DOCTRINES,PULSE,MAX_LIVE,defaults,normalize,policies,plan,decide,advance,cleanLog});
})(typeof module!=="undefined"&&module.exports?module.exports:globalThis);