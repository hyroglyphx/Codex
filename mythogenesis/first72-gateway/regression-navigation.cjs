"use strict";
function run(N,E){const checks=[],ok=(name,b)=>{if(!b)throw Error(name);checks.push(name)},eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const ids=["play","mg-home","mg-roomhead","mgStatus","mgReference","mgReferenceNav","top","mgRouteTitle","mgCurrentRoom","mgHomeTitle","mgReferenceTitle","mgHomeArt",...Object.keys(N.rooms).map(x=>"mg-"+x),...Object.keys(N.docs),"pillar-genesis"];
const elements=Object.fromEntries(ids.map(id=>[id,{id,hidden:false,dataset:{},attrs:{},textContent:"",setAttribute(k,v){this.attrs[k]=v},removeAttribute(k){delete this.attrs[k]},focus(){},scrollIntoView(){},querySelector(){return null},appendChild(){},closest(){return id==="pillar-genesis"?{id:"pillars"}:null}}]));
const tabs=Object.keys(N.rooms).map(id=>({...elements.play,dataset:{pane:id},attrs:{}})),links=["home","collection","reference"].map(id=>({...elements.play,dataset:{route:id},attrs:{}}));
const handlers={},win={location:{hash:""},history:{pushState(a,b,hash){win.location.hash=hash}},addEventListener(n,f){handlers[n]=f},scrollTo(){}},doc={getElementById:id=>elements[id]||null,querySelectorAll:q=>q==="[data-pane]"?tabs:links,title:""},nav=N.create(doc,win);
const visibleRooms=()=>Object.keys(N.rooms).filter(id=>!elements["mg-"+id].hidden),visibleDocs=()=>Object.keys(N.docs).filter(id=>!elements[id].hidden);
nav.start();ok("fresh hall only",!elements["mg-home"].hidden&&elements.play.hidden===false&&visibleRooms().length===0&&visibleDocs().length===0&&elements.mgStatus.hidden);
for(const id of Object.keys(N.rooms)){ok("enter "+id,nav.enter(id)&&eq(visibleRooms(),[id])&&visibleDocs().length===0&&elements["mg-home"].hidden&&!elements.mgStatus.hidden&&win.location.hash==="#"+id);ok("active tab "+id,tabs.filter(x=>x.attrs["aria-pressed"]==="true").length===1&&tabs.find(x=>x.dataset.pane===id).attrs["aria-pressed"]==="true")}
win.location.hash="#home";handlers.hashchange();ok("return to hall",visibleRooms().length===0&&!elements["mg-home"].hidden);
win.location.hash="#reference";handlers.popstate();ok("reference index separate",!elements.mgReference.hidden&&elements.play.hidden&&visibleDocs().length===0);
for(const id of Object.keys(N.docs)){nav.apply("#"+id);ok("one reference chapter "+id,eq(visibleDocs(),[id])&&elements.play.hidden&&elements.mgReference.hidden)}
nav.apply("#pillar-genesis");ok("legacy anchor resolves parent",eq(visibleDocs(),["pillars"])&&nav.current().anchor==="pillar-genesis");
nav.apply("#mg-forge");ok("legacy room anchor",eq(visibleRooms(),["forge"]));
nav.apply("#unrecognized");ok("invalid route safe hall",!elements["mg-home"].hidden&&visibleRooms().length===0);
nav.apply("#%invalid");ok("malformed URI safe hall",!elements["mg-home"].hidden);
ok("invalid enter rejects",!nav.enter("unknown"));
const s=E.seed(),before=JSON.stringify(s);nav.enter("arena");nav.enter("mash");nav.enter("forge");ok("navigation does not touch engine state",JSON.stringify(s)===before);
const a=E.applyTransform(s,E.idFor("Tesla"),E.idFor("Phoenix"),"amplification");ok("Stormsmith real transform",a.entities.some(x=>x.name==="Immortal Stormsmith"));const mon=E.buildMonster(s,"Professor Thunderpants","Dragon",5,"storm","Goofy");ok("five-headed monster",mon.name==="Professor Thunderpants"&&mon.attributes.heads===5);ok("actual state validates",E.validate(s));const saved=JSON.parse(JSON.stringify(s));nav.enter("collection");nav.enter("quest");ok("progress independent of gateway",E.validate(saved)&&JSON.stringify(s)===JSON.stringify(saved));return {passed:checks.length,checks}}
module.exports={run};