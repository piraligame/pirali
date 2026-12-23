/* Cached world-space detail. Independent seed preserves the game's random sequence. */
(()=>{
let seed=715,random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
function sheet(w){const a=document.createElement('canvas');a.width=a.height=w;return a.getContext('2d')}
function spot(c,x,y,w,h,color,r=0){c.beginPath();c.ellipse(x,y,w,h,r,0,7);c.fillStyle=color;c.fill()}
function glow(c,x,y,r,color){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'transparent');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
function poly(c,color,...v){c.fillStyle=color;c.beginPath();for(let i=0;i<v.length;i+=2)c.lineTo(v[i],v[i+1]);c.closePath();c.fill()}
let turf=sheet(512),dust=sheet(512);
for(let i=0;i<130;i++){let x=random()*512,y=random()*512,r=30+random()*62;for(let a of [-512,0,512])for(let b of [-512,0,512])glow(turf,x+a,y+b,r,i%3?'#0b353325':'#ffdd6940')}
for(let i=0;i<9900;i++){
 let x=random()*512,y=random()*512,k=random();
 spot(turf,x,y,.3+k*.53,.55+random()*2.2,i%2?'#142c1645':'#e7dc7534',k*2-1);
 if(i%10===0){spot(turf,x,y+1,3,.9,'#14241040');for(let j=-1;j<2;j++)poly(turf,j===0?'#f4e58d7a':'#30431966',x-1,y,x+j*3,y-2-k*4,x+1,y)}
 spot(dust,x,y,.5+k*1.3,.35+k*.45,i%3?'#58311237':'#fff4ad70',k-.5);
 if(i%80===0){spot(dust,x,y,3,1.8,'#45291480');spot(dust,x-.5,y-.9,2.6,1.3,'#e8cf98')}
}
const cache=new Map();
function foliage(kind,v,shade){
 const id=kind+v+shade;if(cache.has(id))return cache.get(id);
 const c=sheet(164);c.translate(82,94);
 const pine=kind==='pine',birch=kind==='birch';
 const cols=shade===1?['#131d21','#173932','#285544','#3d7560','#70a46b']:shade===2?['#452916','#6f451d','#967432','#c68e38','#f0c772']:pine?['#0d2a24','#154334','#226046','#428059','#8caf62']:birch?['#233c16','#4f6c21','#849330','#a4b949','#e0d466']:['#162f1e','#265023','#427928','#78a33b','#aec746'];
 spot(c,10,14,55,26,'#0b1c1359',.24);
 c.fillStyle='#472713';c.fillRect(-6,-39,12,57);c.fillStyle='#a0723c';c.fillRect(-4,-33,3,48);
 if(pine){
 for(let k=0;k<5;k++){let w=46-7*k,y=6-k*14;
 for(let j=0;j<22;j++){let u=j/21*2-1,x=w*u;poly(c,cols[u<0?2:1],0,y-35,x-6,y+random()*6,x+6,y-4);poly(c,cols[u<0?3:2],-2,y-34,x-4,y-4,x+3,y-10)}
 for(let j=0;j<35;j++){let x=(random()-.5)*w*1.6;spot(c,x,y-18+Math.abs(x)*10/w,4,1.3,cols[x<0?4:3],x<0?-.8:.8)}
 }
 }else{
 c.translate(0,birch?-30:kind==='bush'?-5:-9);
 for(let z=0;z<22;z++){let a=z*2.4,r=36*Math.sqrt(1-z/22),x=Math.sin(a)*r,y=Math.cos(a)*r*.83,s=16+random()*9;
 spot(c,x,y,s,s*.89,cols[0]);
 for(let j=0;j<43;j++){let u=(random()-.5)*s*1.6,b=(random()-.5)*s*1.45,n=Math.min(4,Math.max(1,Math.floor(2.3-(x+y)/49-(u+b)/15+random())));spot(c,x+u,y+b,3+random()*4,2+random()*4,cols[n],random()*3)}
 }
 }
 cache.set(id,c.canvas);return c.canvas
}
window.piraliTree=(t,x,y,night,desert)=>{
 if(!['oak','pine','birch','bush'].includes(t.kind))return false;
 const d=t.r/50;
 ctx.drawImage(foliage(t.kind,Math.abs(Math.floor(t.x))%4,night?1:desert?2:0),x-82*d,y-94*d,164*d,164*d);return true
};
let prev=drawBG,road,ref,grass,gravel;
drawBG=function(){
 prev();if(level>9)return;
 if(!grass){grass=ctx.createPattern(turf.canvas,'repeat');gravel=ctx.createPattern(dust.canvas,'repeat')}
 ctx.save();ctx.translate(-camX,-camY);ctx.fillStyle=grass;ctx.fillRect(camX,camY,W,H);
 if(path?.length>1&&level!==3&&level!==4&&level!==6){
 if(ref!==path){ref=path;road=new Path2D();road.moveTo(path[0].x,path[0].y);for(let i=1;i<path.length-1;i++){let a=path[i],b=path[i+1];road.quadraticCurveTo(a.x,a.y,(a.x+b.x)/2,(a.y+b.y)/2)}road.lineTo(path.at(-1).x,path.at(-1).y)}
 ctx.lineCap=ctx.lineJoin='round';
 function line(w,s){ctx.lineWidth=w;ctx.strokeStyle=s;ctx.stroke(road)}
 line(83,'#64401f48');line(74,'#eab96940');line(66,gravel);
 ctx.globalAlpha=.36;ctx.setLineDash([12,5,25,4,6,1]);for(let side of [-1,1]){ctx.save();ctx.translate(17*side,0);line(3,'#65472e');ctx.translate(-1,0);line(1,'#ebd79f');ctx.restore()}
 }
 ctx.restore()
};
})();
window.cartFinish=function(c){
 let g=c.createLinearGradient(0,-16,0,11);g.addColorStop(0,'#d69c52');g.addColorStop(.5,'#9d6030');g.addColorStop(1,'#543016');c.fillStyle=g;c.fillRect(-33,-16,66,26);
 for(let y of [-10,-3,4]){c.fillStyle='#4f2d13';c.fillRect(-33,y,66,1.6);c.fillStyle='#ffc578';c.fillRect(-33,y+1.7,66,.8)}
 for(let x of [-27,0,27]){c.fillStyle='#342a25';c.fillRect(x-2,-17,5,28);c.fillStyle='#d8ad73';for(let y of [-14,7])c.fillRect(x,y,1.7,2)}
 for(let x of [-23,23]){c.save();c.translate(x,20);c.strokeStyle='#ad7345';c.lineWidth=1.7;c.beginPath();c.arc(0,0,8.5,0,7);c.stroke();for(let i=0;i<4;i++){c.rotate(Math.PI/4);c.fillStyle='#94603b';c.fillRect(-8,-.9,16,1.8)}c.fillStyle='#dfc083';c.fillRect(-2,-2,4,4);c.restore()}
};
(()=>{
const base=drawChurch;
drawChurch=function(){
 base();if(level!==1&&level!==2)return;
 let x=sx(CHURCH_X),y=sy(CHURCH_Y);if(y<-140||y>H+180||x<-140||x>W+140)return;
 ctx.save();ctx.translate(x,y);
 function rect(x,y,w,h,s){ctx.fillStyle=s;ctx.fillRect(x,y,w,h)}
 function shape(d,f,s,w=1){let p=new Path2D(d);if(f){ctx.fillStyle=f;ctx.fill(p)}if(s){ctx.strokeStyle=s;ctx.lineWidth=w;ctx.stroke(p)}}
 for(let i=0;i<3;i++){rect(-25-i*4,44+6*i,50+8*i,6,'#675840');rect(-25-i*4,44+6*i,50+8*i,4,'#d1b993')}
 for(let d of [-1,1]){
 ctx.save();ctx.scale(d,1);
 for(let i=0;i<5;i++){rect(17,1+i*8,24,1,'#63523880');rect(20+i%2*10,2+i*8,1,7,'#63523880')}
 shape('M14 43V4Q14 -9 0 -11',null,'#e3c693',3);
 rect(2,3,10,39,'#60371c');rect(5,3,1,39,'#341e0d');rect(10,3,1,39,'#31190c');
 for(let i of [10,32]){rect(1,i,12,2,'#281913');rect(8,i,1.5,1.5,'#ffc66b')}
 rect(3,21,3,3,'#efbb56');rect(21,-32,1.8,16,'#28170c');rect(16,-25,12,1.5,'#28170c');
 shape('M0 -43L48 -43 0 -68Z',d===1?'#74452b':'#b26434','#482a1e',1.5);
 for(let i=0;i<6;i++)shape('M0 -66L'+i*7+' -44',null,'#e5a05f',.8)
 ctx.restore()
 }
 rect(-14,-67,28,15,'#c3a679');for(let i=-9;i<10;i+=9)rect(i,-65,3,10,'#382416');
 shape('M-22 -67L0 -91 22 -67Q0 -62 -22 -67Z','#894622','#5d371e',1.5);
 for(let i=-18;i<=18;i+=5)shape('M0 -89L'+i+' -67',null,'#d39855',1.3);
 ctx.restore()
}
})();