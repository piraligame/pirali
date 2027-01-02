/* Flat-cost portrait art pass. World-space textures use an isolated seed. */
(()=>{
const atlas=new Image();atlas.src='assets/party.webp';const wood=new Image();wood.src='assets/wood.webp';
const make=(w,h=w)=>{let s=document.createElement('canvas');s.width=w;s.height=h;return s.getContext('2d')};
const rng=s=>()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296);
function dot(c,x,y,w,h,color,angle=0){c.beginPath();c.ellipse(x,y,w,h,angle,0,7);c.fillStyle=color;c.fill()}
function fog(c,x,y,r,col){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}
let brushes=[],ref=null,tiles=new Map(),route;
// Paint a 12-world-pixel opaque bleed around each terrain tile. Neighboring tiles
// overlap at any fractional WebView/camera scale, eliminating one-pixel seams.
const TERRAIN_SIZE=512,TERRAIN_PAD=12;
function field(mist){
 let c=make(512),r=rng(332);
 c.fillStyle=mist?'#417f60':'#749947';c.fillRect(0,0,512,512);
 for(let i=0;i<70;i++){let x=r()*512,y=r()*512,a=38+r()*70;
 for(let u=-512;u<513;u+=512)for(let v=-512;v<513;v+=512)if(x+u>-a&&x+u<512+a&&y+v>-a&&y+v<512+a)fog(c,x+u,y+v,a,i%2?'#163e344a':'#f8e48042')}
 for(let i=0;i<2200;i++){let x=r()*512,y=r()*512;
 dot(c,x,y,.5,1+r()*1.3,i%2?'#e7e6a925':'#19351428',r()*2-1);
 if(i%34===0){dot(c,x,y,3,1.6,'#18311529');for(let j=-1;j<2;j++)dot(c,x+j*1.6,y-2,.77,1.8+r()*1.9,j?'#24452c66':'#c3d87588',j*.62)}}
 return c.canvas
}
let edges=[],edgeGrid=new Map(),flowerGrid=new Map();
function indexAt(grid,item,x,y,pad){
 for(let i=Math.floor((x-pad)/512);i<=Math.floor((x+pad)/512);i++)
 for(let j=Math.floor((y-pad)/512);j<=Math.floor((y+pad)/512);j++){
  const k=i+','+j;let arr=grid.get(k);if(!arr){arr=[];grid.set(k,arr)}arr.push(item);
 }
}
function rim(){
 edges=[];edgeGrid.clear();flowerGrid.clear();let p=path[0],r=rng(187);
 for(let i=1;i<path.length;i++){
 const a=path[i],b=path[i+1]||a,d={x:(a.x+b.x)/2,y:(a.y+b.y)/2};
 let n=Math.ceil((Math.hypot(a.x-p.x,a.y-p.y)+Math.hypot(d.x-a.x,d.y-a.y))/4);
 for(let j=0;j<n;j++){
 let t=j/n,h=1-t,x=h*h*p.x+2*h*t*a.x+t*t*d.x,y=h*h*p.y+2*h*t*a.y+t*t*d.y;
 let f=Math.atan2(h*(a.y-p.y)+t*(d.y-a.y),h*(a.x-p.x)+t*(d.x-a.x));
 for(let side of [-1,1]){
 let z=side*(35+r()*10)*.9;
 let item=[x-z*Math.sin(f),y+z*Math.cos(f),f,r(),r(),r()];edges.push(item);indexAt(edgeGrid,item,item[0],item[1],24);
 }}
 p=d
 }
 for(const a of ambients)if(a.kind==='flower')indexAt(flowerGrid,a,a.x,a.y,20);
}
function track(c,X,Y){
 c.lineCap=c.lineJoin='round';
 const line=(w,col)=>{c.lineWidth=w*.9;c.strokeStyle=col;c.stroke(route)};
 for(const [w,col] of [[97,'#28361c13'],[89,'#33371930'],[82,'#55442063'],[78,level===2?'#897e60':'#997444'],[74,level===2?'#ac9c78':'#bf955f'],[66,level===2?'#b8ab87':'#d1a971'],[54,'#ebc98a33'],[45,'#70462133'],[39,'#603b222a'],[34,level===2?'#b3a683':'#ceaa76'],[20,'#d8b57c40']])line(w,col);
 if(!brushes[3]){let d=make(256),r=rng(711);for(let i=0;i<850;i++){
 let x=r()*256,y=r()*256,s=r();dot(d,x,y,.45+s*1.1,.45+s*.3,i%2?'#fff2b844':'#65442238');if(i%24===0){dot(d,x,y,2,1.3,'#7651297a');dot(d,x,y-.85,1.85,.9,'#fff4c378')}}
 brushes[3]=d.canvas}
 line(74,c.createPattern(brushes[3],'repeat'));
 for(let [x,y,f,a,b,d] of (edgeGrid.get(X/512+','+Y/512)||[])){
 if(x<X-24||x>X+536||y<Y-24||y>Y+536)continue;
 dot(c,x,y,3+7*a,1+4*b,a>.58?'#dbb67c86':level===2?'#417952b3':'#688d3985',f);
 if(d>.88){dot(c,x,y,3*b+1,2*b+1,'#493b2d80');dot(c,x-.5,y-1,3*b+.5,2*b+.4,'#efe0b99c')}
 else if(d<.24)for(let j=-1;j<2;j++)dot(c,x+j*2,y-1,.84,1+a*3,j===0?'#b2c861':'#406434a8',j*.58)
 }
}
function tile(x,y){
 const key=x+','+y;if(tiles.has(key)){const t=tiles.get(key);tiles.delete(key);tiles.set(key,t);return t}
 const size=TERRAIN_SIZE+TERRAIN_PAD*2,canvas=document.createElement('canvas');canvas.width=canvas.height=size;let c=canvas.getContext('2d',{alpha:false}),X=x*TERRAIN_SIZE,Y=y*TERRAIN_SIZE;
 if(!brushes[level])brushes[level]=field(level===2);
 c.translate(TERRAIN_PAD-X,TERRAIN_PAD-Y);c.fillStyle=c.createPattern(brushes[level],'repeat');c.fillRect(X-TERRAIN_PAD,Y-TERRAIN_PAD,size,size);
 track(c,X,Y);
 for(let j=1;j<path.length;j++){
 let {x,y}=path[j];if(x<X-380||x>X+890||y<Y-300||y>Y+800)continue;
 fog(c,x+109,y-18,170,'#fff5af36');fog(c,x-125,y+5,140,'#143c372e')
 }
 for(const a of (flowerGrid.get(x+','+y)||[])){
 if(a.x<X-20||a.y<Y-20||a.x>X+532||a.y>Y+532||a.kind!=='flower')continue;
 if(Math.floor(a.x)%3===0)continue;
 let s=Math.min(2.6,a.sz*.65);dot(c,a.x+1,a.y+1,3*s,1.6*s,'#12331845');
 for(let j=0;j<5;j++){let f=j*1.257;dot(c,a.x+Math.cos(f)*s,a.y+Math.sin(f)*s,s*.8,s*.58,a.col+'bb',f)}
 dot(c,a.x,a.y,s*.49,s*.49,'#ffcf54')
 }
 if(tiles.size>=20)tiles.delete(tiles.keys().next().value);tiles.set(key,c.canvas);return c.canvas
}
const prior=drawBG,ambient=drawAmbients;
drawBG=function(){
 if(level>2||!path?.length)return prior();
 if(ref!==path){
 ref=path;rim();tiles.clear();route=new Path2D();route.moveTo(path[0].x,path[0].y);
 for(let j=1;j<path.length-1;j++){let a=path[j],b=path[j+1];route.quadraticCurveTo(a.x,a.y,(a.x+b.x)/2,(a.y+b.y)/2)}
 route.lineTo(path.at(-1).x,path.at(-1).y)}
 let a=Math.round(camX),b=Math.round(camY);
 ctx.save();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.filter='none';
 for(let y=Math.floor(b/TERRAIN_SIZE);y*TERRAIN_SIZE<b+H;y++)for(let x=Math.floor(a/TERRAIN_SIZE);x*TERRAIN_SIZE<a+W;x++){
  const image=tile(x,y);ctx.drawImage(image,x*TERRAIN_SIZE-a-TERRAIN_PAD,y*TERRAIN_SIZE-b-TERRAIN_PAD);
 }
 ctx.restore()
};
drawAmbients=function(){if(level>2)return ambient()};
const oldTree=window.piraliTree,models=new Map(),figs=new Map();
const ready=()=>atlas.naturalWidth===768;
const rects=[[1,0,197,191],[215,0,165,198],[402,25,196,151],[19,193,162,214],[204,220,188,174],[399,237,200,137],[7,425,188,156],[223,417,151,165],[400,399,200,201]];
const softShadow=new Map();
function treeShadow(shade){if(softShadow.has(shade))return softShadow.get(shade);const c=make(192,96);c.translate(96,48);c.scale(1,.48);const g=c.createRadialGradient(0,0,3,0,0,88);const rgb=shade===3?'20,20,24':'12,27,19';g.addColorStop(0,'rgba('+rgb+',.32)');g.addColorStop(.52,'rgba('+rgb+',.22)');g.addColorStop(1,'rgba('+rgb+',0)');c.fillStyle=g;c.fillRect(-96,-100,192,200);softShadow.set(shade,c.canvas);return c.canvas}
function stamp(c,k,x,y,w,shade=0,overlay=false){
 const [u,v,b,h]=rects[k],id=k+10*shade,H=w*h/b;
 if(!models.has(id)){
 let d=make(320,420),s=wood.width/600;
 d.imageSmoothingQuality='high';
 // Shadow is baked separately so the canopy overlay never draws a second shadow.
 if(shade)d.filter=shade===3?'grayscale(1) brightness(.85)':shade===1?'brightness(.72) saturate(.8)':'hue-rotate(15deg) brightness(.92)';
 d.drawImage(wood,u*s,v*s,b*s,h*s,20,14,276,276*h/b);models.set(id,d.canvas)}
 if(!overlay){const sh=treeShadow(shade);c.drawImage(sh,x-w*.38,y+H*.12,w*1.27,H*.57);c.drawImage(sh,x-w*.32,y+H*.29,w*.73,H*.33)}
 c.drawImage(models.get(id),x-w*.572,y-H*.5-w*.05,w*320/276,w*420/276)
}
window.v4prop=(c,o)=>{
 if(!wood.naturalWidth||!['cart','crate'].includes(o.kind))return false;
 if(o.flash>0)c.globalAlpha=.6;
 if(o.kind==='cart')stamp(c,5,7,-4,96);else stamp(c,7,0,-3,48);return true
};
const treeIds={oak:0,birch:0,pine:1,bush:2,rock:6,dead:8};
window.piraliTree=function(t,x,y,night,desert,overlay=false){
 if(!wood.naturalWidth||!(t.kind in treeIds))return oldTree(t,x,y,night,desert,overlay);
 let k=treeIds[t.kind],w=t.r*(k===6?2.35:k===2?2.96:3.45);
 stamp(ctx,desert&&k<2?8:k,x,y-(k<2?w*.16:0),w,level===11?3:night?1:t.kind==='birch'?2:0,overlay);return true
};
const base=drawChurch;
drawChurch=function(){
 if(!wood.naturalWidth||level>2)return base();
 let x=sx(CHURCH_X),y=sy(CHURCH_Y);if(y<-160||y>H+180||x<-130||x>W+130)return;
 stamp(ctx,3,x,y-12,150)
};
const kinds={simona:0,sword:1,rifle:2,officer:3};
function actor(type,phase,weapon,action,skin=window.piraliSkin31){
 const col=kinds[type],hero=col===0,key=[type,phase,weapon,action,hero&&skin].join(':');
 if(figs.has(key))return figs.get(key);
 const moving=phase>=0,theta=moving?phase*Math.PI/6:0;
 const gait=moving?Math.sin(theta):0,opposite=moving?Math.cos(theta):0;
 const c=make(180);c.translate(90,90);c.scale(2,2);c.lineCap='round';
 const line=(x,y,u,v,s,w)=>{c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=s;c.lineWidth=w;c.stroke()};
 const w=hero?48:col===3?44:39,h=hero?51:col===3?45:40;
 const coat=hero?'#30251b':col===1?'#34422a':col===2?'#713c31':'#353234';
 const shade=hero?'#765036':col===1?'#5d6d42':col===2?'#9e5540':'#77706a';
 // Cached footfalls under the garment: short, foreshortened top-down boots, not frontal limbs.
 for(const side of [-1,1]){
  const step=gait*side,ankle=11+step*5;
  dot(c,side*6,ankle,4.3,5.5,'#1b1714',side*.10+step*.11);
  dot(c,side*6-.5,ankle-.8,2.6,3.4,'#554a3e',side*.10+step*.11);
 }
 // The original painted atlas remains the torso/head. A cached cloth pass gives genuine alternating folds.
 c.imageSmoothingQuality='high';c.shadowColor='#110e09';c.shadowBlur=2;c.shadowOffsetY=1;
 c.save();c.transform(1,.013*gait,-.046*opposite,1,gait*.45,0);
 if(hero){
   // Only the hood/torso are painted. The old atlas wrists were fixed in one pose.
   const points=[[.31,.04],[.63,.02],[.69,.25],[.76,.34],[.74,.48],[.71,.62],[.75,.79],[.59,.99],[.36,.99],[.24,.85],[.23,.65],[.19,.51],[.22,.35],[.30,.25]];
   c.beginPath();points.forEach(([u,v],i)=>i?c.lineTo((u-.5)*w,(v-.47)*h):c.moveTo((u-.5)*w,(v-.47)*h));c.closePath();c.clip();
  }
  c.drawImage(atlas,col%2*384,col>1?384:0,384,384,-w*.5,-h*.47,w,h);c.restore();c.shadowColor='transparent';c.shadowBlur=0;
 for(const side of [-1,1]){
  const dx=side*(hero?8.4:7.2)+gait*.75,dy=11+gait*side*1.3;
  c.beginPath();c.moveTo(side*5,6);c.quadraticCurveTo(dx+side*3,dy,dx,dy+4);c.quadraticCurveTo(side*4+gait,dy+2,side*2,7);c.closePath();c.fillStyle=coat;c.fill();
  line(side*6,8,dx,dy+2,shade,.75);
 }
 const strike=action===2, recoil=action===1?2.4:0;
 if(!hero){
 const handX=hero?(weapon==='shotgun'?5.5:weapon==='sword'?16:10.4):11,handY=-11+recoil;
 // Shoulder–elbow–wrist are animated in the same orientation as the weapon.
 const elbowX=w*.35+opposite*.8,elbowY=-5+gait*1.7;
 line(w*.32,-h*.20,elbowX,elbowY,'#231a15',6.6);line(elbowX,elbowY,handX+(strike?2:0),handY,coat,5.8);
 line(elbowX-.5,elbowY-.7,handX+(strike?2:0),handY,shade,1.7);dot(c,handX+(strike?2:0),handY,2.8,3,'#ac7956');
 // Left arm visibly counter-balances each step. Rifle support hand stays braced.
 const lx=weapon==='rifle'||weapon==='shotgun'?-2:-w*.33+gait*1.8,ly=weapon==='rifle'||weapon==='shotgun'?-15:1-gait*2.8;
 line(-w*.32,-h*.20,-w*.36,-3+opposite,'#201a15',6.2);line(-w*.36,-3+opposite,lx,ly,coat,5.3);dot(c,lx,ly,2.6,2.8,'#a87550');
   c.save();c.translate(handX,handY);if(col===1)c.rotate(strike?(gait*.33+.18):gait*.08);else c.translate(0,recoil);
  if(col===2){line(0,2,0,-22,'#281717',4.9);line(-.7,1,-.7,-18,'#ac6431',2.1);line(0,-16,0,-29,'#232129',3.1);line(-.6,-17,-.6,-28,'#b6bdc0',.85)}
  else if(col===1){line(0,-1,-1,-24,'#27343e',4.1);line(0,-1,-1,-24,'#e0f1ff',2.8);line(-5,-2,5,-2,'#eab345',2.4)}
  else {line(0,1,0,-15,'#211c1d',5);line(-1,-2,-1,-15,'#c0cfd9',2)}
  c.restore();
 }
 if(hero&&skin&&skin!=='classic'){
   // Recolour the actual cloth pixels, preserving the original painted folds, edges and silhouette.
   const palette={forest:[54,111,62],shadow:[67,79,131],gold:[158,117,44],santa:[173,42,40],green:[39,120,83]}[skin];
   if(palette){
     const pic=c.getImageData(0,0,180,180),d=pic.data;
     for(let y=0;y<180;y++)for(let x=0;x<180;x++){
       const i=(y*180+x)*4;if(d[i+3]<12)continue;
       const px=(x-90)/2,py=(y-90)/2,r=d[i],g=d[i+1],b=d[i+2],lum=.2126*r+.7152*g+.0722*b;
       const hand=(Math.abs(px)>9&&py>-16&&py<5&&r>100&&r>g*1.19&&g>b*1.12);
       if(hand||py>18||lum<13)continue;
       const detail=lum/84,amount=skin==='gold'?.66:.82;
       // Shadows stay dark; highlights and fabric texture stay distinct.
       const fur=(skin==='santa'||skin==='green')&&(Math.abs(px)<15&&py>3&&py<5.3&&lum>40);
       const p=fur?[208,197,169]:palette;
       const k=fur?.85:amount;
       d[i]=Math.min(255,r*(1-k)+p[0]*detail*k);
       d[i+1]=Math.min(255,g*(1-k)+p[1]*detail*k);
       d[i+2]=Math.min(255,b*(1-k)+p[2]*detail*k);
     }
     c.putImageData(pic,0,0);
   }
 }
 // Bound memory even after many weapon states; each frame is cached and reused.
 if(figs.size>=200)figs.delete(figs.keys().next().value);figs.set(key,c.canvas);return c.canvas
}
const previews32=new Map();
window.PiraliSkinPreview32=skin=>{if(!ready())return null;if(previews32.has(skin))return previews32.get(skin);const im=actor('simona',-1,'pistol',0,skin),data=im.getContext('2d').getImageData(0,0,im.width,im.height).data;let l=im.width,t=im.height,r=0,b=0;for(let y=0;y<im.height;y++)for(let x=0;x<im.width;x++)if(data[(y*im.width+x)*4+3]>28){l=Math.min(l,x);t=Math.min(t,y);r=Math.max(r,x);b=Math.max(b,y)}if(r<l||b<t)return null;const c=document.createElement('canvas');c.width=r-l+17;c.height=b-t+17;c.getContext('2d').drawImage(im,l,t,r-l+1,b-t+1,8,8,r-l+1,b-t+1);const url=c.toDataURL('image/png');previews32.set(skin,url);return url};
window.fastArt=ready;
window.fastBody=(type,speed,weapon,motion,pose)=>{
 if(!ready()||!(type in kinds))return false;
 if(type==='simona'){if(dashing)ctx.globalAlpha=.58;else if(invincible&&Math.floor(performance.now()/85)%2===0)ctx.globalAlpha=.67}
 const p=Number.isFinite(pose?.phase)?pose.phase:Number.isFinite(motion?.phase)?motion.phase:frame*.22;
 const stride=speed>.12?((Math.floor(p*6/Math.PI)%12)+12)%12:-1;
 const action=(weapon==='sword'&&(motion?.attack||pose?.attack))?2:(Math.max(motion?.kick||0,pose?.kick||0)>.3?1:0);
 ctx.translate((pose?.sideShift||0)*.6,-(motion?.bob||0)*.65-(pose?.impact||0)*.45);
 ctx.drawImage(actor(type,stride,weapon,action),-45,-45,90,90);return true
};
window.foeStatus=e=>{
 let x=sx(e.x),y=sy(e.y),off=e.etype==='officer';
 if(e.maxHp>1){ctx.fillStyle='#211a13';ctx.fillRect(x-18,y-e.r-12,36,6);ctx.fillStyle=off?'#e9aa29':e.etype==='rifle'?'#bf3523':'#488846';ctx.fillRect(x-17,y-e.r-11,e.hp/e.maxHp*34,4)}
 if(e.state==='alert'){ctx.font='bold 10px serif';ctx.textAlign='center';ctx.fillStyle='#fc0';ctx.fillText('!',x,y-e.r-16)}
}
})();
