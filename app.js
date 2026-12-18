const guideChannels = [
  { id:'sunrise', number:'101', name:'Sunrise News', short:'SN', color:'linear-gradient(140deg,#ff965b,#d34d42)', language:'Hindi · News', shows:[
    ['10:30','11:30','India First'],['11:30','12:30','Morning Headlines',true],['12:30','13:00','Market Watch'],['13:00','14:00','The Newsroom'],['14:00','15:00','India at 2']
  ]},
  { id:'cricket', number:'204', name:'Cricket Zone', short:'CZ', color:'linear-gradient(140deg,#59c99b,#167c73)', language:'English · Sports', shows:[
    ['10:30','11:30','Cricket Central'],['11:30','13:00','Test Match: Day 2'],['13:00','13:30','Match Centre'],['13:30','14:30','The Dugout'],['14:30','15:30','Legends of Cricket']
  ]},
  { id:'metro', number:'312', name:'Metro Movies', short:'MM', color:'linear-gradient(140deg,#ca8bff,#6843ac)', language:'Hindi · Movies', shows:[
    ['10:00','12:00','City Lights'],['12:00','14:30','Weekend Blockbuster'],['14:30','15:00','Movie Break'],['15:00','17:00','The Great Escape']
  ]},
  { id:'tarang', number:'418', name:'Tarang Music', short:'TM', color:'linear-gradient(140deg,#f479ae,#ba3869)', language:'Hindi · Music', shows:[
    ['10:30','11:30','Morning Raaga'],['11:30','12:30','Hits of the Decade'],['12:30','13:00','Top 10 Countdown'],['13:00','14:00','Unplugged Live'],['14:00','15:00','Indie Hour']
  ]},
  { id:'little-stars', number:'506', name:'Little Stars', short:'LS', color:'linear-gradient(140deg,#ffcd69,#e37b39)', language:'Hindi · Kids', shows:[
    ['10:30','11:30','Wonder Tales'],['11:30','12:30','Story Hour'],['12:30','13:00','Playtime!'],['13:00','14:00','Space Rangers'],['14:00','15:00','The Happy Planet']
  ]},
  { id:'gyan', number:'610', name:'Gyan Science', short:'GS', color:'linear-gradient(140deg,#67b8f0,#375ab8)', language:'English · Learning', shows:[
    ['10:30','11:30','Science Today'],['11:30','12:30','Wonders of Space'],['12:30','13:00','Quick Lab'],['13:00','14:00','Ocean Deep'],['14:00','15:00','Future Tech']
  ]},
  { id:'rasoi', number:'722', name:'Rasoi Food', short:'RF', color:'linear-gradient(140deg,#ffa14f,#bd4c27)', language:'Hindi · Lifestyle', shows:[
    ['10:30','11:30','The Spice Route'],['11:30','12:30','Street Food Trails'],['12:30','13:00','Kitchen Quickies'],['13:00','14:00','Rasoi Special'],['14:00','15:00','Sweet Endings']
  ]},
  { id:'world', number:'808', name:'World Docs', short:'WD', color:'linear-gradient(140deg,#74c6c4,#277c8e)', language:'English · Documentary', shows:[
    ['10:30','11:30','Planet Earth'],['11:30','12:30','Wild India'],['12:30','13:00','Docu Shorts'],['13:00','14:00','The Blue Planet'],['14:00','15:00','Hidden History']
  ]}
];
const today = new Date(); today.setHours(0,0,0,0);
let selectedDate = new Date(today);
let activeTab = 'Guide';
let searchTerm = '';
let toastTimer;
const content = document.getElementById('page-content');
const toast = document.getElementById('toast');
const days = Array.from({length:7},(_,i)=>{const d=new Date(today);d.setDate(today.getDate()+i);return d;});
const dateKey = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const fmtDate = d => new Intl.DateTimeFormat('en-IN',{weekday:'short',day:'numeric',month:'short'}).format(d);
const isToday = d => dateKey(d)===dateKey(today);
const safe = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reminderKey = (channel,show) => `vistaar-reminder:${dateKey(selectedDate)}:${channel.id}:${show[0]}`;
function notify(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2300)}
function bellIcon(){return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12a2 2 0 0 0 4 0"/></svg>'}
function renderGuide(){
  const query=searchTerm.trim().toLowerCase();
  const visible=guideChannels.map(ch=>{
    const channelMatch=!query||`${ch.number} ${ch.name} ${ch.short} ${ch.language}`.toLowerCase().includes(query);
    const shows=ch.shows.filter(show=>channelMatch||show[2].toLowerCase().includes(query));
    return {...ch,filteredShows:shows};
  }).filter(ch=>ch.filteredShows.length);
  content.innerHTML=`
    <div class="page-heading"><div><div class="eyebrow">Your channels, in real time</div><h1>TV Guide</h1><p class="heading-sub">${fmtDate(selectedDate)} <span aria-hidden="true">·</span> Individual channel schedules</p></div><div class="live-now"><span class="live-dot"></span>ON AIR</div></div>
    <label class="search-wrap" for="guide-search"><svg viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="6.5"/><path d="m16 16 4 4"/></svg><input id="guide-search" type="search" autocomplete="off" placeholder="Search shows or channels" value="${safe(searchTerm)}" aria-label="Search shows or channels"/><button class="search-clear" type="button" aria-label="Clear search" ${searchTerm?'':'hidden'}>×</button></label>
    <div class="date-strip" role="group" aria-label="Choose schedule date">${days.map((d,i)=>`<button type="button" class="date-pill ${dateKey(d)===dateKey(selectedDate)?'selected':''}" data-date="${dateKey(d)}" aria-pressed="${dateKey(d)===dateKey(selectedDate)}"><span class="date-day">${i===0?'Today':i===1?'Tomorrow':new Intl.DateTimeFormat('en-IN',{weekday:'short'}).format(d)}</span><span class="date-num">${new Intl.DateTimeFormat('en-IN',{day:'numeric',month:'short'}).format(d)}</span></button>`).join('')}</div>
    <div class="guide-toolbar"><p><strong>${visible.length} channels</strong> · Schedule shown in local time</p><button class="now-button" type="button" id="jump-now">● &nbsp;Live now</button></div>
    <div class="channel-list">${visible.length?visible.map(ch=>`<article class="channel-card" data-channel="${ch.id}">
      <header class="channel-head"><div class="channel-logo" style="background:${ch.color}" aria-label="${safe(ch.name)} logo">${safe(ch.short)}</div><div class="channel-meta"><div class="channel-name"><span class="channel-number">${ch.number}</span>${safe(ch.name)}</div><div class="channel-info">${safe(ch.language)}</div></div>${ch.id==='sunrise'&&isToday(selectedDate)?'<span class="channel-now"><span class="live-dot"></span>LIVE</span>':''}</header>
      <div class="program-list">${ch.filteredShows.map((show,index)=>{const live=show[3]===true&&isToday(selectedDate);const upcoming=!live;const set=localStorage.getItem(reminderKey(ch,show))==='1';return `<div class="program-row ${live?'is-live':''}" ${live?'id="live-program"':''}><div class="program-time">${show[0]}–${show[1]}</div><div class="program-copy"><div class="program-title">${safe(show[2])}${live?'<span class="live-tag"><span class="live-dot"></span>LIVE</span>':''}</div><div class="program-status">${live?'Now · Ends at '+show[1]:upcoming&&set?'Reminder set':`Scheduled · ${show[1]} end`}</div></div><button type="button" class="reminder-button ${set?'set':''}" data-channel="${ch.id}" data-show="${index}" aria-label="${set?'Remove':'Set'} reminder for ${safe(show[2])}" title="${set?'Reminder set':'Set reminder'}" ${live?'disabled':''}>${bellIcon()}</button></div>`}).join('')}</div>
    </article>`).join(''):`<div class="empty-state"><div class="empty-icon">⌕</div>No channels or shows match “${safe(searchTerm)}”.<br/>Try another search.</div>`}</div>`;
  content.querySelector('#guide-search').addEventListener('input',e=>{const pos=e.target.selectionStart;searchTerm=e.target.value;renderGuide();const input=content.querySelector('#guide-search');input.focus();input.setSelectionRange(pos,pos)});
  content.querySelector('.search-clear').addEventListener('click',()=>{searchTerm='';renderGuide();content.querySelector('#guide-search').focus()});
  content.querySelectorAll('.date-pill').forEach(btn=>btn.addEventListener('click',()=>{selectedDate=new Date(`${btn.dataset.date}T00:00:00`);renderGuide();content.scrollTop=0}));
  content.querySelectorAll('.reminder-button:not([disabled])').forEach(btn=>btn.addEventListener('click',()=>{const ch=guideChannels.find(c=>c.id===btn.dataset.channel),show=ch.shows[Number(btn.dataset.show)],key=reminderKey(ch,show),on=localStorage.getItem(key)==='1';if(on){localStorage.removeItem(key);notify(`Reminder removed · ${show[2]}`)}else{localStorage.setItem(key,'1');notify(`Reminder set · ${show[2]} at ${show[0]}`)}renderGuide()}));
  content.querySelector('#jump-now').addEventListener('click',()=>{selectedDate=new Date(today);renderGuide();requestAnimationFrame(()=>content.querySelector('#live-program')?.scrollIntoView({behavior:'smooth',block:'center'}))});
  content.querySelectorAll('.program-row.is-live').forEach(row=>row.addEventListener('click',e=>{if(e.target.closest('button'))return;openPlayer()}));
}
function openPlayer(title='Sunrise News', eyebrow='NOW PLAYING · CHANNEL 101', detail='Morning Headlines · 11:30–12:30'){const modal=document.createElement('div');modal.className='player-backdrop';modal.innerHTML=`<section class="player-sheet" role="dialog" aria-modal="true" aria-labelledby="player-title"><button class="player-close" aria-label="Close player">×</button><div class="mock-player"><div class="play-symbol">▶</div><div class="player-live"><span class="live-dot"></span> PREVIEW</div><div class="mock-bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div><div class="player-details"><div class="eyebrow">${safe(eyebrow)}</div><h2 id="player-title">${safe(title)}</h2><p>${safe(detail)}</p></div></section>`;document.body.append(modal);modal.querySelector('.player-close').focus();const close=()=>modal.remove();modal.querySelector('.player-close').addEventListener('click',close);modal.addEventListener('click',e=>{if(e.target===modal)close()});document.addEventListener('keydown',function esc(e){if(e.key==='Escape'){close();document.removeEventListener('keydown',esc)}})}
const tvGenres=['Action','Drama','Comedy','Family'];
const tvTitles={
  Action:[{title:'Shadow Protocol',type:'Action · Hindi',length:'2h 04m',tag:'NEW',art:'poster-shadow',mark:'SHADOW',subtitle:'One city. No way out.'},{title:'Rogue Run',type:'Action thriller · Tamil',length:'1h 52m',tag:'TOP PICK',art:'poster-rogue',mark:'ROGUE',subtitle:'Trust is the first casualty.'},{title:'Steel Horizon',type:'Action · English',length:'2h 18m',tag:'4K',art:'poster-steel',mark:'STEEL',subtitle:'The final frontier fights back.'},{title:'Redline: Mumbai',type:'Action · Hindi',length:'1h 46m',tag:'ADRENALINE',art:'poster-redline',mark:'REDLINE',subtitle:'The clock is running.'}],
  Drama:[{title:'The Last Monsoon',type:'Drama · Hindi',length:'2h 08m',tag:'AWARD WINNER',art:'poster-monsoon',mark:'MONSOON',subtitle:'Some storms stay with us.'},{title:'Second Sunrise',type:'Drama · Tamil',length:'1h 58m',tag:'NEW',art:'poster-sunrise',mark:'SUNRISE',subtitle:'A new beginning, together.'}],
  Comedy:[{title:'Flatmates & Friends',type:'Comedy · Hindi',length:'1h 42m',tag:'FEEL GOOD',art:'poster-friends',mark:'FLATMATES',subtitle:'Home is where the chaos is.'},{title:'The Great Mix-up',type:'Comedy · English',length:'1h 38m',tag:'TOP PICK',art:'poster-mixup',mark:'MIX-UP',subtitle:'Nothing goes to plan.'}],
  Family:[{title:'The Kite Makers',type:'Family · Hindi',length:'1h 51m',tag:'ALL AGES',art:'poster-kites',mark:'KITES',subtitle:'A little hope can fly far.'},{title:'Jungle Junction',type:'Family · English',length:'1h 34m',tag:'NEW',art:'poster-jungle',mark:'JUNGLE',subtitle:'The wildest friends you will meet.'}]
};
let selectedGenre='Action';
function renderTV(genre=selectedGenre){selectedGenre=genre;const titles=tvTitles[genre]||tvTitles.Action;const featured=titles[0];content.innerHTML=`<div class="page-heading tv-heading"><div><div class="eyebrow">Free to watch · Handpicked for you</div><h1>Explore TV</h1><p class="heading-sub">Find your next favourite story</p></div><span class="tv-free-badge">FREE</span></div>
  <div class="genre-tabs" role="tablist" aria-label="Browse by genre">${tvGenres.map(g=>`<button class="genre-tab ${g===genre?'selected':''}" role="tab" aria-selected="${g===genre}" data-genre="${g}">${g}${g==='Action'?'<span class="genre-count">04</span>':''}</button>`).join('')}</div>
  <section class="action-hero ${featured.art}" aria-label="Featured ${safe(genre)} title"><div class="hero-glow"></div><div class="hero-copy"><span class="hero-kicker">${safe(genre.toUpperCase())} SPOTLIGHT <i></i> ${safe(featured.tag)}</span><div class="hero-wordmark">${safe(featured.mark)}</div><p>${safe(featured.subtitle)}</p><div class="hero-meta">${safe(featured.type)} <span>·</span> ${safe(featured.length)}</div><button class="hero-watch" data-play="${safe(featured.title)}"><span>▶</span> Watch now</button></div><div class="hero-orb" aria-hidden="true"></div><span class="hero-index">01 <i>/ ${String(titles.length).padStart(2,'0')}</i></span></section>
  <div class="section-heading"><div><div class="eyebrow">CURATED FOR YOU</div><h2>${safe(genre)} picks</h2></div><span class="result-count">${String(titles.length).padStart(2,'0')} TITLES</span></div>
  <div class="title-grid">${titles.map((item,index)=>`<article class="title-card"><button class="poster ${item.art}" data-play="${safe(item.title)}" aria-label="Play ${safe(item.title)}"><span class="poster-tag">${safe(item.tag)}</span><span class="poster-art-text">${safe(item.mark)}</span><span class="poster-caption">${safe(item.subtitle)}</span><span class="poster-play">▶</span></button><div class="title-info"><h3>${safe(item.title)}</h3><p>${safe(item.type)} <span>·</span> ${safe(item.length)}</p></div></article>`).join('')}</div>
  <div class="browse-note"><span>✦</span><p>More ${safe(genre.toLowerCase())} picks are added every week.</p></div>`;
  content.querySelectorAll('.genre-tab').forEach(btn=>btn.addEventListener('click',()=>renderTV(btn.dataset.genre)));
  content.querySelectorAll('[data-play]').forEach(btn=>btn.addEventListener('click',()=>{const title=btn.dataset.play,item=titles.find(t=>t.title===title)||featured;openPlayer(item.title,`${item.type.toUpperCase()} · PREVIEW`,`${item.subtitle} · ${item.length}`)}));
}
function renderPlaceholder(tab){const details={Home:['⌂','Welcome to Vistaar','Pick up where you left off, discover what’s live, or jump into your favourite channels.'],JioTV:['▶','JioTV','Sign in to explore your JioTV channels and continue watching across devices.'],TV:['▣','Free TV','Browse free-to-watch channels and find something good to watch right now.'],More:['···','More from Vistaar','Your watchlist, reminders and app settings live here.']};const [icon,title,desc]=details[tab];content.innerHTML=`<section class="placeholder-page"><div class="placeholder-art">${icon}</div><h1>${title}</h1><p>${desc}</p><button class="primary-button" id="go-guide">Explore TV Guide</button></section>`;content.querySelector('#go-guide').addEventListener('click',()=>setTab('Guide'))}
function setTab(tab){activeTab=tab;document.querySelectorAll('.nav-item').forEach(item=>{const active=item.dataset.tab===tab;item.classList.toggle('active',active);if(active)item.setAttribute('aria-current','page');else item.removeAttribute('aria-current')});if(tab==='Guide')renderGuide();else if(tab==='TV')renderTV();else renderPlaceholder(tab);content.scrollTop=0}
document.querySelectorAll('.nav-item').forEach(item=>item.addEventListener('click',()=>setTab(item.dataset.tab)));
document.getElementById('open-search').addEventListener('click',()=>{setTab('Guide');requestAnimationFrame(()=>content.querySelector('#guide-search').focus())});
document.getElementById('profile-button').addEventListener('click',()=>notify('Profile settings coming soon'));
setTab('Guide');
