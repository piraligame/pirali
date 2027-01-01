(()=>{
const $=q=>document.querySelector(q),screen=$('#screen'),ls=localStorage
const text={
ka:['მენიუ','თამაშის დაწყება','მინი-თამაშები','რუკა','სრული გზა','კოლექცია','გალერეა','რეიტინგი','სტატისტიკა','პარტნიორები','პარამეტრები','ისტორია','გაგრძელება','ცაცია რეჟიმი','შორი კამერა','სანტა','დაასრულე 10 ტური','კონფიდენციალურობა','ფირალი','ახალი თამაში'],
en:['Menu','Play','Mini games','Map','Full route','Collection','Gallery','Ranking','Statistics','Partners','Settings','Story','Continue','Left handed','Wide camera','Santa','Clear stage 10','Privacy','PIRALI','New game'],
ru:['Меню','Играть','Мини-игры','Карта','Весь путь','Коллекция','Галерея','Рейтинг','Статистика','Партнёры','Настройки','История','Продолжить','Для левшей','Дальняя камера','Санта','Пройди 10 этапов','Приватность','ПИРАЛИ','Новая игра'],
zh:['菜单','开始','小游戏','地图','完整路线','收藏','画廊','排行','统计','合作伙伴','设置','故事','继续','左手模式','远景','圣诞老人','完成第10关','隐私','皮拉利','新游戏']}
const T=i=>i===2?({ka:'ფირალი 101 პაზლი',en:'PIRALI 101 Puzzle',ru:'Пирали 101 пазл',zh:'皮拉利 101 拼图'}[window.PiraliLanguage?.getLanguage()]||'ფირალი 101 პაზლი'):(text[window.PiraliLanguage?.getLanguage()]||text.ka)[i]
const pref=k=>ls.getItem('v3_'+k)==='1'
const santa=()=>!!(window.PiraliStats?.get?.()?.wins>0||window.PiraliFullPath?.unlocked?.())
function setup(){
 document.documentElement.classList.toggle('v3left',pref('left'))
 document.documentElement.style.setProperty('--buttons3',Math.max(.72,Math.min(1.04,innerWidth/414,innerHeight/830)))
 window.piraliSkin31=ls.getItem('pirali_skin31')||(pref('santa')?'santa':'classic');window.santa3=window.piraliSkin31==='santa'
}
setup();window.addEventListener('resize',setup);document.addEventListener('pirali:player-registered',setup)
const B=(label,cl='')=>'<button type="button" class="'+cl+'">'+label+'</button>'
const trigger=cl=>screen.querySelector('.'+cl)?.click()
function mini(gallery){
 if($('#mini3'))return
 bgmStop()
 const box=document.createElement('div');box.id='mini3';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true')
 box.innerHTML='<header>'+B('‹ '+T(18))+'<span></span><b>3.1 WEB TEST</b></header><iframe title="PIRALI 101"></iframe>'
 box.querySelector('span').textContent=window.PiraliPlayerIdentity?.getName?.()||''
 const f=box.querySelector('iframe')
 f.src='gza/index.html'+(gallery?'#gallery':'')
 box.querySelector('button').onclick=()=>{f.src='about:blank';box.remove();if(_piraliPrefs.music>0)bgmPlay();$('#front3 .extra3')?.focus({preventScroll:true})}
 document.body.append(box)
}
function options(){
 const panel=$('#pirali-settings-overlay .pirali-partners-panel')
 if(!panel||panel.querySelector('#v3langs'))return
 setup()
 for(const [k,i] of [['left',13],['wide',14]]){
  const b=document.createElement('button');b.className='v3opt';b.disabled=k==='santa'&&!santa()
  function update(){b.textContent=T(i)+'  ·  '+(b.disabled?'🔒 '+T(16):(k==='wide'?!pref('near'):pref(k))?'✓':'—')}
  update();panel.append(b);b.onclick=()=>{const key=k==='wide'?'near':k;ls.setItem('v3_'+key,pref(key)?'0':'1');setup();if(k==='wide')resize();update()}
 }
 const lang=document.createElement('div');lang.id='v3langs'
 ;['ka','en','ru','zh'].forEach((key,i)=>{const b=document.createElement('button');b.className='v3opt';b.textContent=['ქართული','English','Русский','中文'][i];b.onclick=()=>{panel.querySelector('header button').click();window.PiraliLanguage.setLanguage(key);$('#front3')?.remove();mount()};lang.append(b)})
 panel.append(lang)
 const sk=document.createElement('label');sk.className='pirali-setting';sk.textContent=({ka:'სიმონას ჩაცმულობა',en:'Simona skins',ru:'Облик Симоны',zh:'西蒙纳服装'})[window.PiraliLanguage?.getLanguage()]||'სიმონას ჩაცმულობა';const sel=document.createElement('select');for(const [value,ka,en,ru,zh] of [['classic','კლასიკური','Classic','Классика','经典'],['santa','სანტა კლაუსი','Santa Claus','Санта-Клаус','圣诞老人'],['green','მწვანე ზამთრის ფირალი','Green winter outlaw','Зелёный зимний разбойник','绿色冬日游侠']]){const o=document.createElement('option');o.value=value;o.textContent=({ka,en,ru,zh})[window.PiraliLanguage?.getLanguage()]||ka;sel.append(o)}sel.value=window.piraliSkin31;sel.onchange=()=>{ls.setItem('pirali_skin31',sel.value);setup()};sk.append(sel);panel.append(sk);
 const b=document.createElement('button');b.className='v3opt';b.textContent=T(17)+' · 3.1 TEST';b.onclick=()=>trigger('menu-privacy');panel.append(b)
}
function mount(){
 if(!screen.querySelector('.main-menu-panel')||$('#front3')||screen.matches('.gameover-screen,.victory-screen'))return
 setup()
 const root=document.createElement('div');root.id='front3';root.setAttribute('aria-label','PIRALI 3.1 WEB TEST')
 root.innerHTML='<section class="sheet"><div class="poster"></div>'+B('☰　'+T(0),'pbtn')+'<div class="main3"><strong>'+T(18)+'</strong><span>RISE OF THE OUTLAW · 3.1 WEB TEST</span><div class="lore31" tabindex="0"></div>'+B('▶　'+T(1),'begin')+B('<i class="puzzle31Icon" aria-hidden="true">🧩</i>'+T(2)+'　›','extra3')+'</div><div class="drawer" hidden></div></section>'
 screen.append(root);const lore=root.querySelector('.lore31');const original=screen.querySelector('.sbox');if(original)lore.innerHTML=original.innerHTML.replace(/<br\s*\/?>/gi,' ').replace(/\s+/g,' ');else lore.hidden=true
 const d=root.querySelector('.drawer'),resume=()=>!!window.PiraliCheckpoint?.get?.()
 const start=root.querySelector('.begin')
 function refresh(){let v='▶　'+T(resume()?12:1);if(start.textContent!==v)start.textContent=v}
 document.addEventListener('pirali:languagechange',()=>{if(root.isConnected&&original)lore.innerHTML=original.innerHTML});refresh();const menuPanel=screen.querySelector('.main-menu-panel');const resumeObserver=new MutationObserver(()=>{if(!root.isConnected){resumeObserver.disconnect();return}refresh()});resumeObserver.observe(menuPanel,{subtree:true,attributes:true,attributeFilter:['hidden']});const detachObserver=new MutationObserver(()=>{if(!root.isConnected){resumeObserver.disconnect();detachObserver.disconnect()}});detachObserver.observe(screen,{childList:true})
 start.onclick=()=>{if(resume())window.PiraliCheckpoint.resume();else{window.PiraliCheckpoint?.clear();trigger('sbtn')}}
 root.querySelector('.extra3').onclick=()=>mini(false)
 function menu(){
  d.hidden=false
  d.innerHTML='<header><span>◆</span>'+T(0)+B('×')+'</header><div class="player"><img src="assets/icons/icon-192.png"><b></b></div><div class="grid3"></div><div class="lower">'+B(T(11))+(resume()?B(T(19)):'')+'</div>'
  d.querySelector('header button').onclick=()=>d.hidden=true
  d.querySelector('b').textContent=window.PiraliPlayerIdentity?.getName?.()||T(18)
  const actions=['story-map-open','pirali-full-menu','pirali139-collection-link',null,'menu-records','menu-stats','pirali-partners-menu','pirali-settings-menu']
  actions.forEach((key,i)=>{
   const b=document.createElement('button'),x=i%2?1080:805,y=[442,641,841,1040][i>>1]
   b.innerHTML='<i style="background-position:'+((x-83)/1088*100)+'% '+((y-62)/1130*100)+'%"></i>'+T(i+3)
   b.onclick=()=>{d.hidden=true;if(!key)mini(true);else{trigger(key);if(i===7)options()}}
   d.querySelector('.grid3').append(b)
  })
  d.querySelector('.lower button').onclick=()=>{
   let lore=screen.querySelector('.sbox')?.innerHTML||''
   d.innerHTML='<header>'+T(11)+B('×')+'</header><div class="story3">'+lore+'</div>'
   d.querySelector('button').onclick=menu
  }
  if(resume())d.querySelector('.lower button:last-child').onclick=()=>{d.hidden=true;if(confirm(T(19)+'?')){window.PiraliCheckpoint?.clear();trigger('sbtn')}}
 }
 root.querySelector('.pbtn').onclick=menu
}
new MutationObserver(mount).observe(screen,{childList:true})
mount()
window.back3=()=>{
 if($('#mini3')){$('#mini3 button').click();return true}
 const drawer=$('#front3 .drawer:not([hidden])');if(drawer){drawer.hidden=true;return true}
 return false
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&window.back3()){e.stopImmediatePropagation();e.preventDefault()}},true)
})()
