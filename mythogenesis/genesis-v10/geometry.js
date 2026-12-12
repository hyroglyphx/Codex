/* EM-1.0 Phase 2: detached geometric analysis and bounded council adapter.
 * No new engine actions, no network, no randomness. */
(function(root){"use strict";
const DIM=14,SDIM=193,PULSE=5,B=Math.sqrt(5)/(1+Math.sqrt(5)),EPS=1e-12;
const zero=()=>Array(DIM).fill(0),clone=x=>JSON.parse(JSON.stringify(x)),nz=x=>x===0?0:x;
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),norm=a=>Math.hypot(...a),add=(a,b)=>a.map((x,i)=>x+b[i]),scale=(a,s)=>a.map(x=>nz(x*s));
function J(z,k=1){if(z.length%2||!z.every(Number.isFinite)||!Number.isInteger(k))throw Error("Invalid phase vector");const t=((k%4)+4)%4,out=[];for(let i=0;i<z.length;i+=2){const a=z[i],b=z[i+1];out.push(...[[a,b],[-b,a],[-a,-b],[b,-a]][t].map(nz))}return out}
function radial(z,inverse=false){if(z.length%2||!z.every(Number.isFinite))throw Error("Invalid radial vector");const out=[];for(let i=0;i<z.length;i+=2){const r=Math.hypot(z[i],z[i+1]);if(inverse&&r>=1)throw Error("Outside open disk");const d=inverse?1-r:1+r;out.push(nz(z[i]/d),nz(z[i+1]/d))}return out}
const K=z=>radial(z),inverse=z=>radial(z,true);
const weights=n=>{if(!Number.isInteger(n)||n<1||n>4)throw Error("Window outside bound");return Array.from({length:n},(_,k)=>2**(n-1-k)/(2**n-1))};
const rankWeights=m=>Array.from({length:m},(_,i)=>2*(m-i)/(m*(m+1)));
const region=(s,id)=>s.regions.find(r=>r.id===id),cost=q=>({Insight:[10,30,80][q[2]],Rigor:[10,10,45][q[2]]});
function pool(G,C,r,raw){const p=C.normalize(G,raw);if(!p.enabled||r.jobs.length>=p.limit||p.goal&&r.nodes.some(n=>n.name===p.goal))return [];return G.candidates(r).filter(q=>{const c=cost(q);return r.resources.Insight-c.Insight>=p.reserveInsight&&r.resources.Rigor-c.Rigor>=p.reserveRigor})}
function directScore(G,C,r,p,q){const known=new Set(r.nodes.map(n=>n.name)),planned=new Set(C.plan(G,r,p.goal).map(x=>x.name)),u=G.RECIPES.filter(x=>!known.has(x[0])&&x[4].includes(q[0])).reduce((n,x)=>n+(x[4].every(k=>k===q[0]||known.has(k))?3:1),0);
let s=3*u+2*Math.max(0,8-r.nodes.filter(n=>n.reg===q[1]).length);
if(p.doctrine==="Foundationalist")s+=30*(2-q[2]);if(p.doctrine==="Expansionist")s+=30*q[2];if(p.doctrine==="Synthesist")s+=25*G.OPS.filter(o=>o.inputs.some(a=>a.includes(q[0]))).length+5*q[2];if(p.doctrine==="Harmonist"&&[0,2,6].includes(q[1]))s+=40;if(p.doctrine==="Archivist"&&q[1]===4)s+=45;if(planned.has(q[0]))s+=200;return s}
function embedding(G,r,q){const known=new Set(r.nodes.map(n=>n.name)),queued=new Set(r.jobs.map(j=>j.name)),u=Array(7).fill(0),c=cost(q),v=zero();for(const d of G.RECIPES){if(known.has(d[0])||queued.has(d[0]))continue;const missing=d[4].filter(n=>!known.has(n));if(missing.length===1&&missing[0]===q[0])u[d[1]]++}
for(let k=0;k<7;k++){v[2*k]=u[k]/42+(k===q[1]?(q[2]+1)/3:0);v[2*k+1]=k===q[1]?-(c.Insight/80+c.Rigor/45)/2:0}
return {name:q[0],index:G.RECIPES.indexOf(q),reg:q[1],valence:q[2],role:q[3],parents:q[4].map(n=>({name:n,id:r.nodes.find(x=>x.name===n)?.id||null})),cost:c,duration:q[5],unlock:u,raw:v,point:K(v)}}
function ancestry(G,r,ids){const seen=new Set(),ancestors=[],foreign=[],returns=[],held=[];
function visit(id){if(seen.has(id))return;seen.add(id);const n=r.nodes.find(x=>x.id===id);if(!n){foreign.push(id);return}ancestors.push({id:n.id,name:n.name,valence:n.valence});if(n.valence>=2)for(const o of G.RETURNS.filter(o=>o.reg===n.reg)){const roles=o.roles.filter(x=>r.assigned.includes(x));if(!roles.length)held.push({parent:id,operator:o.id,reason:"Assign eligible mind"});for(const role of roles){const p=G.returnPreview(r,{type:"return",region:r.id,parent:id,op:o.id,role});(p.status==="admissible"?returns:held).push({parent:id,operator:o.id,role,...clone(p)})}}
n.parents.forEach(visit)}
ids.forEach(visit);return {ancestors,foreign,returns,held}}
function reach(G,C,s,id,raw){const r=region(s,id),p=C.normalize(G,raw),qs=pool(G,C,r,p),rows=[],failures=[],known=new Set(r.nodes.map(n=>n.name)),queued=new Set(r.jobs.map(j=>j.name));
for(const q of qs){try{const e=embedding(G,r,q),act={type:"research",region:id,name:q[0]},fork=G.act(s,act),fr=region(fork,id),finished=G.act(fork,{type:"tick",seconds:q[5]}),rr=region(finished,id),node=rr.nodes.find(n=>n.name===q[0]&&n.kind==="local-recipe"&&n.recipe===q[0]);
if(!node||JSON.stringify(node.parents)!==JSON.stringify(e.parents.map(x=>x.id)))throw Error("Completion witness mismatch");
const after=new Set(pool(G,C,fr,p).map(x=>x[0])),futures=new Set(pool(G,C,rr,p).map(x=>x[0])),alternatives=[];
for(const d of G.RECIPES)if(d[0]!==q[0]&&d[1]!==q[1]&&!known.has(d[0])&&!queued.has(d[0])&&d[4].includes(q[0]))alternatives.push({name:d[0],reg:d[1],missing:d[4].filter(x=>!known.has(x)),path:C.plan(G,r,d[0]),eligibleAfter:futures.has(d[0])});
const loss=qs.filter(x=>x[0]!==q[0]&&!after.has(x[0])).map(x=>({name:x[0],reason:fr.jobs.length>=p.limit?"Project limit":fr.resources.Insight-cost(x).Insight<p.reserveInsight||fr.resources.Rigor-cost(x).Rigor<p.reserveRigor?"Reserve floor":"Engine eligibility/capacity"}));
rows.push({...e,origin:{time:s.time,region:id,ordinal:s.ordinal},score:directScore(G,C,r,p,q),witness:{id:node.id,parents:[...node.parents],kind:node.kind,completedAt:finished.time,due:fr.jobs.find(j=>j.name===q[0]).due},orientations:{alternative:{vector:J(e.raw),paths:alternatives},inverse:{vector:J(e.raw,2),lost:loss,cost:{Insight:r.resources.Insight-fr.resources.Insight,Rigor:r.resources.Rigor-fr.resources.Rigor},jobsBefore:r.jobs.length,jobsAfter:fr.jobs.length},return:{vector:J(e.raw,3),...ancestry(G,r,e.parents.map(x=>x.id))}}});
}catch(err){failures.push({name:q[0],reason:String(err.message)})}}
rows.sort((a,b)=>b.score-a.score||a.index-b.index);const ps=rankWeights(rows.length);rows.forEach((x,i)=>{x.rank=i;x.probability=ps[i]});
const A=rows.length?[...new Map(rows.map(x=>[JSON.stringify(x.point),x.point])).values()]:[zero()];
const mean=rows.reduce((a,x)=>add(a,scale(x.point,x.probability)),zero());
return {rows,A,mean,hold:!rows.length,failures}}
function differences(xs){const cur=xs.at(-1),prev=xs.at(-2),old=xs.at(-3),valid=(...a)=>a.every(Number.isFinite);return {velocity:cur.map((x,i)=>prev&&valid(x,prev[i])?(x-prev[i])/5:null),acceleration:cur.map((x,i)=>prev&&old&&valid(x,prev[i],old[i])?(x-2*prev[i]+old[i])/25:null)}}
function classify(samples,k){const a=samples.at(-1),b=samples.at(-2),c=samples.at(-3),d=samples.at(-4),rho=a.M[k]/(1+a.M[k]),capacity=a.capacity[k];const base={rho,capacity,flags:[],oscillationKnown:!!d};if(!c)return {...base,flags:["unknown"]};
const x=a.N[k]-b.N[k],y=b.N[k]-c.N[k],acc=x-y,sat=a.N[k]===capacity&&x===0&&y===0;
if(sat)base.flags.push("saturation");else if(x===0&&y===0)base.flags.push("stagnation");if(x>0&&acc>0)base.flags.push("acceleration");if(acc<0)base.flags.push("deceleration");if(d&&acc*(y-(c.N[k]-d.N[k]))<0)base.flags.push("oscillation");if(x===y&&x>0)base.flags.push("steady growth");
const tot=q=>q.M.reduce((a,b)=>a+b,0);if(x>0&&a.M[k]*tot(b)>b.M[k]*tot(a)&&b.M[k]*tot(c)>c.M[k]*tot(b))base.flags.push("specialization");return {...base,rate:x/5,acceleration:acc/25}}
function angle(samples,k){const a=samples.at(-1),b=samples.at(-2),c=samples.at(-3);if(!c)return {theta:0,status:"unknown"};const x=(a.N[k]-b.N[k])/16,y=x-(b.N[k]-c.N[k])/16;if(x===0&&y===0){const prior=samples.slice(0,-1).reverse().find(s=>s.angles?.[k]&&s.angles[k].status!=="unknown");return {theta:prior?.angles[k].theta||0,status:"stationary"}}return {theta:(Math.atan2(y,x)+2*Math.PI)%(2*Math.PI),status:"moving"}}
function coherence(angles){const a=angles.filter(x=>x.status==="moving");return {count:a.length,value:a.length?Math.hypot(a.reduce((s,x)=>s+Math.cos(x.theta),0),a.reduce((s,x)=>s+Math.sin(x.theta),0))/a.length:null}}
function boundary(G,r,k,M){const B=[Math.min(1,r.nodes.filter(n=>n.reg===k&&n.valence===3&&n.kind==="composed-synthesis").length/2),Number(r.nodes.some(n=>n.reg===k&&n.backfill)),Math.min(1,r.buildings.length/2)];return {B,deficit:Math.max(...B.map(x=>1-x)),rho:M/(1+M),necessary:M>=10,engine:clone(G.expandPreview(r,k))}}
const hot=(a,x)=>a.map(y=>Number(x===y));
function snapshot(G,C,s,id,raw,history=[],previous=null,assist=false){const r=region(s,id),p=C.normalize(G,raw),signature=JSON.stringify([p,assist]),last=history.at(-1);if(s.time%PULSE!==0)throw Error("Not a pulse");if(last?.time===s.time&&last.signature===signature&&last.epoch===r.epoch)return history;
if(!last||s.time-last.time!==PULSE||last.signature!==signature||last.epoch!==r.epoch){history=[];previous=null}
const prev=history.at(-1),cells=Array.from({length:7},(_,k)=>Array.from({length:5},(_,v)=>r.nodes.filter(n=>n.reg===k&&n.valence===v).length)),N=cells.map(a=>a.reduce((s,x)=>s+x,0)),M=cells.map(a=>a.reduce((s,x,v)=>s+x*(v+1),0)),D=N.map((x,k)=>prev?(x-prev.N[k])/16:null),capacity=N.map((_,k)=>[0,1,2,3,4].reduce((s,v)=>s+G.capacity(r,k,v),0));
const action=previous?.action,actionKey=action?.type==="research"?"research:"+action.name:action?.type==="assign"?"assign:"+(action.role||action.name):"none";
const X=[...cells.flat().map(x=>x/3),...N.map(x=>x/16),...M.map(x=>x/47),...G.RES.map(k=>r.resources[k]/G.MAX),...N.map((_,k)=>r.jobs.filter(j=>j.reg===k).length/5),r.jobs.filter(j=>!Number.isInteger(j.reg)).length/5,...G.MINDS.map(m=>Number(r.assigned.includes(m[0]))),...hot(C.DOCTRINES,p.doctrine),...hot(["",...G.RECIPES.map(q=>q[0])],p.goal),Number(p.enabled),Number(p.fillVacancies),p.reserveInsight/G.MAX,p.reserveRigor/G.MAX,p.limit/3,...hot(["none",...G.RECIPES.map(q=>"research:"+q[0]),...G.MINDS.map(m=>"assign:"+m[0])],actionKey),...D];
if(X.length!==SDIM||X.some(x=>x!==null&&!Number.isFinite(x)))throw Error("Snapshot schema mismatch");
const snap={time:s.time,region:id,epoch:r.epoch,ordinal:s.ordinal,signature,policy:p,assist,previous:clone(previous),nodes:r.nodes.map(n=>({id:n.id,name:n.name,reg:n.reg,valence:n.valence,kind:n.kind,parents:[...n.parents]})),resources:clone(r.resources),jobs:clone(r.jobs),assigned:[...r.assigned],buildings:[...r.buildings],expanded:[...r.expanded],cells,N,M,D,capacity,X,reserved:N.map((_,k)=>r.jobs.some(j=>j.reg===k&&(j.kind==="return"||j.returnSlot))),reach:reach(G,C,s,id,p)};
const all=[...history,snap].slice(-5);snap.angles=N.map((_,k)=>angle(all,k));snap.phase=K(M.flatMap((m,k)=>[m*Math.cos(snap.angles[k].theta),m*Math.sin(snap.angles[k].theta)]));snap.classification=N.map((_,k)=>classify(all,k));snap.boundary=N.map((_,k)=>boundary(G,r,k,M[k]));Object.assign(snap,differences(all.map(x=>x.X)));return all}
function composite(history){const a=history.slice(-4).reverse();if(!a.length)return null;const w=weights(a.length),mean=a.reduce((m,x,k)=>add(m,scale(J(x.reach.mean,k),w[k])),zero());return {n:a.length,weights:w,mean,sets:a.map(x=>x.reach.A),times:a.map(x=>x.time)}}
function support(m,u){if(!m)return null;return m.sets.reduce((s,A,k)=>s+m.weights[k]*Math.max(...A.map(x=>dot(x,J(u,-k)))),0)}
function choose(G,C,r,p,history,assist=false){const v9=C.decide(G,r,p),m=composite(history),last=history.at(-1);if(!assist||!m||m.n<2||norm(m.mean)<=EPS||!v9.action||v9.action.type!=="research")return {...v9,mode:"direct"};
const allowed=new Set(pool(G,C,r,p).map(q=>q[0])),rows=last.reach.rows.filter(x=>allowed.has(x.name)&&norm(x.point)>0),target=new Set(C.plan(G,r,p.goal).map(x=>x.name)),preferred=rows.filter(x=>target.has(x.name)),eligible=preferred.length?preferred:rows;
if(!eligible.length)return {...v9,mode:"direct"};const ranked=eligible.map(x=>({...x,alignment:Math.round(1e12*dot(x.point,m.mean)/norm(x.point))})).sort((a,b)=>b.alignment-a.alignment||b.score-a.score||a.index-b.index),x=ranked[0];
return {action:{type:"research",region:r.id,name:x.name},reason:"Geometry · alignment "+(x.alignment/1e12).toFixed(6)+" · direct rank "+(x.rank+1)+" · "+m.n+" phases",path:v9.path,mode:"geometry",geometry:{n:m.n,score:x.alignment/1e12,rank:x.rank+1,weights:m.weights}}}
function cleanLog(C,a){if(!Array.isArray(a))return [];return a.slice(-40).flatMap(x=>{const l=C.cleanLog([x])[0];if(!l)return [];const g=x.geometry;if(g&&Number.isInteger(g.n)&&g.n>=2&&g.n<=4&&Number.isFinite(g.score)&&Number.isInteger(g.rank)&&g.rank>0){l.geometry={n:g.n,score:g.score,rank:g.rank,weights:weights(g.n)};l.mode="geometry"}else l.mode="direct";return [l]})}
function create(G,C){let histories={},previous={};const reset=id=>{if(id){delete histories[id];delete previous[id]}else{histories={};previous={}}};
function advance(s,seconds,raw,assist={},live=true){if(!Number.isSafeInteger(seconds)||seconds<0||seconds>G.OFFLINE)throw Error("Invalid council interval");const ps=C.policies(G,raw),log=[];let state=s;const tick=n=>{if(n)state=G.act(state,{type:"tick",seconds:n})};
if(!live){reset();tick(seconds);return {state,log}}if(!Object.values(ps).some(p=>p.enabled)){reset();tick(seconds);return {state,log}}
if(seconds>C.MAX_LIVE){tick(seconds-C.MAX_LIVE);seconds=C.MAX_LIVE;reset()}
const end=state.time+seconds;while(state.time<end){const next=Math.min(end,(Math.floor(state.time/PULSE)+1)*PULSE);tick(next-state.time);if(state.time%PULSE)continue;
// Snapshot all regions before any council action at this boundary.
for(const [id] of G.REGIONS){histories[id]=snapshot(G,C,state,id,ps[id],histories[id]||[],previous[id]||null,assist[id]===true);previous[id]=null}
for(const [id] of G.REGIONS){const r=region(state,id),d=choose(G,C,r,ps[id],histories[id],assist[id]===true);if(!d.action)continue;let record={time:state.time,region:id,action:d.action,reason:d.reason,mode:d.mode,...(d.geometry?{geometry:d.geometry}:{})};
try{if(d.action.type==="research"&&!pool(G,C,r,ps[id]).some(q=>q[0]===d.action.name))throw Error("Current candidate no longer admissible");state=G.act(state,d.action)}catch(e){record={time:state.time,region:id,action:null,reason:"Held: "+e.message,mode:d.mode}}
log.push(record);previous[id]=clone(record)}
}return {state,log}}
return {advance,reset,history:id=>clone(histories[id]||[]),model:id=>{const h=histories[id]||[];return clone({latest:h.at(-1)||null,composite:composite(h),history:h.map(x=>({time:x.time,N:x.N,M:x.M,angles:x.angles}))})}}}
root.GenesisGeometry=Object.freeze({DIM,SDIM,B,zero,dot,norm,add,scale,J,K,inverse,weights,rankWeights,pool,directScore,embedding,ancestry,reach,differences,classify,angle,coherence,boundary,snapshot,composite,support,choose,cleanLog,create});
})(typeof module!=="undefined"&&module.exports?module.exports:globalThis);