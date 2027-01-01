/* PIRALI 2.0: painted-style, cached top-down boss art. VISUAL ONLY. */
(()=>{'use strict';
const TAU=Math.PI*2,cache=new Map();
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
function canvas(w,h=w){const c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')}
function el(c,x,y,rx,ry,col,a=0){c.beginPath();c.ellipse(x,y,rx,ry,a,0,TAU);c.fillStyle=col;c.fill()}
function line(c,x,y,u,v,col,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.stroke()}
function shape(c,points,fill,stroke,width=.8){c.beginPath();points.forEach((p,i)=>{if(!i)c.moveTo(...p);else if(p.length===6)c.bezierCurveTo(...p);else if(p.length===4)c.quadraticCurveTo(...p);else c.lineTo(...p)});c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.lineJoin='round';c.stroke()}}
function grad(c,x,y,u,v,stops){let g=c.createLinearGradient(x,y,u,v);for(const [a,b]of stops)g.addColorStop(a,b);return g}
function radial(c,x,y,r,stops){let g=c.createRadialGradient(x,y,0,x,y,r);for(const [a,b]of stops)g.addColorStop(a,b);return g}
function general(variant,phase,rage){
 const id=`g${variant}:${phase}:${+rage}`;if(cache.has(id))return cache.get(id);
 const c=canvas(224);c.translate(112,112);c.scale(2,2);const p=phase<0?0:phase*TAU/8,s=phase<0?0:Math.sin(p),q=phase<0?0:Math.cos(p);
 const navy=variant===0,base=navy?'#23382f':'#38292e',light=navy?'#587166':'#73515a',dark=navy?'#121f1d':'#1d151a',gold='#c6a15a',brass='#8b6731';
 // Feet, coat skirts and shoulder weight move in opposing phases.
 for(const k of [-1,1]){const y=15+k*s*4;el(c,k*8,y,5.2,8,'#100f0e',k*.13);el(c,k*8-.8,y-1.5,3.5,5.5,'#53463c',k*.13);line(c,k*8-2,y+1,k*8+2,y+1,'#211c19',1.1)}
 const skirt=grad(c,-24,-4,26,29,[[0,light],[.36,base],[1,dark]]);
 shape(c,[[-15,1],[-21,18+s],[-12,28+s],[-4,21],[0,26],[6,21],[13,28-s],[22,15-s],[15,0]],skirt,'#171611',1.1);
 for(const k of [-1,1]){line(c,k*8,6,k*13+s*k,21,navy?'#304b3b':'#80505a',1);line(c,k*13,8,k*18+s,17,dark,1.15)}
 const coat=grad(c,-24,-20,22,19,[[0,light],[.23,base],[.62,base],[1,dark]]);
 shape(c,[[-13,-15],[-25,-13,-27,-4,-24,5],[-17,14],[-8,19],[8,19],[18,14],[24,5],[27,-4,25,-13,13,-15]],coat,'#100e0e',1.4);
 // Lapels, woven seams, shoulder braid, brass buttons.
 shape(c,[[-7,-13],[-17,-12],[-9,4],[-4,-1],[0,11],[3,-1],[9,4],[17,-12],[7,-13]],navy?'#29372d':'#4b2833','#171b18',.8);
 line(c,-2,0,-1,18,'#1d1715',1.5);line(c,2,0,2,18,'#857564',.5);
 for(let k=0;k<5;k++){el(c,1,2+k*3.1,1.15,1.15,gold);el(c,.65,1.6+k*3.1,.45,.45,'#f5db94')}
 for(const k of [-1,1]){
  shape(c,[[k*13,-12],[k*24,-9],[k*25,-3],[k*17,0],[k*12,-6]],grad(c,k*13,-13,k*24,0,[[0,'#f2d48c'],[.4,gold],[1,brass]]),'#624620',.7);
  for(let n=0;n<5;n++){line(c,k*(17+n*1.6),-3.5,k*(17+n*1.7),1.5,brass,1);line(c,k*(17+n*1.6)-.5,-3.5,k*(17+n*1.7)-.5,.5,'#e4bd71',.4)}
  line(c,k*21,1,k*(22+q*.7),8+s*k,dark,7);line(c,k*20,1,k*(21+q*.7),8+s*k,light,4.2);el(c,k*(21+q*.7),8+s*k,3.3,3.2,'#b77f50');
 }
 line(c,-14,2,11,14,'#382720',4.2);line(c,-14,1,11,13,gold,2);line(c,-14,1,11,13,'#eed18f',.55);
 line(c,-13,12,13,12,'#1b1413',4);el(c,0,12,3,2.6,'#aa843c');el(c,0,12,1.65,1.1,'#59441f');
 for(let i=0;i<(navy?4:6);i++){const x=-11+(i%3)*3.8,y=-1+Math.floor(i/3)*5;line(c,x,y-2,x,y+1,i%2?'#8e2724':'#d8c9a0',1.8);el(c,x,y+2,1.55,1.55,i%2?'#bcb6a4':'#d8ac4c');el(c,x-.3,y+1.7,.55,.55,'#ffdf9a')}
 // Skin, moustache and peaked cap in overhead perspective.
 el(c,0,-12,9.5,10.4,radial(c,-3,-16,18,[[0,'#d7b08b'],[.6,'#aa7955'],[1,'#61432d']]));el(c,-8,-11,2.5,3,'#a97856');el(c,8,-11,2.5,3,'#a97856');
 shape(c,[[-7,-8],[-3,-6,0,-4,2,-6],[4,-8],[8,-8],[7,-4,1,-3,0,-5],[-5,-4,-8,-5,-7,-8]],'#523528',null);
 el(c,0,-17.5,11.7,11.1,'#100f10');el(c,-.8,-18.5,10.4,9.1,radial(c,-5,-23,22,[[0,light],[.6,navy?'#28352f':'#3f272d'],[1,'#101517']]));
 shape(c,[[-10,-15],[0,-12],[10,-15],[10,-11],[0,-7],[-10,-11]],navy?'#71312c':'#654343','#131619',.7);line(c,-9,-13,9,-13,gold,1.4);el(c,0,-13.5,2.0,1.9,'#e2c16c');el(c,-.3,-13.7,.6,.6,'#fff0b7');
 // Sabre with curved spine, brass basket and leather grip, held at wrist.
 c.save();c.translate(21+q*.7,8+s);c.rotate(-.40+q*.10+(rage?.14:0));line(c,0,7,0,-5,'#65442c',4.1);line(c,-6,-4,6,-4,gold,2.4);shape(c,[[-2,-5],[-4,-19],[-1,-35],[3,-41],[3,-24],[2,-5]],grad(c,-4,-3,5,-39,[[0,'#535760'],[.35,'#c8ccd0'],[.7,'#8b979d'],[1,'#f1e9db']]),'#242b2d',.7);line(c,-1.3,-8,-1.8,-32,'#efefdf',.75);c.restore();
 if(rage){line(c,-17,7,-10,13,'#a04436',1.3);line(c,14,7,11,17,'#a04436',1.3)}
 cache.set(id,c.canvas);return c.canvas;
}
function devil(phase,rage){
 const id=`d${phase}:${+rage}`;if(cache.has(id))return cache.get(id);
 const c=canvas(400);c.translate(200,200);c.scale(2,2);const wave=Math.sin(phase*TAU/8),step=Math.cos(phase*TAU/8);
 // Tattered leathery wing membranes, with layered rib bones and torn edges.
 for(const k of [-1,1]){c.save();c.scale(k,1);const tip=wave*4;
  const wing=grad(c,16,8,85,-57,[[0,'#2b181e'],[.36,rage?'#702b27':'#54252b'],[.78,'#301b24'],[1,'#17141b']]);
  shape(c,[[14,12],[31,-7],[36,-25,58,-49,88,-55-tip],[82,-36],[86,-16],[69,-25],[58,-5],[50,-15],[39,14],[31,8],[21,26]],wing,'#2b1516',1.8);
  for(const [x,y]of [[86,-53-tip],[69,-25],[50,-15],[39,14]]){line(c,17,9,x,y,'#623834',2.1);line(c,18,8,x-1,y-1,'#b17051',.55)}
  for(let i=0;i<5;i++)line(c,33+i*5,-7-i*4,39+i*5,-10-i*4,'#8a4538',.8);
  c.restore();}
 // Tail curves away from the body, ending in a sharp dark barb.
 c.beginPath();c.moveTo(9,25);c.bezierCurveTo(43,43+wave*3,47,-10,68,3+wave*5);c.lineCap='round';c.lineWidth=7;c.strokeStyle='#30191e';c.stroke();c.lineWidth=3;c.strokeStyle='#74362c';c.stroke();
 shape(c,[[67,3+wave*5],[58,-9+wave*5],[78,-4+wave*5],[71,8+wave*5]],'#492621','#1f1214',1);
 for(const k of [-1,1]){const y=22+k*step*3;shape(c,[[k*6,13],[k*17,14],[k*18,y+9],[k*8,y+11]],'#1b1419','#0a090d',1.3);line(c,k*10,y,k*15,y+3,'#6a392b',1)}
 // Blackened segmented armour; no cartoon face.
 const armour=grad(c,-25,-25,26,29,[[0,'#81463a'],[.26,'#4b2627'],[.53,'#2b1b21'],[1,'#140f17']]);
 shape(c,[[-14,-25],[-30,-15],[-29,8],[-15,29],[0,34],[15,29],[29,8],[30,-15],[14,-25]],armour,'#160f14',1.6);
 for(const k of [-1,1]){
  shape(c,[[k*13,-19],[k*32,-16],[k*36,-5],[k*25,5],[k*16,-2]],grad(c,k*12,-18,k*34,4,[[0,'#aa6a50'],[.45,'#57302d'],[1,'#21141a']]),'#211419',1);
  for(let n=0;n<4;n++){const y=2+n*5;shape(c,[[k*2,y-2],[k*15,y-5],[k*21,y],[k*12,y+5],[k*2,y+3]],n%2?'#3e2427':'#55302b','#20151b',.9);line(c,k*4,y-1,k*14,y-4,'#ab6650',.7)}
  line(c,k*25,0,k*(28+step*.9),17+wave*k,'#26161a',11);line(c,k*25,0,k*(28+step*.9),17+wave*k,'#66382e',6);el(c,k*(28+step*.9),17+wave*k,5,4.6,'#8e513b');
 }
 // Heavy horned skull with angular brow, recessed eyes and a scorched jaw.
 shape(c,[[-14,-27],[-19,-17],[-15,-6],[-8,1],[0,5],[8,1],[15,-6],[19,-17],[14,-27]],grad(c,-14,-30,15,5,[[0,'#d0ae82'],[.24,'#957558'],[.58,'#584035'],[1,'#2a1c20']]),'#211418',1.5);
 for(const k of [-1,1]){
  c.save();c.scale(k,1);shape(c,[[9,-24],[21,-34,27,-52,20,-64],[38,-54,36,-31,18,-18]],grad(c,10,-20,26,-62,[[0,'#332320'],[.3,'#785943'],[.75,'#d0b58a'],[1,'#f0d5a5']]),'#33231d',1.25);
  for(let i=0;i<4;i++)line(c,15+i*3,-29-i*6,20+i*2,-27-i*6,'#6a503b',.75);
  shape(c,[[3,-16],[14,-19],[12,-11],[4,-9]],'#140b12',null);shape(c,[[4,-14],[12,-16],[10,-12],[5,-11]],rage?'#ffe3a0':'#f5ac52',null);line(c,5,-13,10,-14,'#fff1be',.7);c.restore();}
 shape(c,[[-3,-8],[0,-12],[3,-8],[1,-4],[-1,-4]],'#211316',null);shape(c,[[-8,-2],[0,-4],[8,-2],[4,4],[-4,4]],'#271719',null);
 for(let i=-3;i<=3;i++)line(c,i*2,-1,i*2,1.4,'#b9946d',.7);
 // Ancient scorched trident, fixed to the animated right wrist.
 c.save();c.translate(28+step*.9,17+wave);c.rotate(-.25+wave*.04);line(c,0,27,0,-44,'#32231d',5.5);line(c,-.7,26,-.7,-44,'#a67849',2);
 for(const k of [-1,1]){line(c,0,-37,k*12,-45,'#453027',5);line(c,k*12,-45,k*12,-60,'#b98758',3.8);shape(c,[[k*12,-65],[k*8,-55],[k*12,-57],[k*16,-55]],'#d1ab72','#5a3b27',.65)}
 line(c,0,-34,0,-66,'#b98758',3.8);shape(c,[[0,-73],[-4,-62],[0,-64],[4,-62]],'#d8b17c','#5a3b27',.7);c.restore();
 cache.set(id,c.canvas);return c.canvas;
}
const glow=canvas(200),g=radial(glow,100,100,97,[[0,'#b846292b'],[.45,'#a62c1b39'],[1,'#b62c1900']]);glow.fillStyle=g;glow.fillRect(0,0,200,200);
const redGlow=canvas(200),rg=radial(redGlow,100,100,97,[[0,'#ff783055'],[.5,'#a62c1b55'],[1,'#d8381900']]);redGlow.fillStyle=rg;redGlow.fillRect(0,0,200,200);
drawBoss=function(b){if(!b?.alive)return;const devilBoss=level===10;const x=sx(b.x),y=sy(b.y);const pad=devilBoss?124:85;if(x<-pad||y<-pad||x>W+pad||y>H+pad)return;
 const speed=Math.hypot(b.vx||0,b.vy||0),moving=speed>.055;const motion=window.PiraliAlphaMotion?.sample(b,'general',b.ang,speed,b.sT||0,b.charging||b.groundSlamActive);const angle=Number.isFinite(motion?.angle)?motion.angle:b.ang||0;
 const phase=devilBoss?Math.floor((frame/6)%8):moving?((Math.floor((motion?.phase||frame*.12)*4/Math.PI)%8)+8)%8:-1;
 ctx.save();ctx.translate(x,y);el(ctx,4,9,devilBoss?38:29,devilBoss?13:9,'#130e1270');
 if(devilBoss||b.rageMode)ctx.drawImage((b.rageMode?redGlow:glow).canvas,-(devilBoss?100:56),-(devilBoss?100:56),devilBoss?200:112,devilBoss?200:112);
 // Preserve telegraph visibility while replacing the old doubled body.
 if(b.charging||b.groundSlamActive){ctx.strokeStyle=b.charging?'#f4ae55b8':'#f15635b8';ctx.lineWidth=3;ctx.setLineDash([7,5]);ctx.lineDashOffset=-frame*.35;ctx.beginPath();ctx.arc(0,0,b.r+14,0,TAU);ctx.stroke();ctx.setLineDash([])}
 ctx.save();ctx.rotate(angle+Math.PI/2+(motion?.lean||0)*.35);ctx.translate(0,-(motion?.bob||0)*.55);if(b.hf>0&&Math.floor(b.hf)%2===0)ctx.globalAlpha=.65;
 if(devilBoss)ctx.drawImage(devil(phase,!!b.rageMode),-100,-100,200,200);else{const v=b===window.PiraliDualGenerals?.second?.()?1:0;ctx.drawImage(general(v,phase,!!b.rageMode),-56,-56,112,112)}ctx.restore();
 if(devilBoss){ctx.fillStyle='#211019';ctx.fillRect(-31,72,62,6);ctx.fillStyle=b.rageMode?'#ff7b3a':'#b64135';ctx.fillRect(-30,73,60*clamp(b.hp/b.maxHp,0,1),4)}
 ctx.restore();
};
// Stage eleven reuses generals, not the devil; restore the accurate localized title.
const previous=updateBossUI;updateBossUI=function(...a){let out=previous.apply(this,a);if(level===11&&boss?.alive){const label=document.getElementById('boss-lbl');const t=window.PiraliLanguage?.t?.('boss')||'⚔ რუსი გენერალი — ბოსი';if(label&&label.textContent!==t)label.textContent=t;}return out};
window.PiraliVisual20=Object.freeze({version:'2.0-visual',cacheSize:()=>cache.size});
})();
