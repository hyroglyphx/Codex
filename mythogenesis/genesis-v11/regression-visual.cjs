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

const prior=globalThis.Event;
const emitted=[],maps={};
class El{
constructor(id,value,options=[]){this.id=id;this.value=value;this.options=options.map(([value,textContent])=>({value,textContent}));this.dataset={};this.nextElementSibling=null;this.html="";this.listeners={};this.hidden=false;this.attrs={}}
insertAdjacentElement(_,box){this.nextElementSibling=box}
setAttribute(k,v){this.attrs[k]=v}
addEventListener(k,fn){this.listeners[k]=fn}
dispatchEvent(e){emitted.push({id:this.id,value:this.value,type:e.type})}
querySelector(){return null}
get innerHTML(){return this.html}
set innerHTML(x){this.html=x}
}
const doc={createElement:()=>new El("", "")},host={ownerDocument:doc,querySelector:q=>maps[q.slice(1)]||null};
maps.g2op=new El("g2op","ratio",[["ratio","Reduced ratio"],["phase","Modular phase"]]);maps.g2param0=new El("g2param0","2");maps.g2param1=new El("g2param1","3");maps.g2reserveI=new El("g2reserveI","60");
try{
 if(!globalThis.Event)globalThis.Event=class{constructor(type){this.type=type}};
 V.syncControls(host,G,sr,lab);
 ok("manual selects and numeric controls hidden only after button adapter created",Object.values(maps).every(x=>x.hidden&&x.tabIndex===-1&&x.nextElementSibling&&x.nextElementSibling.innerHTML.includes('data-v11-value')));
 const press=(el,value)=>el.nextElementSibling.listeners.click({target:{closest:()=>({dataset:{v11Value:value},disabled:false})},preventDefault(){}});
 press(maps.g2param1,"8");ok("preset changes only underlying value and emits change",maps.g2param1.value==="8"&&emitted.at(-1).id==="g2param1"&&emitted.at(-1).type==="change"&&JSON.stringify(st)===snap);
 press(maps.g2param1,"delta:1");ok("increment steps update exact displayed value",maps.g2param1.value==="9"&&maps.g2param1.nextElementSibling.innerHTML.includes(">9</div>"));
 maps.g2param1.value="24";V.syncControls(host,G,sr,lab);press(maps.g2param1,"delta:5");ok("bounded parameter clamp at upper bound",maps.g2param1.value==="24");
 press(maps.g2reserveI,"250");press(maps.g2reserveI,"delta:-1");ok("reserve presets preserve exact integer choice without policy mutation",maps.g2reserveI.value==="249"&&JSON.stringify(st)===snap);
 press(maps.g2op,"phase");ok("operator choice uses ordinary change event, not engine action",maps.g2op.value==="phase"&&emitted.at(-1).type==="change"&&JSON.stringify(st)===snap);
 const wrapper=maps.g2op.nextElementSibling;V.syncControls(host,G,sr,lab);ok("repeated render retains control wrapper identity",maps.g2op.nextElementSibling===wrapper);
}finally{if(prior===undefined)delete globalThis.Event;else globalThis.Event=prior}
const lum=h=>[.2126,.7152,.0722].reduce((s,w,i)=>{const x=parseInt(h.slice(1+i*2,3+i*2),16)/255;return s+w*(x<=.04045?x/12.92:((x+.055)/1.055)**2.4)},0);
ok("light labels against slate exceed 4.5 contrast",(lum("#EEF2F7")+.05)/(lum("#202E3C")+.05)>4.5);
ok("lifted maroon outline against slate exceeds 3 contrast",(lum(V.COLORS.deepOutline)+.05)/(lum("#202E3C")+.05)>3);
return {passed:checks.length,checks}}
module.exports={run};if(require.main===module)console.log(JSON.stringify(run(require("../genesis-v5/engine.js").GenesisAncestral,require("../genesis-v6/living.js").GenesisLiving,require("../genesis-v7/pacing.js").GenesisPacing,require("../genesis-v9/council.js").GenesisCouncil,require("../genesis-v9/scenarios.js").GenesisScenarios,require("../genesis-v10/geometry.js").GenesisGeometry,require("./visual.js").GenesisVisual),null,2));