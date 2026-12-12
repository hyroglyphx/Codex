/* UIE Phase I — Mythogenesis review adapters; no canonical issuance.
 * Foil1 v1 §§9–10 at e703327. Raw Long Bench import remains held.
 */
(function(root){"use strict";
const GAME="mythogenesis.first72",DOC="foil1.document-example",REVIEW="uie.review";
const gameKeys=["power","resilience","cunning","wonder","affinity"],benchKeys=["rigor","insight","chaos","reach","endurance","pwr"];
const gameRarities=["common","uncommon","rare","epic","legendary","mythic"],canonicalRarities=["common","rare","epic","legendary"];
const obj=x=>x!==null&&typeof x==="object"&&!Array.isArray(x),str=x=>typeof x==="string"&&x.length>0;
const exactStats=(s,ks,lo,hi)=>obj(s)&&Object.keys(s).length===ks.length&&ks.every(k=>Number.isInteger(s[k])&&s[k]>=lo&&s[k]<=hi);
const type=(domain,kind)=>({domain,kind,version:1});
function install(UIE,k){
 const {same,clone,key}=UIE,src=(d,f)=>k.registerType({...d,role:"source"},f),derived=(d,f)=>k.registerType({...d,role:"derived"},f);
 src(type(GAME,"entity"),(p,r)=>obj(p)&&obj(p.record)&&p.record.id===r.id&&str(p.record.name)&&Array.isArray(p.record.abilities)&&typeof p.owned_entity==="boolean"&&Array.isArray(p.record.lineage)&&Array.isArray(p.record.transforms));
 src(type(GAME,"card"),(p,r)=>obj(p)&&p.card_id===r.id&&str(p.entity_id)&&p.schema==="foil1/1.0"&&exactStats(p.stats,gameKeys,1,10)&&gameRarities.includes(p.rarity)&&Array.isArray(p.abilities));
 src(type(DOC,"card"),(p,r)=>obj(p)&&p.card_id===r.id&&p.version===1&&canonicalRarities.includes(p.rarity)&&exactStats(p.attributes_snapshot,benchKeys,0,99)&&Array.isArray(p.abilities_snapshot));
 const held=p=>obj(p)&&p.canonical===null&&p.canonical_status==="held"&&Array.isArray(p.holds)&&p.holds.length>0&&p.holds.every(str);
 derived(type(REVIEW,"game-extension"),p=>held(p)&&p.extension_status==="candidate-unbound"&&p.extension_target==="settings.mythogenesis_first72"&&obj(p.extension)&&p.extension.version===1&&p.extension.entity_ref===null&&p.extension.card_ref===null&&exactStats(p.extension.game_stats,gameKeys,1,10)&&gameRarities.includes(p.extension.game_rarity));
 derived(type(REVIEW,"canonical-source-review"),p=>held(p)&&p.source_status==="document-example-only"&&exactStats(p.documented_stats,benchKeys,0,99)&&Array.isArray(p.documented_abilities)&&p.source_art_status==="placeholder");
 k.registerAdapter({id:"first72.stage-extension",version:1,purpose:"Preserve native game data; hold canonical projection",inputs:[type(GAME,"entity"),type(GAME,"card")],output:type(REVIEW,"game-extension")},([en,ca])=>{
  const e=en.payload.record,c=ca.payload;if(c.entity_id!==e.id||e.card_id!==c.card_id)throw Error("Entity/card association mismatch");
  return {canonical:null,canonical_status:"held",extension_status:"candidate-unbound",extension_target:"settings.mythogenesis_first72",extension:{version:1,entity_ref:null,card_ref:null,source_entity_id:e.id,source_card_id:c.card_id,game_stats:clone(c.stats),game_rarity:c.rarity,game_metadata:clone(e.attributes),game_abilities:clone(c.abilities),game_frame:clone(c.frame),game_finish:clone(c.finish),game_edition:clone(c.edition),game_tradable:c.tradable,source_owned_entity:en.payload.owned_entity},holds:["approved identity/collision manifest missing","approved card/set manifest missing","authored canonical stats and rarity missing","actual art, canonical text and treatment missing","ownership and collection membership not approved",...(str(e.class)?[]:["authored class missing"])]};
 },([en,ca],p)=>{
  const e=en.payload.record,c=ca.payload,x=p.extension;
  const allowed=["version","entity_ref","card_ref","source_entity_id","source_card_id","game_stats","game_rarity","game_metadata","game_abilities","game_frame","game_finish","game_edition","game_tradable","source_owned_entity"];
  return held(p)&&Object.keys(x).length===allowed.length&&Object.keys(x).every(q=>allowed.includes(q))&&x.source_entity_id===e.id&&x.source_card_id===c.card_id&&same(x.game_stats,c.stats)&&x.game_rarity===c.rarity&&same(x.game_metadata,e.attributes)&&same(x.game_abilities,c.abilities)&&same(x.game_frame,c.frame)&&same(x.game_finish,c.finish)&&same(x.game_edition,c.edition)&&x.game_tradable===c.tradable&&x.source_owned_entity===en.payload.owned_entity&&x.entity_ref===null&&x.card_ref===null;
 });
 k.registerAdapter({id:"foil1.review-document-example",version:1,purpose:"Preserve documented canonical values without claiming raw Long Bench import",inputs:[type(DOC,"card")],output:type(REVIEW,"canonical-source-review")},([n])=>{
  const c=n.payload;if(!c.art?.src?.includes("..."))throw Error("Expected documented art placeholder");
  return {canonical:null,canonical_status:"held",source_status:"document-example-only",source_art_status:"placeholder",documented_entity_id:c.entity_id,documented_card_id:c.card_id,documented_stats:clone(c.attributes_snapshot),documented_rarity:c.rarity,documented_abilities:clone(c.abilities_snapshot),holds:["raw Long Bench card/save not inspected","actual art absent","identity collision and collection manifests not approved","foil treatment ruling remains open"]};
 },([n],p)=>held(p)&&same(n.payload.attributes_snapshot,p.documented_stats)&&same(n.payload.abilities_snapshot,p.documented_abilities)&&n.payload.rarity===p.documented_rarity&&p.source_status==="document-example-only"&&p.source_art_status==="placeholder");
 k.registerGraphGuard("first72.source-relationships",g=>{
  const lookup=new Map(g.nodes.map(n=>[key(n.ref),n]));
  for(const n of g.nodes.filter(n=>n.ref.domain===GAME)){
   const edges=g.edges.filter(e=>key(e.from)===key(n.ref));
   if(n.ref.kind==="card"){
    const rep=edges.filter(e=>e.kind==="representation-of");if(rep.length!==1)return false;
    const dest=lookup.get(key(rep[0].to));if(dest.ref.domain!==GAME||dest.ref.kind!=="entity"||dest.ref.id!==n.payload.entity_id||dest.payload.record.card_id!==n.ref.id)return false;
   }else{
    const ls=edges.filter(e=>e.kind==="derived-from"),local=n.payload.record.lineage;
    if(ls.length!==local.length)return false;
    for(const l of ls){
     const p=lookup.get(key(l.to)),ev=l.evidence;
     if(p.ref.domain!==GAME||p.ref.kind!=="entity"||ev.child!==n.ref.id||ev.parent!==p.ref.id||!local.some(q=>q.parent===ev.parent&&q.operator===ev.operator&&q.via_gateway===ev.via_gateway))return false;
    }
   }
  }
  return true;
 });
}
function first72Batch(UIE,store,ids,provenance){
 const {ref,clone}=UIE,nodes=[],edges=[],selected=new Set(ids);
 if(selected.size!==ids.length)throw Error("Duplicate selected source ID");
 for(const id of ids){
  const e=store.entities[id],c=store.cards[e?.card_id];if(!e||!c||c.entity_id!==id)throw Error("Unknown/mismatched native record");
  const er=ref(GAME,"entity",id),cr=ref(GAME,"card",c.card_id);
  nodes.push({ref:er,payload:{record:clone(e),owned_entity:store.inventory.player.includes(id)},provenance:clone(provenance)},{ref:cr,payload:clone(c),provenance:clone(provenance)});
  edges.push({kind:"representation-of",from:cr,to:er});
 }
 for(const edge of store.lineage){if(selected.has(edge.child)){if(!selected.has(edge.parent))throw Error("Missing lineage parent in source batch");edges.push({kind:"derived-from",from:ref(GAME,"entity",edge.child),to:ref(GAME,"entity",edge.parent),evidence:clone(edge)})}}
 return {nodes,edges};
}
root.UIEMythogenesis=Object.freeze({install,first72Batch,GAME,DOC,REVIEW});
})(typeof module!=="undefined"&&module.exports?module.exports:globalThis);
