/* Interface execution smoke in a deliberately limited in-memory DOM.
 * Not a browser, CSS, accessibility, download or visual-console test. */
"use strict";
function run(H,modules){const checks=[],errors=[],messages=[],els=new Map(),listeners={},doc={activeElement:null},store=new Map();let clock=0,poll=null;
const check=(n,v)=>{if(!v)throw Error(n);checks.push(n)};
class El{
 constructor(id=""){this.id=id;this.dataset={};this.children=[];this.attrs={};this.listeners={};this.ownerDocument=doc;this.value="";this.checked=false;this.hidden=false;this.disabled=false;this.textContent="";this.classList={toggle(){}};this._html=""}
 set innerHTML(v){this._html=String(v);for(const m of this._html.matchAll(/\bid="(g2[^"]+)"/g))if(!els.has(m[1]))els.set(m[1],new El(m[1]));}
 get innerHTML(){return this._html}
 querySelector(q){return q.startsWith("#")?els.get(q.slice(1))||null:null}
 querySelectorAll(){return []}
 addEventListener(n,f){this.listeners[n]=f}
 setAttribute(k,v){this.attrs[k]=v}
 replaceChildren(){this.children=[]}
 append(x){this.children.push(x)}
 insertAdjacentHTML(){}
 select(){}
}
const html=H.split('<script id="genesis-engine">')[0];for(const m of html.matchAll(/\bid="([^"]+)"/g)){if(els.has(m[1]))throw Error("Duplicate static ID "+m[1]);els.set(m[1],new El(m[1]))}
const root=els.get("genesis2");doc.getElementById=id=>els.get(id)||null;doc.createElement=()=>new El();
const win={addEventListener:(n,f)=>listeners[n]=f};
const con={log:(...x)=>messages.push(x.join(" ")),warn:(...x)=>messages.push(x.join(" ")),error:(...x)=>errors.push(x.join(" "))};
const ui=H.split('<script id="genesis-interface">')[1].split("</script>")[0];
const localStorage={getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)};
const q=id=>els.get("g2"+id),click=(a,id)=>root.listeners.click({target:{closest:()=>({dataset:{action:a,id},disabled:false})}}),step=n=>{clock+=n;poll()},saved=()=>JSON.parse([...store.values()][0]);
new Function("globalThis","document","window","localStorage","performance","setInterval","console",ui)(modules,doc,win,localStorage,{now:()=>clock},f=>{poll=f},con);
check("initial interface runs, autonomy and geometry off",q("auto").checked===false&&q("assist").checked===false&&q("geostatus").textContent.includes("Waiting"));
q("scenario").value="synthesis";click("scenario");click("scenario-confirm");check("validated scenario enters UI",saved().state.ordinal===25);
q("auto").checked=true;q("doctrine").value="Balanced";q("goal").value="";q("reserveI").value="60";q("reserveR").value="30";q("limit").value="2";q("vacancies").checked=false;click("auto-apply");
q("assist").checked=true;click("geometry-apply");step(4000);step(4000);step(4000);click("quadrant","1");check("live sample and composite render",q("geostatus").textContent.includes("pre-decision sample")&&q("geoweights").innerHTML.includes("90°")&&q("geomean").innerHTML.includes("support"));
check("quadrature selection renders",q("geoanalysis").innerHTML.includes("90°")||q("geoanalysis").innerHTML.includes("No witnessed"));click("quadrant","2");click("quadrant","3");click("auto-pause");check("pause clears analytical segment",q("geostatus").textContent.includes("Waiting")&&!saved().policies.river.enabled);
check("actual saved state replay valid",modules.GenesisAncestral.validate(saved().state));click("reset");click("reset-confirm");check("reset clears assistance and history",!q("assist").checked&&saved().state.ordinal===21);
check("no captured console errors",errors.length===0);return {passed:checks.length,checks,consoleMessages:messages,consoleErrors:errors,scope:"limited mock DOM, not Chromium"}}
module.exports={run};