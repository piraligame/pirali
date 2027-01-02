/* PIRALI 101 Puzzle — 3.0 release, 91 original playable puzzle boards + 10 factual questions. */
(()=>{
'use strict';
const KEY='pirali_puzzle31_progress';
let pstate={completed:[],last:1};try{Object.assign(pstate,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch{}
pstate.completed=[...new Set((Array.isArray(pstate.completed)?pstate.completed:[]).filter(x=>Number.isInteger(x)&&x>=1&&x<=101))];pstate.last=Number.isInteger(pstate.last)?Math.max(1,Math.min(101,pstate.last)):1;
const persist=()=>{try{localStorage.setItem(KEY,JSON.stringify(pstate))}catch{}};
const completed=new Set(pstate.completed);
const first=()=>Array.from({length:101},(_,i)=>i+1).find(i=>!completed.has(i))||1;
const rc=(seed)=>()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
const shuffle=(a,r)=>{a=[...a];for(let j=a.length-1;j;j--){let k=Math.floor(r()*(j+1));[a[j],a[k]]=[a[k],a[j]]}return a};
const nums=(n,start=0)=>Array.from({length:n},(_,i)=>i+start);
const signs=['🍇','🧀','🗝️','🌰','🥟','🍐','🌻','🍒','🏡','🌿','🍄','⭐'];
const names=[
 ['რიცხვების საიდუმლო','🔢'],['რიგის დალაგება','📊'],['მეხსიერების კოდი','🧠'],['წყვილების ძებნა','🍇'],['ლაბირინთი','🗺️'],['მცოცავი პაზლი','🧩'],['ფანჯრების ლოგიკა','💡'],['იპოვე განსხვავებული','🔎'],['დაითვალე მოსავალი','🍎'],['ფერების არჩევა','🎨'],['არეული სიტყვა','🔤'],['სასწორი','⚖️'],['ააწყვე სიტყვა','✍️'],['საგნების მიმდევრობა','🎯'],['წილადების შედარება','🍰'],['იპოვე ცვლილება','👀'],['დაიჭირე სამიზნე','⚡'],['გამოტოვებული სიმბოლო','🔮'],['სწორი გადასასვლელი','🌉'],['მოაბრუნე ნიშნები','🧭']
];
const quizzes=[
 ['რომელი კუთხიდან იყო სიმონა დოლიძე?',['გურია','კახეთი','რაჭა','თუშეთი'],0,'სიმონა გურული ფირალი იყო.'],
 ['რომელი გვარის იყო თამაშის მთავარი გმირი სიმონა?',['დუმბაძე','დოლიძე','კვარაცხელია','ბერიძე'],1,'სიმონა დოლიძე.'],
 ['სად დაიბადა სიმონა დოლიძე?',['ასკანა','შეკვეთილი','ამაღლება','ზოტი'],2,'სოფელ ამაღლებაში.'],
 ['რომელ წელს დაიბადა სიმონა დოლიძე?',['1875','1892','1911','1885'],3,'1885 წელს.'],
 ['რომელ ქალაქში მუშაობდა ახალგაზრდა სიმონა?',['ბათუმი','თბილისი','ქუთაისი','ფოთი'],0,'ბათუმში, ნავსადგურში.'],
 ['რომელ სოფელს უკავშირდება დათიკო შევარდნაძე?',['ნაბეღლავი','ასკანა','ბახმარო','ერკეთი'],1,'ასკანას.'],
 ['რომელი ფირალი იყო ცნობილი სიმღერებისა და გადმოცემების გმირი?',['ვაჟა-ფშაველა','ექვთიმე თაყაიშვილი','სისონა დარჩია','გიორგი სააკაძე'],2,'სისონა დარჩია.'],
 ['რომელ საუკუნეთა მიჯნაზე იყო ფირალობის მოძრაობა განსაკუთრებით აქტიური?',['XV–XVI','XVI–XVII','XX–XXI','XIX–XX'],3,'XIX–XX საუკუნეების მიჯნაზე.'],
 ['რა გვარის იყო მელქისედეკი, რომლის შესახებაც გურიაში მრავალი გადმოცემაა?',['გუნთაიშვილი','თოდუა','კიკნაძე','წერეთელი'],0,'მელქისედეკ გუნთაიშვილი.'],
 ['რომელ წელს გარდაიცვალა სიმონა დოლიძე?',['1905','1911','1929','1945'],1,'1911 წელს.']
];
const locs=['ჩოხატაური','ამაღლება','ერკეთი','ნაბეღლავი','ზოტი','ბახმარო','ასკანა','ოზურგეთი','ლანჩხუთი','გურიის ტყე','გურიის მთები'];
const catalog=[];let k=0;for(let id=1;id<=101;id++){if(id%10===0)catalog.push({id,quiz:id/10-1,name:'ფირალის ისტორია • კითხვა '+id/10,emoji:'📜'});else{const f=k%20,v=Math.floor(k/20);catalog.push({id,f,v,name:names[f][0]+' • '+locs[(v*3+f)%locs.length],emoji:names[f][1]});k++}}
const cards=[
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
const culture35=new Map([[7,"გურული სოფელი","🏡","valley.webp","რომელი მხარეა გურია?",["საქართველოს დასავლეთი","საქართველოს აღმოსავლეთი","საქართველოს სამხრეთი","საქართველოს ფარგლებს გარეთ"],0,"გურია დასავლეთ საქართველოშია."],[17,"ქართული სუფრა","🥟","cover35.webp","ხინკლის დასამზადებლად რა არის საჭირო?",["ცომი და გულსართი","მხოლოდ ვაშლი","მხოლოდ ბრინჯი","მხოლოდ შაქარი"],0,"ხინკალი ცომში გახვეული გულსართით მზადდება."],[27,"ქართული დამწერლობა","🔤","dawn.webp","რომელი ასოა ქართული?",["ა","A","Д","あ"],0,"„ა“ თანამედროვე ქართული ანბანის პირველი ასოა."],[37,"გურიის მთები","⛰️","valley.webp","სად ისურვებდი ბახმაროში დასვენებას?",["მთაში","უდაბნოში","ოკეანეში","მღვიმის ფსკერზე"],0,"ბახმარო გურიის მთის კურორტია."],[47,"ქართული ვაზი","🍇","cover35.webp","რას აკეთებენ ყურძნისგან?",["წვენს","პურს","მარილს","ყინულს"],0,"ყურძნის წვენი და ჩურჩხელა ქართული სუფრის ნაწილია."],[57,"ქართული მუსიკა","🎵","dawn.webp","რომელზე შეიძლება ქართული სიმღერის დაკვრა?",["ჩონგურზე","კოვზზე მხოლოდ","საათზე","ფანჯარაზე"],0,"ჩონგური ქართული სიმებიანი საკრავია."],[67,"საქართველოს სიმბოლოები","🇬🇪","valley.webp","რამდენი ჯვარია საქართველოს დროშაზე?",["ხუთი","ერთი","სამი","შვიდი"],0,"საქართველოს სახელმწიფო დროშას ხუთი წითელი ჯვარი აქვს."],[77,"ქართული ტრადიცია","🍇","cover35.webp","რას უწოდებენ ღვინის ტრადიციულ თიხის ჭურჭელს?",["ქვევრი","ჩანგალი","კალათა","სკამი"],0,"ქვევრი ქართულ მეღვინეობაში ტრადიციული ჭურჭელია."],[87,"ფირალის თავგადასავალი","🧭","hero.webp","ვინ არის ფირალის თამაშის მთავარი გმირი?",["სიმონა დოლიძე","თამარ მეფე","დავით აღმაშენებელი","ვაჟა-ფშაველა"],0,"თამაშში გურული ფირალის, სიმონა დოლიძის თავგადასავალს მიჰყვები."],[97,"სიტყვების თამაში","🌿","valley.webp","რომელი სიტყვა ნიშნავს სახლს?",["სახლი","მდინარე","მთა","ვარსკვლავი"],0,"„სახლი“ საცხოვრებელ ადგილს ნიშნავს."]].map(([id,name,emoji,pic,q,a,ans,fact])=>[id,{name,emoji,pic,q,a,ans,fact}]));
for(const [id,q] of culture35){Object.assign(catalog[id-1],{name:q.name+' • საქართველო',emoji:q.emoji,culture:true})}
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const ad=document.createElement('aside');ad.id='ad31';ad.innerHTML='<span>ფირალი • 101 პაზლი</span><small>გურული თავგადასავალი</small>';app.append(ad);
let current=null,board=null,hintFn=()=>'',finished=false,seqToken=0;
function closeWrong31(){
 document.getElementById('wrong31')?.remove();
 if(screenEl)screenEl.inert=false;
 const nav=document.getElementById('nav');if(nav)nav.inert=false;
}
const cancel=()=>{seqToken++;document.getElementById('reward31')?.remove();closeWrong31()};
function page(html,heading='',back='home()'){cancel();view(html,heading,back);screenEl.classList.add('puzzle31screen')}
function card31(html,cl=''){return '<section class="p31card '+cl+'">'+html+'</section>'}
function nextChallenge(){return first()}
function exit32(){if(window.parent!==window)window.parent.postMessage({type:'pirali32:exit'},location.origin);else location.href='../index.html'}
function home31(){
 page('<div class="fresh p31home"><div class="splash"></div><div class="foot">'+btn(completed.size===101?'ხელახლა თამაში　›':completed.size?'გაგრძელება　›':'თამაშის დაწყება　›','Puzzle31.start('+first()+')','gold')+'<small>101 პაზლი • '+completed.size+'/101 შესრულებული • 20 კითხვა</small><div class="dock">'+btn('ყველა პაზლი','Puzzle31.route()')+btn('გალერეა　'+Math.min(10,Math.floor(completed.size/10))+'/10','Puzzle31.gallery()')+btn('პარამეტრები','settings()')+btn('პარტნიორები','partnersPage()')+'</div></div></div>');
 $('nav').className='brand';$('nav').querySelector('b').textContent='ფირალის 101 აბდლური თამაში';const back=$('nav').firstChild;back.textContent='←';back.setAttribute('aria-label','მთავარ გვერდზე');back.onclick=exit32;
}
function route31(){
 page(card31('<h2>101 პაზლი</h2><p class="note">81 თავსატეხი • 10 ისტორიული და 10 კულტურული კითხვა</p><progress max="101" value="'+completed.size+'"></progress><small>'+completed.size+' / 101 შესრულებული</small><div class="p31route">'+catalog.map(q=>'<button class="'+(completed.has(q.id)?'won':'')+'" onclick="Puzzle31.start('+q.id+')" aria-label="'+esc(q.name)+'"><span>'+q.emoji+'</span><b>'+q.id+'</b><small>'+(completed.has(q.id)?'✓':q.quiz!==undefined?'?':'')+'</small></button>').join('')+'</div>','route31'),'ფირალის 101 აბდლური თამაში');
}
function gallery31(){
 const u=Math.min(10,Math.floor(completed.size/10));page(card31('<h2>ფირალების გალერეა</h2><small>'+u+' / 10 • '+completed.size+' უნიკალური ამოხსნა</small><progress max="10" value="'+(u===10?10:completed.size%10)+'"></progress><p>'+ (u===10?'ყველა ბარათი გახსნილია!':'შემდეგი პორტრეტი: '+(10-completed.size%10)+' პაზლი')+'</p>'+cards.map((c,i)=>'<button class="portraitline" '+(i<u?'onclick="Puzzle31.portrait('+i+')"':'disabled')+'>'+(i<u?'<img class="hist31" src="history/'+c.pic+'" alt="">':'<span class="pface">🔒</span>')+'<span>'+ (i<u?esc(c.name):'დახურული ბარათი')+'<br><small>'+(i<u?esc(c.years):((i+1)*10)+' ამოხსნილი პაზლი')+'</small></span></button>').join('')+'<p class="note">ყოველი 10 სხვადასხვა, პირველად ამოხსნილი პაზლი ხსნის ერთ ისტორიულ ბარათს.</p>'),'კოლექცია');
}
function portrait31(i){
 if(i<0||i>=Math.floor(completed.size/10))return;const c=cards[i];page(card31('<img class="hist31big" src="history/'+c.pic+'" alt="'+esc(c.name)+'"><small>ისტორიული ფოტო • Wikimedia Commons</small><h2>'+esc(c.name)+'</h2><small>'+esc(c.years)+'</small><p>'+esc(c.where)+'</p><div class="paper"><h3>ბიოგრაფია</h3><p>'+esc(c.bio)+'</p><h3>ლეგენდა და ხსოვნა</h3><p>'+esc(c.legend)+'</p></div><a target="_blank" rel="noopener noreferrer" href="'+esc(c.src)+'">ისტორიული წყარო ↗</a><a target="_blank" rel="noopener noreferrer" href="https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(c.file)+'">ფოტოს წყარო / საჯარო დომენი ↗</a>'),'გალერეა','Puzzle31.gallery()');
}
function msg(t){const x=document.getElementById('p31msg'),f=document.getElementById('p31feedback');if(x)x.textContent=t;if(f)f.textContent=''}
function showHint31(token,puzzle){
 if(token!==seqToken||current?.id!==puzzle||finished)return false;
 const h=$('p31hint');if(!h)return false;h.hidden=false;h.textContent='💡 '+hintFn();
 h.scrollIntoView({block:'nearest',behavior:'auto'});return true;
}
function wrong(t='კიდევ სცადე!'){
 if(!current||finished||$('wrong31')||$('reward31'))return;
 fx(240,.08);const f=$('p31feedback');if(f)f.textContent='შეცდი! '+t;
 const token=seqToken,puzzle=current.id,ads=parent.PiraliAds31,native=!!ads?.native;
 const oldHint=$('p31hint'),already=oldHint&&!oldHint.hidden&&oldHint.textContent==='💡 '+hintFn();
 const host=document.createElement('div');host.id='wrong31';host.setAttribute('role','dialog');host.setAttribute('aria-modal','true');host.setAttribute('aria-labelledby','wrong31title');
 host.innerHTML='<section><div class="wrong31icon" aria-hidden="true">✕</div><h2 id="wrong31title">შეცდი!</h2><p class="wrong31reason"></p><p id="wrong31status" role="status"></p>'+
 (already?'': '<button id="wrong31ad" type="button" class="gold">'+(native?'▶ უყურე რეკლამას · 1 მინიშნება':'💡 მიიღე მინიშნება')+'</button>')+
 '<button id="wrong31retry" type="button">კიდევ სცადე</button></section>';
 host.querySelector('.wrong31reason').textContent=t;
 const note=host.querySelector('#wrong31status'),retry=host.querySelector('#wrong31retry'),watch=host.querySelector('#wrong31ad');
 note.textContent=already?'მინიშნება უკვე გახსნილია.':native?'ვიდეოს სრულად ნახვის შემდეგ მიიღებ ერთ მინიშნებას. შეგიძლია რეკლამის გარეშეც სცადო.':'სცადე თავიდან ან გამოიყენე მინიშნება.';
 app.appendChild(host);
 if(screenEl)screenEl.inert=true;
 const nav=$('nav');if(nav)nav.inert=true;
 retry.focus();
 let busy=false;
 const valid=()=>token===seqToken&&current?.id===puzzle&&!finished&&host.isConnected;
 const release=()=>{if(!valid())return;closeWrong31()};
 retry.onclick=()=>{if(!busy)release()};
 host.addEventListener('keydown',e=>{if(e.key==='Escape'&&!busy){e.preventDefault();release();}});
 if(watch)watch.onclick=async()=>{
  if(busy||!valid())return;
  if(!native){release();showHint31(token,puzzle);return}
  busy=true;watch.disabled=true;retry.disabled=true;note.textContent='რეკლამა იტვირთება…';
  try{
   const result=await ads.reward();
   if(!valid())return;
   if(result?.earned===true){release();showHint31(token,puzzle);return}
   note.textContent='ვიდეო არ დასრულდა. მინიშნება არ გაიცა. შეგიძლია უფასოდ სცადო.';
  }catch(e){if(!valid())return;note.textContent='რეკლამა ახლა მიუწვდომელია. შეგიძლია უფასოდ სცადო.'}
  busy=false;watch.disabled=false;retry.disabled=false;
 };
}
function win(){
 if(finished)return;finished=true;fx(760,.1);
 const newWin=!completed.has(current.id);completed.add(current.id);pstate.completed=[...completed].sort((a,b)=>a-b);pstate.last=first();persist();
 if(newWin&&state.vibrate)navigator.vibrate?.(35);
 const unlock=newWin&&completed.size%10===0&&completed.size<=100?cards[completed.size/10-1]:null;
 const target=current.id<101?current.id+1:first();
  const fact=current.culture?culture35.get(current.id).fact:current.quiz!==undefined?quizzes[current.quiz][3]:'';
 page(card31('<div class="p31win">★</div><h2>შესრულებულია!</h2><p>'+esc(current.name)+'</p><small>'+completed.size+' / 101</small>'+(fact?'<p class="p31fact">💡 '+esc(fact)+'</p>':'')+(unlock?'<div class="paper"><h3>🎉 ახალი ბარათი!</h3><p>'+esc(unlock.name)+'</p></div>'+btn('გალერეის გახსნა','Puzzle31.gallery()','line'):'')+btn(completed.size===101?'აირჩიე პაზლი':'შემდეგი პაზლი　›',completed.size===101?'Puzzle31.route()':'Puzzle31.start('+target+')','gold')+btn('ყველა პაზლი','Puzzle31.route()','line')),'გამარჯვება','Puzzle31.route()');
}
function buttons(choices,on,grid=''){board.innerHTML='<div class="p31choices '+grid+'">'+choices.map((x,i)=>'<button data-choice="'+i+'">'+x+'</button>').join('')+'</div>';board.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>on(i,b))}
function grid(items,cols,on,classes=[]){
 board.innerHTML='<div class="p31grid" style="--cols:'+cols+'">'+items.map((v,i)=>'<button class="'+(classes[i]||'')+'" aria-label="უჯრა '+(i+1)+'">'+v+'</button>').join('')+'</div>';
 board.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>on(i,b));
}
function mc(prompt,opts,ok,hint,r){msg(prompt);const q=shuffle(opts.map((x,i)=>({x,i})),r);hintFn=()=>hint;buttons(q.map(x=>esc(x.x)),i=>q[i].i===ok?win():wrong())}
function start(id){
 current=catalog[id-1];if(!current)return;finished=false;pstate.last=id;persist();
 page(card31('<small>'+current.emoji+' • პაზლი '+id+' / 101</small><h2>'+esc(current.name.split(' • ')[0])+'</h2><small>'+esc(current.name.split(' • ')[1]||'გურია')+'</small><p id="p31msg"></p><p id="p31feedback" role="status" style="color:#ffc884;margin:0;min-height:1.2em"></p><div id="p31board"></div><div class="p31actions">'+btn(parent.PiraliAds31?.native?'▶ რეკლამა • 1 მინიშნება':'💡 მინიშნება','Puzzle31.reward()')+btn('↻ თავიდან','Puzzle31.start('+id+')')+'</div><p class="p31hint" id="p31hint" hidden></p>'),'ფირალის 101 აბდლური თამაში','Puzzle31.route()');
 board=document.getElementById('p31board');const r=rc(id*59189+301),v=current.v||0,f=current.f;
 if(current.culture){const q=culture35.get(id);document.getElementById('p31msg').insertAdjacentHTML('beforebegin','<img class="p31topic" src="'+esc(q.pic)+'" alt="">');mc(q.q,q.a,q.ans,q.fact,r);return}
  if(current.quiz!==undefined){const [q,a,ans,h]=quizzes[current.quiz];const pic=['simona.jpg','simona.jpg','simona.jpg','simona.jpg','simona.jpg','datiko.jpg','mekhuzla-darchia.jpg','group.jpg','gunta.jpg','simona.jpg'][current.quiz]; if(pic)document.getElementById('p31msg').insertAdjacentHTML('beforebegin','<img class="p31topic" src="history/'+esc(pic)+'" alt="">');mc(q,a,ans,h,r);return}
 const sym=shuffle(signs,r);
 switch(f){
 case 0:{let a=3+v*2+Math.floor(r()*5),d=2+v,t=a+d*4;mc([a,a+d,a+d*2,a+d*3,'?'].join(' • '),[t,t+1,t-d,t+d],0,'ყოველ ნაბიჯზე ემატება '+d+'.',r);break}
 case 1:{const vals=shuffle(nums(5+v,1).map(n=>n*3+id%5),r),goal=[...vals].sort((a,b)=>v%2?b-a:a-b);let idx=0;msg(v%2?'დააჭირე უდიდესიდან უმცირესამდე.':'დააჭირე უმცირესიდან უდიდესამდე.');hintFn=()=> 'შემდეგი რიცხვი: '+goal[idx];grid(vals,3,(i,b)=>{if(vals[i]===goal[idx]){b.disabled=true;b.classList.add('good');b.textContent='✓';if(++idx===goal.length)win()}else wrong('აირჩიე შემდეგი რიცხვი სწორი რიგით.')});break}
 case 2:{const code=nums(3+v).map(()=>1+Math.floor(r()*6));let idx=0,ready=false;msg('დაიმახსოვრე კოდი: '+code.join(' '));hintFn=()=> 'კოდი: '+code.join(' ');buttons(nums(6,1),i=>{if(!ready)return;if(i+1===code[idx]){idx++;msg('სწორია: '+idx+'/'+code.length);if(idx===code.length)win()}else{idx=0;wrong('სცადე კოდი თავიდან.')}} ,'six');const t=seqToken;setTimeout(()=>{if(t!==seqToken||finished)return;ready=true;msg('ახლა გაიმეორე კოდი.')},2000+v*350);break}
 case 3:{let count=4+Math.min(v,2),a=shuffle(sym.slice(0,count).flatMap(x=>[x,x]),r),open=[],matched=new Set(),busy=false;msg('იპოვე ყველა ერთნაირი წყვილი.');function draw(){grid(a.map((x,i)=>matched.has(i)||open.includes(i)?x:'?'),4,(i,b)=>{if(busy||matched.has(i)||open.includes(i))return;open.push(i);draw();if(open.length===2){if(a[open[0]]===a[open[1]]){open.forEach(x=>matched.add(x));open=[];if(matched.size===a.length)win();else draw()}else{busy=true;const t=seqToken;setTimeout(()=>{if(t===seqToken){open=[];busy=false;draw();wrong('ეს წყვილი არ ემთხვევა.')}},650)}}},a.map((_,i)=>matched.has(i)?'good':''))}hintFn=()=>{const i=a.findIndex((_,j)=>!matched.has(j));return 'ერთი წყვილია უჯრებში '+(i+1)+' და '+(a.findIndex((x,j)=>j!==i&&x===a[i])+1)};draw();break}
 case 4:{const N=5,goal=24,route=[0];let pos=0,x=0,y=0;while(x<4||y<4){if(x===4||y<4&&r()<.52)y++;else x++;route.push(y*5+x)}const walls=new Set(shuffle(nums(25).filter(i=>!route.includes(i)),r).slice(0,7+v));
 const adjacent=(a,b)=>Math.abs(a%N-b%N)+Math.abs(Math.floor(a/N)-Math.floor(b/N))===1;msg('მიუყვანე სიმონა სახლამდე; მხოლოდ მეზობელი ღია უჯრები.');function draw(){grid(nums(25).map(i=>i===pos?'🥷':i===goal?'🏡':walls.has(i)?'🪨':'·'),5,(i)=>{if(!walls.has(i)&&adjacent(pos,i)){pos=i;if(pos===goal)win();else draw()}else wrong('აირჩიე მეზობელი თავისუფალი უჯრა.')},nums(25).map(i=>walls.has(i)?'wall':i===goal?'good':''))}hintFn=()=>{let q=[[pos]],seen=new Set([pos]);while(q.length){let p=q.shift(),last=p.at(-1);if(last===goal)return 'შემდეგი უჯრა: '+(p[1]+1);for(let i=0;i<25;i++)if(!walls.has(i)&&!seen.has(i)&&adjacent(last,i)){seen.add(i);q.push([...p,i])}}return 'დაბრუნდი თავისუფალ გზაზე.'};draw();break}
 case 5:{const vals=[1,2,3,4,5,6,7,8,0],neighbors=i=>nums(9).filter(j=>Math.abs(i%3-j%3)+Math.abs(Math.floor(i/3)-Math.floor(j/3))===1);let prev=-1;for(let t=0;t<6+v*2;t++){let z=vals.indexOf(0),a=neighbors(z).filter(i=>i!==prev),j=a[Math.floor(r()*a.length)];prev=z;[vals[z],vals[j]]=[vals[j],vals[z]]}if(vals.join(',')==='1,2,3,4,5,6,7,8,0'){[vals[7],vals[8]]=[vals[8],vals[7]]}
 msg('დაალაგე 1–8; თავისუფალი უჯრა ქვედა მარჯვნივ.');function draw(){grid(vals.map(x=>x||'□'),3,(i)=>{let z=vals.indexOf(0);if(!neighbors(z).includes(i))return wrong('მხოლოდ ცარიელი უჯრის მეზობელი მოძრაობს.');[vals[i],vals[z]]=[vals[z],vals[i]];if(vals.join(',')==='1,2,3,4,5,6,7,8,0')win();else draw()},vals.map(x=>x?'':'blank'))}hintFn=()=> 'ჯერ ზედა რიგში მოათავსე 1, 2, 3. ცარიელი უჯრით გადაადგილე ფილები.';draw();break}
 case 6:{const pattern=Array(9).fill(0);const mask=i=>nums(9).filter(j=>Math.abs(i%3-j%3)+Math.abs(Math.floor(i/3)-Math.floor(j/3))<=1);let toggle=(a,i)=>mask(i).forEach(j=>a[j]^=1);shuffle(nums(9),r).slice(0,2+v).forEach(i=>toggle(pattern,i));msg('ჩააქრე ყველა ნათურა. შეხება მეზობელ ნათურებსაც ცვლის.');function draw(){grid(pattern.map(x=>x?'💡':'○'),3,i=>{toggle(pattern,i);if(pattern.every(x=>!x))win();else draw()},pattern.map(x=>x?'lit':''))}hintFn=()=>{for(let m=1;m<512;m++){let a=[...pattern];for(let i=0;i<9;i++)if(m>>i&1)toggle(a,i);if(a.every(x=>!x))return 'სცადე უჯრა '+(nums(9).find(i=>m>>i&1)+1)}return 'ყველა გამორთულია.'};draw();break}
 case 7:{let size=12+v*2,diff=Math.floor(r()*size);msg('იპოვე ერთადერთი განსხვავებული სიმბოლო.');hintFn=()=> 'განსხვავებული სიმბოლო რიგშია '+(Math.floor(diff/4)+1)+'.';grid(nums(size).map(i=>i===diff?sym[1]:sym[0]),4,i=>i===diff?win():wrong());break}
 case 8:{let size=12+2*v,count=3+Math.floor(r()*6),a=shuffle([...Array(count).fill(sym[0]),...nums(size-count).map(i=>sym[1+i%4])],r);msg('რამდენი '+sym[0]+' არის დაფაზე?');hintFn=()=> 'დაითვალე მხოლოდ '+sym[0]+'.';board.innerHTML='<div class="p31display">'+a.join(' ')+'</div>';const d=document.createElement('div');board.append(d);const old=board;board=d;buttons(shuffle([count-1,count,count+1,count+2],r), (i,b)=>Number(b.textContent)===count?win():wrong(),'two');board=old;break}
 case 9:{const colors=['წითელი','ლურჯი','მწვანე','ყვითელი','იისფერი','ნარინჯისფერი'],css=['#ed534d','#559ce8','#52b569','#f9d64a','#be83ef','#f49943'],o=shuffle(nums(6),r),t=o[0];msg('აირჩიე '+colors[t]+' ფერი.');hintFn=()=> 'იპოვე ფერი, რომლის სახელია '+colors[t]+'.';grid(o.map(i=>'<span class="color31" style="background:'+css[i]+'"></span>'),3,i=>o[i]===t?win():wrong());break}
 case 10:{const words=['გურია','ფირალი','სიმონა','ასკანა','ბახმარო','ნაბეღლავი','ოზურგეთი','ამაღლება','ლანჩხუთი','ჩოხატაური','მინდორი'];let w=words[(id+v)%words.length],scr=shuffle([...w],r).join('');if(scr===w)scr=[...w].reverse().join('');let a=shuffle(words.filter(x=>x!==w),r).slice(0,3);mc('ამოიცანი არეული სიტყვა: '+scr,[w,...a],0,'სიტყვა იწყება ასოთი „'+w[0]+'“.',r);break}
 case 11:{let a=3+Math.floor(r()*6),b=2+v,c=a+b;mc('⚖️ '+a+' + ? = '+c,[b,b+1,b+2,b-1],0,'მარჯვენა რიცხვს გამოაკელი '+a+'.',r);break}
 case 12:{const words=['გურია','ფირალი','სიმონა','ასკანა','ბახმარო','ერკეთი','მთა','ოდა','ჩოხა','წვიმა'];let w=words[(id+v*3)%words.length],a=shuffle([...w],r),idx=0;msg('ააწყვე სიტყვა: '+w);hintFn=()=> 'შემდეგი ასო: '+w[idx];grid(a,4,(i,b)=>{if(a[i]===w[idx]&&!b.disabled){idx++;b.disabled=true;b.classList.add('good');msg('შეიკრა: '+w.slice(0,idx));if(idx===w.length)win()}else wrong('აირჩიე შემდეგი სწორი ასო.')});break}
 case 13:{const order=shuffle(sym.slice(0,5+v),r),items=shuffle(order,r);let idx=0;msg('აირჩიე ამ რიგით: '+order.join(' '));hintFn=()=> 'შემდეგი: '+order[idx];grid(items,4,(i,b)=>{if(items[i]===order[idx]&&!b.disabled){b.disabled=true;b.classList.add('good');if(++idx===order.length)win();else msg('დარჩა: '+order.slice(idx).join(' '))}else wrong('შეამოწმე მიმდევრობა.')});break}
 case 14:{let a=1+v%2,b=4+v,c=a+1,d=b,correct=v%2?'მცირე':'დიდი';msg('რომელია '+correct+' წილადი?');mc('რომელია '+correct+' წილადი?',[a+'/'+b,c+'/'+d],v%2?0:1,'მნიშვნელი ერთნაირია; შეადარე მრიცხველები.',r);break}
 case 15:{let a=nums(9).map(()=>sym[Math.floor(r()*6)]),b=[...a],t=Math.floor(r()*9);b[t]=sym.find(x=>x!==a[t]);msg('შეადარე ორ დაფას. შეეხე შეცვლილ უჯრას ქვედა დაფაზე.');hintFn=()=> 'შეცვლილი უჯრაა '+(t+1)+'.';board.innerHTML='<div class="p31grid reference" style="--cols:3">'+a.map(x=>'<span>'+x+'</span>').join('')+'</div><div id="diff31"></div>';const old=board;board=$('diff31');grid(b,3,i=>i===t?win():wrong());board=old;break}
 case 16:{let target=Math.floor(r()*9),remaining=4+v,step=0;msg('დააჭირე ვარსკვლავს '+remaining+'-ჯერ.');function draw(){grid(nums(9).map(i=>i===target?'⭐':'○'),3,i=>{if(i!==target)return wrong('მხოლოდ ვარსკვლავს შეეხე.');if(--remaining===0)return win();step++;target=(target+1+Math.floor(r()*8))%9;msg('დარჩა '+remaining+' ვარსკვლავი');draw()})}hintFn=()=> 'ვარსკვლავი ახლა უჯრაშია '+(target+1)+'.';draw();break}
 case 17:{const unit=sym.slice(0,2+v%3),a=nums(8+v).map(i=>unit[i%unit.length]),answer=unit[a.length%unit.length];mc('გააგრძელე: '+a.join(' ')+' ?', [answer,...sym.filter(x=>x!==answer).slice(0,3)],0,'მეორდება '+unit.join(' ')+' რიგი.',r);break}
 case 18:{const N=4,targ=nums(N).map(()=>Math.floor(r()*N));let row=0;msg('აირჩიე თითო რიგში მწვანე გადასასვლელი.');function draw(){const a=nums(N*N).map(i=>Math.floor(i/N)<row?'✓':Math.floor(i/N)===row&&(i%N===targ[row])?'🌿':'🪨');grid(a,4,i=>{if(Math.floor(i/N)!==row||i%N!==targ[row])return wrong('ამ რიგში მოძებნე მწვანე გზა.');if(++row===N)win();else draw()},nums(N*N).map(i=>Math.floor(i/N)<row?'good':''))}hintFn=()=> 'მწვანე გზა მიმდინარე რიგის '+(targ[row]+1)+'-ე უჯრაშია.';draw();break}
 case 19:{const arrows=['↑','→','↓','←'],goal=nums(6).map(i=>(i+v)%4),a=goal.map(x=>(x+1+Math.floor(r()*3))%4);msg('მოაბრუნე ყველა ისარი, რომ შეესაბამებოდეს ზედა ნახატს.');hintFn=()=>{let i=a.findIndex((x,j)=>x!==goal[j]);return 'მოაბრუნე უჯრა '+(i+1)+' სანამ '+arrows[goal[i]]+' გამოჩნდება.'};function draw(){board.innerHTML='<div class="p31grid reference" style="--cols:3">'+goal.map(x=>'<span>'+arrows[x]+'</span>').join('')+'</div><div id="turn31"></div>';const old=board;board=$('turn31');grid(a.map(x=>arrows[x]),3,i=>{a[i]=(a[i]+1)%4;if(a.every((x,j)=>x===goal[j]))win();else draw()},a.map((x,j)=>x===goal[j]?'good':''));board=old}draw();break}
 }
}
async function reward(){
 if(!current||finished||$('reward31')||$('wrong31'))return;
 const token=seqToken, puzzle=current.id;
 const reveal=()=>showHint31(token,puzzle);
 const ads=parent.PiraliAds31;
 if(!ads?.native){reveal();return;}
 const host=document.createElement('div');host.id='reward31';host.innerHTML='<section><h2>ვიდეომინიშნება</h2><p>უყურე რეკლამას ბოლომდე და მიიღე ერთი მინიშნება.</p><small id="reward31text">ერთი ვიდეო = ერთი მინიშნება</small><button id="reward31play" class="gold">▶ ვიდეოს ყურება</button><button id="reward31cancel">გაუქმება</button></section>';app.append(host);
 const b=host.querySelector('#reward31play'),cancel=host.querySelector('#reward31cancel'),label=host.querySelector('#reward31text');let busy=false;
 b.onclick=async()=>{if(busy)return;busy=true;b.disabled=true;cancel.disabled=true;label.textContent='რეკლამა იტვირთება…';
 try{const result=await ads.reward();if(result.earned){host.remove();reveal();return;}label.textContent='მინიშნება არ გაიცა — ვიდეო ბოლომდე არ დასრულდა.'}catch(e){label.textContent='რეკლამა ჯერ მიუწვდომელია. მოგვიანებით სცადე.'}
 busy=false;b.disabled=false;cancel.disabled=false;};
 cancel.onclick=()=>{if(!busy)host.remove()};
}
window.Puzzle31={start,route:route31,gallery:gallery31,portrait:portrait31,reward,home:home31,catalog:catalog.map(x=>({...x})),progress:()=>({completed:[...completed],last:pstate.last})};
home=home31;route=route31;play=()=>start(first());gallery=gallery31;portrait=portrait31;
const oldSettings=settings;settings=function(){oldSettings();app.querySelector('#screen .card')?.insertAdjacentHTML('beforeend','<p class="note">101 პაზლის პროგრესი და ისტორიული ბარათები ინახება ამ მოწყობილობაზე. Android-ზე მინიშნება გაიცემა მხოლოდ დასრულებული სარეკლამო ვიდეოს შემდეგ. ვებვერსიაში მინიშნება რეკლამის გარეშეა შესაძლებელი.</p>')};
location.hash==='#gallery'?gallery31():home31();
})();
