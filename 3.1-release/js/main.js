let last=0,nextFrame=0,draws=0,fpsStart=0;window.PiraliFramePerf={fps:0,rendered:0};
function loop(ts){requestAnimationFrame(loop);if(document.hidden){last=nextFrame=fpsStart=0;draws=0;return}const interval=1000/60;if(!nextFrame||ts-nextFrame>interval*3)nextFrame=ts;if(ts+0.6<nextFrame)return;nextFrame+=interval;const dt=last?Math.min((ts-last)/16.67,2.5):1;last=ts;window.PiraliStats?.clockTick(ts,running&&!paused&&!P.dead);if(!fpsStart)fpsStart=ts;if(running&&!paused){update(dt);window.PiraliBeta134?.tick?.(true);render();draws++;window.PiraliFramePerf.rendered++;}else window.PiraliBeta134?.tick?.(running);if(ts-fpsStart>=500){window.PiraliFramePerf.fps=Math.round(draws*1000/(ts-fpsStart));draws=0;fpsStart=ts;}}
updateHealthUI();updateAmmoUI();
requestAnimationFrame(loop);
// Start BGM on first user interaction (mobile autoplay policy)
(function(){
  function onFirstTouch(){
    bgmPlay();
    document.removeEventListener('touchstart',onFirstTouch);
    document.removeEventListener('mousedown',onFirstTouch);
    document.removeEventListener('pointerdown',onFirstTouch);
  }
  document.addEventListener('touchstart',onFirstTouch,{once:true});
  document.addEventListener('mousedown',onFirstTouch,{once:true});
  document.addEventListener('pointerdown',onFirstTouch,{once:true});

// ── Stop music when app goes to background / tab switches / page closes ──
document.addEventListener('visibilitychange', function(){
  if(document.hidden) bgmStop();else if(navigator.userActivation?.hasBeenActive&&(!running||paused||P.dead)&&!document.getElementById('mini3')&&!document.getElementById('pirali-video-intro'))bgmPlay();
});
window.addEventListener('pagehide', function(){ bgmStop(); });
window.addEventListener('blur', function(){ bgmStop(); });
window.addEventListener('focus',function(){if(navigator.userActivation?.hasBeenActive&&(!running||paused||P.dead)&&!document.getElementById('mini3')&&!document.getElementById('pirali-video-intro'))bgmPlay()});
})();

/* Music-only quick toggle. Screen rebuilds must recreate the menu button. */
(function(){
  const prefs=window.Pirali155Settings; let previous=1;
  try{const n=Number(localStorage.getItem('pirali155_music_previous'));if(n>0&&n<=1)previous=n;}catch(e){}
  function isMenu(){const s=document.getElementById('screen');return !!(s&&s.querySelector('.main-menu-panel')&&s.style.display!=='none'&&!s.classList.contains('gameover-screen')&&!s.classList.contains('victory-screen'));}
  function refresh(){
    const screen=document.getElementById('screen'), menuOpen=isMenu();
    let menu=document.getElementById('menu-music-mute');
    if(menuOpen&&!menu){menu=document.createElement('button');menu.id='menu-music-mute';menu.type='button';screen.appendChild(menu);}
    const hud=document.getElementById('btn-music-mute'),pause=document.getElementById('pause-music-mute');
    const muted=prefs.get().music===0,words=({ka:['მუსიკის გათიშვა','მუსიკის ჩართვა'],en:['Mute music','Unmute music'],ru:['Выключить музыку','Включить музыку'],zh:['关闭音乐','开启音乐']})[window.PiraliLanguage?.getLanguage?.()||'ka'];
    const label=words[muted?1:0];
    for(const b of [hud,pause,menu])if(b){b.setAttribute('aria-pressed',String(muted));b.setAttribute('aria-label',label);b.title=label;const t=(muted?'♫ ×':'♫')+(b===pause?'  '+label:'');if(b.textContent!==t)b.textContent=t;}
    if(menu)menu.hidden=!menuOpen;
    if(hud)hud.hidden=!(typeof running!=='undefined'&&running&&!paused&&!P.dead&&screen?.style.display==='none'&&!document.getElementById('pirali-video-intro'));
  }
  const match=e=>e.target.closest?.('#btn-music-mute,#pause-music-mute,#menu-music-mute');
  document.addEventListener('pointerdown',e=>{if(match(e))e.stopPropagation()},true);
  document.addEventListener('click',e=>{if(!match(e))return;e.preventDefault();e.stopPropagation();const v=prefs.get().music;if(v>0){previous=v;try{localStorage.setItem('pirali155_music_previous',String(v))}catch(e){}prefs.set('music',0);}else{prefs.set('music',previous);bgmPlay();}refresh();},true);
  document.addEventListener('pirali:languagechange',refresh);
  const screen=document.getElementById('screen');
  new MutationObserver(refresh).observe(screen,{childList:true,attributes:true,attributeFilter:['class','style']});
  setInterval(refresh,250);refresh();
})();
