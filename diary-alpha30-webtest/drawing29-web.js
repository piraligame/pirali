(()=>{
'use strict';
const by=id=>document.getElementById(id);
const key='dgiuri_web030_drawing_notes';
const colors=['#1e293b','#e13e50','#2164bb','#198766','#9c55ad','#d08a20'];
let notes=[],readError=false;
try{const raw=JSON.parse(localStorage.getItem(key)||'[]');if(!Array.isArray(raw))throw Error();notes=raw;}catch(e){readError=true;}
let editing=null,strokes=[],current=null,color=0;
const section=document.createElement('section');section.id='draw29';section.className='page';
section.innerHTML='<div class="addonBack"><button class="secondary" id="drawBack">‹ სხვა</button></div><div class="hrow"><h1 class="h1">ხატვა</h1><button class="primary" id="drawNew">+ ახალი ნახატი</button></div><p class="muted tiny">დახატე, დაამატე ტექსტი და შეინახე.</p><div id="drawList"></div><article class="panel" id="drawEditor" hidden><div class="hrow"><b class="paneltitle">ახალი ნახატი</b><button class="secondary" id="drawCancel">გაუქმება</button></div><input class="fieldinput" id="drawTitle" placeholder="სათაური (არასავალდებულო)" maxlength="160"><canvas id="drawCanvas" width="1000" height="750" aria-label="სახატავი დაფა"></canvas><div id="drawPalette"></div><label class="field">ფანქრის სისქე <input type="range" id="drawWidth" min="3" max="25" value="8"></label><div class="hrow"><button class="secondary" id="drawUndo">↶ უკან</button><button class="secondary" id="drawClear">გასუფთავება</button></div><textarea class="fieldinput" id="drawText" rows="3" maxlength="30000" placeholder="დამატებითი ჩანაწერი"></textarea><label><input id="drawPin" type="checkbox"> ზემოთ მიმაგრება</label><div class="hrow"><button class="primary" id="drawSave">შენახვა</button><button class="secondary" id="drawDelete" hidden>წაშლა</button></div></article><p id="drawStatus" role="status" class="muted tiny"></p>';
document.querySelector('main').append(section);
const canvas=by('drawCanvas'),ctx=canvas.getContext('2d');
const paint=(c,items)=>{let g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);for(const s of items){if(!s.points?.length)continue;g.strokeStyle=g.fillStyle=colors[s.color]||colors[0];g.lineWidth=(s.width||8)*c.width/1000;g.lineCap='round';g.lineJoin='round';const p=s.points[0];g.beginPath();g.moveTo(p[0]*c.width,p[1]*c.height);if(s.points.length===1){g.arc(p[0]*c.width,p[1]*c.height,g.lineWidth/2,0,Math.PI*2);g.fill();}else{for(const q of s.points.slice(1))g.lineTo(q[0]*c.width,q[1]*c.height);g.stroke();}}};
const redraw=()=>paint(canvas,current?[...strokes,current]:strokes);
const point=e=>{const r=canvas.getBoundingClientRect();return [Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),Math.max(0,Math.min(1,(e.clientY-r.top)/r.height))];};
canvas.addEventListener('pointerdown',e=>{if(current||e.button!==0)return;e.preventDefault();canvas.setPointerCapture(e.pointerId);current={color,width:Number(by('drawWidth').value),points:[point(e)]};redraw();});
canvas.addEventListener('pointermove',e=>{if(!current||!canvas.hasPointerCapture(e.pointerId))return;current.points.push(point(e));redraw();});
function end(e){if(!current||!canvas.hasPointerCapture(e.pointerId))return;strokes.push(current);current=null;redraw();}
canvas.addEventListener('pointerup',end);canvas.addEventListener('pointercancel',end);
function status(s){by('drawStatus').textContent=s;}
function save(next){if(readError){status('შენახული ნახატების წაკითხვა ვერ მოხერხდა.');return false;}try{localStorage.setItem(key,JSON.stringify(next));notes=next;return true;}catch(e){status('შენახვა ვერ მოხერხდა.');return false;}}
function list(){const root=by('drawList');root.replaceChildren();if(!notes.length){const p=document.createElement('p');p.className='muted tiny';p.textContent='ნახატები ჯერ არ არის.';root.append(p);}for(const n of [...notes].sort((a,b)=>Number(b.pinned)-Number(a.pinned)||b.updated-a.updated)){const b=document.createElement('button');b.type='button';b.className='drawCard';const c=document.createElement('canvas');c.width=240;c.height=180;paint(c,n.strokes||[]);const t=document.createElement('strong');t.textContent=(n.pinned?'📌 ':'')+(n.title||'ნახატი');b.append(c,t);b.onclick=()=>open(n);root.append(b);}}
function palette(){by('drawPalette').replaceChildren();colors.forEach((v,i)=>{const b=document.createElement('button');b.type='button';b.style.background=v;b.textContent=i===color?'✓':'';b.setAttribute('aria-label','ფერი '+(i+1));b.setAttribute('aria-pressed',String(i===color));b.onclick=()=>{color=i;palette();};by('drawPalette').append(b);});}
function open(n){editing=n?.id||null;strokes=structuredClone(n?.strokes||[]);current=null;color=0;by('drawWidth').value=8;by('drawTitle').value=n?.title||'';by('drawText').value=n?.text||'';by('drawPin').checked=!!n?.pinned;by('drawDelete').hidden=!editing;by('drawEditor').hidden=false;by('drawList').hidden=true;status('');palette();redraw();}
function close(){by('drawEditor').hidden=true;by('drawList').hidden=false;editing=null;current=null;status('');list();}
by('drawBack').onclick=()=>{close();show('other');};by('drawNew').onclick=()=>open(null);by('drawCancel').onclick=close;
by('drawUndo').onclick=()=>{strokes.pop();redraw();};by('drawClear').onclick=()=>{strokes=[];redraw();};
by('drawSave').onclick=()=>{const title=by('drawTitle').value.trim(),text=by('drawText').value.trim();if(!title&&!text&&!strokes.length){status('დაამატე ნახატი ან ტექსტი.');return;}const id=editing||crypto.randomUUID();if(save([...notes.filter(n=>n.id!==id),{id,title,text,pinned:by('drawPin').checked,updated:Date.now(),strokes}]))close();};
by('drawDelete').onclick=()=>{if(editing&&confirm('წავშალოთ ნახატი?')&&save(notes.filter(n=>n.id!==editing)))close();};
const old=setPage;setPage=function(p){old(p);if(p==='draw29'){document.querySelector('#nav button[data-page="other"]')?.classList.add('active');list();}};
list();
})();