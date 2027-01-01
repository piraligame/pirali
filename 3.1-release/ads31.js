(() => {
 const cap=window.Capacitor;
 const native=!!cap&&typeof cap.nativePromise==='function'&&(cap.getPlatform?.()==='android'||cap.platform==='android'||!!window.androidBridge);
 const call=(method,options={})=>cap.nativePromise('PiraliAds',method,options);
 const api={native, reward:()=>native?call('reward'):Promise.resolve({earned:true,reason:'web'}), privacy:()=>native?call('privacy'):Promise.resolve(), required:false};
 window.PiraliAds31=api;
 if(!native)return;
 let previous=null, frame=0;
 const displayed=el=>!!el&&getComputedStyle(el).display!=='none'&&getComputedStyle(el).visibility!=='hidden'&&!el.hidden;
 const visible=()=>displayed(document.querySelector('#front3'))&&displayed(document.querySelector('#screen'))&&!document.querySelector('#front3 .drawer:not([hidden]),#mini3,#collection32,#scoreHub31')&& !displayed(document.querySelector('#lb-overlay'))&&!displayed(document.querySelector('#pirali-stats-overlay'))&&!displayed(document.querySelector('#pirali-settings-overlay'));
 function check(){frame=0;const next=visible();if(next===previous)return;previous=next;if(!next)document.documentElement.style.setProperty('--pirali-ads-height','0px');call('setBanner',{visible:next}).catch(()=>{});}
 function schedule(){if(!frame)frame=requestAnimationFrame(check)}
 cap.addListener('PiraliAds','bannerHeight',v=>{document.documentElement.style.setProperty('--pirali-ads-height',previous&&v.height?Math.max(0,v.height)+'px':'0px')});
 const privacyStatus=v=>{api.required=!!v.required;document.querySelectorAll('.piraliPrivacy31').forEach(b=>b.hidden=!api.required)};
 cap.addListener('PiraliAds','privacyStatus',privacyStatus);
 call('privacyStatus').then(privacyStatus).catch(()=>{});
 const relevant = el => el?.matches?.('#screen,#front3,#front3 .drawer,#mini3,#collection32,#scoreHub31,#lb-overlay,#pirali-stats-overlay,#pirali-settings-overlay');
 const observer=new MutationObserver(records=>{if(records.some(r=>relevant(r.target)||(r.type==='childList'&&[...r.addedNodes,...r.removedNodes].some(relevant))))schedule()});
 observer.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class','style','hidden']});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){previous=null;call('setBanner',{visible:false}).catch(()=>{});}else schedule()});
 window.addEventListener('resize',()=>{if(previous){call('setBanner',{visible:true}).catch(()=>{});}schedule()});
 check();
})();