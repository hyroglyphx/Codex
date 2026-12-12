/* Validated scenarios: construct every state through public engine actions. */
(function(root){"use strict";
const LIST=[["genesis","Fresh Genesis"],["synthesis","Synthesis ready"],["recursion","Recursion ready — two V2 ratios"],["return","Foundational return ready"],["frontier","Number frontier ready"],["inscription","Inscription gate ready"]];
function make(G,id){if(!LIST.some(x=>x[0]===id))throw Error("Unknown scenario");let s=G.seed();const r=()=>s.regions[0],act=e=>{s=G.act(s,e)},tick=n=>act({type:"tick",seconds:n}),role=id=>{if(!r().assigned.includes(id)){if(r().assigned.length>=3+r().buildings.length)act({type:"assign",region:"river",role:r().assigned[0],active:false});act({type:"assign",region:"river",role:id,active:true})}},node=n=>r().nodes.find(x=>x.name===n);
 const research=n=>{if(node(n))return;const q=G.RECIPES.find(q=>q[0]===n);q[4].forEach(researchIfNeeded);role(q[3]);act({type:"research",region:"river",name:n});tick(q[5])};
 const researchIfNeeded=n=>{if(!node(n))research(n)};
 const build=id=>{act({type:"build",region:"river",building:id});tick(G.BUILD.find(b=>b[0]===id)[3])};
 const synth=(a,b)=>{role("merchant");act({type:"synthesis",region:"river",op:"ratio",role:"merchant",parents:[node("Ratio").id,node("Scaling").id],params:[a,b]});tick(60);return node("Reduced ratio ["+a+":"+b+"]")};
 const compose=(a,b)=>{act({type:"compose",region:"river",op:"multiply-ratios",role:"merchant",parents:[a.id,b.id],valence:3});tick(90)};
 if(id!=="genesis"){
 tick(1200);
 if(id==="inscription"){build("circle");build("workshop");for(const n of ["Counting","Line","Cycle","Rhythm","Category","Glyph"])research(n);if(s.time<1800)tick(1800-s.time);if(!G.epochReady(s,r()))throw Error("Epoch fixture not ready")}
 else{research("Ratio");research("Scaling");if(id!=="synthesis"){const a=synth(2,7);if(id!=="return"){const b=synth(3,5);if(id==="frontier"){build("circle");build("workshop");act({type:"return",region:"river",op:"reciprocal",role:"merchant",parent:a.id});tick(45);const back=r().nodes.find(n=>n.backfill);compose(a,b);compose(a,back);if(G.expandPreview(r(),0).status!=="admissible")throw Error("Frontier fixture not ready")}}}}
 }
 G.validate(s);return s;
}
root.GenesisScenarios=Object.freeze({LIST,make});
})(typeof module!=="undefined"&&module.exports?module.exports:globalThis);