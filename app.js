const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const defaultStreams = [
  {id:1,name:'Night ambience • 24/7',status:'LIVE',theme:'music',viewers:'1,284',duration:'LIVE · 18h 42m',source:'Ambient playlist'},
  {id:2,name:'Ocean sounds for focus',status:'OFFLINE',theme:'ocean',viewers:'—',duration:'Last run · 2h 15m',source:'Nature collection'},
  {id:3,name:'City lights • Chill mix',status:'OFFLINE',theme:'city',viewers:'—',duration:'Not started',source:'Video library'}
];
let streams = [...defaultStreams];
let videos = [
  {name:'Midnight city ambience.mp4',size:'128 MB',duration:'02:14:32',icon:'🌃'},
  {name:'Ocean waves for sleep.mp4',size:'94 MB',duration:'01:42:18',icon:'🌊'},
  {name:'Purple lofi mix.mp4',size:'210 MB',duration:'03:08:45',icon:'🎧'},
  {name:'Rainy window ambience.mp4',size:'76 MB',duration:'01:15:09',icon:'🌧️'},
  {name:'Forest morning birds.mp4',size:'112 MB',duration:'00:58:21',icon:'🌲'},
  {name:'Deep space visuals.mp4',size:'188 MB',duration:'02:31:11',icon:'🌌'},
  {name:'Cozy fireplace loop.mp4',size:'65 MB',duration:'01:05:00',icon:'🔥'},
  {name:'Mountain sunrise.mp4',size:'143 MB',duration:'01:22:14',icon:'🏔️'}
];
let toastTimer;
function toast(message){const el=$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2600)}
function renderStreams(target){const root=$(target);if(!root)return;root.innerHTML=streams.map(s=>`<article class="stream-card"><div class="stream-thumb ${s.theme}"><span class="thumb-art">${s.theme==='music'?'♫':s.theme==='ocean'?'〰':'✧'}</span>${s.status==='LIVE'?'<span class="live-tag">● LIVE · DEMO</span>':'<span class="offline-tag">OFFLINE</span>'}<span class="duration">${s.duration}</span></div><div class="stream-info"><h3>${escapeHtml(s.name)}</h3><div class="stream-meta"><span>${escapeHtml(s.source)}</span><i class="dot"></i><span>${s.status==='LIVE'?'Running preview':'Stream slot'}</span></div><div class="stream-bottom"><span class="viewer-count">♧ &nbsp;<b>${s.viewers}</b> viewers</span><button class="stream-action" data-stream-action="${s.id}">${s.status==='LIVE'?'Manage':'Set up'}</button></div></div></article>`).join('')}
function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function renderVideos(filter=''){const root=$('#video-grid');const filtered=videos.filter(v=>v.name.toLowerCase().includes(filter.toLowerCase()));$('#video-stat').textContent=String(videos.length).padStart(2,'0');$('#library-total').textContent=`${videos.length} videos`;if(!filtered.length){root.innerHTML='<div class="empty-state">No videos found. Try another search or upload a video.</div>';return}root.innerHTML=filtered.map(v=>`<article class="video-card"><div class="video-art">${v.icon||'🎬'}</div><div class="video-details"><strong title="${escapeHtml(v.name)}">${escapeHtml(v.name)}</strong><p>${escapeHtml(v.size)} · ${escapeHtml(v.duration)}</p></div></article>`).join('')}
function navigate(page){$$('.page').forEach(p=>p.classList.toggle('active-page',p.id===`page-${page}`));$$('.nav-item').forEach(n=>n.classList.toggle('active',n.dataset.page===page));$('#breadcrumb-page').textContent=page.charAt(0).toUpperCase()+page.slice(1);$('#sidebar').classList.remove('open');if(page==='streams')renderStreams('#all-streams');if(page==='overview')renderStreams('#overview-streams');if(page==='library')renderVideos($('#library-search').value)}
$$('[data-page]').forEach(btn=>btn.addEventListener('click',()=>navigate(btn.dataset.page)));
function openModal(){$('#stream-modal').classList.add('open');$('#stream-modal').setAttribute('aria-hidden','false');$('#stream-name').focus()}
function closeModal(){$('#stream-modal').classList.remove('open');$('#stream-modal').setAttribute('aria-hidden','true')}
$('#new-stream-btn').addEventListener('click',openModal);$('#new-stream-btn-2').addEventListener('click',openModal);$('#modal-close').addEventListener('click',closeModal);$('#cancel-modal').addEventListener('click',closeModal);$('#stream-modal').addEventListener('click',e=>{if(e.target===$('#stream-modal'))closeModal()});
$('#stream-form').addEventListener('submit',e=>{e.preventDefault();const name=$('#stream-name').value.trim();if(!name)return;streams.push({id:Date.now(),name,status:'OFFLINE',theme:['music','ocean','city'][streams.length%3],viewers:'—',duration:'Not started',source:'Video library'});renderStreams('#overview-streams');renderStreams('#all-streams');$('#stream-count').textContent=streams.length;$('#all-stream-count').textContent=streams.length;closeModal();e.target.reset();toast('Your demo stream slot was created.')});
document.addEventListener('click',e=>{const btn=e.target.closest('[data-stream-action]');if(btn){const s=streams.find(x=>x.id===Number(btn.dataset.streamAction));if(s)toast(`${s.name}: demo controls only. Connect a secure streaming backend to broadcast.`)}});
$('#video-upload').addEventListener('change',e=>{const files=[...e.target.files];files.forEach(file=>{if(!file.type.startsWith('video/'))return;videos.unshift({name:file.name,size:`${(file.size/1024/1024).toFixed(1)} MB`,duration:'Duration unavailable',icon:'🎞️'});});renderVideos($('#library-search').value);toast(`${files.length} file(s) added to this browser preview.`);e.target.value=''});
$('#library-search').addEventListener('input',e=>renderVideos(e.target.value));$('#dismiss-notice').addEventListener('click',()=>$('.notice').remove());$('#mobile-menu').addEventListener('click',()=>$('#sidebar').classList.toggle('open'));
$('#youtube-info').addEventListener('click',()=>toast('Use YouTube Studio to enable live streaming. Never share your stream key here.'));
$('#save-settings').addEventListener('click',()=>{const name=$('#workspace-name').value.trim();if(name){$('.profile-copy strong').textContent=name;$('#save-message').textContent='Saved locally';toast('Workspace name updated in this preview.')} });
$('#plan-interest').addEventListener('click',()=>toast('Thanks! Paid plans are not active in this prototype.'));
renderStreams('#overview-streams');renderStreams('#all-streams');renderVideos();
