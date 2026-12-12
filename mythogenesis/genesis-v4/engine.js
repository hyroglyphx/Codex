(function(root){"use strict";
const REGS=["Number","Space","Change","Logic","Information","Matter","Music"],RES=["Observation","Insight","Memory","Rigor","Transmission","Harmony","Innovation","Material"],REGIONS=[["river","Mesopotamia"],["nile","Nile Valley"],["indus","Indus region"]];
const MINDS=[["story","Storykeeper","Memory","Insight"],["drum","Drummer","Harmony","Observation"],["survey","Surveyor","Rigor","Observation"],["astro","Astronomer","Observation","Insight"],["scribe","Scribe","Memory","Transmission"],["merchant","Merchant","Material","Transmission"],["architect","Architect","Rigor","Material"],["metal","Metallurgist","Material","Innovation"],["nav","Navigator","Transmission","Observation"],["heal","Healer","Insight","Rigor"],["imhotep","Imhotep","Material","Rigor"],["enheduanna","Enheduanna","Memory","Harmony"]];
const SEEDS=["Number","Point","Motion","Relation","Signal","Matter","Beat"];
// name, register, valence, role, required local inputs, seconds, relationship (game abstraction).
const RECIPES=[
["Counting",0,0,"merchant",["Number","Relation"],15,"Compare discrete quantities."],["Pairing",0,0,"merchant",["Number","Counting"],15,"Group objects in pairs."],["Ratio",0,1,"merchant",["Counting","Pairing"],30,"Compare quantities with a nonzero denominator."],["Scaling",0,1,"merchant",["Ratio","Number"],30,"Change magnitude by a declared factor."],["Residue",0,1,"merchant",["Counting","Periodicity"],30,"Classify integers by remainder."],["Modular Cycle",0,2,"merchant",["Residue","Periodicity"],60,"Repeated residue classes under a fixed modulus."],
["Line",1,0,"survey",["Point","Relation"],15,"Construct a geometric relation."],["Distance",1,0,"survey",["Point","Line"],15,"Measure separation in a metric."],["Plane",1,1,"survey",["Line","Distance"],30,"Explore two-dimensional space."],["Angle",1,1,"architect",["Line","Plane"],30,"Compare directions."],["Area",1,1,"survey",["Plane","Distance"],30,"Measure a bounded region."],["Similarity",1,2,"architect",["Angle","Scaling"],60,"Positive uniform scaling preserves angles and ratios."],
["Cycle",2,0,"astro",["Motion","Relation"],15,"Track a returning state."],["Periodicity",2,0,"astro",["Cycle","Beat"],20,"Repeat after a positive interval."],["Calendar",2,1,"astro",["Cycle","Counting"],35,"Organize observed cycles."],["Orientation",2,1,"nav",["Motion","Angle"],30,"Direction relative to a reference."],["Phase",2,1,"astro",["Periodicity","Angle"],35,"Position within a cycle."],["Synchronization",2,2,"astro",["Phase","Harmony"],60,"Compare periodic alignments."],
["Category",3,0,"heal",["Relation","Matter"],15,"Group by criteria."],["Refrain",3,0,"story",["Relation","Beat"],15,"Repeat a narrative element."],["Symmetry",3,1,"story",["Category","Refrain"],30,"Recognize preserved structure."],["Sequence",3,1,"story",["Counting","Refrain"],30,"Organize elements in order."],["Ring Composition",3,1,"story",["Refrain","Symmetry"],35,"Explore mirrored narrative ordering."],["Recursion",3,2,"story",["Sequence","Ring Composition"],60,"Apply a rule to prior outputs."],
["Mark",4,0,"scribe",["Signal","Relation"],15,"Represent a distinction."],["Glyph",4,0,"scribe",["Mark","Category"],20,"Assign symbolic representation."],["Record",4,1,"scribe",["Glyph","Counting"],30,"Preserve ordered information."],["Message",4,1,"scribe",["Signal","Glyph"],30,"Organize signals for transmission."],["Code",4,1,"scribe",["Message","Record"],35,"Map symbols to representations."],["Encoding System",4,2,"scribe",["Code","Sequence"],60,"Compose repeatable mappings."],
["Mixture",5,0,"metal",["Matter","Relation"],15,"Combine material components."],["Heat",5,0,"metal",["Matter","Motion"],15,"Explore thermal change."],["Material Process",5,1,"metal",["Heat","Mixture"],30,"Organize material transformations."],["Balance",5,1,"metal",["Matter","Ratio"],30,"Compare equilibrium quantities."],["Composition",5,1,"metal",["Mixture","Category"],30,"Classify constituent proportions."],["Craft System",5,2,"metal",["Material Process","Composition"],60,"Organize material procedures."],
["Rhythm",6,0,"drum",["Beat","Relation"],15,"Organize repeating beats."],["Meter",6,0,"drum",["Beat","Counting"],15,"Group beats by count."],["Harmony",6,1,"drum",["Rhythm","Ratio"],30,"Compare frequency relationships."],["Polyrhythm",6,1,"drum",["Meter","Periodicity"],30,"Compare rhythmic cycles."],["Interval",6,1,"drum",["Harmony","Ratio"],35,"Express pitch intervals by frequency ratios."],["Interference",6,2,"drum",["Harmony","Phase"],60,"Explore wave superposition."]];
const BUILD=[["circle","Story circle","Memory",45,0],["school","Scribal school","Memory",60,1],["observatory","Observatory","Observation",60,0],["workshop","Workshop","Material",45,0],["exchange","Exchange post","Transmission",60,0]];
const CAP=3,OFFLINE=28800,MAX=1000000,LIMIT=30000,clone=x=>JSON.parse(JSON.stringify(x)),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),req=(b,m)=>{if(!b)throw Error(m)},find=(s,id)=>s.regions.find(r=>r.id===id),node=(r,n)=>r.nodes.find(x=>x.name===n),rec=n=>RECIPES.find(x=>x[0]===n),mind=id=>MINDS.find(m=>m[0]===id),occ=(r,k,v)=>r.nodes.filter(n=>n.reg===k&&n.valence===v).length;
function seed(){let i=0;return {format:"genesis-ancestral/4",time:0,ordinal:21,regions:REGIONS.map(([id,name],j)=>({id,name,epoch:0,entered:0,resources:Object.fromEntries(RES.map(k=>[k,25])),roles:MINDS.slice(0,10).map(m=>m[0]),assigned:j===0?["story","drum","survey"]:["astro","merchant","metal"],buildings:[],jobs:[],nodes:SEEDS.map((name,k)=>({id:id+":seed:"+k,name,reg:k,valence:0,generation:0,ordinal:++i,parents:[],kind:"seed",medium:"oral",recipe:null,operator:null}))})),links:[],convergence:[],events:[]}}
const rate=(r,k)=>1+r.assigned.filter(id=>mind(id).slice(2).includes(k)).length+r.buildings.filter(id=>BUILD.find(b=>b[0]===id)[2]===k).length*2;
const cost=q=>({Insight:[10,30,80][q[2]],Rigor:[10,10,45][q[2]]}),afford=(r,c)=>Object.entries(c).every(([k,v])=>r.resources[k]>=v);
function spend(r,c){req(afford(r,c),"Insufficient resources");for(const [k,v] of Object.entries(c))r.resources[k]-=v}
const room=(r,k,v)=>occ(r,k,v)+r.jobs.filter(j=>j.reg===k&&j.valence===v).length<CAP;
function eligible(r,q){if(!q||!r.assigned.includes(q[3]))return "Assign the required mind";if(node(r,q[0])||r.jobs.some(j=>j.name===q[0]))return "Already known or queued";if(!q[4].every(n=>node(r,n)))return "Missing local prerequisites";if(!room(r,q[1],q[2]))return "Register full";if(q[2]&&occ(r,q[1],q[2]-1)<2)return "Need two lower-valence concepts";if(!afford(r,cost(q)))return "Need resources";return null}
const candidates=r=>RECIPES.filter(q=>!eligible(r,q));
const epochReady=(s,r)=>!r.epoch&&s.time-r.entered>=1800&&r.nodes.filter(n=>n.kind!=="seed").length>=6&&new Set(r.nodes.filter(n=>n.kind!=="seed").map(n=>n.reg)).size>=4&&r.buildings.length>=2&&!!node(r,"Glyph");

// Each model has a typed conceptual domain, bounded integer parameters and executable checks.
const OPS=[
["ratio","Reduced ratio",0,["merchant"],[["Ratio","Modular Cycle"],["Residue","Scaling"]],[1,1],[24,24],["Numerator","Denominator"]],
["similarity","Complex similarity",1,["architect","imhotep"],[["Angle","Similarity"],["Scaling","Area"]],[-6,-6],[6,6],["Real multiplier","Imaginary multiplier"]],
["phase","Phase orbit",2,["astro","nav"],[["Phase","Synchronization"],["Residue","Periodicity"]],[2,1],[72,72],["Modulus","Step"]],
["mirror","Narrative reflection",3,["story"],[["Ring Composition","Recursion"],["Sequence","Symmetry"]],[2,2],[24,8],["Sequence length","Motif count"]],
["encode","Fixed-width code",4,["scribe","enheduanna"],[["Code","Encoding System"],["Sequence","Counting"]],[2,0],[32,31],["Alphabet size","Symbol index"]],
["mixture","Proportional mixture",5,["metal"],[["Composition","Craft System"],["Ratio","Scaling"]],[1,1],[24,24],["Part A","Part B"]],
["rhythm","Common rhythmic cycle",6,["drum"],[["Polyrhythm","Interference"],["Meter","Periodicity"]],[1,1],[24,24],["First period","Second period"]]
].map(([id,name,reg,roles,inputs,lo,hi,labels])=>({id,name,reg,roles,inputs,lo,hi,labels}));
const gcd=(a,b)=>{while(b){const c=a%b;a=b;b=c}return Math.abs(a)};
function witness(id,a,b){let canonical=[a,b],values,checks;switch(id){
case "ratio":{const d=gcd(a,b),p=a/d,q=b/d;canonical=[p,q];values={numerator:p,denominator:q};checks={crossProduct:a*q===b*p,coprime:gcd(p,q)===1};break}
case "similarity":{const k=a*a+b*b;req(k>0,"Zero multiplier is not conformal");values={matrix:[[a,-b],[b,a]],lengthScaleSquared:k,areaScale:k};checks={orthogonal:a*(-b)+b*a===0,equalSquaredNorm:k===(-b)**2+a*a,nonzero:k>0};break}
case "phase":{req(b<a,"Step must be smaller than modulus");const period=a/gcd(a,b),orbit=Array.from({length:period},(_,i)=>i*b%a);values={modulus:a,step:b,period,orbit};checks={unique:new Set(orbit).size===period,closure:period*b%a===0,minimal:orbit.slice(1).every(x=>x!==0)};break}
case "mirror":{const seq=Array.from({length:a},(_,i)=>i%b),rev=[...seq].reverse();values={sequence:seq,reflected:rev};checks={involution:eq([...rev].reverse(),seq),length:seq.length===rev.length};break}
case "encode":{req(b<a,"Symbol index must be smaller than alphabet");const width=Math.ceil(Math.log2(a)),code=b.toString(2).padStart(width,"0");values={alphabet:a,width,code};checks={roundTrip:parseInt(code,2)===b,width:code.length===width,capacity:2**width>=a};break}
case "mixture":{const d=gcd(a,b),p=a/d,q=b/d;canonical=[p,q];values={parts:[p,q],total:p+q,fractions:[p+"/"+(p+q),q+"/"+(p+q)]};checks={ratio:a*q===b*p,conservation:p*d+q*d===a+b};break}
case "rhythm":{const p=Math.min(a,b),q=Math.max(a,b),l=p*q/gcd(p,q);canonical=[p,q];values={periods:[p,q],alignment:l};checks={divisible:l%p===0&&l%q===0,minimal:Array.from({length:l-1},(_,i)=>i+1).every(i=>i%p!==0||i%q!==0)};break}
default:throw Error("Unknown operator")}return {canonical,values,checks}}
function extraRoom(r,k){const reserve=RECIPES.filter(q=>q[1]===k&&q[2]===2&&!node(r,q[0])&&!r.jobs.some(j=>j.name===q[0])).length;return occ(r,k,2)+r.jobs.filter(j=>j.reg===k&&j.valence===2).length+reserve<CAP}
const SYN_COST={Insight:90,Rigor:60,Innovation:25};
function preview(r,e){try{const o=OPS.find(x=>x.id===e.op);req(o,"Unknown operator");req(o.roles.includes(e.role)&&r.assigned.includes(e.role),"Assign eligible mind");req(Array.isArray(e.parents)&&e.parents.length===2&&e.parents[0]!==e.parents[1],"Two distinct inputs required");const ps=e.parents.map(id=>r.nodes.find(n=>n.id===id));req(ps.every(Boolean),"Inputs must be local");req(ps.every((n,i)=>o.inputs[i].includes(n.name)),"Outside operator domain");req(Array.isArray(e.params)&&e.params.length===2&&e.params.every((v,i)=>Number.isSafeInteger(v)&&v>=o.lo[i]&&v<=o.hi[i]),"Integer parameter bounds");req(occ(r,o.reg,1)>=2,"Need two V1 supports");const w=witness(o.id,...e.params);req(Object.values(w.checks).every(Boolean),"Invariant failure");const name=o.name+" ["+w.canonical.join(":")+"]";req(!node(r,name)&&!r.jobs.some(j=>j.name===name),"Equivalent candidate already known or queued");req(extraRoom(r,o.reg),"Authored reservation or synthesis capacity full");req(r.jobs.length<5,"Queue full");req(afford(r,SYN_COST),"Need 90 Insight, 60 Rigor, 25 Innovation");return {status:"admissible",name,reg:o.reg,valence:2,route:Math.max(...ps.map(n=>n.valence))<2?"outward":"lateral",parents:ps.map(n=>n.id),operator:o.id,role:e.role,params:[...e.params],witness:w,classification:"bounded-example",duration:60}}catch(e){return {status:"held",reason:e.message}}}


// A finite typed composition shell. Source payloads come from checked witnesses.
const MAXV=3,COMP_BOUND=4096,COMP_COST={Insight:150,Rigor:100,Innovation:40};
const COMPS=[
["multiply-ratios","Ratio product",0,["merchant"],["rational","rational"]],
["compose-similarities","Similarity composition",1,["architect","imhotep"],["complex","complex"]],
["join-cycles","Phase alignment",2,["astro","nav"],["period","period"]],
["reverse-code","Decoded reflection",3,["story"],["encoded-sequence","code-model"]],
["encode-sequence","Sequence encoding",4,["scribe","enheduanna"],["sequence","code-model"]],
["blend-mixtures","Equal-total blend",5,["metal"],["mixture","mixture"]],
["join-rhythms","Rhythmic alignment",6,["drum"],["period","period"]]
].map(([id,name,reg,roles,inputs])=>({id,name,reg,roles,inputs}));
function typed(n){
 if(!n)return null;if(n.composition)return clone(n.composition.output);
 const p=n.synthesis;if(!p)return null;const w=p.witness.values,c=p.witness.canonical;
 switch(p.operator){
 case "ratio":return {type:"rational",data:[w.numerator,w.denominator]};
 case "similarity":return {type:"complex",data:[...c]};
 case "phase":return {type:"period",data:w.period};
 case "rhythm":return {type:"period",data:w.alignment};
 case "mirror":return {type:"sequence",data:[...w.reflected]};
 case "encode":return {type:"code-model",data:[w.alphabet,w.width]};
 case "mixture":return {type:"mixture",data:[...w.parts]};
 default:return null;
 }}
const signature=o=>JSON.stringify(o);
function reduced(a,b){const d=gcd(a,b);return [a/d,b/d]}
function bounded(x){return Number.isSafeInteger(x)&&Math.abs(x)<=COMP_BOUND}
function checkedPair(a,b){req(bounded(a)&&bounded(b),"Output exceeds integer bound")}
function composeWitness(id,A,B){
 const a=A.data,b=B.data;let output,checks,detail={};
 switch(id){
 case "multiply-ratios":{const [p,q]=reduced(a[0]*b[0],a[1]*b[1]);checkedPair(p,q);output={type:"rational",data:[p,q]};checks={crossProduct:p*a[1]*b[1]===q*a[0]*b[0],coprime:gcd(p,q)===1};break}
 case "compose-similarities":{const p=a[0]*b[0]-a[1]*b[1],q=a[0]*b[1]+a[1]*b[0];checkedPair(p,q);const k=p*p+q*q,ka=a[0]**2+a[1]**2,kb=b[0]**2+b[1]**2;output={type:"complex",data:[p,q]};checks={nonzero:k>0,scaleProduct:k===ka*kb,orthogonal:p*(-q)+q*p===0};detail={squaredLengthScale:k,areaScale:k};break}
 case "join-cycles":case "join-rhythms":{const l=a/gcd(a,b)*b;req(bounded(l)&&l>0,"Alignment exceeds bound");output={type:"period",data:l};checks={divisibility:l%a===0&&l%b===0,minimal:Array.from({length:l-1},(_,i)=>i+1).every(i=>i%a!==0||i%b!==0)};detail={periods:[a,b]};break}
 case "blend-mixtures":{const sa=a[0]+a[1],sb=b[0]+b[1],p=a[0]*sb+b[0]*sa,q=a[1]*sb+b[1]*sa,v=reduced(p,q);checkedPair(...v);output={type:"mixture",data:v};checks={equalTotalWeights:p+q===2*sa*sb,ratioPreserved:v[0]*q===v[1]*p,positive:v.every(x=>x>0)};detail={weighting:"equal total quantities, not equal raw part counts"};break}
 case "encode-sequence":{const [alphabet,width]=b;req(a.length<=24&&a.every(x=>Number.isInteger(x)&&x>=0&&x<alphabet),"Sequence contains symbols outside alphabet");const bits=a.map(x=>x.toString(2).padStart(width,"0")).join("");const decoded=Array.from({length:a.length},(_,i)=>parseInt(bits.slice(i*width,(i+1)*width),2));output={type:"encoded-sequence",data:{alphabet,width,bits}};checks={roundTrip:eq(a,decoded),bitLength:bits.length===a.length*width,alphabetBound:decoded.every(x=>x<alphabet)};detail={symbols:a.length};break}
 case "reverse-code":{const [alphabet,width]=b;req(a.alphabet===alphabet&&a.width===width,"Encoding model mismatch");req(a.bits.length%width===0&&a.bits.length/width<=24,"Invalid code length");const seq=Array.from({length:a.bits.length/width},(_,i)=>parseInt(a.bits.slice(i*width,(i+1)*width),2));req(seq.every(x=>x<alphabet),"Invalid alphabet symbol");const rev=[...seq].reverse();output={type:"sequence",data:rev};checks={involution:eq([...rev].reverse(),seq),sourceRoundTrip:seq.map(x=>x.toString(2).padStart(width,"0")).join("")===a.bits};break}
 default:throw Error("Unknown composition");
 }return {output,checks,detail}}
function queuedType(j){return j.candidate?j.candidate.output||typed({synthesis:j.candidate}):j.typedPayload||null}
function hasTyped(r,reg,p){const sig=signature(p);return r.nodes.some(n=>n.reg===reg&&typed(n)&&signature(typed(n))===sig)||r.jobs.some(j=>j.reg===reg&&queuedType(j)&&signature(queuedType(j))===sig)}
function compPreview(r,e){try{
 const o=COMPS.find(x=>x.id===e.op);req(o,"Unknown composition");req(o.roles.includes(e.role)&&r.assigned.includes(e.role),"Assign eligible mind");req(Array.isArray(e.parents)&&e.parents.length===2&&e.parents[0]!==e.parents[1],"Two distinct local inputs required");const ps=e.parents.map(id=>r.nodes.find(n=>n.id===id));req(ps.every(Boolean),"Inputs must be local");const ins=ps.map(typed);req(ins.every((x,i)=>x&&o.inputs[i]===x.type),"Incompatible typed payload");
 req(occ(r,o.reg,2)>=2,"Need two V2 supports in target register");req(room(r,o.reg,3),"V3 composition cell full");req(r.jobs.length<5,"Queue full");req(afford(r,COMP_COST),"Need 150 Insight, 100 Rigor, 40 Innovation");
 const w=composeWitness(o.id,...ins);req(Object.values(w.checks).every(Boolean),"Invariant failure");req(!hasTyped(r,o.reg,w.output),"Equivalent typed result already present or queued in register");
 const name=REGS[o.reg]+": "+w.output.type+" "+JSON.stringify(w.output.data);
 req(!node(r,name)&&!r.jobs.some(j=>j.name===name),"Result already present or queued");
 return {status:"admissible",name,reg:o.reg,valence:3,route:Math.max(...ps.map(n=>n.valence))<3?"outward":"lateral",parents:ps.map(n=>n.id),operator:o.id,role:e.role,inputs:ins,output:w.output,checks:w.checks,detail:w.detail,classification:"composed-example",duration:90};
 }catch(e){return {status:"held",reason:e.message}}}

function localAncestry(r,n){return n.kind!=="diffused"&&n.parents.every(id=>{const p=r.nodes.find(x=>x.id===id);return !!p&&localAncestry(r,p)})}
function complete(s,r,j){if(j.kind==="build"){r.buildings.push(j.building);return}
 let n;if(j.kind==="compose"){const p=j.candidate,parents=p.parents.map(id=>r.nodes.find(n=>n.id===id));n={id:r.id+":d:"+ ++s.ordinal,name:p.name,reg:p.reg,valence:3,generation:1+Math.max(...parents.map(n=>n.generation)),ordinal:s.ordinal,parents:p.parents,kind:"composed-synthesis",medium:"oral",recipe:null,operator:p.operator,composition:clone(p)};r.nodes.push(n);return}if(j.kind==="synthesis"){const p=j.candidate,parents=p.parents.map(id=>r.nodes.find(n=>n.id===id));n={id:r.id+":d:"+ ++s.ordinal,name:p.name,reg:p.reg,valence:2,generation:1+Math.max(...parents.map(n=>n.generation)),ordinal:s.ordinal,parents:p.parents,kind:"bounded-synthesis",medium:"oral",recipe:null,operator:p.operator,synthesis:clone(p)};r.nodes.push(n);return}if(j.kind==="research"){const q=rec(j.name),parents=q[4].map(p=>node(r,p));n={id:r.id+":d:"+ ++s.ordinal,name:q[0],reg:q[1],valence:q[2],generation:1+Math.max(...parents.map(n=>n.generation)),ordinal:s.ordinal,parents:parents.map(n=>n.id),kind:"local-recipe",medium:"oral",recipe:q[0],operator:q[3]};r.nodes.push(n);
 for(const o of s.regions.filter(x=>x!==r)){const p=node(o,n.name);if(p?.kind==="local-recipe"&&p.recipe===n.recipe&&localAncestry(r,n)&&localAncestry(o,p)&&!s.convergence.some(e=>e.recipe===n.recipe&&e.regions.includes(r.id)&&e.regions.includes(o.id))){s.convergence.push({type:"independent-convergence",recipe:n.recipe,regions:[r.id,o.id].sort(),nodes:[n.id,p.id],at:s.time});for(const a of [r,o])a.resources.Innovation=Math.min(MAX,a.resources.Innovation+25)}}}
 else{const p=find(s,j.from).nodes.find(n=>n.id===j.source);n={id:r.id+":d:"+ ++s.ordinal,name:p.name,reg:p.reg,valence:p.valence,generation:p.generation+1,ordinal:s.ordinal,parents:[p.id],kind:"diffused",medium:j.medium,recipe:p.recipe,operator:null};if(p.synthesis)n.synthesis=clone(p.synthesis);if(p.composition)n.composition=clone(p.composition);r.nodes.push(n);s.links.push({type:"diffusion",from:p.id,to:n.id,depart:j.depart,arrive:s.time,medium:j.medium})}}
function advance(s,dt){req(Number.isSafeInteger(dt)&&dt>=0&&dt<=OFFLINE,"Elapsed time outside bound");const end=s.time+dt;while(s.time<end){let next=end;for(const r of s.regions)for(const j of r.jobs)next=Math.min(next,j.due);req(next>s.time,"Invalid job time");for(const r of s.regions)for(const k of RES)r.resources[k]=Math.min(MAX,r.resources[k]+rate(r,k)*(next-s.time));s.time=next;for(const r of s.regions){const done=r.jobs.filter(j=>j.due===next);r.jobs=r.jobs.filter(j=>j.due!==next);for(const j of done)complete(s,r,j)}}}
function apply(s,e){const r=e.region?find(s,e.region):null;if(e.region)req(r,"Unknown region");switch(e.type){
case "tick":advance(s,e.seconds);break;
case "assign":req(r&&r.roles.includes(e.role)&&typeof e.active==="boolean","Invalid assignment");if(e.active&&!r.assigned.includes(e.role)){req(r.assigned.length<3+r.buildings.length,"Assignment capacity reached");r.assigned.push(e.role)}else if(!e.active)r.assigned=r.assigned.filter(x=>x!==e.role);break;
case "research":{const q=rec(e.name);req(r&&r.jobs.length<5,"Queue full");const err=eligible(r,q);req(!err,err);spend(r,cost(q));r.jobs.push({kind:"research",name:q[0],reg:q[1],valence:q[2],due:s.time+q[5]});break}
case "compose":{req(r,"Unknown region");const p=compPreview(r,e);req(p.status==="admissible",p.reason);spend(r,COMP_COST);r.jobs.push({kind:"compose",name:p.name,reg:p.reg,valence:3,candidate:p,due:s.time+p.duration});break}
case "synthesis":{req(r,"Unknown region");const p=preview(r,e);req(p.status==="admissible",p.reason);spend(r,SYN_COST);r.jobs.push({kind:"synthesis",name:p.name,reg:p.reg,valence:2,candidate:p,due:s.time+p.duration});break}
case "build":{const b=BUILD.find(x=>x[0]===e.building);req(r&&b&&r.epoch>=b[4]&&!r.buildings.includes(b[0])&&!r.jobs.some(j=>j.building===b[0])&&r.jobs.length<5,"Unavailable building");spend(r,{Material:35,Insight:15});r.jobs.push({kind:"build",name:b[1],building:b[0],due:s.time+b[3]});break}
case "send":{const d=find(s,e.to),p=r?.nodes.find(n=>n.id===e.node);req(r&&d&&r!==d&&p&&["oral","song","glyph"].includes(e.medium)&&d.jobs.length<5,"Invalid transfer");req(e.medium!=="song"||node(r,"Rhythm"),"Discover Rhythm first");req(e.medium!=="glyph"||node(r,"Glyph"),"Discover Glyph first");req(!node(d,p.name)&&!d.jobs.some(j=>j.name===p.name)&&room(d,p.reg,p.valence),"Destination already knows or cannot hold it");if(p.synthesis)req(extraRoom(d,p.reg),"Destination synthesis capacity reserved");if(p.composition)req(!hasTyped(d,p.reg,typed(p)),"Destination equivalent result");req(!p.valence||occ(d,p.reg,p.valence-1)>=2,"Destination needs lower-valence support");spend(r,{Transmission:25,Memory:10});const delay=60+30*Math.abs(REGIONS.findIndex(x=>x[0]===r.id)-REGIONS.findIndex(x=>x[0]===d.id))+(e.medium==="oral"?30:e.medium==="glyph"?10:0)-(r.buildings.includes("exchange")?20:0);d.jobs.push({kind:"send",name:p.name,reg:p.reg,valence:p.valence,source:p.id,from:r.id,medium:e.medium,depart:s.time,due:s.time+delay,typedPayload:typed(p)});break}
case "epoch":req(r&&epochReady(s,r),"Epoch prerequisites not met");r.epoch=1;r.entered=s.time;if(r.id==="nile")r.roles.push("imhotep");if(r.id==="river")r.roles.push("enheduanna");break;
default:throw Error("Unknown action")}}
function act(s,e){req(s.events.length<LIMIT,"Event log limit; export archive");const t=clone(s);apply(t,e);const last=t.events.at(-1);if(e.type==="tick"&&last?.type==="tick"&&last.seconds+e.seconds<=OFFLINE)last.seconds+=e.seconds;else t.events.push(clone(e));return t}
function validate(s){req(s?.format==="genesis-ancestral/4"&&Array.isArray(s.events)&&s.events.length<=LIMIT,"Invalid save");const t=seed();for(const e of s.events){apply(t,e);t.events.push(clone(e))}req(eq(t,s),"Save differs from deterministic replay");return true}
root.GenesisAncestral=Object.freeze({seed,act,validate,rate,candidates,epochReady,REGS,RES,MINDS,RECIPES,BUILD,REGIONS,OFFLINE,CAP,MAX,OPS,preview,COMPS,typed,compPreview,MAXV,COMP_BOUND});
})(typeof module!=="undefined"&&module.exports?module.exports:globalThis);