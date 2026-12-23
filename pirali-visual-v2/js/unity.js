/* Unity orthographic art pass. All distances in original game units. */
(()=>{
const art=new Image(),soil=new Image();art.src='assets/unity.png';soil.src='assets/meadow.jpg';
const ready=()=>art.complete&&art.naturalWidth===1280;
const frameArt=(col,row,x,y,w,h)=>ctx.drawImage(art,col*256,row*256,256,256,x,y,w,h);
function shade(x,y,w,h,a){ctx.save();ctx.translate(x,y);ctx.scale(w,h);const g=ctx.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba(9,9,4,'+a+')');g.addColorStop(.65,'rgba(12,13,5,'+a*.66+')');g.addColorStop(1,'#0000');ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore()}
const role={simona:0,sword:1,rifle:2,officer:3,general:4};
window.unityBody=(type,speed,weapon,lean,motion)=>{
 if(!ready())return false;
 let col=role[type],hero=col===0;
 let stride=speed>.12?Math.round(Math.sin(frame*.26+col)*.98):0;
 shade(2,6,20,16,.72);
 let w=hero?63:57,h=hero?55:50;
 frameArt(col,1+stride,-w/2,-h*.51,w,h);
 ctx.save();ctx.lineCap='round';
 function line(x,y,X,Y,s,b){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.strokeStyle=s;ctx.lineWidth=b;ctx.stroke()}
 if(hero){
 const x=weapon==='shotgun'?5.5:weapon==='sword'?16:10.4;
 line(11,-5,x,-11,'#29252a',5.5);line(10,-5,x-1,-10,'#8e7356',1);
 line(-9,-4,7,7,'#1f1310',4.3);
 for(let i=0;i<8;i++){let x=-9+i*2.25,y=-4+i*1.48;line(x,y,x+1.4,y-2.3,'#a66830',1.64);line(x+1,y-1.9,x+1.4,y-2.6,'#ffda7b',1.33)}
 line(-1,-14,0,-3,'#938264',.96);line(0,-3,6,-8,'#171317',1);
 line(-11,13,-4,17,'#c89455',.95);
 line(-9,-11,-1,-3,'#18141a',1);line(-9,-10,-1,-2,'#af8658',.6);
 }else{
 line(10,-4,11,-11,'#3b2620',4);line(10,-3,11,-10,'#a86644',1.3);
 if(col!==4){const rifle=col===2;
 line(11,-9,11,-15,'#e2aa71',4);
 if(rifle){line(11,-6,11,-31,'#281717',4.9);line(10,-7,10,-28,'#ac6431',2.1);line(11,-23,11,-35,'#232129',3.1);line(10,-24,10,-34,'#c5beb4',.85);line(9,-21,12,-21,'#f8bf62',1)}
 else if(col===1){line(11,-14,10,-34,'#27343e',4.1);line(11,-14,10,-34,'#e0f1ff',2.8);line(6,-15,16,-15,'#eab345',2.4)}
 else {line(11,-11,11,-24,'#211c1d',5);line(10,-14,10,-24,'#c0cfd9',2)}}
 line(-8,9,8,9,'#371d11',2.3);line(-8,8,8,8,'#d59850',.9);
 line(-6,-10,6,-10,'#26191e',1.4);line(-5,-11,5,-11,col===1?'#cec674':'#ff8446',.9);
 for(let i of [-1,1]){line(i*8,-5,i*13,-4,'#522519',2.7);line(i*9,-5,i*13,-4,col>2?'#ffe48b':'#f45632',1.6)}
  }
 ctx.restore();return true
};
window.unityReady=ready;function snag(x,y,r){
 ctx.save();ctx.translate(x,y);ctx.scale(r/18,r/18);shade(8,4,21,6,.56);
 const branch=(d,s,w)=>{ctx.beginPath();ctx.strokeStyle=s;ctx.lineWidth=w;ctx.stroke(new Path2D(d))};ctx.lineCap='round';
 for(let i=0;i<2;i++){let color=i?'#a06b40':'#311e13';branch('M-5 3L0 0 2 -12 -2 -21 1 -29',color,i?1.5:5);branch('M0 -10L-8 -17 -15 -15M1 -7L9 -14 13 -22M0 -2L7 3',color,i?1:3);branch('M-8 -17L-10 -23M11 -17L17 -17M-1 -19L4 -24M-1 -20L-7 -28',color,i?.55:1.6);ctx.translate(-.9,-.3)}
 ctx.restore()
}
window.unityCrate=c=>{
 c.save();let g=c.createLinearGradient(-20,-20,21,21);g.addColorStop(0,'#cf9151');g.addColorStop(1,'#573016');c.fillStyle=g;c.fillRect(-21,-21,42,42);
 for(let j=-16;j<=16;j+=8){c.fillStyle='#39220f';c.fillRect(j,-19,1.5,38);c.fillStyle='#c17e37';c.fillRect(j+1.5,-19,1,38)}
 for(let i=0;i<4;i++){c.rotate(Math.PI/2);c.fillStyle='#362316';c.fillRect(-21,-21,42,6);c.fillStyle='#ab6a35';c.fillRect(-20,-20,40,4);c.fillStyle='#f0c78f';c.fillRect(-20,-20,39,1);c.fillRect(-19,-19,2,2)}
 c.rotate(.785);c.fillStyle='#452510';c.fillRect(-23,-3,46,7);c.fillStyle='#d8a76f';c.fillRect(-22,-3,44,4);c.restore()
};
const v1=window.piraliTree;
window.piraliTree=(t,x,y,n,d)=>{
 if(ready()&&t.kind==='dead'){snag(x,y,t.r);return true}if(!ready()||t.kind==='grave-cross')return v1(t,x,y,n,d);
 const k=t.kind==='pine'?1:t.kind==='rock'?3:(d||t.kind==='birch'&&t.x%4<1)?2:t.kind==='birch'||t.kind==='bush'?4:0;
 const w=t.r*(k===3?3.3:k===1?3.2:t.kind==='bush'?2.66:3.24);
 ctx.save();if(n)ctx.globalAlpha*=.78;
 shade(x+w*.21,y+w*.17,w*.53,w*.35,.62);
 ctx.translate(x,y);if(k!==1)ctx.rotate(.55*Math.sin(t.x*3.17));
 frameArt(k,3,-w*.5,-w*(k===1?.74:.58),w,w);
 ctx.restore();return true
};
const church=drawChurch;
drawChurch=function(){
 if(!ready()||level>2)return church();
 const x=sx(CHURCH_X),y=sy(CHURCH_Y);if(y<-200||y>H+200||x<-200||x>W+200)return;
 shade(x+20,y+21,107,68,.7);frameArt(0,4,x-96,y-121,192,192);
};
let texture;
window.unityGrass=()=>{
 if(!soil.complete||!soil.naturalWidth||level>9)return;
 texture??=ctx.createPattern(soil,'repeat');
 ctx.save();ctx.translate(-camX,-camY);ctx.globalAlpha=level<=2?.94:.46;ctx.fillStyle=texture;ctx.fillRect(camX,camY,W,H);
 ctx.fillStyle=level===2?'#0c665d66':level===1?'#739e321c':'#6d572b28';ctx.fillRect(camX,camY,W,H);ctx.restore()
};
let current,edges;
function borders(){
 let seed=455;const rand=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);
 const rows=[];let a=path[0];
 for(let i=1;i<path.length;i++){
 const b=path[i],v=path[i+1]||b,ex=(b.x+v.x)/2,ey=(b.y+v.y)/2;
 const N=Math.ceil((Math.hypot(a.x-b.x,a.y-b.y)+Math.hypot(ex-b.x,ey-b.y))/3);
 for(let j=0;j<N;j++){
 const t=j/N,u=1-t,x=a.x*u*u+2*u*t*b.x+t*t*ex,y=a.y*u*u+2*u*t*b.y+t*t*ey,dx=u*(b.x-a.x)+t*(ex-b.x),dy=u*(b.y-a.y)+t*(ey-b.y),r=Math.hypot(dx,dy)||1;
 for(let side of [-1,1]){
 let d=side*(39+rand()*7),X=x+d*dy/r,Y=y-d*dx/r;
 rows.push([X,Y,rand()*4+.6,rand()*5-2.5,Math.floor(rand()*5)])}
 }
 a={x:ex,y:ey}
 }
 return rows
}
const bg=drawBG;
drawBG=function(){
 bg();if(level>2||!path?.length)return;
 if(current!==path){edges=borders();current=path}
 ctx.save();ctx.translate(-camX,-camY);
 const hues=level===2?['#0d422c','#427352','#628458','#947b46','#b39a60']:['#273d15','#4a571a','#78902b','#8b6c36','#c59a53'];
 for(let k=0;k<hues.length;k++){ctx.fillStyle=hues[k];ctx.globalAlpha=.56;ctx.beginPath();
 for(let i=0;i<edges.length;i++){let e=edges[i];if(e[4]!==k||e[1]<camY-10||e[1]>camY+H+10)continue;const x=e[0],y=e[1],r=e[2];ctx.moveTo(x-1.1,y+r*.35);ctx.lineTo(x+e[3],y-r);ctx.lineTo(x+1,y);ctx.lineTo(x+2,y-r*.7);ctx.lineTo(x+1.7,y+r*.44)}
 ctx.fill()}
 ctx.restore()
};
})();