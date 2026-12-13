/* Platform-neutral draft checks, not store certification. No store/network action. */
"use strict";
function inspect(x){const errors=[],pending=[],need=(v,k,check)=>{if(v===null||v===undefined)pending.push(k);else if(!check(v))errors.push(k)},str=v=>typeof v==="string"&&v.trim().length>0,bool=v=>typeof v==="boolean";
for(const k of ["title","subtitle","short_description","description","category","release_type","platform"])need(x[k],k,str);
need(x.pricing?.base_price_usd,"pricing.base_price_usd",v=>typeof v==="number"&&Number.isFinite(v)&&v>=0);
for(const k of ["in_game_purchases","subscriptions","paid_random_rewards"])need(x.pricing?.[k],"pricing."+k,bool);
need(x.pricing?.future_monetization,"pricing.future_monetization",str);
for(const k of ["in_game_ads","ad_sdk","rewarded_ads","ad_tracking"])need(x.advertising?.[k],"advertising."+k,bool);
need(x.advertising?.host_site_widgets,"advertising.host_site_widgets",str);
if(x.advertising?.in_game_ads===false&&x.advertising?.rewarded_ads===true)errors.push("rewarded ads contradict no in-game ads");
if(x.advertising?.ad_sdk===false&&x.advertising?.ad_tracking===true)pending.push("explain tracking mechanism");
need(x.candidate?.commit,"candidate.commit",v=>typeof v==="string"&&/^[0-9a-f]{40}$/.test(v));
need(x.candidate?.path,"candidate.path",str);
const sizes=[1024,512,1254],icons=x.icons;
if(!Array.isArray(icons)||icons.length!==3)errors.push("icons: three required records");else for(let i=0;i<3;i++){const a=icons[i],n=sizes[i];if(a.width!==n||a.height!==n||a.mode!=="RGB"||!str(a.file)||!a.file.endsWith(".png"))errors.push("icon geometry "+n);need(a.bytes,"icon "+n+" bytes",v=>Number.isSafeInteger(v)&&v>0);need(a.sha256,"icon "+n+" sha256",v=>typeof v==="string"&&/^[a-f0-9]{64}$/.test(v))}
return {errors,pending,metadataComplete:errors.length===0&&pending.length===0,releaseAuthorized:false,assetBytesVerified:false};}
module.exports={inspect};