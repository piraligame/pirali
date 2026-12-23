/* Flat-cost portrait art pass. World-space textures use an isolated seed. */
(()=>{
const atlas=new Image();atlas.src='assets/unity.png';
const make=(w,h=w)=>{let s=document.createElement('canvas');s.width=w;s.height=h;return s.getContext('2d')};
const rng=s=>()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296);
function dot(c,x,y,w,h,color,angle=0){c.beginPath();c.ellipse(x,y,w,h,angle,0,7);c.fillStyle=color;c.fill()}
function fog(c,x,y,r,col){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}
let brushes=[],ref=null,tiles=new Map(),route;
function field(mist){
 let c=make(512),r=rng(332);
 c.fillStyle=mist?'#417f60':'#648f42';c.fillRect(0,0,512,512);
 for(let i=0;i<70;i++){let x=r()*512,y=r()*512,a=38+r()*70;
 for(let u=-512;u<513;u+=512)for(let v=-512;v<513;v+=512)if(x+u>-a&&x+u<512+a&&y+v>-a&&y+v<512+a)fog(c,x+u,y+v,a,i%2?'#193c3238':'#d7dc6b2a')}
 for(let i=0;i<3450;i++){let x=r()*512,y=r()*512;
 dot(c,x,y,.5,1+r()*1.3,i%2?'#e7e6a925':'#19351428',r()*2-1);
 if(i%34===0){dot(c,x,y,3,1.6,'#18311529');for(let j=-1;j<2;j++)dot(c,x+j*1.6,y-2,.77,1.8+r()*1.9,j?'#24452c66':'#c3d87588',j*.62)}}
 return c.canvas
}
function track(c){
 c.lineCap=c.lineJoin='round';
 const line=(w,col)=>{c.lineWidth=w;c.strokeStyle=col;c.stroke(route)};
 for(const [w,col] of [[97,'#28361c13'],[89,'#33371930'],[82,'#55442063'],[78,level===2?'#897e60':'#997444'],[74,level===2?'#ac9c78':'#bf955f'],[66,level===2?'#b8ab87':'#d1a971'],[54,'#ebc98a33'],[45,'#70462133'],[39,'#603b222a'],[34,level===2?'#b3a683':'#ceaa76'],[20,'#d8b57c40']])line(w,col);
 if(!brushes[3]){let d=make(256),r=rng(711);for(let i=0;i<850;i++){
 let x=r()*256,y=r()*256,s=r();dot(d,x,y,.45+s*1.1,.45+s*.3,i%2?'#fff2b844':'#65442238');if(i%24===0){dot(d,x,y,2,1.3,'#7651297a');dot(d,x,y-.85,1.85,.9,'#fff4c378')}}
 brushes[3]=d.canvas}
 line(74,c.createPattern(brushes[3],'repeat'))
}
function tile(x,y){
 const key=x+10*y;if(tiles.has(key))return tiles.get(key);
 let c=make(514),X=x*512,Y=y*512;
 if(!brushes[level])brushes[level]=field(level===2);
 c.translate(1-X,1-Y);c.fillStyle=c.createPattern(brushes[level],'repeat');c.fillRect(X-1,Y-1,514,514);
 track(c);
 for(const a of ambients){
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
 ref=path;tiles.clear();route=new Path2D();route.moveTo(path[0].x,path[0].y);
 for(let j=1;j<path.length-1;j++){let a=path[j],b=path[j+1];route.quadraticCurveTo(a.x,a.y,(a.x+b.x)/2,(a.y+b.y)/2)}
 route.lineTo(path.at(-1).x,path.at(-1).y)}
 let a=Math.round(camX),b=Math.round(camY);
 for(let y=Math.floor(b/512);y*512<b+H;y++)for(let x=Math.floor(a/512);x*512<a+W;x++)
 ctx.drawImage(tile(x,y),1,1,512,512,x*512-a,y*512-b,512,512)
};
drawAmbients=function(){if(level>2)return ambient()};
const oldTree=window.piraliTree,models=new Map(),figs=new Map();
const ready=()=>atlas.complete&&atlas.naturalWidth===1280;
window.piraliTree=function(t,x,y,night,desert){
 if(t.kind==='rock'&&!night&&!desert){
 if(!models.has('stone')){let c=make(100);dot(c,55,64,43,24,'#26301c55');
 const poly=(s,...a)=>{c.beginPath();for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);c.closePath();c.fillStyle=s;c.fill()};
 poly('#57564b',6,54,17,30,42,18,74,25,91,49,84,68,55,79,18,71);
 poly('#949180',6,54,17,30,42,18,74,25,82,48,62,65,21,61);
 poly('#b8af94',17,30,42,18,74,25,47,36,21,48);
 poly('#797764',82,48,74,25,91,49,84,68,62,65);
 poly('#77765d',32,72,53,54,48,73);
 dot(c,21,55,9,4,'#78823b');dot(c,27,51,6,4,'#989d50');models.set('stone',c.canvas)}
 ctx.drawImage(models.get('stone'),x-t.r*1.14,y-t.r*1.14,t.r*2.28,t.r*2.28);return true}
 if(!ready()||night||desert||!['oak','birch','bush'].includes(t.kind))return oldTree(t,x,y,night,desert);
 const k=t.kind==='oak'?0:4,variant=Math.floor(t.x)%3,id=k*4+variant;
 if(!models.has(id)){let c=make(128);dot(c,73,83,49,28,'#162e1e40',.3);dot(c,68,76,44,27,'#162e1e38',.22);
 c.translate(62,59);c.rotate((variant-1)*.34);
 c.filter=['saturate(.75) brightness(.82)','saturate(.86) brightness(.91)','saturate(.84) brightness(.81) hue-rotate(12deg)'][variant];
 c.drawImage(atlas,k*256,768,256,256,-62,-62,124,124);models.set(id,c.canvas)}
 const w=t.r*(t.kind==='bush'?2.45:2.82);ctx.drawImage(models.get(id),x-w*.5,y-w*.54,w,w);return true
};
const base=drawChurch;let building;
drawChurch=function(){
 if(!ready()||level>2)return base();
 let x=sx(CHURCH_X),y=sy(CHURCH_Y);if(y<-160||y>H+180||x<-130||x>W+130)return;
 if(!building){let c=make(222);dot(c,119,162,90,32,'#2a2c1566');c.drawImage(atlas,0,1024,256,256,15,7,192,192);building=c.canvas}
 ctx.drawImage(building,x-111,y-127)
};
const kinds={simona:0,sword:1,rifle:2,officer:3};
function actor(type,stride,weapon){
 let col=kinds[type],hero=col===0,key=type+stride+weapon;
 if(figs.has(key))return figs.get(key);
 let c=make(160);c.translate(80,80);c.scale(2,2);c.lineCap='round';
 dot(c,2,6,16,12,'#10221766');
 const line=(x,y,u,v,s,w)=>{c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=s;c.lineWidth=w;c.stroke()};
 const w=hero?63:56,h=hero?55:49;
 c.shadowColor='#110e09';c.shadowBlur=3;c.shadowOffsetY=2;
 c.drawImage(atlas,col*256,(1+stride)*256,256,256,-w/2,-h*.51,w,h);c.shadowColor='transparent';c.shadowBlur=0;
 if(hero){window.piraliDress(c,type,stride*1.5);
 const X=weapon==='shotgun'?5.5:weapon==='sword'?16:10.4;
 line(12,-3,X,-11,'#251b16',5.5);line(11,-4,X-1,-10,'#996a3b',1);
 }else{
 line(10,-4,11,-11,'#3b2620',4);line(11,-9,11,-15,'#e2aa71',4);
 if(col===2){line(11,-6,11,-31,'#281717',4.9);line(10,-7,10,-28,'#ac6431',2.1);line(11,-23,11,-35,'#232129',3.1);line(10,-24,10,-34,'#b6bdc0',.85)}
 else if(col===1){line(11,-14,10,-34,'#27343e',4.1);line(11,-14,10,-34,'#e0f1ff',2.8);line(6,-15,16,-15,'#eab345',2.4)}
 else {line(11,-11,11,-24,'#211c1d',5);line(10,-14,10,-24,'#c0cfd9',2)}
 line(-8,9,8,9,'#371d11',2.3);line(-8,8,8,8,'#d59850',.9);
 for(let i of [-1,1]){line(i*8,-5,i*13,-4,'#522519',2.7);line(i*9,-5,i*13,-4,col>2?'#ffe48b':'#f45632',1.6)}
 }
 figs.set(key,c.canvas);return c.canvas
}
window.fastArt=ready;
window.fastBody=(type,speed,weapon,motion,pose)=>{
 if(!ready()||!(type in kinds))return false;
 if(type==='simona'){if(dashing)ctx.globalAlpha=.58;else if(invincible&&Math.floor(performance.now()/85)%2===0)ctx.globalAlpha=.67}
 let stride=speed>.12?Math.round(Math.sin(frame*.26+kinds[type])):0;
 ctx.translate(pose?.sideShift||0,-(motion?.bob||0)-(pose?.impact||0));
 ctx.drawImage(actor(type,stride,weapon),-40,-40,80,80);return true
};
window.foeStatus=e=>{
 let x=sx(e.x),y=sy(e.y),off=e.etype==='officer';
 if(e.maxHp>1){ctx.fillStyle='#211a13';ctx.fillRect(x-18,y-e.r-12,36,6);ctx.fillStyle=off?'#e9aa29':e.etype==='rifle'?'#bf3523':'#488846';ctx.fillRect(x-17,y-e.r-11,e.hp/e.maxHp*34,4)}
 if(e.state==='alert'){ctx.font='bold 10px serif';ctx.textAlign='center';ctx.fillStyle='#fc0';ctx.fillText('!',x,y-e.r-16)}
}
})();