/* PIRALI menu actions, independent of gameplay core. */
(function(){
  'use strict';
  const screen=document.getElementById('screen');
  const leaderboard=document.getElementById('lb-overlay');
  if(!screen||!leaderboard)return;

  const privacyLabels={ka:'კონფიდენციალურობა',en:'PRIVACY POLICY',ru:'ПОЛИТИКА КОНФИДЕНЦИАЛЬНОСТИ',zh:'隐私政策'};
  function refreshPrivacyLabel(){
    const button=document.querySelector('#screen .menu-privacy');
    if(button)button.textContent='🔒 '+(privacyLabels[window.PiraliLanguage?.getLanguage?.()||'ka']||privacyLabels.ka);
  }
  function showPrivacyPolicy(){
    if(document.getElementById('pirali-privacy-overlay'))return;
    const overlay=document.createElement('div');overlay.id='pirali-privacy-overlay';overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');
    const panel=document.createElement('div');panel.className='pirali-privacy-panel';
    const close=document.createElement('button');close.type='button';close.className='pirali-privacy-close';close.textContent='✕';close.setAttribute('aria-label','Close privacy policy');
    close.addEventListener('click',()=>overlay.remove());
    const frame=document.createElement('iframe');frame.src='privacy.html';frame.title='PIRALI — Privacy Policy';
    panel.append(close,frame);overlay.appendChild(panel);document.body.appendChild(overlay);
    overlay.addEventListener('click',event=>{if(event.target===overlay)overlay.remove()});close.focus();
  }
  document.addEventListener('pirali:languagechange',refreshPrivacyLabel);
  document.addEventListener('keydown',event=>{if(event.key==='Escape')document.getElementById('pirali-privacy-overlay')?.remove()});


  // Make the community link part of the core menu. This also protects against
  // a cached Full Route script which may not include the community addition.
  const partnerLabels={ka:['ჩვენი პარტნიორები','ყოველდღიური დღიური და დაგეგმვა','თბილისის დაცვა','საქართველოს გეიმერების საზოგადოება','საქართველოს ციფრული საზოგადოება','სერიალი ფირალი','ჩამოტვირთვა','გადასვლა','ბმული დასამატებელია'],en:['Our Partners','Daily diary and planning','Defense of Tbilisi','Georgian gaming community','Georgian digital community','Pirali series','Download','Visit','Link pending'],ru:['Наши партнёры','Ежедневник и планирование','Оборона Тбилиси','Сообщество грузинских игроков','Грузинское цифровое сообщество','Сериал Пирали','Скачать','Перейти','Ссылка уточняется'],zh:['我们的合作伙伴','每日记录和规划','第比利斯保卫战','格鲁吉亚玩家社区','格鲁吉亚数字社区','Pirali 系列','下载','访问','链接待确认']};
  const partnerText=()=>partnerLabels[window.PiraliLanguage?.getLanguage?.()||'ka']||partnerLabels.ka;
  function showPartners(){
    if(document.getElementById('pirali-partners-overlay'))return;
    const t=partnerText(),overlay=document.createElement('div');overlay.id='pirali-partners-overlay';overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-label',t[0]);
    const panel=document.createElement('section');panel.className='pirali-partners-panel';
    const header=document.createElement('header'),close=document.createElement('button'),title=document.createElement('h2');
    close.type='button';close.textContent='←';close.setAttribute('aria-label','Back');title.textContent='🇬🇪 '+t[0];header.append(close,title);panel.append(header);
    const entries=[['დღენი','partner-diary.svg','https://play.google.com/store/apps/details?id=ge.weeklyplus.app'],['GEORGIA','partner-georgia.png','https://play.google.com/store/apps/details?id=com.piraligame.georgia'],['Georgian Gamers Guild','ggg-community.webp','https://www.facebook.com/share/1CSoCh1do5/'],['Georgian Digital Guild','gdg-community.svg','https://www.facebook.com/share/g/19th8bpLWm/'],['PIRALI','pirali-play-icon-512.png','https://www.facebook.com/share/1DNG9eBmJs/']];
    entries.forEach(([name,logo,url],i)=>{
      const row=document.createElement(url?'a':'div');row.className='pirali-partner-card';
      if(url){row.href=url;row.target='_blank';row.rel='noopener noreferrer';}else row.setAttribute('aria-disabled','true');
      const emblem=document.createElement(logo?'img':'span');emblem.className='pirali-partner-logo';if(logo){emblem.src='assets/icons/'+logo;emblem.alt=name;}else{emblem.textContent='GDG';emblem.setAttribute('aria-hidden','true');}
      const content=document.createElement('div'),label=document.createElement('strong'),desc=document.createElement('small'),action=document.createElement('span');
      label.textContent=name;desc.textContent=t[i+1];content.append(label,desc);action.className='pirali-partner-action';action.textContent=url?(i<2?'↓ '+t[6]:'↗ '+t[7]):t[8];
      row.append(emblem,content,action);panel.append(row);
    });
    function dismiss(){overlay.remove();document.removeEventListener('keydown',escape);document.querySelector('.pirali-partners-menu')?.focus();}
    function escape(e){if(e.key==='Escape')dismiss();}
    close.addEventListener('click',dismiss);overlay.addEventListener('click',e=>{if(e.target===overlay)dismiss()});document.addEventListener('keydown',escape);
    overlay.append(panel);document.body.append(overlay);close.focus();
  }

  function settingsTexts(){return ({ka:['პარამეტრები','მუსიკა','ხმოვანი ეფექტები','გრაფიკა','დაბალი','საშუალო','მაღალი','ვიბრაცია'],en:['Settings','Music','Sound effects','Graphics','Low','Medium','High','Vibration'],ru:['Настройки','Музыка','Звуковые эффекты','Графика','Низкая','Средняя','Высокая','Вибрация'],zh:['设置','音乐','音效','画质','低','中','高','振动']})[window.PiraliLanguage?.getLanguage?.()||'ka'];}
  function showSettings(){
    if(document.getElementById('pirali-settings-overlay'))return;
    const t=settingsTexts(),prefs=window.Pirali155Settings,cur=prefs.get(),overlay=document.createElement('div');overlay.id='pirali-settings-overlay';overlay.className='pirali-settings-overlay';overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');
    const panel=document.createElement('section');panel.className='pirali-partners-panel';
    const header=document.createElement('header'),back=document.createElement('button'),title=document.createElement('h2');back.textContent='←';back.type='button';title.textContent='⚙ '+t[0];header.append(back,title);panel.append(header);
    function close(){overlay.remove();document.removeEventListener('keydown',escape);document.querySelector('.pirali-settings-menu')?.focus();}function escape(e){if(e.key==='Escape')close();}
    back.onclick=close;overlay.onclick=e=>{if(e.target===overlay)close()};document.addEventListener('keydown',escape);
    for(const [key,name] of [['music',t[1]],['effects',t[2]]]){const label=document.createElement('label'),range=document.createElement('input'),value=document.createElement('output');label.className='pirali-setting';range.type='range';range.min='0';range.max='100';range.value=Math.round(cur[key]*100);value.textContent=range.value+'%';range.oninput=()=>{prefs.set(key,Number(range.value)/100);value.textContent=range.value+'%';};label.append(name,range,value);panel.append(label);}
    const label=document.createElement('label'),select=document.createElement('select');label.className='pirali-setting';['low','medium','high'].forEach((q,i)=>{const option=document.createElement('option');option.value=q;option.textContent=t[i+4];select.append(option)});select.value=cur.quality;select.onchange=()=>prefs.set('quality',select.value);label.append(t[3],select);panel.append(label);
    const vib=document.createElement('label'),check=document.createElement('input');vib.className='pirali-setting';check.type='checkbox';check.checked=cur.vibration;check.onchange=()=>prefs.set('vibration',check.checked);vib.append(t[7],check);panel.append(vib);
    overlay.append(panel);document.body.append(overlay);back.focus();
  }

  function ensureCommunity(actions){
    if(!actions?.isConnected)return;
    let button=actions.querySelector('.pirali-partners-menu');
    if(!button){button=document.createElement('button');button.type='button';button.className='pirali-partners-menu';button.addEventListener('click',showPartners);actions.insertBefore(button,actions.querySelector(".menu-records"));}
    const full=actions.querySelector('.pirali-full-menu'),collection=actions.querySelector('.pirali139-collection-link');
    if(full&&full.nextElementSibling!==button)full.after(button);
    if(collection&&button.nextElementSibling!==collection)button.after(collection);
    let settings=actions.querySelector('.pirali-settings-menu');if(!settings){settings=document.createElement('button');settings.type='button';settings.className='pirali-settings-menu';settings.onclick=showSettings;actions.append(settings);}const settingLabel='⚙ '+settingsTexts()[0];if(settings.textContent!==settingLabel)settings.textContent=settingLabel;
    const label='🇬🇪  '+partnerText()[0]+'  ›';if(button.textContent!==label)button.textContent=label;
  }
  document.addEventListener('pirali:languagechange',()=>{
    const actions=document.querySelector('#screen .main-menu-panel .menu-actions');
    if(actions)ensureCommunity(actions);
  });

  function addMenuPanel(){
    if(screen.classList.contains('gameover-screen')||screen.classList.contains('victory-screen'))return;
    if(screen.querySelector('.main-menu-panel'))return;
    if(!screen.querySelector('.sbtn'))return;

    const card=document.createElement('div');
    card.className='main-menu-panel';
    const existing=Array.from(screen.children).filter(x=>x.id!=='screen-overlay');
    existing.forEach(x=>card.appendChild(x));
    screen.appendChild(card);
    // Keep the real translated introductory story, but paint it on the
    // right-hand sky of the original background rather than inside the card.
    const lore=card.querySelector('.sbox');
    if(lore){
      lore.classList.add('menu-story-lore');
      screen.insertBefore(lore,card);
    }
    screen.classList.add('pirali-menu-135');
    screen.classList.add('pirali-menu136-on'); // Preserve prior face-clear portrait on both builds.

    const actions=document.createElement('div');
    actions.className='menu-actions';
    const records=document.createElement('button');
    records.type='button';
    records.className='menu-records';
    records.textContent='🏆 საუკეთესო მოთამაშეები';
    records.addEventListener('click',function(){
      if(typeof lbShow!=='function')return;
      if(window.PiraliLanguage)window.PiraliLanguage.applyLeaderboard?.();
      lbShow();
      const play=document.getElementById('lb-play');
      if(play)play.style.display='none';
      back.style.display='block';
    });
    actions.appendChild(records);
    window.PiraliStats?.mountMenu(actions);
    card.appendChild(actions);
    // Track subsequent Full Route insertion; never remove or duplicate this link.
    const communityObserver=new MutationObserver(()=>ensureCommunity(actions));
    communityObserver.observe(actions,{childList:true});
    ensureCommunity(actions);
    window.PiraliCheckpoint?.mountMenu(card);
    // The player's real saved name sits directly beneath My Statistics.
    window.PiraliPlayerIdentity?.mountMenu(actions);

    // Four-language selector. English is the US variant (🇺🇸).
    const picker=document.createElement('div');
    picker.className='menu-language';
    const title=document.createElement('div');
    title.className='menu-lang-title';
    title.textContent='ენა / LANGUAGE';
    picker.appendChild(title);
    const choices=document.createElement('div');
    choices.className='menu-language-choices';
    choices.setAttribute('role','group');
    choices.setAttribute('aria-label','Language / ენა');
    for(const item of [
      ['ka','🇬🇪 ქართული'],
      ['en','🇺🇸 English'],
      ['ru','🇷🇺 Русский'],
      ['zh','🇨🇳 中文']
    ]){
      const button=document.createElement('button');
      button.type='button';
      button.className='menu-language-option';
      button.dataset.piraliLang=item[0];
      button.textContent=item[1];
      button.addEventListener('click',()=>{
        if(window.PiraliLanguage)window.PiraliLanguage.setLanguage(item[0]);
      });
      choices.appendChild(button);
    }
    picker.appendChild(choices);
    // Language selector follows the complete action stack and player name.
    card.appendChild(picker);

    const privacy=document.createElement('button');
    privacy.type='button';privacy.className='menu-privacy';
    privacy.addEventListener('click',showPrivacyPolicy);
    card.appendChild(privacy);refreshPrivacyLabel();
    const version=document.createElement('div');
    version.className='menu-version';
    version.textContent='PIRALI • 1.55';
    card.appendChild(version);
    if(window.PiraliLanguage)window.PiraliLanguage.apply();
  }
  const back=document.createElement('button');
  back.id='pirali-lb-close';
  back.type='button';
  back.textContent='← მთავარ მენიუში დაბრუნება';
  back.addEventListener('click',function(){
    leaderboard.style.display='none';
    window.PiraliLeaderboardScrollGuard?.setOpen(false);
    back.style.display='none';
    if(typeof goToMenu==='function')goToMenu();
  });
  leaderboard.appendChild(back);

  const leaderboardObserver=new MutationObserver(function(){
    if(leaderboard.style.display==='flex')back.style.display='block';
  });
  leaderboardObserver.observe(leaderboard,{attributes:true,attributeFilter:['style']});

  // Game code reconstructs the menu after exiting a level.
  // Recreate only menu presentation after that built-in transition.
  const observer=new MutationObserver(function(){
    if(screen.querySelector('.main-menu-panel'))return;
    if(screen.classList.contains('gameover-screen')||screen.classList.contains('victory-screen'))return;
    if(!screen.querySelector('.sbtn'))return;
    addMenuPanel();
  });
  observer.observe(screen,{childList:true});
  addMenuPanel();
})();
