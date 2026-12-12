# C-02 — Long Bench adapter candidate
Status: proposed. Source verified against canonical schema example and audit at 40ad5a11; raw Long Bench HTML and save shape not recovered. This is an executable normalized-input adapter, NOT a verified parser for long_bench_v1. No source data is changed.

Normalization contract: id/name/epithet/class/rarity copied from actual card, five stats and existing pwr copied without recalculation, source art+alt and six text fields copied. Set slug/name/number/total must come from explicit catalog manifest (no guessed order); foil supplied explicitly pending ruling; bleed null pending ruling; owner and owned membership explicit and separate. Empty abilities/lineage/transforms. All four gateway IDs canonical. Duplicate exact records idempotent; conflicts held for review. Actual source key names, PWR calculation, art mapping, class provenance, catalog numbering and collection extraction remain pending source inspection. The test fixture uses synthetic art and canonical Thales numbers; not a production card.

Verification: 16 synthetic unit assertions executed in JS; real Long Bench import and browser persistence not tested.

```js
/* C-02: proposed Long Bench normalized-input adapter. Not adopted.
 * Source contract: foil1-schema-and-store-v1.md at 40ad5a11, sections 1–7.
 * Raw Long Bench source not retrieved: normalize only after inspecting the real code.
 * No default foil, class, ownership, set numbering or PWR inference.
 */
const gateways=["genesis","monster-mash","pantheon-wars","thinker-royale"];
const stats=["rigor","insight","chaos","reach","endurance","pwr"];
const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
const str=x=>typeof x==="string"&&x.trim().length>0;
function adaptLongBench(record, manifest, policy){
  assert(record&&manifest&&policy,"Record, manifest and policy required");
  const r=record,m=manifest,p=policy;
  assert(str(r.id)&&str(r.name)&&str(r.cls),"Stable identity and source class required");
  assert(str(m.set)&&str(m.set_name)&&Number.isInteger(m.number)&&m.number>0&&Number.isInteger(m.total_in_set)&&m.total_in_set>=m.number,"Explicit set manifest required");
  assert(["common","rare","epic","legendary"].includes(r.rarity),"Invalid canonical rarity");
  assert(["none","foil","embossed","gilded"].includes(p.foil),"Explicit foil treatment required");
  assert(p.bleed_in===null||(typeof p.bleed_in==="number"&&Number.isFinite(p.bleed_in)&&p.bleed_in>=0),"Explicit bleed ruling or null required");
  assert(p.owner===null||str(p.owner),"Explicit owner/null required");
  assert(typeof p.owned==="boolean","Explicit collection membership required");
  assert(r.art&&["data-uri","url","path"].includes(r.art.kind)&&str(r.art.src)&&str(r.art.alt),"Source art reference and alt required");
  assert(!r.art.src.includes("..."),"Placeholder art not permitted");
  if(r.art.kind==="data-uri")assert(/^data:image\/[a-z0-9.+-]+;base64,[A-Za-z0-9+/]+={0,2}$/i.test(r.art.src),"Invalid image data URI syntax");
  const attributes={};for(const k of stats){const v=r.stats?.[k];assert(typeof v==="number"&&Number.isFinite(v)&&v>=0&&v<=99,"Missing/out-of-range stat: "+k);attributes[k]=v}
  const text={};for(const k of ["hint","lore","quirk","fact","secret","work"]){const v=r.text?.[k]??null;assert(v===null||typeof v==="string","Invalid text field "+k);text[k]=v}
  const entity={id:r.id,name:r.name,kind:"character",origin_gateway:"pantheon-wars",owner:p.owner,class:r.cls,abilities:[],attributes,lineage:[],transforms:[],usable_in:[...gateways],version:1};
  const card={card_id:"foil1:"+m.set+":"+String(m.number).padStart(3,"0"),entity_id:r.id,set:m.set,set_name:m.set_name,number:m.number,total_in_set:m.total_in_set,name:r.name,epithet:r.epithet??null,cls:r.cls,rarity:r.rarity,foil:p.foil,frame_variant:null,art:{kind:r.art.kind,src:r.art.src,alt:r.art.alt,artist:r.art.artist??null,plate:r.art.plate??null},text,attributes_snapshot:{...attributes},abilities_snapshot:[],operator:null,print:{width_in:2.5,height_in:3.5,cut_guide:true,bleed_in:p.bleed_in},version:1};
  return {entity,card,owned:p.owned};
}
function stageLongBench(store,result){
  assert(store?.version===1,"Unsupported store version");
  const {entity,card,owned}=result;
  assert(card.entity_id===entity.id,"Broken entity reference");
  const oldE=store.entities[entity.id],oldC=store.cards[card.card_id];
  const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  assert(!oldE||eq(oldE,entity),"Entity conflict: review, never overwrite");
  assert(!oldC||eq(oldC,card),"Card conflict: review, never overwrite");
  return {...store,entities:{...store.entities,[entity.id]:oldE??entity},cards:{...store.cards,[card.card_id]:oldC??card},collection:{...store.collection,owned_card_ids:[...new Set([...store.collection.owned_card_ids,...(owned?[card.card_id]:[])])]}};
}
/* Fixture: canonical Thales values from schema §6; art below is synthetic test data, not source art or shippable. */
function testLongBench(){
  const r={id:"thales",name:"Thales",cls:"PHILOSOPHER",epithet:"The First",rarity:"common",stats:{rigor:62,insight:78,chaos:35,reach:62,endurance:55,pwr:62},art:{kind:"path",src:"TEST-ONLY/thales.png",alt:"Synthetic test fixture"},text:{work:"The Measure of the Great Pyramid"}};
  const m={set:"long-bench-greek",set_name:"Long Bench — Greek",number:1,total_in_set:40},p={foil:"none",bleed_in:null,owner:null,owned:true};
  const empty={version:1,entities:{},cards:{},collection:{owned_card_ids:[],packs_opened:0,discoveries:[]},progression:{level:1,seasons:[]},migrations:[],settings:{}};
  let count=0;function check(x,msg){assert(x,msg);count++}function reject(f,msg){let threw=false;try{f()}catch(e){threw=true}check(threw,msg)}
  const v=adaptLongBench(r,m,p),s=stageLongBench(empty,v);
  check(v.card.card_id==="foil1:long-bench-greek:001","ID");check(v.entity.origin_gateway==="pantheon-wars","gateway");check(v.entity.abilities.length===0&&v.card.abilities_snapshot.length===0,"no invented abilities");check(v.card.attributes_snapshot.pwr===62,"PWR");check(v.card.attributes_snapshot.insight===78,"stats");check(v.card.print.bleed_in===null,"bleed");check(v.card.entity_id===v.entity.id,"reference");check(empty.collection.owned_card_ids.length===0,"no mutation");check(stageLongBench(s,v).collection.owned_card_ids.length===1,"idempotent ownership");check(stageLongBench(empty,adaptLongBench(r,m,{...p,owned:false})).collection.owned_card_ids.length===0,"no implicit acquisition");
  reject(()=>adaptLongBench({...r,stats:{...r.stats,pwr:undefined}},m,p),"missing pwr");reject(()=>adaptLongBench({...r,rarity:"mythic"},m,p),"rarity");reject(()=>adaptLongBench(r,m,{...p,foil:undefined}),"foil");reject(()=>adaptLongBench(r,{...m,number:41},p),"number");reject(()=>stageLongBench({...s,version:2},v),"version");reject(()=>stageLongBench(s,adaptLongBench({...r,name:"Other"},m,p)),"conflict");
  return count;
}
```
