(() => {
 const cap=window.Capacitor;
 const native=!!cap&&typeof cap.nativePromise==='function'&&(cap.getPlatform?.()==='android'||cap.platform==='android'||!!window.androidBridge);
 const call=(method,options={})=>cap.nativePromise('PiraliAds',method,options);
 const api={native, reward:()=>native?call('reward'):Promise.resolve({earned:true,reason:'web'}), privacy:()=>native?call('privacy'):Promise.resolve(), required:false};
 window.PiraliAds31=api;
 if(!native)return;
 let previous=null, frame=0;
 const displayed=el=>!!el&&getComputedStyle(el).display!=='none'&&getComputedStyle(el).visibility!=='hidden'&&!el.hidden;
 let watchedFrame=null, frameDoc=null, frameObserver=null;
 const watchFrame=()=>{
   const f=document.querySelector('#mini3 iframe');
   if(f!==watchedFrame){
     if(watchedFrame)watchedFrame.removeEventListener('load',frameLoaded);
     frameObserver?.disconnect(); frameObserver=null; frameDoc=null;
     watchedFrame=f;
     if(f)f.addEventListener('load',frameLoaded);
   }
   if(!f)return null;
   try{
     const doc=f.contentDocument;
     if(doc&&doc!==frameDoc){
       frameObserver?.disconnect(); frameDoc=doc;
       const root=doc.querySelector('#screen')||doc.documentElement;
       if(root){frameObserver=new MutationObserver(schedule);frameObserver.observe(root,{childList:true,subtree:root===doc.documentElement});}
     }
     return doc;
   }catch{return null;}
 };
 function frameLoaded(){frameObserver?.disconnect();frameObserver=null;frameDoc=null;schedule()}
 const visible=()=>{
   const doc=watchFrame();
   if(document.hidden)return false;
    if([...document.querySelectorAll('[aria-modal="true"]:not(#mini3)')].some(displayed))return false;
    if(document.querySelector('#pirali-story-map,#pirali-full-overlay,#pirali-video-intro,#pirali-name-overlay,#pirali-identity-overlay,#pirali-name-registration,#pirali-privacy-overlay,#pirali-partners-overlay,#pirali-exit-dialog,#pirali-backup-overlay'))return false;
   if(displayed(document.querySelector('#lb-overlay'))||displayed(document.querySelector('#pirali-stats-overlay'))||displayed(document.querySelector('#pirali-settings-overlay'))||document.querySelector('#collection32,#scoreHub31'))return false;
   const mini=document.querySelector('#mini3');
   if(mini){
     try{const home=doc?.querySelector('#screen .p31home');return displayed(mini)&&!!home&&!home.hidden&&doc.defaultView.getComputedStyle(home).display!=='none';}catch{return false;}
   }
   return displayed(document.querySelector('#front3'))&&displayed(document.querySelector('#screen'))&&!document.querySelector('#front3 .drawer:not([hidden])');
 };
 function check(){frame=0;const next=visible();if(next===previous)return;previous=next;if(!next)document.documentElement.style.setProperty('--pirali-ads-height','0px');call('setBanner',{visible:next}).catch(()=>{});}
 function schedule(){if(!frame)frame=requestAnimationFrame(check)}
 cap.addListener('PiraliAds','bannerHeight',v=>{document.documentElement.style.setProperty('--pirali-ads-height',previous&&v.height?Math.max(0,v.height)+'px':'0px')});
 const privacyStatus=v=>{api.required=!!v.required;document.querySelectorAll('.piraliPrivacy31').forEach(b=>b.hidden=!api.required)};
 cap.addListener('PiraliAds','privacyStatus',privacyStatus);
 call('privacyStatus').then(privacyStatus).catch(()=>{});
 const relevant = el => el?.matches?.('[aria-modal="true"],#screen,#front3,#front3 .drawer,#mini3,#collection32,#scoreHub31,#lb-overlay,#pirali-stats-overlay,#pirali-settings-overlay,#pirali-story-map,#pirali-full-overlay,#pirali-video-intro,#pirali-name-overlay,#pirali-identity-overlay,#pirali-name-registration,#pirali-privacy-overlay,#pirali-partners-overlay,#pirali-exit-dialog,#pirali-backup-overlay');
 const observer=new MutationObserver(records=>{if(records.some(r=>relevant(r.target)||(r.type==='childList'&&[...r.addedNodes,...r.removedNodes].some(relevant))))schedule()});
 observer.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class','style','hidden']});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){previous=null;call('setBanner',{visible:false}).catch(()=>{});}else schedule()});
 window.addEventListener('resize',()=>{if(previous){call('setBanner',{visible:true}).catch(()=>{});}schedule()});
 check();
})();