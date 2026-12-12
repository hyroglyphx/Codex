/* Genesis living interface: read-only state projection, no engine mutations or timers. */
(function(root){"use strict";
const COLORS=["#e8ba70","#83b8e5","#73d3c2","#b9a0ea","#ed9cbc","#e8a178","#9cce83"], RC=["#83b8e5","#e8ba70","#b9a0ea","#73d3c2","#ed9cbc","#9cce83","#e8a178","#c8b9a0"];
const clamp=x=>Math.max(0,Math.min(1,x)),copy=x=>JSON.parse(JSON.stringify(x));
const esc=x=>String(x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pos=(r,a,cx=160,cy=150)=>[+(cx+r*Math.cos(a)).toFixed(2),+(cy+r*Math.sin(a)).toFixed(2)];
const xyz=(p)=>p.join(",");
function duration(G,j){if(j.kind==="send")return j.due-j.depart;if(j.kind==="research")return G.RECIPES.find(q=>q[0]===j.name)?.[5]||0;if(j.kind==="build")return G.BUILD.find(b=>b[0]===j.building)?.[3]||0;return j.candidate?.duration||0}
function progress(G,j,t){const d=duration(G,j);return d>0?clamp(1-(j.due-t)/d):0}
function create(G){
 let samples={},prev=null,notice="";
 function reset(){samples={};prev=null;notice=""}
 function capture(s){
  for(const r of s.regions){const h=samples[r.id]||(samples[r.id]=[]),entry={time:s.time,values:{...r.resources}};if(h.length&&h[h.length-1].time===s.time)h[h.length-1]=entry;else h.push(entry);if(h.length>60)h.splice(0,h.length-60)}
  if(prev){const parts=[];for(const r of s.regions){const p=prev.regions.find(x=>x.id===r.id);if(!p)continue;const old=new Set(p.ids),fresh=r.nodes.filter(n=>!old.has(n.id)),shell=r.expanded.filter(k=>!p.expanded.includes(k)),build=r.buildings.filter(k=>!p.buildings.includes(k));if(fresh.length)parts.push(r.name+": "+fresh.map(n=>(n.backfill?"inward · ":n.kind==="diffused"?"received · ":"")+n.name).join(", "));if(shell.length)parts.push(r.name+": "+shell.map(k=>G.REGS[k]+" V4 unlocked").join(", "));if(build.length)parts.push(r.name+": "+build.map(k=>G.BUILD.find(b=>b[0]===k)?.[1]||k).join(", ")+" completed")}
  if(s.convergence.length>prev.convergence)parts.push((s.convergence.length-prev.convergence)+" independent convergence event(s)");if(parts.length)notice=parts.join(" • ")}
  prev={regions:s.regions.map(r=>({id:r.id,ids:r.nodes.map(n=>n.id),expanded:[...r.expanded],buildings:[...r.buildings]})),convergence:s.convergence.length};
 }
 function model(s,id){const r=s.regions.find(r=>r.id===id);if(!r)throw Error("Unknown region");
  const resources=G.RES.map((k,i)=>({name:k,value:r.resources[k],rate:G.rate(r,k),active:r.resources[k]<G.MAX&&G.rate(r,k)>0,history:(samples[id]||[]).map(x=>({t:x.time,v:x.values[k]})),color:RC[i]}));
  const jobs=r.jobs.map(j=>({name:j.name,kind:j.kind,remaining:Math.max(0,j.due-s.time),progress:progress(G,j,s.time),duration:duration(G,j)}));
  const minds=r.roles.map((id,i)=>{const m=G.MINDS.find(x=>x[0]===id);return {id,name:m[1],assigned:r.assigned.includes(id),active:r.assigned.includes(id)&&m.slice(2).some(k=>r.resources[k]<G.MAX),resources:m.slice(2),glyph:id,color:RC[G.RES.indexOf(m[2])]||COLORS[i%7]}});
  const cells=G.REGS.flatMap((name,k)=>Array.from({length:5},(_,v)=>({reg:k,valence:v,name,capacity:G.capacity(r,k,v),count:r.nodes.filter(n=>n.reg===k&&n.valence===v).length})));
  const nodes=r.nodes.map(n=>({id:n.id,name:n.name,reg:n.reg,valence:n.valence,kind:n.kind,backfill:!!n.backfill,parents:[...n.parents],ordinal:n.ordinal}));
  const routes=s.regions.flatMap(d=>d.jobs.filter(j=>j.kind==="send").map(j=>({from:j.from,to:d.id,name:j.name,medium:j.medium,progress:progress(G,j,s.time),remaining:Math.max(0,j.due-s.time)})));
  return {region:id,name:r.name,time:s.time,resources,jobs,minds,cells,nodes,routes,regions:s.regions.map(q=>({id:q.id,name:q.name,count:q.nodes.length})),buildings:[...r.buildings],expanded:[...r.expanded],capacity:cells.reduce((a,c)=>a+c.capacity,0),notice};
 }
 return {capture,model,reset};
}
function spark(h,color){if(h.length<2)return '<svg class="lv-spark" viewBox="0 0 120 32" aria-hidden="true"><path d="M2 28H118" stroke="'+color+'" opacity=".3"/></svg>';const min=Math.min(...h.map(x=>x.v)),max=Math.max(...h.map(x=>x.v)),t0=h[0].t,dt=Math.max(1,h[h.length-1].t-t0),dv=Math.max(1,max-min),p=h.map(x=>[2+116*(x.t-t0)/dt,28-24*(x.v-min)/dv]);return '<svg class="lv-spark" viewBox="0 0 120 32" aria-hidden="true"><path d="M'+p.map(x=>xyz(x)).join(" L")+'" fill="none" stroke="'+color+'" stroke-width="1.8" vector-effect="non-scaling-stroke"/></svg>'}
function glyph(id,color,active,rate=1){
 let shape;const ring='<circle cx="24" cy="24" r="17" fill="none" stroke="'+color+'" opacity=".4"/>';
 switch(id){
 case "Observation":case "astro":case "nav":shape=ring+'<g class="lv-rotate"><path d="M24 24L24 5M24 24L39 31" stroke="'+color+'"/><circle cx="24" cy="7" r="3" fill="'+color+'"/></g><circle cx="24" cy="24" r="3" fill="'+color+'"/>';break;
 case "Insight":case "heal":shape=ring+'<circle class="lv-pulse" cx="24" cy="24" r="16" fill="none" stroke="'+color+'"/><path d="M24 10L28 20 38 24 28 28 24 38 20 28 10 24 20 20Z" fill="'+color+'"/>';break;
 case "Memory":case "scribe":case "story":case "enheduanna":shape='<path d="M9 11H39V37H9Z M9 20H39 M9 28H39 M19 11V37 M29 11V37" stroke="'+color+'" fill="none" opacity=".6"/><rect class="lv-glow" x="20" y="21" width="8" height="6" rx="1" fill="'+color+'"/>';break;
 case "Rigor":case "survey":case "architect":case "imhotep":shape='<path d="M24 5L42 37H6Z" fill="none" stroke="'+color+'"/><g class="lv-rotate"><rect x="14" y="14" width="20" height="20" fill="none" stroke="'+color+'"/></g>';break;
 case "Transmission":case "merchant":shape='<path d="M5 33Q24 2 43 33" stroke="'+color+'" fill="none" stroke-dasharray="3 4" class="lv-flow"/><circle cx="5" cy="33" r="3" fill="'+color+'"/><circle cx="43" cy="33" r="3" fill="'+color+'"/>';break;
 case "Harmony":case "drum":shape='<path d="M3 24Q9 5 15 24T27 24T39 24T51 24" fill="none" stroke="'+color+'" class="lv-flow" stroke-dasharray="9 3"/><path d="M3 24Q15 37 27 24T51 24" stroke="'+color+'" opacity=".4" fill="none"/>';break;
 case "Innovation":shape='<path d="M24 42V24L9 10M24 24L39 10M24 24V5" stroke="'+color+'" fill="none"/><g class="lv-glow" fill="'+color+'"><circle cx="9" cy="10" r="4"/><circle cx="39" cy="10" r="4"/><circle cx="24" cy="5" r="3"/></g>';break;
 default:shape='<path d="M24 5L41 15V33L24 43 7 33V15Z M7 15L24 25 41 15M24 25V43" stroke="'+color+'" fill="none"/><circle class="lv-glow" cx="24" cy="25" r="5" fill="'+color+'"/>';
 }
 return '<svg class="lv-glyph '+(active?'lv-active':'lv-static')+'" style="--lv-period:'+Math.max(1.4,5-Math.min(rate,9)*.35)+'s" viewBox="0 0 48 48" aria-hidden="true">'+shape+'</svg>'
}
function resources(m){return m.resources.map(x=>'<div class="cell lv-resource"><div class="lv-row">'+glyph(x.name,x.color,x.active,x.rate)+'<div><span class="muted">'+esc(x.name)+'</span><br><strong>'+x.value.toLocaleString()+'</strong> <span class="muted">'+(x.active?'+'+x.rate+'/s':'At capacity')+'</span></div></div>'+spark(x.history,x.color)+'</div>').join("")}
function minds(m){return '<div class="lv-minds">'+m.minds.map(x=>'<div class="lv-mind '+(x.assigned?'lv-assigned':'')+'">'+glyph(x.glyph,x.color,x.active)+'<span>'+esc(x.name)+'</span><small>'+ (x.active?'Assigned · producing':x.assigned?'Assigned · capped':'Unassigned')+'</small></div>').join("")+'</div>'}
function jobCards(m){return m.jobs.map(j=>{const p=j.progress;return '<div class="cell lv-job"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="18" fill="none" stroke="#44566d" stroke-width="3"/><circle cx="24" cy="24" r="18" fill="none" stroke="#e8ba70" stroke-width="3" pathLength="100" stroke-dasharray="'+(p*100).toFixed(2)+' 100" transform="rotate(-90 24 24)"/><path d="M24 9L37 32H11Z" fill="none" stroke="#83b8e5" opacity="'+(.25+p*.75)+'"/><circle cx="24" cy="24" r="'+(2+p*4)+'" fill="#e8ba70"/></svg><div><b>'+esc(j.name)+'</b><div class="muted">'+esc(j.kind)+' · '+j.remaining+'s · '+Math.floor(p*100)+'%</div><progress max="1" value="'+p+'" aria-label="'+esc(j.name)+' progress"></progress></div></div>'}).join("")||'<p class="muted">No queued projects. Passive resources continue accumulating.</p>'}
function genome(m){
 const points={},groups={};for(const n of m.nodes){const k=n.reg+":"+n.valence;(groups[k]||(groups[k]=[])).push(n)}
 let svg='<svg class="lv-genome" viewBox="0 0 320 305" role="img" aria-label="'+esc(m.name)+' knowledge genome: '+m.nodes.length+' of '+m.capacity+' unlocked slots">';
 for(let v=0;v<5;v++){const rr=25+v*24;svg+='<circle cx="160" cy="150" r="'+rr+'" fill="none" stroke="#52647a" opacity=".25" stroke-dasharray="'+(v===4?'3 5':'none')+'"/>'}
 for(let k=0;k<7;k++){const a=k*2*Math.PI/7-Math.PI/2, col=COLORS[k],end=pos(143,a);svg+='<path d="M160 150 L'+xyz(pos(121,a))+'" stroke="'+col+'" opacity=".25"/><text x="'+end[0]+'" y="'+(end[1]+3)+'" fill="'+col+'" font-size="8.7" text-anchor="middle">'+esc(m.cells.find(c=>c.reg===k).name)+'</text>';for(let v=0;v<5;v++){const c=m.cells.find(c=>c.reg===k&&c.valence===v),rr=25+v*24,p=pos(rr,a);if(!c.capacity){svg+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="3" fill="none" stroke="#576476" opacity=".4"/>';continue}for(let i=0;i<c.capacity;i++){const off=(i-(c.capacity-1)/2)*.095,q=pos(rr,a+off);svg+='<circle cx="'+q[0]+'" cy="'+q[1]+'" r="2.1" fill="'+col+'" opacity=".22"/>';const n=(groups[k+":"+v]||[])[i];if(n)points[n.id]=q}}}
 for(const n of m.nodes){const q=points[n.id];if(!q)continue;for(const id of n.parents){const p=points[id];if(p)svg+='<path d="M'+xyz(p)+' Q160 150 '+xyz(q)+'" stroke="'+COLORS[n.reg]+'" stroke-width="'+(n.backfill?1.3:.7)+'" opacity="'+(n.backfill?.8:.32)+'" fill="none" '+(n.backfill?'stroke-dasharray="3 2"':'')+'/>'}}
 for(const n of m.nodes){const p=points[n.id];if(!p)continue;const col=COLORS[n.reg];svg+='<g><title>'+esc(n.name)+' · V'+n.valence+'</title>'+(n.backfill?'<path d="M'+p[0]+' '+(p[1]-4)+'l4 4 -4 4 -4 -4Z" fill="'+(n.kind==="diffused"?"#18202a":col)+'" stroke="'+col+'"/>':n.kind==="diffused"?'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="3.5" stroke="'+col+'" fill="#18202a" stroke-width="1.5"/>':'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="3.2" fill="'+col+'"/>')+'</g>'}
 return svg+'<circle cx="160" cy="150" r="7" fill="#e8ba70"/><text x="160" y="301" text-anchor="middle" fill="#b7c6d8" font-size="10">'+m.nodes.length+' discovered · '+m.capacity+' unlocked</text></svg>'
}
function network(m){
 const P={river:[160,34],nile:[55,125],indus:[265,125]};let svg='<svg class="lv-network" viewBox="0 0 320 165" role="img" aria-label="'+m.routes.length+' knowledge transfers in transit">';
 for(const a of ["river","nile","indus"])for(const b of ["river","nile","indus"])if(a<b)svg+='<path d="M'+xyz(P[a])+' L'+xyz(P[b])+'" stroke="#516278" stroke-dasharray="4 5" fill="none"/>';
 for(const j of m.routes){const a=P[j.from],b=P[j.to];if(!a||!b)continue;const x=a[0]+(b[0]-a[0])*j.progress,y=a[1]+(b[1]-a[1])*j.progress;svg+='<path d="M'+xyz(a)+' L'+xyz([x,y])+'" stroke="#e8ba70" stroke-width="2" opacity=".75"/><circle cx="'+x+'" cy="'+y+'" r="5" fill="#f4d795" stroke="#18202a"><title>'+esc(j.name)+' · '+esc(j.medium)+' · '+j.remaining+'s</title></circle>'}
 for(const r of m.regions){const p=P[r.id];svg+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="12" fill="#263c50" stroke="'+(r.id===m.region?"#e8ba70":"#83b8e5")+'"/><text x="'+p[0]+'" y="'+(p[1]+4)+'" fill="#e8e5dc" text-anchor="middle" font-size="9">'+r.count+'</text><text x="'+p[0]+'" y="'+(p[1]+25)+'" fill="#c7d2df" text-anchor="middle" font-size="10">'+esc(r.name)+'</text>'}
 return svg+'</svg><div class="muted">'+(m.routes.length?m.routes.map(j=>esc(j.name)+' · '+esc(j.from)+' → '+esc(j.to)+' · '+j.remaining+'s').join("<br>"):'No knowledge currently in transit.')+'</div>'
}
function skyline(m){const items=[["circle","Story circle"],["school","Scribal school"],["observatory","Observatory"],["workshop","Workshop"],["exchange","Exchange post"]];return '<div class="lv-skyline">'+items.map(([id,name],i)=>'<div class="lv-institution '+(m.buildings.includes(id)?'built':'')+'"><svg viewBox="0 0 70 54" aria-hidden="true"><path d="'+["M8 45H62M12 45V28L35 13 58 28V45","M10 45V18H60V45M18 23V40M28 23V40M42 23V40M52 23V40","M9 45H61M16 45V35H23V26H47V35H54V45M35 26V10M22 13L48 5","M10 45V22L35 10 60 22V45M25 45V30H45V45","M9 45V20H61V45M18 45V28H52V45M12 20L35 7 58 20"][i]+'" fill="none" stroke="currentColor" stroke-width="2"/></svg><span>'+name+'</span><small>'+(m.buildings.includes(id)?'Built':'Unbuilt')+'</small></div>').join("")+'</div>'}
root.GenesisLiving=Object.freeze({create,progress,duration,resources,minds,jobCards,genome,network,skyline});
})(typeof module!=="undefined"&&module.exports?module.exports:globalThis);