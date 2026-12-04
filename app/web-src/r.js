
/* ================= REST TIMER 2: one shared timer, rest card, floating pill, notifications ================= */
/* ST.timer = {id,end,dur,paused,left,fired,k,si,ei,ti,readyAt}. The end timestamp is the source of truth,
   so the countdown stays right after the app is hidden, frozen, refreshed or reopened. */
I.bolt=I.bolt||'<path d="M13 3 5 13h6l-1 8 8-10h-6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>';
const RS_DEF={restStep:15,restSound:true,restHaptic:true,restWake:false,restNotif:false};
function rset(n){const v=ST.settings[n];return v===undefined?RS_DEF[n]:v}
function restStep(){const s=+rset('restStep');return[10,15,30].indexOf(s)>=0?s:15}
function exRestFor(e){if(e&&e.rest)return e.rest;const m=ST.exRest||{};const v=e&&m[String(e.n||'').toLowerCase()];return v||ST.settings.rest||90}
let RC_N=0,RC_SEEN={},RC_PREV=null,RC_FINAL=false,RS_REV_SEEN=0;

function restLeft(){const T=ST.timer;if(!T)return 0;if(T.paused)return Math.max(0,Math.round(T.left));return Math.max(0,Math.ceil((T.end-Date.now())/1000))}
function restState(){const T=ST.timer;if(!T)return null;if(T.paused)return'paused';return restLeft()>0?'resting':'ready'}
function restChange(){ST.restRev=(ST.restRev||0)+1;save();restSyncOut();restRenderAll()}

function restStart(sec){const c=JUST&&JUST.t&&Date.now()-JUST.t<3000&&ST.workoutLog[JUST.k]?Object.assign({},JUST):{};
  sec=Math.max(5,Math.min(900,Math.round(sec||90)));
  if(c.k==null&&SESS&&ST.workoutLog[SESS]){let best=null;ST.workoutLog[SESS].sections.forEach((s,si)=>s.exs.forEach((e,ei)=>(e.sets||[]).forEach((x,ti)=>{if(x.done&&x.at&&(!best||x.at>best.at))best={at:x.at,k:SESS,si,ei,ti}})));if(best)Object.assign(c,best)}
  ST.timer={id:'r'+Date.now().toString(36)+(++RC_N),end:Date.now()+sec*1000,dur:sec,paused:false,left:sec,fired:false,k:c.k||SESS||null,si:c.si,ei:c.ei,ti:c.ti};
  RC_FINAL=false;restChange();wakeSync()}
function restAdj(d){const T=ST.timer;if(!T)return;const now=Date.now();
  if(T.paused){T.left=Math.max(0,restLeft()+d);if(d>0)T.dur=Math.max(T.dur,T.left)}
  else if(restLeft()===0){if(d<=0)return;T.end=now+d*1000;T.dur=d;T.fired=false;T.readyAt=null}
  else{T.end=Math.max(now,T.end+d*1000);T.dur=Math.max(restLeft(),T.dur+d,1)}
  if(!T.paused&&restLeft()===0){T.fired=false}
  RC_BUMP=d;restChange()}
let RC_BUMP=0;
function restToggle(){const T=ST.timer;if(!T)return;if(restState()==='ready')return;if(T.paused){T.end=Date.now()+T.left*1000;T.paused=false}else{T.left=restLeft();T.paused=true}restChange()}
function restSkip(){ST.timer=null;RC_FINAL=false;restChange();notifClose();wakeSync()}
function renderTimer(){restRenderAll()}

/* what this rest is for: exercise, set count, what comes next */
function restCtx(){const T=ST.timer;const r=T&&T.k&&ST.workoutLog[T.k];if(!r)return{ex:'Rest',set:'',next:''};
  const e=r.sections[T.si]&&r.sections[T.si].exs[T.ei];const ex=e?e.n:'Rest';const set=e&&T.ti!=null?`Set ${T.ti+1} of ${e.sets.length} done`:'';
  const L=gSets(r);const i=L.findIndex(p=>p.si===T.si&&p.ei===T.ei&&p.ti===T.ti);const open=p=>!r.sections[p.si].exs[p.ei].sets[p.ti].done;
  const nx=L.slice(i+1).find(open)||L.find(open);let next='Last set done. Finish when you’re ready.';
  if(nx){const ne=r.sections[nx.si].exs[nx.ei];next=nx.si===T.si&&nx.ei===T.ei?`Next: set ${nx.ti+1} of ${ne.sets.length}`:`Next: ${ne.n} · set ${nx.ti+1} of ${ne.sets.length}`}
  return{ex,set,next}}

const RING=2*Math.PI*44;
function restPct(){const T=ST.timer;if(!T)return 0;return Math.max(0,Math.min(1,restLeft()/(T.dur||1)))}
function restDigits(l){return fmtClock(l)}

/* the full rest card. where: 's' session footer, 'g' guided mode, 'sh' expanded sheet */
function restCompact(){const T=ST.timer;const st=restState(),l=restLeft(),c=restCtx(),step=restStep(),P=2*Math.PI*15;const fin=st==='resting'&&l<=5;
  const key=T.id+'sc',enter=!RC_SEEN[key];RC_SEEN[key]=1;
  return `<div class="rc rcc ${st} ${fin?'final':''} ${enter&&!RM()?'enter':''}" data-rc="s" role="timer" aria-label="Rest timer">
  <button class="rcc-main" onclick="ST.settings.restBig=true;save();restRenderAll()" aria-label="Show the full rest timer"><svg class="rcc-ring" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15" class="rc-tr"/><circle cx="18" cy="18" r="15" class="rc-pr" data-rs="ring" data-c="${P.toFixed(2)}" stroke-dasharray="${P.toFixed(2)}" stroke-dashoffset="${(P*(1-restPct())).toFixed(2)}"/></svg>
  <span class="rcc-tx"><b data-rs="t">${st==='ready'?'Ready':restDigits(l)}</b><span>${st==='ready'?'Next set':st==='paused'?'Paused':H(c.ex==='Rest'?'Rest':c.ex)}</span></span></button>
  <div class="rcc-ctl">${st==='ready'?`<button class="cap-b" onclick="restAdj(${step})" aria-label="Add ${step} seconds">+${step}</button><button class="cap-b solid" onclick="restSkip()">Done</button>`
   :`<button class="cap-b" onclick="restAdj(-${step})" aria-label="${step} seconds less">−${step}</button><button class="cap-b" onclick="restAdj(${step})" aria-label="${step} seconds more">+${step}</button><button class="cap-b ic" onclick="restToggle()" aria-label="${T.paused?'Resume':'Pause'}">${T.paused?ic('play',15,'fill'):ic('pause',15)}</button><button class="cap-b solid" onclick="restSkip()" aria-label="Skip rest">Skip</button>`}</div></div>`}
function restCard(where){const T=ST.timer;if(!T)return'';if(where==='s'&&!ST.settings.restBig)return restCompact();const st=restState(),l=restLeft(),c=restCtx(),step=restStep();
  const key=T.id+where,enter=!RC_SEEN[key];RC_SEEN[key]=1;const fin=st==='resting'&&l<=5;
  const lab={resting:'Resting',paused:'Paused',ready:'Ready'}[st];
  return `<div class="rc ${st} ${fin?'final':''} ${enter&&!RM()?'enter':''}" data-rc="${where}" role="timer" aria-label="Rest timer">
  <div class="rc-top"><span class="rc-st" data-rs="st"><i class="rc-dot"></i>${lab}</span>${where==='s'?`<button class="rc-min" onclick="ST.settings.restBig=false;save();restRenderAll()" aria-label="Make the rest timer smaller">${ic('down',16)}</button>`:''}${c.ex!=='Rest'?`<span class="rc-ex">${H(c.ex)}</span>`:''}</div>
  <div class="rc-mid"><div class="rc-txt"><div class="rc-t${st==='ready'?' rdy':''}" data-rs="t" aria-live="off">${st==='ready'?'Ready for your next set':restDigits(l)}</div>
  <div class="rc-sub" data-rs="sub">${st==='ready'?'Take a breath, then go.':H(c.set)}</div><div class="rc-nx">${H(c.next)}</div></div>
  <svg class="rc-ring" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" class="rc-tr"/><circle cx="50" cy="50" r="44" class="rc-pr" data-rs="ring" stroke-dasharray="${RING.toFixed(1)}" stroke-dashoffset="${(RING*(1-restPct())).toFixed(1)}"/></svg>
  <span class="rc-ok" aria-hidden="true">${ic('check',30)}</span></div>
  <div class="rc-ctl">${st==='ready'
   ?`<button class="cap-b" onclick="restAdj(${step})" aria-label="Add ${step} seconds">+${step} s</button><button class="cap-b solid" onclick="restSkip()">Dismiss</button>`
   :`<button class="cap-b" onclick="restAdj(-${step})" aria-label="${step} seconds less">−${step}</button><button class="cap-b" onclick="restAdj(${step})" aria-label="${step} seconds more">+${step}</button><button class="cap-b" onclick="restToggle()" aria-label="${T.paused?'Resume':'Pause'}">${T.paused?ic('play',16,'fill'):ic('pause',16)}<span>${T.paused?'Resume':'Pause'}</span></button><button class="cap-b solid" onclick="restSkip()" aria-label="Skip rest">Skip</button>`}
  ${where==='sh'&&T.k&&ST.workoutLog[T.k]?`<button class="cap-b wide" onclick="closeSheet();startSession('${T.k}')">${ic('dumbbell',16)}Open workout</button>`:''}</div></div>`}

/* compact floating pill above the tab bar */
function restSheetOpen(){const s=$('sheet');return!!(s&&s.classList.contains('show')&&!s.classList.contains('closing')&&document.querySelector('[data-rsheet]'))}
function restMiniShow(){return!!(ST.timer&&OV.indexOf('o-session')<0&&OV.indexOf('o-guided')<0&&!restSheetOpen())}
function restMini(){const el=$('rmini');if(!el)return;const show=restMiniShow();el.classList.toggle('show',show);if(!show){el.innerHTML='';return}
  const st=restState(),l=restLeft(),c=restCtx(),P=2*Math.PI*9;
  el.innerHTML=`<button class="rm-b ${st} ${st==='resting'&&l<=5?'final':''}" onclick="restOpen()" aria-label="Rest timer: ${st==='ready'?'ready for your next set':fmtClock(l)+' left'}, ${H(c.ex)}. Open controls"><svg class="rm-ring" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" class="rc-tr"/><circle cx="12" cy="12" r="9" class="rc-pr" data-rs="ring" data-c="${P.toFixed(2)}" stroke-dasharray="${P.toFixed(2)}" stroke-dashoffset="${(P*(1-restPct())).toFixed(2)}"/></svg><b data-rs="t">${st==='ready'?'Ready':restDigits(l)}</b><span class="rm-x">${st==='paused'?'Paused · ':''}${c.ex!=='Rest'?H(c.ex):(st==='ready'?'Next set':'Rest')}</span>${ic('up',16)}</button>`}
function restOpen(){openSheet(`<div data-rsheet>${restCard('sh')}</div>`);stripRender()}

function restRenderAll(){const s=$('rt');if(s)s.innerHTML=restCard('s');const g=$('g-rt');if(g)g.innerHTML=restCard('g');
  const sh=document.querySelector('[data-rsheet]');if(sh){if(ST.timer)sh.innerHTML=restCard('sh');else closeSheet()}
  if(RC_BUMP){const b=RC_BUMP;RC_BUMP=0;if(!RM())document.querySelectorAll('.rc,.rm-b').forEach(c=>{c.classList.remove('bump');void c.offsetWidth;c.classList.add('bump');const f=c.querySelector('.rc-txt');if(f){const t=document.createElement('span');t.className='rc-delta';t.textContent=(b>0?'+':'−')+Math.abs(b)+' s';f.appendChild(t);setTimeout(()=>t.remove(),900)}})}
  stripRender()}
function timerHTML(){return restCard('s')}

/* one tick for every place the timer shows */
function restTick(){const T=ST.timer;if(!T){if(RC_PREV){RC_PREV=null;ST.restRev=(ST.restRev||0)+1;save();restSyncOut();restRenderAll()}return}
  const st=restState(),l=restLeft();
  if(st==='ready'&&!T.fired){T.fired=true;T.readyAt=Date.now();save();restSyncOut();restDone();RC_PREV=st;restRenderAll();return}
  if(st==='ready'&&T.readyAt&&Date.now()-T.readyAt>180000){ST.timer=null;restChange();return} /* a stale “ready” clears itself */
  const fin=st==='resting'&&l<=5;if(st!==RC_PREV||fin!==RC_FINAL){RC_PREV=st;RC_FINAL=fin;restRenderAll();return}
  const off=1-restPct(),txt=st==='ready'?null:restDigits(l);
  document.querySelectorAll('[data-rs="t"]').forEach(e=>{const v=e.closest('.rm-b')&&st==='ready'?'Ready':txt;if(v!=null&&e.textContent!==v)e.textContent=v});
  document.querySelectorAll('[data-rs="ring"]').forEach(e=>{const C=+(e.dataset.c||RING);e.setAttribute('stroke-dashoffset',(C*off).toFixed(2))})}
setInterval(restTick,250);
document.addEventListener('visibilitychange',()=>{if(document.hidden){notifShow()}else{notifClose();restPull().then(()=>{restTick();restRenderAll()});wakeSync()}});
window.addEventListener('pageshow',()=>{restPull().then(restTick)});
/* other tabs or windows of Ginou share the same timer */
window.addEventListener('storage',ev=>{if(ev.key!==KEY||!ev.newValue)return;try{const o=JSON.parse(ev.newValue);if((o.restRev||0)>(ST.restRev||0)){ST.timer=o.timer||null;ST.restRev=o.restRev;restRenderAll()}}catch(e){}});

/* finish: sound, vibration, notification when hidden */
let ACX=null;
function audioUnlock(){if(!rset('restSound'))return;try{const A=window.AudioContext||window.webkitAudioContext;if(!A)return;if(!ACX)ACX=new A();if(ACX.state==='suspended')ACX.resume()}catch(e){}}
document.addEventListener('pointerdown',audioUnlock,{passive:true});
function chime(){try{if(!ACX)return;const t=ACX.currentTime;[[784,0],[1175,.14]].forEach(([f,d])=>{const o=ACX.createOscillator(),g=ACX.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,t+d);g.gain.exponentialRampToValueAtTime(.22,t+d+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d+.55);o.connect(g).connect(ACX.destination);o.start(t+d);o.stop(t+d+.6)})}catch(e){}}
function restDone(){if(rset('restSound'))chime();if(rset('restHaptic'))try{navigator.vibrate&&navigator.vibrate([160,80,160])}catch(e){}
  if(document.hidden)notifShow(true);else{const a=$('rs-live');if(a)a.textContent='Rest over. Ready for your next set.'}}

/* keep the screen on during a workout (where the browser allows it) */
let WL=null;
async function wakeSync(){const want=rset('restWake')&&!document.hidden&&(ST.timer||OV.indexOf('o-session')>=0||OV.indexOf('o-guided')>=0);
  try{if(want&&!WL&&navigator.wakeLock){WL=await navigator.wakeLock.request('screen');WL.addEventListener('release',()=>{WL=null})}else if(!want&&WL){await WL.release();WL=null}}catch(e){WL=null}}

/* ---- notifications: shared state lives in Cache Storage so the service worker can change it ---- */
const RS_CACHE='gn-rest-state';
function notifOK(){return'Notification' in window&&'serviceWorker' in navigator&&/^https?:$/.test(location.protocol)}
function restSyncOut(){natPush();if(!('caches' in window)||NAT)return;const T=ST.timer,c=T?restCtx():null;
  const s={rev:ST.restRev||0,timer:T,step:restStep(),title:c?(c.ex==='Rest'?'Resting':'Resting · '+c.ex):'',sub:c?[c.set,c.next.replace(/^Next: /,'Next: ')].filter(Boolean).join(' · '):''};
  caches.open(RS_CACHE).then(cc=>cc.put('state',new Response(JSON.stringify(s),{headers:{'Content-Type':'application/json'}}))).catch(()=>{})}
async function restPull(){if(!('caches' in window))return;try{const cc=await caches.open(RS_CACHE);const r=await cc.match('state');if(!r)return;const s=await r.json();
  if(s.from==='sw'&&(s.rev||0)>(ST.restRev||0)){ST.timer=s.timer||null;ST.restRev=s.rev;if(ST.timer){const T=ST.timer;if(!T.paused&&T.end>Date.now())T.fired=false}save();restRenderAll()}}catch(e){}}
if('serviceWorker' in navigator)navigator.serviceWorker.addEventListener('message',ev=>{if(ev.data&&ev.data.type==='rest-sync')restPull()});
async function notifShow(done){const T=ST.timer;if(NAT||!T||!rset('restNotif')||!notifOK()||Notification.permission!=='granted')return;
  try{const reg=await navigator.serviceWorker.ready;const c=restCtx(),st=restState();const at=new Date(T.paused?Date.now()+T.left*1000:T.end).toLocaleTimeString([], {hour:'numeric',minute:'2-digit'});const step=restStep();
    if(done||st==='ready'){await reg.showNotification('Ready for your next set',{tag:'ginou-rest',renotify:true,body:c.next.replace(/^Next: /,'Up next: '),icon:'icons/icon-192.png',badge:'assets/brand/mono.png',data:{rest:1}});return}
    await reg.showNotification(st==='paused'?'Rest paused · '+c.ex:'Resting · '+c.ex,{tag:'ginou-rest',renotify:false,silent:true,body:(st==='paused'?`${fmtClock(T.left)} left · paused`:`Ready at ${at}`)+(c.set?' · '+c.set:''),timestamp:T.paused?Date.now():T.end,icon:'icons/icon-192.png',badge:'assets/brand/mono.png',data:{rest:1},actions:st==='paused'?[{action:'skip',title:'Skip'}]:[{action:'add',title:'+'+step+' s'},{action:'skip',title:'Skip'}]});
    if(st==='resting'){clearTimeout(notifShow._t);notifShow._t=setTimeout(()=>{if(document.hidden&&ST.timer&&restLeft()===0)restTick()},restLeft()*1000+300)}}catch(e){}}
async function notifClose(){clearTimeout(notifShow._t);if(!notifOK())return;try{const reg=await navigator.serviceWorker.getRegistration();if(!reg)return;(await reg.getNotifications({tag:'ginou-rest'})).forEach(n=>n.close())}catch(e){}}
function notifStatus(){if(!notifOK())return/iPhone|iPad/.test(navigator.userAgent)?'On iPhone, add Ginou to your Home Screen first.':'This browser doesn’t support notifications.';const p=Notification.permission;return p==='denied'?'Blocked. Allow notifications for Ginou in your browser settings.':p==='granted'?'Shows the time your rest ends, with +'+restStep()+' s and Skip on Android. Alerts can arrive late while the phone is locked.':'Asks for permission when you turn it on.'}
async function notifToggle(v){if(!v){ST.settings.restNotif=false;save();notifClose();return}
  if(!notifOK()){ST.settings.restNotif=false;save();toast(notifStatus());return}
  let p=Notification.permission;if(p==='default'){try{p=await Notification.requestPermission()}catch(e){p='denied'}}
  ST.settings.restNotif=p==='granted';save();if(p!=='granted')toast('Notifications are blocked. Allow them in your browser settings.');else toast('Rest notifications on');if(TAB==='profile')setTimeout(rProfile,560)}

/* ---- per-exercise rest that carries over to future workouts ---- */
function xmRest(v){const e=gx(XM.k,XM.si,XM.ei);e.rest=v||null;ST.exRest=ST.exRest||{};const n=e.n.toLowerCase();if(v)ST.exRest[n]=v;else delete ST.exRest[n];save();exMenu(XM.k,XM.si,XM.ei)}
function exRestClear(n){if(ST.exRest)delete ST.exRest[n];save();rProfile()}

/* ---- settings ---- */
function restSetHTML(){const se=ST.settings,step=restStep(),vib='vibrate' in navigator,wl='wakeLock' in navigator,ex=ST.exRest||{},ek=Object.keys(ex).sort();
  const row=(l,s,ctl)=>`<div class="set-r"><span class="set-l">${l}${s?`<div class="small" style="font-weight:500">${s}</div>`:''}</span>${ctl}</div>`;
  return `<div class="sgroup">Rest timer</div><div class="set">
  ${row('Default rest','Starts after each completed set',`<div class="stepper"><button onclick="setRestDur(-15)" aria-label="Shorter rest">${ic('down',18)}</button><b style="min-width:44px">${fmtSec(se.rest||90)}</b><button onclick="setRestDur(15)" aria-label="Longer rest">${ic('up',18)}</button></div>`)}
  ${row('Adjust by','For the − and + buttons',`<div class="seg seg-sm" role="group" aria-label="Adjust by">${[10,15,30].map(v=>`<button class="${step===v?'on':''}" aria-pressed="${step===v}" onclick="ST.settings.restStep=${v};save();rProfile()">${v} s</button>`).join('')}</div>`)}
  ${row('Start automatically','',tg(se.autoRest!==false,"ST.settings.autoRest=v;save()",'Start rest timer automatically'))}
  ${row('Sound when rest ends','A short chime',tg(rset('restSound'),"ST.settings.restSound=v;save();if(v){audioUnlock();setTimeout(chime,60)}",'Sound when rest ends'))}
  ${row('Vibration',vib?'':'Not available on this device (iPhone doesn’t allow it for web apps)',vib?tg(rset('restHaptic'),"ST.settings.restHaptic=v;save()",'Vibration'):'<span class="small">—</span>')}
  ${row('Keep screen on',wl?'During workouts and rest, so the timer stays visible':'Not supported on this device',wl?tg(rset('restWake'),"ST.settings.restWake=v;save();wakeSync()",'Keep screen on during workouts'):'<span class="small">—</span>')}
  ${NAT?natRow(row):''}${NAT?'':row('Rest notifications',notifStatus(),notifOK()?tg(rset('restNotif')&&Notification.permission==='granted',"notifToggle(v)",'Rest notifications'):'<span class="small">—</span>')}
  <div class="set-r" style="display:block"><span class="set-l">Rest per exercise</span><div class="small" style="margin-top:4px">Set it from an exercise’s menu during a workout. It’s used every time you do that exercise.</div>${ek.length?`<div class="chipset" style="margin-top:10px">${ek.map(n=>`<button class="chip on" onclick="exRestClear(${J(n)})" aria-label="Remove custom rest for ${H(n)}">${H(n.replace(/\b\w/g,c=>c.toUpperCase()))} · ${fmtSec(ex[n])} ${ic('x',12)}</button>`).join('')}</div>`:''}</div>
  </div>`}

function closeSheet(){const s=$('sheet');if(!s.classList.contains('show'))return;s.classList.add('closing');clearTimeout(SHT);SHT=setTimeout(()=>{s.classList.remove('show','closing');restMini();stripRender()},190);setTimeout(()=>{restMini();stripRender()},0)}
function stripRender(){restMini();const el=$('astrip');if(!el)return;const k=stripKey(),r=k&&ST.workoutLog[k];const mini=restMiniShow();const show=!!(r&&!r.completed&&OV.indexOf('o-session')<0&&OV.indexOf('o-guided')<0&&TAB!=='home'&&!mini);el.classList.toggle('show',show);document.body.classList.toggle('has-strip',show||mini);if(!show)return;const st=sessStats(r);
  el.innerHTML=`<button class="as-b" onclick="startSession('${k}')" aria-label="Resume ${H(r.name)}"><span class="as-dot" aria-hidden="true"></span><span class="as-t"><b>${H(r.name)}</b><span id="as-el">${fmtClock(elapsedSec(r,k))}</span> · ${st.done}/${st.sets} sets</span><span class="as-r">Resume</span></button>`}
setInterval(wakeSync,2000);

/* ================= NATIVE APP: Lock Screen timer (iPhone Live Activity, Android countdown notification) ================= */
/* Only inside the Ginou app from the App Store / Play Store builds. On the website NAT is null and nothing here runs. */
var NAT=(()=>{try{const C=window.Capacitor;if(C&&C.isNativePlatform&&C.isNativePlatform())return C.registerPlugin?C.registerPlugin('RestTimer'):(C.Plugins&&C.Plugins.RestTimer)||null}catch(e){}return null})();
var NST=null,NAT_ASKED=false;
function natPayload(){const T=ST.timer;if(!T||rset('restLock')===false)return null;const c=restCtx(),l=restLeft();
  return{id:String(T.id),end:Math.round(T.paused?Date.now()+l*1000:T.end),dur:Math.max(1,Math.round(T.dur||1)),paused:!!T.paused,left:Math.round(l),rev:ST.restRev||0,step:restStep(),
    exercise:c.ex,setText:c.set,nextText:c.next,sound:!!rset('restSound'),vibrate:!!rset('restHaptic'),fired:!!T.fired}}
function natPush(){if(!NAT)return;const s=natPayload();
  if(s&&!NAT_ASKED&&NST&&NST.notifications==='prompt'){NAT_ASKED=true;natAsk()}
  try{NAT.update({state:s,rev:ST.restRev||0}).catch(()=>{})}catch(e){}}
/* a change made on the Lock Screen while Ginou was in the background */
function natApply(o){if(!o)return;const rev=+o.rev||0;if(rev<=(ST.restRev||0))return;ST.restRev=rev;const s=o.state;
  if(!s){ST.timer=null}else{const old=ST.timer&&ST.timer.id===s.id?ST.timer:null;
    ST.timer=Object.assign({},old||{id:s.id,k:SESS||ST.openSess||null},{end:+s.end,dur:+s.dur||1,paused:!!s.paused,left:+s.left||0,fired:!!s.fired&&!s.paused&&+s.end<=Date.now(),readyAt:old&&old.readyAt||null})}
  save();restRenderAll();restTick()}
async function natStatus(){if(!NAT)return null;try{NST=await NAT.status()}catch(e){NST=null}return NST}
async function natAsk(){if(!NAT)return;try{NST=await NAT.requestPermission()}catch(e){}if(TAB==='profile')rProfile()}
if(NAT){
  try{NAT.addListener('restChanged',natApply)}catch(e){}
  const pull=()=>{try{NAT.getState().then(natApply).catch(()=>{})}catch(e){}};
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){pull();natStatus().then(()=>{if(TAB==='profile')rProfile()})}});
  natStatus().then(()=>{pull();if(ST.timer)natPush()});
}
function natRow(row){const s=NST||{};const ios=s.platform==='ios';const on=rset('restLock')!==false;let sub,btn='';
  if(s.notifications==='denied'){sub='Notifications are off for Ginou, so the end-of-rest alert can’t reach you.';btn=`<button class="btn btn-s btn-sm" style="margin-top:8px" onclick="NAT.openSettings({what:'notifications'})">Open notification settings</button>`}
  else if(ios&&s.liveActivitiesSupported&&!s.liveActivities){sub='Live Activities are off for Ginou. Turn them on to see the countdown on the Lock Screen.';btn=`<button class="btn btn-s btn-sm" style="margin-top:8px" onclick="NAT.openSettings({})">Open Settings</button>`}
  else if(ios){sub=s.liveActivitiesSupported?`Countdown on the Lock Screen and Dynamic Island${s.buttons?', with −/+, pause and skip':''}. An alert when rest ends.`:'Your iOS version doesn’t support Live Activities. You still get an alert when rest ends.'}
  else{sub='Countdown on the Lock Screen and in notifications, with −/+ and Skip. An alert when rest ends.'+(s.liveUpdatesSupported&&!s.liveUpdates?' Allow “Live notifications” to show it in the status bar and Now Bar.':'')}
  let h=`<div class="set-r" style="display:block"><div style="display:flex;align-items:center;justify-content:space-between;gap:12px"><span class="set-l">Lock Screen timer</span>${tg(on,"ST.settings.restLock=v;save();if(v)natAsk();natPush()",'Lock Screen timer')}</div><div class="small" style="margin-top:4px">${sub}</div>${btn}`;
  if(!ios&&on){
    if(s.liveUpdatesSupported&&!s.liveUpdates)h+=`<button class="btn btn-s btn-sm" style="margin-top:8px;margin-right:6px" onclick="NAT.openSettings({what:'liveUpdates'})">Allow live notifications</button>`;
    if(s.exactAlarms===false)h+=`<div class="small" style="margin-top:10px">To get the alert exactly when rest ends, allow “Alarms &amp; reminders”.</div><button class="btn btn-s btn-sm" style="margin-top:6px" onclick="NAT.openSettings({what:'exact'})">Allow exact alerts</button>`;
    if(s.batteryUnrestricted===false)h+=`<div class="small" style="margin-top:10px">If alerts arrive late, set Ginou’s battery use to <b>Unrestricted</b>.</div><button class="btn btn-s btn-sm" style="margin-top:6px" onclick="NAT.openSettings({what:'battery'})">Battery settings</button>`}
  return h+'</div>'}


/* ================= In-app confirmation (replaces the browser's OK/Cancel pop-up) ================= */
let ASK_PASS=null,ASK_FOCUS=null;
function askSync(fn,args,msg){if(ASK_PASS===msg){ASK_PASS=null;return true}const a=[...args];askShow(msg,()=>{ASK_PASS=msg;try{fn.apply(null,a)}finally{ASK_PASS=null}});return false}
function askThen(msg,cb){askShow(msg,cb)}
function askShow(msg,ok){let m=$('askm');if(!m){m=document.createElement('div');m.id='askm';document.body.appendChild(m)}
  const w=(String(msg).match(/^(Delete|Remove|Erase|Replace|Start fresh|Change)/i)||[])[1];const label=w?w[0].toUpperCase()+w.slice(1).toLowerCase():'Continue';const danger=/^(Delete|Remove|Erase)/i.test(msg);
  ASK_FOCUS=document.activeElement;
  m.innerHTML=`<div class="askm-bg" onclick="askClose()"></div><div class="askm-b" role="alertdialog" aria-modal="true" aria-labelledby="askm-t"><div class="askm-t" id="askm-t">${H(msg)}</div><div class="askm-r"><button class="btn btn-s" onclick="askClose()">Cancel</button><button class="btn ${danger?'btn-dd':'btn-p'}" id="askm-ok">${label}</button></div></div>`;
  m.classList.add('show');$('askm-ok').onclick=()=>{askClose();ok()};setTimeout(()=>{const b=$('askm-ok');b&&b.focus()},30)}
function askClose(){const m=$('askm');if(m)m.classList.remove('show');try{ASK_FOCUS&&ASK_FOCUS.focus&&ASK_FOCUS.focus()}catch(e){}}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('askm')&&$('askm').classList.contains('show')){e.stopPropagation();askClose()}},true);
/* toasts never linger across screens */
function toastsClear(){const t=$('toast');if(t)t.classList.remove('show');if(typeof hideUndo==='function')hideUndo()}
