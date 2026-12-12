"use strict";
function run(G,L,P,C,S,E,V){const checks=[],ok=(n,v)=>{if(!v)throw Error(n);checks.push(n)},eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),seed=G.seed(),r=seed.regions[0],before=JSON.stringify(seed),l=L.create(G);l.capture(seed);let m=l.model(seed,"river");
for(const x of m.resources){const h=V.resourceGauge(x,G.MAX,23);ok(x.name+" gauge raw value, max and rate",h.includes('data-value="'+x.value+'"')&&h.includes('data-max="'+G.MAX+'"')&&h.includes('data-rate="'+x.rate+'"')&&h.includes(x.name));}
let next=G.act(seed,{type:"tick",seconds:100});l.capture(next);const n=l.model(next,"river");ok("all gauges advance with actual balances",n.resources.every((x,i)=>x.value>m.resources[i].value&&V.resourceGauge(x,G.MAX,23)!==V.resourceGauge(m.resources[i],G.MAX,23)));
ok("rate needle changes direction",V.ring(25,G.MAX,"Observation",V.COLORS.live,1,23)!==V.ring(25,G.MAX,"Observation",V.COLORS.live,3,23));
const oc=V.occupancy(G,r);ok("occupancy exactly 112 including 105 unoccupied",oc.cap===112&&oc.used===7&&oc.items.at(-1).value===105&&oc.items.reduce((a,b)=>a+b.value,0)===112);
ok("regional pie numeric labels",V.pie(oc.items,112,"Region").includes("Unoccupied / locked")&&V.pie(oc.items,112,"Region").includes("105"));
const e=V.epoch(P,seed,r);ok("fresh epoch met checklist exact",e.met===P.epoch(seed,r).filter(x=>x.met).length&&e.total===5&&e.ordinal===21);
const ready=S.make(G,"inscription"),ep=V.epoch(P,ready,ready.regions[0]);ok("ready epoch all five met",ep.met===5&&ep.ordinal===28);
const phase=E.create(G,C),rich=G.act(seed,{type:"tick",seconds:600});phase.advance(rich,20,{river:{...C.defaults(),enabled:true}},{river:true});const model=phase.model("river"),a=model.latest,c=model.composite;
ok("phase samples actual four weights",c.n===4&&eq(c.weights,E.weights(4)));
const p=V.pie(c.weights.map((value,i)=>({name:"Phase "+i,value})),1,"Weights");ok("weight pie retains exact raw fractions",c.weights.every(w=>p.includes('data-value="'+w+'"')));
ok("domain hue changes with angle and radial brightness",V.phaseColor(0,.5)!==V.phaseColor(Math.PI*2/3,.5)&&V.phaseColor(0,.5)!==V.phaseColor(0,1));
ok("domain anchor colors at radius one",V.phaseColor(0,1).toUpperCase()===V.COLORS.live&&V.phaseColor(2*Math.PI/3,1).toUpperCase()===V.COLORS.cold&&V.phaseColor(4*Math.PI/3,1).toUpperCase()===V.COLORS.deep);
ok("seven phase dials have actual register labels",G.REGS.every(x=>V.phasePlanes(G.REGS,a).includes(x)));
const synthetic={...a,angles:a.angles.map((x,i)=>i===0?{status:"moving",theta:0}:{status:"stationary",theta:0})},moved={...synthetic,angles:synthetic.angles.map((x,i)=>i===0?{status:"moving",theta:Math.PI/2}:x)};
ok("phase needle moves when angle changes",V.phasePlanes(G.REGS,synthetic)!==V.phasePlanes(G.REGS,moved));ok("unknown phase never displays fabricated needle",!V.phasePlanes(G.REGS,null).includes("<line"));
const front=S.make(G,"frontier"),rr=front.regions[0],mass=rr.nodes.filter(n=>n.reg===0).reduce((s,n)=>s+n.valence+1,0),b=E.boundary(G,rr,0,mass),fg=V.frontier("Number",b);ok("frontier slices match readiness",b.B.every(v=>fg.includes('data-value="'+v+'"'))&&fg.includes("0.0000")&&fg.includes("Engine ready"));
ok("radar actual mean and signed real support",G.REGS.every((name,k)=>{const u=E.zero();u[k*2]=1;return V.radar(E,G,c).includes(name)&&V.radar(E,G,c).includes(c.mean[k*2].toFixed(4))&&V.radar(E,G,c).includes((-E.support(c,E.scale(u,-1))).toFixed(4))&&V.radar(E,G,c).includes(E.support(c,u).toFixed(4))}));
ok("no composite fabricated",V.radar(E,G,null).includes("Awaiting actual snapshots"));
const st=S.make(G,"synthesis"),sr=st.regions[0],lab={op:"ratio",role:"merchant",a:sr.nodes.find(n=>n.name==="Ratio").id,b:sr.nodes.find(n=>n.name==="Scaling").id,params:[3,8]},snap=JSON.stringify(st),s=V.suggest(G,sr,lab);ok("valid suggestion preserves values and state",eq(s.params,[3,8])&&JSON.stringify(st)===snap);
const held=V.suggest(G,r,{op:"ratio",role:"",a:"",b:"",params:[2,3]});ok("held suggestion states engine reason",held.reason.includes("Held:")&&held.reason.includes("Assign eligible mind"));
ok("all manual selects and numbers inventoried",V.selectIds.length===20&&V.numberIds.length===4&&new Set([...V.selectIds,...V.numberIds]).size===24);
ok("palette constants exact",V.COLORS.border==="#FF0800"&&V.COLORS.gold==="#E5BD76");
ok("read only original seed",JSON.stringify(seed)===before);
return {passed:checks.length,checks}}
module.exports={run};if(require.main===module)console.log(JSON.stringify(run(require("../genesis-v5/engine.js").GenesisAncestral,require("../genesis-v6/living.js").GenesisLiving,require("../genesis-v7/pacing.js").GenesisPacing,require("../genesis-v9/council.js").GenesisCouncil,require("../genesis-v9/scenarios.js").GenesisScenarios,require("../genesis-v10/geometry.js").GenesisGeometry,require("./visual.js").GenesisVisual),null,2));