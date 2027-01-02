/* 3.5 placed ammo only, after all world-generation wrappers. */
(()=>{'use strict';
 const original=genWorld;
 genWorld=function(...args){
  const r=original.apply(this,args);
  const placed=pickups.filter(p=>!p.col&&p.type==='ammo'),remove=Math.round(placed.length*.2),gone=new Set();
  for(let i=0;i<remove;i++)gone.add(placed[Math.floor((i+.5)*placed.length/remove)]);
  if(gone.size)for(let i=pickups.length-1;i>=0;i--)if(gone.has(pickups[i]))pickups.splice(i,1);
  window.Pirali35Balance={level,placedBefore:placed.length,placedAfter:placed.length-gone.size,roadScale:.9,worldWidth:WW,worldHeight:WH};
  return r;
 };
})();
