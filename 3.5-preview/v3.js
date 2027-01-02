(()=>{
const $=q=>document.querySelector(q),screen=$('#screen'),ls=localStorage
const text={
ka:['მენიუ','თამაშის დაწყება','მინი-თამაშები','რუკა','სრული გზა','კოლექცია','გალერეა','რეიტინგი','სტატისტიკა','პარტნიორები','პარამეტრები','ისტორია','გაგრძელება','ცაცია რეჟიმი','შორი კამერა','სანტა','დაასრულე 10 ტური','კონფიდენციალურობა','ფირალი','ახალი თამაში'],
en:['Menu','Play','Mini games','Map','Full route','Collection','Gallery','Ranking','Statistics','Partners','Settings','Story','Continue','Left handed','Wide camera','Santa','Clear stage 10','Privacy','PIRALI','New game'],
ru:['Меню','Играть','Мини-игры','Карта','Весь путь','Коллекция','Галерея','Рейтинг','Статистика','Партнёры','Настройки','История','Продолжить','Для левшей','Дальняя камера','Санта','Пройди 10 этапов','Приватность','ПИРАЛИ','Новая игра'],
zh:['菜单','开始','小游戏','地图','完整路线','收藏','画廊','排行','统计','合作伙伴','设置','故事','继续','左手模式','远景','圣诞老人','完成第10关','隐私','皮拉利','新游戏']}
const T=i=>i===2?({ka:'ფირალი 101 პაზლი',en:'PIRALI 101 Puzzle',ru:'Пирали 101 пазл',zh:'皮拉利 101 拼图'}[window.PiraliLanguage?.getLanguage()]||'ფირალი 101 პაზლი'):(text[window.PiraliLanguage?.getLanguage()]||text.ka)[i]

const history32=[
 {name:'სიმონა დოლიძე',years:'1885–1911',where:'ამაღლება, ჩოხატაური',bio:'გლეხის ოჯახში დაბადებული სიმონა ახალგაზრდობაში ბათუმის ნავსადგურში მუშაობდა. რევოლუციურ საქმიანობაში ჩაბმისა და დევნის შემდეგ გურიაში ფირალად იქცა.',legend:'მის სახელს ხალხური სიმღერები და მრავალგვარი გადმოცემა უკავშირდება. ისტორიული ადამიანი თამაშის შთაგონების წყაროა, ხოლო თამაშის სიუჟეტი გამოგონილია.',pic:'simona.jpg',file:'სიმონა_დოლიძე.jpg',src:'https://mematiane.ge/product-details.php?id=5087'},
 {name:'დათიკო შევარდნაძე',years:'1875–1909',where:'ასკანა, ოზურგეთი',bio:'ასკანელი ფირალი და რევოლუციონერი იმპერიის პერიოდის გურიის ისტორიაში ცნობილი ფიგურაა. დაიღუპა ვანისქედში 1909 წელს.',legend:'ფოლკლორულ ამბებში განსაკუთრებული სიმამაცითა და გაუტეხლობით იხსენიებენ; გადმოცემები და დოკუმენტირებული ფაქტები ერთნაირი არ არის.',pic:'datiko.jpg',file:'Datiko_Shevardnadze.jpg',src:'https://mematiane.ge/product-details.php?id=5134'},
 {name:'ნიკოლოზ მეხუზლა',years:'1855–1892',where:'გურია',bio:'XIX საუკუნის მეორე ნახევრის ერთ-ერთი ცნობილი გურული ფირალი. მისი ცხოვრება ფირალობის მოძრაობას უკავშირდება.',legend:'მის შესახებ ფოლკლორში სიმღერები და ლექსებია შემონახული. ისტორიული ფოტო მეხუზლას მარცხნივ, სისონა დარჩიას მარჯვნივ აჩვენებს.',pic:'mekhuzla-darchia.jpg',file:'Mekhuzla_and_Darchia.jpg',src:'https://iverieli.nplg.gov.ge/bitstream/1234/496874/1/Narkvevebi_1958_N1.pdf#page=184'},
 {name:'სისონა დარჩია',years:'1860–1891',where:'გურია',bio:'გურიის ცნობილი XIX საუკუნის ფირალი. მასზე შექმნილი ხალხური ამბები ფირალების ცხოვრების შესახებ მნიშვნელოვან ფოლკლორულ მასალას წარმოადგენს.',legend:'სისონა დარჩიას სახელი განსაკუთრებით ხშირად ჩანს გურულ ხალხურ ლექსებსა და სიმღერებში. ფოტოზე მარჯვნივაა, მეხუზლასთან ერთად.',pic:'mekhuzla-darchia.jpg',file:'Mekhuzla_and_Darchia.jpg',src:'https://iverieli.nplg.gov.ge/bitstream/1234/496874/1/Narkvevebi_1958_N1.pdf#page=184'},
 {name:'მელქისედეკ გუნთაიშვილი',years:'1873–1929',where:'გურია',bio:'ფირალობა 1889 წელს დაიწყო. მისი ხანგრძლივი ისტორია მოიცავს რუსეთის იმპერიისა და საბჭოთა ხელისუფლების პერიოდებს.',legend:'ოჯახურ და ზეპირ მოგონებებში მისი სახელი დიდხანს შემორჩა; ამბების ნაწილი გადმოცემაა და ზუსტ დოკუმენტურ ფაქტად არ უნდა მივიჩნიოთ.',pic:'gunta.jpg',file:'Melqisedek_Guntaishvili.jpg',src:'https://guriismoambe.com/en/archives/46613'},
 {name:'იასონ (კიკია) მამულაიშვილი',years:'გარდაიცვალა 1913; დაბადების წელი დაუდგენელია',where:'დვაბზუ, ოზურგეთი',bio:'დვაბზუს მკვიდრი გურული ფირალი. მისი დაღუპვის შესახებ 1913 წლის გაზეთ „კავკაზში“ გამოქვეყნდა ცნობა.',legend:'გურიაში მისი სახელი კიკიას სახელით შემორჩა. წარმოდგენილი ისტორიული პორტრეტი 1914 წლის ჟურნალიდანაა.',pic:'kikia.jpg',file:'Kikia_mamulashvili.JPG',src:'https://guriismoambe.com/en/archives/27466'},
 {name:'ერასტი ჯორბენაძე',years:'აქტიური იყო 1905 წლებში; ზუსტი წლები დაუდგენელია',where:'გურია',bio:'XX საუკუნის დასაწყისის ფირალი, რომელსაც 1905 წლის ეპოქის ისტორიული ჩანაწერები უკავშირებს გურულ მოძრაობას.',legend:'მის შესახებ გომში ჩაწერილია ზეპირი ამბავი; ამგვარი თხრობები ილუსტრირებს, როგორ ინახავდა საზოგადოება ფირალების ხსოვნას.',pic:'erasti.jpg',file:'Erasti_Jorbenadze.jpg',src:'https://gurianews.com/phirali-erasti-jorbenadze/'},
 {name:'გოგია ღლონტი',years:'XX საუკუნის დასაწყისი; ფოტო 1923 წლამდე',where:'გურია',bio:'გოგია ღლონტი გურული ფირალობისა და საქართველოს XX საუკუნის პირველ ათწლეულებთან დაკავშირებული პიროვნებაა. წყაროები მას სამხედრო საქმიანობასაც უკავშირებენ.',legend:'გადმოცემით ემიგრაციიდან ნათესავებთან მიმოწერა ჰქონდა. ცხოვრების ზუსტი თარიღები ამ წყაროებში ერთმნიშვნელოვნად არ დგინდება.',pic:'gogia.jpg',file:'Gogia_glonti.jpg',src:'https://tbiliselebi.ge/ka/news/society/rogor-khotsavdnen-guruli-phiralebi-da-sabchota-chekistebi-ertmanets-11557'},
 {name:'გიორგი / გრიგოლ ქინქლაძე',years:'ფოტო 1924 წლამდე; ზუსტი წლები დაუდგენელია',where:'გურია',bio:'ფირალების შემორჩენილ ფოტომასალაში ქინქლაძე აგია ჩხაიძესთან ერთად იხსენიება. სხვადასხვა წყაროში სახელი გიორგიდ ან გრიგოლად წერია.',legend:'მათ შესახებ მცირე ცნობებია შემონახული; ფოტოზე ორივე ფირალია წარმოდგენილი, მაგრამ კონკრეტული პოზიციები სანდოდ დაუდგენელია.',pic:'kinkladze-chkhaidze.jpg',file:'Gurian_Outlaws.jpg',src:'https://gurianews.com/vin-iqvnen-pirveli-guruli-piralebi/'},
 {name:'აგია ჩხაიძე',years:'ფოტო 1924 წლამდე; ზუსტი წლები დაუდგენელია',where:'გურია',bio:'გურული ფირალი, რომლის სახელი ისტორიულ ფოტოზე ქინქლაძესთან ერთად არის შემონახული. მისი ცხოვრების შესახებ ბევრი დეტალი არ არის ცნობილი.',legend:'გადმოცემები ამ ორ ადამიანს ერთობლივ ფირალობას უკავშირებს. დაუდასტურებელი დაბადებისა და გარდაცვალების თარიღები შეგნებულად არ არის მითითებული.',pic:'kinkladze-chkhaidze.jpg',file:'Gurian_Outlaws.jpg',src:'https://gurianews.com/vin-iqvnen-pirveli-guruli-piralebi/'}
];
const L=()=>window.PiraliLanguage?.getLanguage?.()||'ka',tr=(ka,en,ru,zh)=>({ka,en,ru,zh})[L()]||ka;
const pref=k=>ls.getItem('v3_'+k)==='1'
const api=()=>window.PiraliEvolution139
const skinList=[
['classic','კლასიკური','Classic','Классика','经典','🟤',0],
['forest','ტყის მოსასხამი','Forest cloak','Лесной плащ','森林披风','🌿',3],
['shadow','ღამის მოსასხამი','Night cloak','Ночной плащ','夜幕披风','🌙',7],
['gold','ოქროს არშია','Gold trim','Золотая отделка','金边披风','👑',10],
['santa','სანტა კლაუსი','Santa Claus','Санта-Клаус','圣诞老人','🎅',0],
['green','მწვანე ზამთრის ფირალი','Green winter outlaw','Зелёный зимний разбойник','绿色冬日游侠','🎄',0]]
const holidays=['santa','green'];
function picked(){const x=ls.getItem('pirali_skin31')||(pref('santa')?'santa':'classic');return holidays.includes(x)?x:api()?.getProfile?.()?.outfit||'classic'}
function setup(){
 document.documentElement.classList.toggle('v3left',pref('left'))
 document.documentElement.style.setProperty('--buttons3',Math.max(.72,Math.min(1.04,innerWidth/414,innerHeight/830)))
 window.piraliSkin31=picked();window.santa3=window.piraliSkin31==='santa'
}
setup();window.addEventListener('resize',setup);document.addEventListener('pirali:player-registered',setup)
const B=(label,cl='')=>'<button type="button" class="'+cl+'">'+label+'</button>'
const trigger=cl=>screen.querySelector('.'+cl)?.click()
const safe=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const languageNames=[['ka','🇬🇪 ქართული'],['en','🇬🇧 English'],['ru','🇷🇺 Русский'],['zh','🇨🇳 中文']];
function languages(parent,callback){const bar=document.createElement('div');bar.className='langs32';bar.setAttribute('aria-label','Language');for(const [key,name] of languageNames){const b=document.createElement('button');b.type='button';b.textContent=name;b.classList.toggle('on',key===L());b.setAttribute('aria-pressed',String(key===L()));b.onclick=()=>{if(key!==L()){window.PiraliLanguage.setLanguage(key);callback?.()}};bar.append(b)}parent.append(bar);return bar}
function mini(){
 if($('#mini3'))return
 bgmStop()
 const box=document.createElement('div');box.id='mini3';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');
 box.innerHTML='<header>'+B('← '+tr('მთავარ გვერდზე','Main menu','Главное меню','主菜单'),'miniExit32')+'<b>3.5</b></header><iframe title="PIRALI 101"></iframe>';
 const f=box.querySelector('iframe');f.src='gza/index.html';
 const exit=()=>{f.src='about:blank';box.remove();if(_piraliPrefs.music>0)bgmPlay();$('#front3 .extra3')?.focus({preventScroll:true})}
 box.querySelector('button').onclick=exit;document.body.append(box)
}
window.addEventListener('message',e=>{if(e.origin===location.origin&&e.source===$('#mini3 iframe')?.contentWindow&&e.data?.type==='pirali32:exit')$('#mini3 .miniExit32')?.click()});
function collection(tab='outfits'){
 $('#collection32')?.remove();const overlay=document.createElement('div');overlay.id='collection32';overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');
 const panel=document.createElement('section');panel.className='collectionPanel32';
 const title=tr('ფირალის კოლექცია','PIRALI Collection','Коллекция Пирали','皮拉利收藏');
 panel.innerHTML='<header><h2>📚 '+title+'</h2>'+B('×','close32')+'</header><nav></nav><main></main>';
 overlay.append(panel);document.body.append(overlay);const main=panel.querySelector('main'),nav=panel.querySelector('nav');
 const close=()=>overlay.remove();panel.querySelector('.close32').onclick=close;overlay.onclick=e=>{if(e.target===overlay)close()};
 let selected=tab;
 const tabs=[['outfits','👤 '+tr('გარეგნობა','Appearance','Облик','外观')],['quests','📜 '+tr('ქვესთები','Quests','Задания','任务')],['gallery','🖼 '+tr('გალერეა','Gallery','Галерея','画廊')]];
 function progress(){try{let x=JSON.parse(ls.getItem('pirali_puzzle31_progress')||'{}');return new Set((x.completed||[]).filter(n=>Number.isInteger(n)&&n>=1&&n<=101)).size}catch{return 0}}
 function showPortrait(i){const c=history32[i];if(i>=Math.floor(progress()/10))return;main.innerHTML=B('← '+tr('გალერეა','Gallery','Галерея','画廊'),'backGallery32')+'<article class="historical32"><img src="gza/history/'+c.pic+'" alt="'+safe(c.name)+'"><h2>'+safe(c.name)+'</h2><b>'+safe(c.years)+'</b><p>'+safe(c.where)+'</p><section><h3>'+tr('ბიოგრაფია','Biography','Биография','生平')+'</h3><p>'+safe(c.bio)+'</p><h3>'+tr('ლეგენდა და ხსოვნა','Legend and memory','Легенда и память','传说与记忆')+'</h3><p>'+safe(c.legend)+'</p></section><a href="'+safe(c.src)+'" target="_blank" rel="noopener noreferrer">'+tr('ისტორიული წყარო','Historical source','Исторический источник','历史来源')+' ↗</a><a href="https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(c.file)+'" target="_blank" rel="noopener noreferrer">'+tr('საარქივო ფოტო','Archive photo','Архивное фото','档案照片')+' ↗</a></article>';main.querySelector('.backGallery32').onclick=draw;main.scrollTop=0}
 function draw(){
  nav.replaceChildren();tabs.forEach(([key,name])=>{let b=document.createElement('button');b.type='button';b.textContent=name;b.classList.toggle('on',key===selected);b.setAttribute('aria-pressed',String(key===selected));b.onclick=()=>{selected=key;draw()};nav.append(b)});
  const game=api(),profile=game?.getProfile?.()||{found:[],unlocked:['classic'],outfit:'classic'};
  if(selected==='outfits'){
   const active=picked();main.innerHTML='<div class="skinGrid32">'+skinList.map(([key,ka,en,ru,zh,emoji,need])=>{const unlocked=need===0||profile.unlocked.includes(key);const label=tr(ka,en,ru,zh);return '<button class="skin32 '+key+(active===key?' active':'')+(!unlocked?' locked':'')+'" data-skin="'+key+'" '+(!unlocked?'disabled':'')+'><div class="skinArt32"><span>'+emoji+'</span><img alt="" hidden></div><strong>'+label+'</strong><small>'+(active===key?'✓ '+tr('არჩეულია','Selected','Выбрано','已选择'):unlocked?tr('არჩევა','Select','Выбрать','选择'):'🔒 '+profile.found.length+'/'+need+' '+tr('ქვესთი','quests','заданий','任务'))+'</small></button>'}).join('')+'</div>';
   function previews(){if(!overlay.isConnected||selected!=='outfits')return;for(const b of main.querySelectorAll('.skin32')){const img=b.querySelector('img');const url=window.PiraliSkinPreview32?.(b.dataset.skin);if(url){img.src=url;img.hidden=false;b.querySelector('.skinArt32 span').hidden=true}}}previews();setTimeout(previews,350);
   main.querySelectorAll('.skin32:not([disabled])').forEach(b=>b.onclick=()=>{const key=b.dataset.skin;if(holidays.includes(key)){game?.setOutfit?.('classic');ls.setItem('pirali_skin31',key)}else{if(game?.setOutfit?.(key)===false)return;ls.setItem('pirali_skin31','classic')}setup();draw()});
  }else if(selected==='quests'){
   const count=new Set(profile.found.filter(n=>n>=1&&n<=11)).size,goals=game?.names?.()||{};main.innerHTML='<div class="progress32"><b>'+tr('შესრულებული ქვესთები','Quests completed','Выполнено заданий','已完成任务')+' · '+count+'/11</b><progress max="11" value="'+count+'"></progress></div>'+Array.from({length:11},(_,k)=>{const i=k+1,done=profile.found.includes(i),name=goals[i]?.[{ka:0,en:1,ru:2,zh:3}[L()]]||('#'+i);return '<article class="quest32"><strong>'+i+'. '+safe(name)+' '+(done?'✓':'🔒')+'</strong><p>'+safe(done?game.chapter(i):tr('ჯერ არ შესრულებულა','Not completed yet','Ещё не выполнено','尚未完成'))+'</p></article>'}).join('');
  }else{
   const n=progress(),u=Math.min(10,Math.floor(n/10));main.innerHTML='<div class="progress32"><b>'+tr('გახსნილი ბარათები','Unlocked cards','Открытые карточки','已解锁卡片')+' · '+u+'/10</b><progress max="100" value="'+Math.min(100,n)+'"></progress><small>'+n+'/101 '+tr('პაზლი შესრულებულია','puzzles completed','пазлов решено','已完成拼图')+'</small></div><div class="historyGrid32">'+history32.map((c,i)=>'<button class="historyCard32 '+(i<u?'':'locked')+'" data-card="'+i+'" '+(i<u?'':'disabled')+'>'+(i<u?'<img src="gza/history/'+c.pic+'" alt="">':'<div class="lockedPortrait32">🔒<small>'+(i+1)*10+' / 101</small></div>')+'<strong>'+safe(i<u?c.name:tr('დახურული ბარათი','Locked card','Закрытая карточка','未解锁卡片'))+'</strong><small>'+safe(i<u?c.years:tr('ამოხსენი პაზლები','Solve puzzles','Решайте пазлы','完成拼图'))+'</small></button>').join('')+'</div>';main.querySelectorAll('.historyCard32:not([disabled])').forEach(b=>b.onclick=()=>showPortrait(+b.dataset.card))
  }
  main.scrollTop=0
 }
 draw()
}
window.PiraliCollection32={open:collection};
function scoreHub31(){
 const lb=document.getElementById('lb-overlay');
 const hub=document.createElement('div');hub.id='scoreHub31';hub.setAttribute('role','navigation');hub.setAttribute('aria-label',tr('რეიტინგი და სტატისტიკა','Ranking and statistics','Рейтинг и статистика','排行和统计'));
 hub.innerHTML='<div class="scoreHead31"><button data-tab="ranking">🏆 '+T(7)+'</button><button data-tab="stats">📊 '+T(8)+'</button><button class="scoreClose31" aria-label="Close">×</button></div>';
 document.body.append(hub);document.body.classList.add('piraliHubOpen31');
 const hideRank=()=>{lb.style.display='none';window.PiraliLeaderboardScrollGuard?.setOpen(false)};
 const close=()=>{hideRank();window.PiraliStats?.hide();hub.remove();document.body.classList.remove('piraliHubOpen31');};
 const choose=tab=>{hub.querySelectorAll('[data-tab]').forEach(b=>{b.classList.toggle('on',b.dataset.tab===tab);b.setAttribute('aria-pressed',String(b.dataset.tab===tab))});
  if(tab==='ranking'){window.PiraliStats?.hide();trigger('menu-records');document.getElementById('lb-play').style.display='none';}
  else {hideRank();window.PiraliStats?.show();}
 };
 hub.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>choose(b.dataset.tab));hub.querySelector('.scoreClose31').onclick=close;
 choose('ranking');
}
function cameraPercent(){let n=Number(ls.getItem('pirali_camera32'));if(ls.getItem('pirali_camera32')===null)n=pref('near')?Math.round(100/Math.min(1.26,Math.max(1.10,460/innerWidth))):100;return Math.max(70,Math.min(130,Number.isFinite(n)?n:100))}
function options(){
 const panel=$('#pirali-settings-overlay .pirali-partners-panel');if(!panel||panel.querySelector('.camera32'))return;
 const header=panel.querySelector('header');const bar=languages(panel,()=>{panel.querySelector('header button')?.click();$('#front3')?.remove();mount();trigger('pirali-settings-menu');options()});if(header)header.after(bar)
 const b=document.createElement('button');b.className='v3opt';function update(){b.textContent=T(13)+' · '+(pref('left')?'✓':'—')}update();panel.append(b);b.onclick=()=>{ls.setItem('v3_left',pref('left')?'0':'1');setup();update()}
 const camera=document.createElement('section');camera.className='camera32';camera.innerHTML='<div><strong>'+tr('კამერის დაშორება','Camera distance','Дальность камеры','镜头距离')+'</strong><output></output></div><input aria-label="'+tr('კამერის დაშორება','Camera distance','Дальность камеры','镜头距离')+'" type="range" min="70" max="130" step="5"><div class="camLabels32"><small>'+tr('ახლოს','Near','Ближе','近')+'</small><small>'+tr('შორს','Far','Дальше','远')+'</small></div>'+B(tr('სტანდარტული · 100%','Default · 100%','Стандарт · 100%','默认 · 100%'),'resetCamera32');
 const range=camera.querySelector('input'),output=camera.querySelector('output');range.value=cameraPercent();function cam(v){ls.setItem('pirali_camera32',String(v));range.value=v;output.textContent=v+'%';resize()}output.textContent=range.value+'%';range.oninput=()=>cam(Number(range.value));camera.querySelector('button').onclick=()=>cam(100);panel.append(camera);
 const privacy=document.createElement('button');privacy.className='v3opt';privacy.textContent=T(17)+' · 3.5';privacy.onclick=()=>trigger('menu-privacy');panel.append(privacy);
 const adPrivacy=document.createElement('button');adPrivacy.className='v3opt piraliPrivacy31';adPrivacy.textContent=tr('რეკლამის კონფიდენციალურობა','Ad privacy choices','Настройки рекламы','广告隐私选项');adPrivacy.hidden=!window.PiraliAds31?.required;adPrivacy.onclick=()=>window.PiraliAds31?.privacy().catch(()=>{});panel.append(adPrivacy)
}
function mount(){
 if(!screen.querySelector('.main-menu-panel')||$('#front3')||screen.matches('.gameover-screen,.victory-screen'))return
 setup()
 const root=document.createElement('div');root.id='front3';root.setAttribute('aria-label','PIRALI 3.5')
 root.innerHTML='<section class="sheet"><div class="poster"></div>'+B('☰　'+T(0),'pbtn')+'<div class="main3"><strong>'+T(18)+'</strong><span>RISE OF THE OUTLAW · 3.5</span><div class="lore31" tabindex="0"></div>'+B('▶　'+T(1),'begin')+B('<i class="puzzle31Icon" aria-hidden="true">🧩</i>'+T(2)+'　›','extra3')+'</div><div class="drawer" hidden></div></section>'
 screen.append(root);const lore=root.querySelector('.lore31');const original=screen.querySelector('.sbox');if(original)lore.innerHTML=original.innerHTML.replace(/<br\s*\/?>/gi,' ').replace(/\s+/g,' ');else lore.hidden=true
 const d=root.querySelector('.drawer'),resume=()=>!!window.PiraliCheckpoint?.get?.(),start=root.querySelector('.begin')
 function refresh(){let v='▶　'+tr('თამაში ფირალი','Play PIRALI','Играть в Пирали','开始皮拉利');if(start.textContent!==v)start.textContent=v;start.setAttribute('aria-label',tr('თამაში ფირალი','Play PIRALI','Играть в Пирали','开始皮拉利'))}
 refresh();const menuPanel=screen.querySelector('.main-menu-panel');const resumeObserver=new MutationObserver(()=>{if(!root.isConnected){resumeObserver.disconnect();return}refresh()});resumeObserver.observe(menuPanel,{subtree:true,attributes:true,attributeFilter:['hidden']});const detachObserver=new MutationObserver(()=>{if(!root.isConnected){resumeObserver.disconnect();detachObserver.disconnect()}});detachObserver.observe(screen,{childList:true})
 start.onclick=()=>{if(resume())window.PiraliCheckpoint.resume();else{window.PiraliCheckpoint?.clear();trigger('sbtn')}}
 root.querySelector('.extra3').onclick=mini
 function menu(){
  d.hidden=false;d.innerHTML='<header><span>◆</span>'+T(0)+B('×')+'</header><div class="langSlot32"></div><div class="player"><img src="assets/icons/icon-192.png"><b></b></div><div class="grid3 grid32"></div><div class="lower">'+(resume()?B(T(19)):'')+'</div>';
  d.querySelector('header button').onclick=()=>d.hidden=true;
  languages(d.querySelector('.langSlot32'),()=>{$('#front3')?.remove();mount();$('#front3 .pbtn')?.click()});
  d.querySelector('.player b').textContent=window.PiraliPlayerIdentity?.getName?.()||T(18);
  const tiles=[
   ['👤',tr('ფირალის კოლექცია','PIRALI Collection','Коллекция Пирали','皮拉利收藏'),()=>collection(),'forest'],
   ['🗺️',tr('ფირალის გზა','PIRALI Route','Путь Пирали','皮拉利之路'),()=>window.PiraliStoryMap?.open(),'amber'],
   ['🏆',tr('რეიტინგი და სტატისტიკა','Ranking & stats','Рейтинг и статистика','排行与统计'),scoreHub31,'gold'],
   ['🎬',tr('ფირალის სერიალი','PIRALI Series','Сериал Пирали','皮拉利剧集'),()=>window.open('https://www.facebook.com/share/1DNG9eBmJs/','_blank','noopener,noreferrer'),'red'],
   ['🤝',tr('ჩვენი პარტნიორები','Our partners','Наши партнёры','合作伙伴'),()=>trigger('pirali-partners-menu'),'green'],
   ['⚙️',T(10),()=>{trigger('pirali-settings-menu');options()},'slate']
  ];
  tiles.forEach(([icon,label,action,color],i)=>{const b=document.createElement('button');b.type='button';b.className='tile32 '+color;b.innerHTML='<em>'+icon+'</em><span>'+safe(label)+'</span>';b.onclick=()=>{d.hidden=true;action()};d.querySelector('.grid32').append(b)});
  if(resume())d.querySelector('.lower button').onclick=()=>{d.hidden=true;if(confirm(T(19)+'?')){window.PiraliCheckpoint?.clear();trigger('sbtn')}}
 }
 root.querySelector('.pbtn').onclick=menu
}
new MutationObserver(mount).observe(screen,{childList:true});mount();
window.back3=()=>{
 if($('#scoreHub31')){$('#scoreHub31 .scoreClose31').click();return true}
 if($('#mini3')){$('#mini3 .miniExit32').click();return true}
 if($('#collection32')){$('#collection32').remove();return true}
 const drawer=$('#front3 .drawer:not([hidden])');if(drawer){drawer.hidden=true;return true}
 return false
};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&window.back3()){e.stopImmediatePropagation();e.preventDefault()}},true)
})()
