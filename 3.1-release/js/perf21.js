/* PIRALI 2.0.1: cache static ash-grey stage 11 art, preserve all gameplay. */
(()=>{'use strict';
const baseBG=drawBG;
const TILE=512,PAD=16,MAX=16,tiles=new Map();
let worldPath=null,stats={builds:0,hits:0};
function tile(tx,ty){
 const key=tx+','+ty;let hit=tiles.get(key);if(hit){stats.hits++;tiles.delete(key);tiles.set(key,hit);return hit;}
 const canvas=document.createElement('canvas');canvas.width=canvas.height=TILE+PAD*2;
 const scratch=canvas.getContext('2d',{alpha:false});const save={ctx,W,H,camX,camY,frame,weatherAlpha};
 try{ctx=scratch;W=H=TILE+PAD*2;camX=tx*TILE-PAD;camY=ty*TILE-PAD;frame=0;baseBG();}
 finally{ctx=save.ctx;W=save.W;H=save.H;camX=save.camX;camY=save.camY;frame=save.frame;weatherAlpha=save.weatherAlpha;}
 if(tiles.size>=MAX)tiles.delete(tiles.keys().next().value);tiles.set(key,canvas);stats.builds++;return canvas;
}
drawBG=function(){
 if(level!==11||!path?.length){if(tiles.size)tiles.clear();worldPath=null;return baseBG();}
 if(worldPath!==path){worldPath=path;tiles.clear();}
 const x0=Math.floor(camX/TILE),y0=Math.floor(camY/TILE);
 ctx.save();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.filter='none';
 for(let y=y0;y*TILE<camY+H;y++)for(let x=x0;x*TILE<camX+W;x++){
  const image=tile(x,y);ctx.drawImage(image,x*TILE-camX-PAD,y*TILE-camY-PAD);
 }
 ctx.restore();
};
// Cached pickups: keep every drop and hitbox, preserve icons and shimmer without per-item shadows.
const icons=new Map();
const basePickups=drawPickups;
function sprite(kind){
 let c=icons.get(kind);if(c)return c;
 const canvas=document.createElement('canvas');canvas.width=canvas.height=64;c=canvas.getContext('2d');
 const pk={type:kind,col:false,bob:0};
 if(kind==='ammo'){window.PiraliBulletArt136?.drawPickup(c,pk,32,32);}
 else{
  const col=kind==='health'?'#ff6570':kind==='herb'?'#82ed8a':'#ffe16b';
  c.globalAlpha=.26;c.shadowColor=col;c.shadowBlur=12;c.strokeStyle=col;c.lineWidth=2;c.beginPath();c.arc(32,25,13,0,Math.PI*2);c.stroke();
  c.globalAlpha=.14;c.fillStyle=col;c.beginPath();c.arc(32,25,7,0,Math.PI*2);c.fill();c.globalAlpha=1;
  c.shadowBlur=9;c.shadowColor=col;c.font='16px serif';c.textAlign='center';c.fillText(kind==='health'?'❤️':kind==='herb'?'🌿':'🏅',32,32);c.shadowBlur=0;
 }
 icons.set(kind,canvas);return canvas;
}
drawPickups=function(){
 if(level!==11)return basePickups();
 for(const pk of pickups){if(pk.col)continue;const x=sx(pk.x),y=sy(pk.y)+Math.sin(pk.bob||0)*3.5;if(x<-24||x>W+24||y<-24||y>H+24)continue;
  if(['ammo','health','herb','medal'].includes(pk.type)){ctx.drawImage(sprite(pk.type),x-32,y-32);continue;}
  window.PiraliPickupVisibility?.draw(ctx,pk,x,y,frame);
  if(window.PiraliBigHearts?.draw(ctx,pk,x,y))continue;
  if(window.PiraliHellCoinsArt?.draw(ctx,pk,x,y))continue;
  window.PiraliAlphaGear?.drawPickup(ctx,pk,x,y);
 }
};
// Progress, boss and dash DOM updates are limited to actual changes / visual cadence.
const progress=updateProgressUI,bossUI=updateBossUI,dashUI=updateDashUI;
let lastProgress=-Infinity,lastLevel=-1,lastLanguage='',lastBoss='',lastDash=-1;
updateProgressUI=function(){const now=performance.now(),lang=window.PiraliLanguage?.getLanguage?.()||'ka';if(level!==lastLevel||lang!==lastLanguage||now-lastProgress>=100){lastProgress=now;lastLevel=level;lastLanguage=lang;return progress();}};
updateBossUI=function(){const second=window.PiraliDualGenerals?.second?.(),lang=window.PiraliLanguage?.getLanguage?.()||'ka';const key=[level,boss?.hp,boss?.maxHp,boss?.alive,second?.hp,second?.maxHp,second?.alive,lang].join(':');if(key!==lastBoss){lastBoss=key;return bossUI();}};
updateDashUI=function(){const value=Math.round(Math.max(0,1-dashCD/DASH_COOLDOWN)*100);if(value!==lastDash){lastDash=value;return dashUI();}};
const oldWorld=genWorld;genWorld=function(...args){lastProgress=-Infinity;lastLevel=-1;lastBoss='';lastDash=-1;worldPath=null;tiles.clear();return oldWorld.apply(this,args);};
// Bake the unchanged corpse/decal artwork once, not dozens of paths per frame.
const corpseImages=new Map(),bloodImages=new Map(),baseCorpses=drawCorpses,baseBlood=drawBloodDecals;
function ellipse(c,x,y,w,h,ang,col){c.beginPath();c.ellipse(x,y,w,h,ang,0,Math.PI*2);c.fillStyle=col;c.fill();}
function mark(map,key,painter){let img=map.get(key);if(img)return img;img=document.createElement('canvas');img.width=img.height=96;const c=img.getContext('2d');c.translate(48,48);painter(c);if(map.size>=64)map.delete(map.keys().next().value);map.set(key,img);return img;}
drawCorpses=function(){if(level!==11)return baseCorpses();for(const e of corpses){const x=sx(e.x),y=sy(e.y);if(x<-50||x>W+50||y<-50||y>H+50)continue;const r=e.r,col=e.etype==='boss'?'#5a0000':e.etype==='rifle'?'#5a0a0a':'#1c2814';const img=mark(corpseImages,col+':'+r,c=>{c.globalAlpha=.68;ellipse(c,0,0,r,r*.5,0,col);ellipse(c,r*.4,r*.2,r*.72,r*.48,.3,'rgba(100,0,0,.42)');ellipse(c,r*.9,-r*.4,6,4,.5,col)});ctx.save();ctx.translate(x,y);ctx.rotate(e.ang+Math.PI*.5);ctx.drawImage(img,-48,-48);ctx.restore();}};
drawBloodDecals=function(){if(level!==11)return baseBlood();for(const d of bloodDecals){const x=sx(d.x),y=sy(d.y);if(x<-30||x>W+30||y<-30||y>H+30)continue;const r=Math.round(d.r*2)/2,key=r+':'+d.alpha;const img=mark(bloodImages,key,c=>{c.globalAlpha=d.alpha;ellipse(c,0,0,r,r*.55,0,'#5a0808');ellipse(c,-r*.2,-r*.1,r*.45,r*.32,.3,'#7a0a0a')});ctx.save();ctx.translate(x,y);ctx.rotate(d.ang);ctx.drawImage(img,-48,-48);ctx.restore();}};
window.PiraliPerf21=Object.freeze({stats:()=>({...stats,tiles:tiles.size,icons:icons.size,corpses:corpseImages.size,blood:bloodImages.size})});
})();
