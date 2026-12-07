/* Magic kit · Marketing AS & Блогвартс
   Спільна магія для сайту, застосунку, каталогу і Блогвартсу:
   тема день/ніч з круговим переходом, іскри від дотику, чарівна паличка за курсором,
   сова з листом і золотий снич, 3D-нахил карток з перламутровим відблиском,
   3D-поява під час прокрутки, портал між сторінками, святкування досягнень. */
(function(){
if(window.Magic)return;
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var FINE=matchMedia('(hover:hover) and (pointer:fine)').matches;
var D=document,H=D.documentElement;
var CSS=`
.mg-canvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147483000}
.mg-fly{position:fixed;left:0;top:0;pointer-events:none;z-index:2147482990;will-change:transform}
.mg-fly svg{display:block;width:100%;height:100%;overflow:visible}
.mg-owl .wl{transform-origin:58px 40px;animation:mgfl .32s ease-in-out infinite alternate}
.mg-owl .wr{transform-origin:62px 40px;animation:mgfr .32s ease-in-out infinite alternate}
@keyframes mgfl{from{transform:rotate(14deg)}to{transform:rotate(-26deg)}}
@keyframes mgfr{from{transform:rotate(-14deg)}to{transform:rotate(26deg)}}
.mg-snitch .w1{transform-origin:20px 20px;animation:mgsw .07s linear infinite alternate}
.mg-snitch .w2{transform-origin:40px 20px;animation:mgsw2 .07s linear infinite alternate}
@keyframes mgsw{from{transform:rotate(-30deg) scaleY(1)}to{transform:rotate(10deg) scaleY(.4)}}
@keyframes mgsw2{from{transform:rotate(30deg) scaleY(1)}to{transform:rotate(-10deg) scaleY(.4)}}
.mg-sheen{position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .5s;z-index:3;
 background:radial-gradient(420px circle at var(--mx,50%) var(--my,50%),rgba(255,255,255,.22),rgba(255,214,232,.1) 25%,rgba(190,220,255,.07) 40%,transparent 62%);mix-blend-mode:screen}
.mg-tilting>.mg-sheen{opacity:1}
.mg-rv{opacity:0;transform:perspective(1100px) rotateX(16deg) translate3d(0,46px,0) scale(.97);transform-origin:50% 0;transition:opacity 1s cubic-bezier(.16,1,.3,1),transform 1.25s cubic-bezier(.16,1,.3,1)}
.mg-rv.mg-in{opacity:1;transform:none}
.mg-portal{position:fixed;inset:0;z-index:2147483100;pointer-events:none;background:radial-gradient(circle at var(--px,50%) var(--py,50%),#5c0b20 0,#2a0510 45%,#0d0206 100%);clip-path:circle(0 at var(--px,50%) var(--py,50%));transition:clip-path .62s cubic-bezier(.7,0,.2,1)}
.mg-portal.on{clip-path:circle(150% at var(--px,50%) var(--py,50%))}
.mg-portal i{position:absolute;left:var(--px,50%);top:var(--py,50%);width:90px;height:90px;margin:-45px;border-radius:50%;border:1.5px solid rgba(240,210,150,.8);box-shadow:0 0 30px rgba(240,180,200,.6),inset 0 0 20px rgba(240,180,200,.4);opacity:0;transform:scale(.2)}
.mg-portal.on i{animation:mgring .7s .1s ease-out both}
@keyframes mgring{to{opacity:0;transform:scale(9)}40%{opacity:1}}
.mg-toast{position:fixed;left:50%;top:22%;z-index:2147483050;pointer-events:none;transform:translate(-50%,0);font:italic 400 30px "Playfair Display",Georgia,serif;color:#f3d9a0;text-shadow:0 0 18px rgba(243,200,140,.8),0 2px 0 rgba(60,8,20,.6);animation:mgtoast 1.8s cubic-bezier(.16,1,.3,1) both;white-space:nowrap}
@keyframes mgtoast{0%{opacity:0;transform:translate(-50%,30px) scale(.6)}20%{opacity:1;transform:translate(-50%,0) scale(1.08)}70%{opacity:1;transform:translate(-50%,-14px) scale(1)}100%{opacity:0;transform:translate(-50%,-50px) scale(.96)}}
.mg-sbtn{all:unset;box-sizing:border-box;cursor:pointer;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;color:#f3d9a0;background:linear-gradient(135deg,#1c0610,#4a0c1d);box-shadow:inset 0 0 0 1px rgba(240,210,160,.35);flex:none;transition:transform .3s}
.mg-sbtn svg{width:17px;height:17px}.mg-sbtn .w1{animation:mgw 1.6s ease-in-out infinite}.mg-sbtn .w2{animation:mgw 1.6s .25s ease-in-out infinite}@keyframes mgw{50%{opacity:.35}}
.mg-sbtn.off{color:#bba}
html.mg-day .mg-sbtn{background:linear-gradient(135deg,#fff8ec,#f3e0c2);color:#7a1a2e;box-shadow:inset 0 0 0 1px rgba(122,26,46,.2)}
.mg-tbtn{all:unset;box-sizing:border-box;cursor:pointer;position:relative;width:58px;height:32px;border-radius:99px;flex:none;
 background:linear-gradient(135deg,#1c0610,#4a0c1d);box-shadow:inset 0 0 0 1px rgba(240,210,160,.35),0 6px 16px -6px rgba(0,0,0,.6);transition:background .6s}
.mg-tbtn::before{content:"";position:absolute;inset:0;border-radius:inherit;background:radial-gradient(2px 2px at 16px 9px,#fff,transparent),radial-gradient(1.5px 1.5px at 24px 21px,#f8e6c0,transparent),radial-gradient(1.5px 1.5px at 11px 19px,#fff,transparent);transition:opacity .5s}
.mg-tbtn b{position:absolute;top:3px;left:3px;width:26px;height:26px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fffaf0,#f3e3c4 60%,#d8bd8e);box-shadow:0 0 12px rgba(255,236,200,.7);transition:transform .7s cubic-bezier(.3,1.5,.4,1),background .6s,box-shadow .6s}
.mg-tbtn b::after{content:"";position:absolute;top:-2px;left:8px;width:22px;height:22px;border-radius:50%;background:#2d0812;transition:transform .7s cubic-bezier(.3,1.5,.4,1),opacity .4s}
html.mg-day .mg-tbtn{background:linear-gradient(135deg,#fbe8c8,#f3c98e)}
html.mg-day .mg-tbtn::before{opacity:0}
html.mg-day .mg-tbtn b{transform:translateX(26px) rotate(180deg);background:radial-gradient(circle at 40% 40%,#fff6d8,#ffd27a 55%,#f0a640);box-shadow:0 0 0 4px rgba(255,210,120,.3),0 0 18px rgba(255,190,80,.8)}
html.mg-day .mg-tbtn b::after{transform:translate(14px,-10px) scale(.2);opacity:0}
::view-transition-old(root),::view-transition-new(root){animation:none;mix-blend-mode:normal}

.mg-rail{position:absolute;left:0;right:0;height:46px;pointer-events:none;overflow:hidden;z-index:1}
.mg-rail::after{content:"";position:absolute;left:0;right:0;bottom:4px;height:2px;background:linear-gradient(90deg,transparent,rgba(228,192,124,.7) 10%,rgba(228,192,124,.7) 90%,transparent);box-shadow:0 4px 0 -1px rgba(228,192,124,.18)}
.mg-train{position:absolute;bottom:7px;left:0;display:flex;gap:4px;align-items:flex-end;animation:mgchug var(--dur,24s) linear infinite;will-change:transform}
@keyframes mgchug{0%{transform:translateX(-360px)}100%{transform:translateX(calc(100vw + 60px))}}
.mg-car{position:relative;width:52px;height:20px;border-radius:4px 4px 3px 3px;background:linear-gradient(180deg,#9b1738,#5a0b20);box-shadow:inset 0 2px 0 #e4c07c,0 4px 10px -4px rgba(0,0,0,.6)}
.mg-car::before{content:"";position:absolute;left:6px;right:6px;top:5px;height:7px;border-radius:2px;background:repeating-linear-gradient(90deg,#ffe2a0 0 7px,transparent 7px 10px);box-shadow:0 0 10px rgba(255,210,130,.75)}
.mg-loco{position:relative;width:70px;height:24px;border-radius:5px 12px 3px 3px;background:linear-gradient(180deg,#2b0a14,#14040a);box-shadow:inset 0 2px 0 #e4c07c}
.mg-loco i{position:absolute;display:block}
.mg-loco .cab{left:0;top:-14px;width:22px;height:16px;border-radius:4px 4px 0 0;background:#2b0a14;box-shadow:inset 0 2px 0 #e4c07c}
.mg-loco .cab::after{content:"";position:absolute;left:5px;top:4px;width:11px;height:6px;border-radius:2px;background:#ffe2a0;box-shadow:0 0 8px rgba(255,210,130,.8)}
.mg-loco .chim{right:14px;top:-13px;width:9px;height:13px;border-radius:2px 2px 0 0;background:#e4c07c}
.mg-loco .lamp{right:-5px;top:8px;width:8px;height:8px;border-radius:50%;background:#fff3cf;box-shadow:0 0 16px 7px rgba(255,220,150,.7)}
.mg-whl{position:absolute;bottom:-5px;width:9px;height:9px;border-radius:50%;background:#e4c07c;box-shadow:inset 0 0 0 2px #7a5a20}
.mg-puff{position:absolute;right:13px;top:-22px;width:13px;height:13px;border-radius:50%;background:rgba(245,236,226,.6);animation:mgpuff 2.4s ease-out infinite}
@keyframes mgpuff{0%{transform:translate(0,0) scale(.4);opacity:.9}100%{transform:translate(-60px,-46px) scale(2.8);opacity:0}}
@media (prefers-reduced-motion:reduce){.mg-train{animation:none}.mg-rv{opacity:1;transform:none;transition:none}.mg-portal{display:none}}
`;
var st=D.createElement('style');st.textContent=CSS;(D.head||H).appendChild(st);

/* ---------- тема ---------- */
function getTheme(){try{return localStorage.getItem('mg_theme')||'night'}catch(e){return 'night'}}
function applyTheme(t){H.classList.toggle('mg-day',t==='day');H.classList.toggle('mg-night',t!=='day');H.dataset.mgTheme=t;try{D.dispatchEvent(new CustomEvent('mgtheme',{detail:t}))}catch(e){}}
applyTheme(getTheme());
function setTheme(t,x,y){try{localStorage.setItem('mg_theme',t)}catch(e){}
 if(RM||!D.startViewTransition||x==null){applyTheme(t);return}
 var r=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
 var vt=D.startViewTransition(function(){applyTheme(t)});
 vt.ready.then(function(){H.animate({clipPath:['circle(0px at '+x+'px '+y+'px)','circle('+r+'px at '+x+'px '+y+'px)']},{duration:900,easing:'cubic-bezier(.7,0,.2,1)',pseudoElement:'::view-transition-new(root)'})}).catch(function(){});
 sound('toggle');burst(x,y,22,true)}
function themeButton(){var b=D.createElement('button');b.type='button';b.className='mg-tbtn';b.setAttribute('aria-label','Перемкнути день і ніч');b.innerHTML='<b></b>';
 b.addEventListener('click',function(e){e.stopPropagation();var r=b.getBoundingClientRect();setTheme(getTheme()==='day'?'night':'day',r.left+r.width/2,r.top+r.height/2)});return b}


/* ---------- звук ---------- */
var AC=null,master=null,lastTap=0;
function sndOn(){try{return localStorage.getItem('mg_sound')!=='off'}catch(e){return true}}
function ac(){if(!AC){var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AC=new C();master=AC.createGain();master.gain.value=.55;var comp=AC.createDynamicsCompressor();master.connect(comp);comp.connect(AC.destination)}if(AC.state==='suspended')AC.resume();return AC}
function tone(f,t,dur,g,type,f2){var c=AC,o=c.createOscillator(),v=c.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(g,t+.006);v.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(v);v.connect(master);o.start(t);o.stop(t+dur+.02)}
var NB=null;function noiseBuf(){if(NB)return NB;var n=AC.sampleRate*1.2;NB=AC.createBuffer(1,n,AC.sampleRate);var d=NB.getChannelData(0);for(var i=0;i<n;i++)d[i]=Math.random()*2-1;return NB}
function noise(t,dur,g,type,f0,f1,q){var c=AC,s=c.createBufferSource();s.buffer=noiseBuf();var fl=c.createBiquadFilter();fl.type=type||'bandpass';fl.Q.value=q||1.2;fl.frequency.setValueAtTime(f0,t);if(f1)fl.frequency.exponentialRampToValueAtTime(f1,t+dur);var v=c.createGain();v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(g,t+dur*.3);v.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(fl);fl.connect(v);v.connect(master);s.start(t,Math.random()*.5);s.stop(t+dur+.05)}
var SND={
 tap:function(t){tone(2100,t,.045,.05,'sine',1300);noise(t,.03,.025,'highpass',3500)},
 soft:function(t){tone(1500,t,.05,.035,'sine',1000)},
 whoosh:function(t){noise(t,.42,.09,'bandpass',300,2600,.9);tone(180,t,.35,.025,'sine',90)},
 swoosh:function(t){noise(t,.28,.06,'bandpass',2400,500,1.1)},
 chime:function(t){[1046.5,1318.5,1568,2093].forEach(function(f,i){tone(f,t+i*.07,1.3-i*.15,.045,'sine');tone(f*2.01,t+i*.07,.5,.012,'sine')})},
 sparkle:function(t){for(var i=0;i<7;i++)tone(2200+Math.random()*2400,t+i*.045,.22,.025,'sine')},
 toggle:function(t){tone(660,t,.12,.05,'triangle');tone(990,t+.08,.22,.045,'sine');SND.sparkle(t+.1)},
 paper:function(t){for(var i=0;i<5;i++)noise(t+i*.06+Math.random()*.03,.09,.05,'highpass',2500+Math.random()*1500);noise(t,.5,.03,'bandpass',900,1800,.6)},
 seal:function(t){tone(120,t,.18,.12,'sine',60);noise(t,.12,.12,'highpass',1800);for(var i=0;i<4;i++)noise(t+.04+i*.025,.05,.06,'highpass',3000)},
 open:function(t){SND.whoosh(t);SND.chime(t+.25)},
 error:function(t){tone(330,t,.16,.05,'triangle');tone(262,t+.12,.22,.05,'triangle')}
};
function sound(n){if(!sndOn()||RM&&n!=='tap')return;var c=ac();if(!c||!SND[n])return;try{SND[n](c.currentTime+.005)}catch(e){}}
function soundButton(){var b=D.createElement('button');b.type='button';b.className='mg-sbtn';b.setAttribute('aria-label','Звук увімкнути чи вимкнути');var paint=function(){b.classList.toggle('off',!sndOn());b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.2L12 5.5v13l-4.8-4H4z"/>'+(sndOn()?'<path class="w1" d="M15.5 9.2a4 4 0 0 1 0 5.6"/><path class="w2" d="M18 7a7 7 0 0 1 0 10"/>':'<path d="M16 9.5l5 5M21 9.5l-5 5"/>')+'</svg>'};paint();
 b.addEventListener('click',function(e){e.stopPropagation();try{localStorage.setItem('mg_sound',sndOn()?'off':'on')}catch(x){}paint();if(sndOn())sound('chime')});return b}

/* ---------- полотно іскор ---------- */
var cv,cx,P=[],run=false,dpr=Math.min(devicePixelRatio||1,2);
function ensure(){if(cv)return;cv=D.createElement('canvas');cv.className='mg-canvas';cv.setAttribute('aria-hidden','true');D.body.appendChild(cv);cx=cv.getContext('2d');size();addEventListener('resize',size)}
function size(){if(!cv)return;cv.width=innerWidth*dpr;cv.height=innerHeight*dpr}
var COLS=['255,231,176','255,214,232','246,196,120','255,255,255','226,200,255'];
function star(c,x,y,r,a){c.save();c.translate(x,y);c.globalAlpha=a;c.beginPath();for(var i=0;i<4;i++){c.rotate(Math.PI/2);c.moveTo(0,0);c.quadraticCurveTo(r*.18,r*.18,0,r);c.quadraticCurveTo(-r*.18,r*.18,0,0)}c.fill();c.restore()}
function loop(){var c=cx;c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,innerWidth,innerHeight);c.globalCompositeOperation='lighter';
 for(var i=P.length-1;i>=0;i--){var p=P[i];p.t+=1;var k=p.t/p.life;if(k>=1){P.splice(i,1);continue}
  if(p.ring){c.globalAlpha=(1-k)*.8;c.strokeStyle='rgba(255,220,170,1)';c.lineWidth=1.5*(1-k)+.3;c.beginPath();c.arc(p.x,p.y,p.r0+(p.r1-p.r0)*(1-Math.pow(1-k,3)),0,7);c.stroke();continue}
  p.vx*=.95;p.vy=p.vy*.95+p.g;p.x+=p.vx;p.y+=p.vy;var a=(1-k)*(k<.15?k/.15:1);
  var g=c.createRadialGradient(p.x,p.y,0,p.x,p.y,p.s*3);g.addColorStop(0,'rgba('+p.c+','+(a*.55)+')');g.addColorStop(1,'rgba('+p.c+',0)');c.globalAlpha=1;c.fillStyle=g;c.beginPath();c.arc(p.x,p.y,p.s*3,0,7);c.fill();
  c.fillStyle='rgba('+p.c+',1)';star(c,p.x,p.y,p.s*(1.4-k*.6),a)}
 c.globalCompositeOperation='source-over';
 if(P.length)requestAnimationFrame(loop);else{run=false;c.clearRect(0,0,innerWidth,innerHeight)}}
function kick(){if(!run){run=true;requestAnimationFrame(loop)}}
function burst(x,y,n,big){if(RM)return;ensure();n=n||12;for(var i=0;i<n;i++){var a=Math.random()*Math.PI*2,v=(big?3.2:2.2)+Math.random()*(big?5:3);P.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1,g:.06,s:2+Math.random()*(big?4:3),c:COLS[i%COLS.length],t:0,life:38+Math.random()*30})}
 P.push({ring:1,x:x,y:y,r0:4,r1:big?90:46,t:0,life:34});if(P.length>420)P.splice(0,P.length-420);kick()}
function trail(x,y){if(RM)return;ensure();P.push({x:x+(Math.random()-.5)*6,y:y+(Math.random()-.5)*6,vx:(Math.random()-.5)*.6,vy:.2+Math.random()*.5,g:.015,s:1.2+Math.random()*2.2,c:COLS[(Math.random()*COLS.length)|0],t:0,life:34+Math.random()*24});kick()}

/* ---------- дотики і паличка ---------- */
var lastT=0;
D.addEventListener('pointerdown',function(e){if(e.button>0)return;if(e.target.closest&&e.target.closest('[data-notap]'))return;var el=e.target.closest&&e.target.closest('a,button,[role=button],label,summary,.mg-tap,input[type=checkbox],select');burst(e.clientX,e.clientY,el?16:9,false);var n=performance.now();if(el&&n-lastTap>60&&!el.closest('.mg-tbtn,.mg-sbtn')){lastTap=n;sound(el.matches('a[href]')?'soft':'tap')}},{passive:true});
if(FINE)D.addEventListener('pointermove',function(e){var n=performance.now();if(n-lastT<28)return;lastT=n;trail(e.clientX,e.clientY)},{passive:true});

/* ---------- сова з листом і снич ---------- */
var OWL='<svg viewBox="0 0 120 80"><defs><radialGradient id="mgob" cx="50%" cy="30%" r="70%"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#e3cfa6"/></radialGradient></defs><g class="wl"><path d="M58 40 C40 16 16 14 1 27 C17 31 31 39 52 50 Z" fill="#ead6ad"/><path d="M50 38 C38 26 26 24 14 28" stroke="#c9a46a" stroke-width="1" fill="none"/></g><g class="wr"><path d="M62 40 C80 16 104 14 119 27 C103 31 89 39 68 50 Z" fill="#ead6ad"/><path d="M70 38 C82 26 94 24 106 28" stroke="#c9a46a" stroke-width="1" fill="none"/></g><ellipse cx="60" cy="48" rx="12.5" ry="16" fill="url(#mgob)"/><circle cx="60" cy="31" r="10.5" fill="url(#mgob)"/><path d="M52 23 l2 -6 4 5 M68 23 l-2 -6 -4 5" fill="#ead6ad"/><circle cx="56" cy="30" r="3" fill="#2a1008"/><circle cx="64" cy="30" r="3" fill="#2a1008"/><circle cx="56.8" cy="29.2" r=".9" fill="#fff"/><circle cx="64.8" cy="29.2" r=".9" fill="#fff"/><path d="M58.5 34 L60 37.5 L61.5 34 Z" fill="#c9862e"/><g transform="rotate(-6 60 65)"><rect x="51" y="58" width="18" height="12" rx="1.2" fill="#f7ead0" stroke="#b98a47" stroke-width=".8"/><path d="M51 58 L60 65 L69 58" fill="none" stroke="#b98a47" stroke-width=".8"/><circle cx="60" cy="65" r="2.4" fill="#8e1a2e"/></g></svg>';
var SNITCH='<svg viewBox="0 0 60 40"><g class="w1"><path d="M22 20 C14 6 4 6 0 10 C6 14 12 18 22 22Z" fill="#fff5dc" opacity=".85"/></g><g class="w2"><path d="M38 20 C46 6 56 6 60 10 C54 14 48 18 38 22Z" fill="#fff5dc" opacity=".85"/></g><circle cx="30" cy="21" r="8" fill="url(#mgsg)"/><defs><radialGradient id="mgsg" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff3c4"/><stop offset=".5" stop-color="#e8b84e"/><stop offset="1" stop-color="#9a6a18"/></radialGradient></defs><path d="M23 21 Q30 16 37 21" stroke="#9a6a18" stroke-width=".7" fill="none"/></svg>';
var flying=false;
function fly(kind){if(RM||flying||D.hidden)return;flying=true;var el=D.createElement('div');el.className='mg-fly '+(kind==='snitch'?'mg-snitch':'mg-owl');var W=kind==='snitch'?34:Math.min(110,innerWidth*.22),Hh=W*(kind==='snitch'?.66:.66);el.style.width=W+'px';el.style.height=Hh+'px';el.innerHTML=kind==='snitch'?SNITCH:OWL;D.body.appendChild(el);
 var ltr=Math.random()<.6,y0=innerHeight*(.1+Math.random()*.22),dur=kind==='snitch'?3600:7600,t0=performance.now(),x0=ltr?-W-20:innerWidth+20,x1=ltr?innerWidth+20:-W-20,lt=0;
 function step(n){var k=(n-t0)/dur;if(k>=1){el.remove();flying=false;return}var e=k,x=x0+(x1-x0)*e,y;
  if(kind==='snitch'){y=y0+Math.sin(k*18)*40+Math.sin(k*7)*30;x=x0+(x1-x0)*(k+Math.sin(k*9)*.04)}else y=y0+Math.sin(k*Math.PI*2.4)*22-Math.sin(k*Math.PI)*30;
  el.style.transform='translate3d('+x+'px,'+y+'px,0)'+(ltr?'':' scaleX(-1)')+' rotate('+(Math.cos(k*Math.PI*2.4)*6)+'deg)';
  if(n-lt>(kind==='snitch'?30:60)){lt=n;ensure();P.push({x:x+W*(ltr?.15:.85),y:y+Hh*.6,vx:(ltr?-1:1)*.4,vy:.4,g:.01,s:1.4+Math.random()*1.6,c:COLS[(Math.random()*3)|0],t:0,life:46});kick()}
  requestAnimationFrame(step)}
 requestAnimationFrame(step)}
var ambOn=false;function ambient(opt){if(ambOn||RM)return;ambOn=true;opt=opt||{};var first=opt.first||7000,gap=opt.gap||[38000,70000];
 setTimeout(function tick(){if(!D.hidden)fly(Math.random()<.65?'owl':'snitch');setTimeout(tick,gap[0]+Math.random()*(gap[1]-gap[0]))},first)}

/* ---------- 3D-нахил з відблиском ---------- */
var TSEL=null,cur=null,raf=0,last=null;
function tilt(sel){TSEL=TSEL?TSEL+','+sel:sel;if(!FINE||RM||tilt.on)return;tilt.on=1;
 D.addEventListener('pointermove',function(e){last=e;if(!raf)raf=requestAnimationFrame(apply)},{passive:true});
 D.addEventListener('pointerleave',reset,true)}
function reset(){if(cur){cur.style.transform='';cur.classList.remove('mg-tilting');cur=null}}
function apply(){raf=0;var e=last;if(!e)return;var el=e.target.closest&&e.target.closest(TSEL);if(el!==cur){reset();cur=el;if(el){if(getComputedStyle(el).position==='static')el.style.position='relative';if(!el.querySelector(':scope>.mg-sheen')){var s=D.createElement('span');s.className='mg-sheen';el.appendChild(s)}el.classList.add('mg-tilting');el.style.transition='transform .35s cubic-bezier(.16,1,.3,1)'}}
 if(!el)return;var r=el.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height,m=Math.min(1,320/Math.max(r.width,r.height))*7;
 el.style.transform='perspective(900px) rotateX('+((.5-py)*m).toFixed(2)+'deg) rotateY('+((px-.5)*m).toFixed(2)+'deg) translateZ(0) scale(1.015)';el.style.setProperty('--mx',(px*100).toFixed(1)+'%');el.style.setProperty('--my',(py*100).toFixed(1)+'%')}

/* ---------- 3D-поява ---------- */
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('mg-in');io.unobserve(x.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.08}):null;
function reveal(sel,root){(root||D).querySelectorAll(sel).forEach(function(el,i){if(el.classList.contains('mg-rv'))return;el.classList.add('mg-rv');el.style.transitionDelay=Math.min(i%4,3)*90+'ms';if(io)io.observe(el);else el.classList.add('mg-in')})}

/* ---------- портал між сторінками ---------- */
var portal;function mkPortal(){if(portal)return portal;portal=D.createElement('div');portal.className='mg-portal';portal.innerHTML='<i></i>';D.body.appendChild(portal);return portal}
function portals(){if(RM)return;
 try{if(sessionStorage.getItem('mg_portal')){sessionStorage.removeItem('mg_portal');var p=mkPortal();p.style.transition='none';p.classList.add('on');void p.offsetWidth;p.style.transition='';requestAnimationFrame(function(){requestAnimationFrame(function(){p.classList.remove('on')})})}}catch(e){}
 D.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||a.target==='_blank'||a.hasAttribute('download'))return;var u;try{u=new URL(a.href,location.href)}catch(x){return}
  if(u.origin!==location.origin||(u.pathname===location.pathname&&u.search===location.search)||!/^https?:$/.test(u.protocol))return;e.preventDefault();var p=mkPortal();p.style.setProperty('--px',e.clientX+'px');p.style.setProperty('--py',e.clientY+'px');p.classList.add('on');burst(e.clientX,e.clientY,26,true);sound('whoosh');try{sessionStorage.setItem('mg_portal',1)}catch(x){}setTimeout(function(){location.href=u.href},560)})}

/* ---------- святкування ---------- */
function celebrate(x,y,text){sound('chime');x=x==null?innerWidth/2:x;y=y==null?innerHeight*.4:y;burst(x,y,36,true);setTimeout(function(){burst(x+(Math.random()-.5)*120,y-40,18,false)},180);if(text){var t=D.createElement('div');t.className='mg-toast';t.textContent=text;D.body.appendChild(t);setTimeout(function(){t.remove()},1900)}}

/* ---------- текст, що друкується сам ---------- */
function typer(el,list,opt){if(!el||!list||!list.length)return;opt=opt||{};var i=0,j=0,del=false,base=el.getAttribute('placeholder')||'';if(RM){el.setAttribute('placeholder',list[0]);return}
 (function tick(){if(!el.isConnected)return;if(D.activeElement===el||el.value){el.setAttribute('placeholder',base||list[0]);return setTimeout(tick,1500)}var w=list[i];if(!del){j++;el.setAttribute('placeholder',w.slice(0,j)+'▍');if(j>=w.length){del=true;return setTimeout(tick,1700)}}else{j-=2;el.setAttribute('placeholder',w.slice(0,Math.max(0,j))+'▍');if(j<=0){del=false;j=0;i=(i+1)%list.length}}setTimeout(tick,del?22:48+Math.random()*40)})()}
/* ---------- експрес ---------- */
function train(host,opt){if(!host)return;opt=opt||{};var w=function(){return '<span class="mg-whl" style="left:7px"></span><span class="mg-whl" style="right:7px"></span>'};
 var r=D.createElement('div');r.className='mg-rail';r.setAttribute('aria-hidden','true');r.style.bottom=(opt.bottom||0)+'px';
 r.innerHTML='<div class="mg-train" style="--dur:'+(opt.dur||24)+'s">'+'<span class="mg-car">'+w()+'</span>'.repeat(opt.cars||3)+'<span class="mg-loco"><i class="cab"></i><i class="chim"></i><i class="lamp"></i><span class="mg-whl" style="left:9px"></span><span class="mg-whl" style="left:29px"></span><span class="mg-whl" style="right:9px"></span><span class="mg-puff"></span><span class="mg-puff" style="animation-delay:.6s"></span><span class="mg-puff" style="animation-delay:1.2s"></span><span class="mg-puff" style="animation-delay:1.8s"></span></span></div>';
 if(getComputedStyle(host).position==='static')host.style.position='relative';host.appendChild(r);return r}
window.Magic={train:train,sound:sound,soundButton:soundButton,type:typer,theme:getTheme,setTheme:setTheme,themeButton:themeButton,burst:burst,fly:fly,ambient:ambient,tilt:tilt,reveal:reveal,portals:portals,celebrate:celebrate,reduced:RM,fine:FINE};
})();
