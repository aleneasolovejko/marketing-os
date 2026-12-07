/* Замок BLOGVARTS · 3D-гра навчання */
import * as THREE from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';

const $=s=>document.querySelector(s);
const SB_URL='https://yqhxcuklszarjukytzhj.supabase.co',SB_KEY='sb_publishable_sCEOlVy_dxfa47nNItG_ng_RFXk1o3E';
const MODS=[['I','Філософський камінь','Розпаковка особистого бренду'],['II','Таємна кімната','Конкуренти і позиціонування'],['III','В’язень бульбашки','Аналіз цільової аудиторії'],['IV','Кубок вогню','Стратегія контенту під продажі'],['V','Орден контенту','Ідеї методом «скелет і шкіра»'],['VI','Смертельні сценарії','Хуки, сценарії і зйомка рілс']];
const ARTS=[['stone','Камінь сенсів','Знайдено в класі I','💎'],['key','Ключ позиціонування','Знайдено в класі II','🗝️'],['orb','Куля аудиторії','Знайдено в класі III','🔮'],['cup','Кубок стратегії','Знайдено в класі IV','🏆'],['scroll','Сувій ідей','Знайдено в бібліотеці','📜'],['quill','Перо сценариста','Знайдено в класі VI','🪶'],['sun','Сонячна брошка','Знайдено у вітальні','☀️']];
const ST=(()=>{try{return JSON.parse(localStorage.getItem('bv_game')||'{}')}catch(e){return {}}})();ST.arts=ST.arts||[];
const save=()=>{try{localStorage.setItem('bv_game',JSON.stringify(ST))}catch(e){}};
const MOBILE=matchMedia('(pointer:coarse)').matches;

/* ---------- звук ---------- */
let AC=null,MG=null,amb=null,fire=null;
const sndOn=()=>{try{return localStorage.getItem('mg_sound')!=='off'}catch(e){return true}};
function ac(){if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AC=new C();MG=AC.createGain();MG.gain.value=sndOn()?.8:0;MG.connect(AC.destination)}if(AC.state==='suspended')AC.resume();return AC}
function nbuf(){const n=AC.sampleRate*2,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);let last=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;last=(last+.02*w)/1.02;d[i]=last*3.5}return b}
let NB=null;
function noise(t,dur,g,type,f,f2,q){const c=AC;NB=NB||nbuf();const s=c.createBufferSource();s.buffer=NB;const fl=c.createBiquadFilter();fl.type=type;fl.frequency.setValueAtTime(f,t);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,t+dur);fl.Q.value=q||1;const v=c.createGain();v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(g,t+Math.min(.02,dur/3));v.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(fl);fl.connect(v);v.connect(MG);s.start(t,Math.random());s.stop(t+dur+.05)}
function tone(f,t,dur,g,type,f2){const c=AC,o=c.createOscillator(),v=c.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(g,t+.01);v.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(v);v.connect(MG);o.start(t);o.stop(t+dur+.05)}
const S={
 step(){if(!ac())return;const t=AC.currentTime;noise(t,.12,.35,'lowpass',420+Math.random()*120,180,.8);noise(t,.05,.08,'bandpass',1800,900,1.5)},
 door(){if(!ac())return;const t=AC.currentTime;const o=AC.createOscillator(),f=AC.createBiquadFilter(),v=AC.createGain();o.type='sawtooth';o.frequency.setValueAtTime(140,t);o.frequency.linearRampToValueAtTime(95,t+.35);o.frequency.linearRampToValueAtTime(160,t+.7);f.type='bandpass';f.frequency.value=900;f.Q.value=8;v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(.05,t+.05);v.gain.exponentialRampToValueAtTime(.0001,t+.8);o.connect(f);f.connect(v);v.connect(MG);o.start(t);o.stop(t+.85);noise(t+.75,.35,.4,'lowpass',260,80,.7);noise(t+.1,1.2,.06,'bandpass',600,2400,.6)},
 pick(){if(!ac())return;const t=AC.currentTime;[784,988,1175,1568,1976].forEach((f,i)=>{tone(f,t+i*.08,1.3,.06);tone(f*2,t+i*.08,.4,.015)})},
 open(){if(!ac())return;const t=AC.currentTime;noise(t,.4,.08,'bandpass',300,2200,.9);[660,880,1320].forEach((f,i)=>tone(f,t+.1+i*.06,.6,.04))},
 tap(){if(!ac())return;const t=AC.currentTime;tone(1900,t,.05,.04,'sine',1200)},
 page(){if(!ac())return;const t=AC.currentTime;for(let i=0;i<4;i++)noise(t+i*.05,.08,.12,'highpass',2400+Math.random()*1500)}
};
function ambient(){if(!ac()||amb)return;const t=AC.currentTime;NB=NB||nbuf();
 const s=AC.createBufferSource();s.buffer=NB;s.loop=true;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=240;const v=AC.createGain();v.gain.value=.05;s.connect(f);f.connect(v);v.connect(MG);s.start();
 const pads=[110,164.8,220.5].map((fr,i)=>{const o=AC.createOscillator(),g=AC.createGain(),l=AC.createOscillator(),lg=AC.createGain();o.type='sine';o.frequency.value=fr;g.gain.value=.012;l.frequency.value=.07+i*.03;lg.gain.value=.008;l.connect(lg);lg.connect(g.gain);o.connect(g);g.connect(MG);o.start();l.start();return g});
 amb={v,pads}}
function fireSound(on){if(!ac())return;if(on&&!fire){fire=setInterval(()=>{if(!sndOn())return;const t=AC.currentTime;noise(t,.03+Math.random()*.05,.1+Math.random()*.15,'highpass',1500+Math.random()*2500);if(Math.random()<.3)noise(t,.4,.06,'lowpass',300,120,.5)},90)}else if(!on&&fire){clearInterval(fire);fire=null}}

/* ---------- рендер ---------- */
const cv=$('#c');
const R=new THREE.WebGLRenderer({canvas:cv,antialias:!MOBILE,powerPreference:'high-performance'});
R.setPixelRatio(Math.min(devicePixelRatio,MOBILE?1.4:1.75));R.setSize(innerWidth,innerHeight);
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.55;R.outputColorSpace=THREE.SRGBColorSpace;
const scene=new THREE.Scene();scene.background=new THREE.Color(0x0c0306);scene.fog=new THREE.FogExp2(0x14050a,.02);
const cam=new THREE.PerspectiveCamera(MOBILE?72:66,innerWidth/innerHeight,.05,200);
const comp=new EffectComposer(R);comp.addPass(new RenderPass(scene,cam));
const bloom=new UnrealBloomPass(new THREE.Vector2(innerWidth/2,innerHeight/2),.75,.55,.78);comp.addPass(bloom);comp.addPass(new OutputPass());
addEventListener('resize',()=>{cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();R.setSize(innerWidth,innerHeight);comp.setSize(innerWidth,innerHeight)});

/* ---------- текстури ---------- */
function canv(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');fn(x,w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
const rnd=(a,b)=>a+Math.random()*(b-a);
function stoneTex(base,rep){const t=canv(512,512,(x,w,h)=>{x.fillStyle=base;x.fillRect(0,0,w,h);const rows=8,bh=h/rows;for(let r=0;r<rows;r++){const off=r%2?64:0;for(let c=-1;c<5;c++){const bx=c*128+off,by=r*bh;const l=rnd(-14,14);x.fillStyle=`hsl(${rnd(345,365)%360},${rnd(8,16)}%,${22+l*.6}%)`;x.fillRect(bx+3,by+3,122,bh-6);for(let k=0;k<40;k++){x.fillStyle=`rgba(0,0,0,${rnd(.02,.08)})`;x.fillRect(bx+rnd(4,120),by+rnd(4,bh-6),rnd(2,10),rnd(1,4))}x.fillStyle='rgba(255,230,210,.05)';x.fillRect(bx+3,by+3,122,3)}}});t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep[0],rep[1]);return t}
function floorTex(rep){const t=canv(512,512,(x,w,h)=>{const n=4,s=w/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const d=(i+j)%2;x.fillStyle=d?`hsl(350,10%,${rnd(13,17)}%)`:`hsl(30,12%,${rnd(30,36)}%)`;x.fillRect(i*s,j*s,s,s);x.strokeStyle='rgba(0,0,0,.5)';x.lineWidth=3;x.strokeRect(i*s,j*s,s,s);for(let k=0;k<60;k++){x.fillStyle=`rgba(255,255,255,${rnd(0,.04)})`;x.fillRect(i*s+rnd(0,s),j*s+rnd(0,s),rnd(1,6),1)}}});t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep[0],rep[1]);return t}
function woodTex(col,rep){const t=canv(256,512,(x,w,h)=>{x.fillStyle=col;x.fillRect(0,0,w,h);const pw=w/4;for(let p=0;p<4;p++){x.fillStyle=`rgba(0,0,0,${rnd(0,.18)})`;x.fillRect(p*pw,0,pw,h);for(let k=0;k<26;k++){x.strokeStyle=`rgba(0,0,0,${rnd(.05,.18)})`;x.lineWidth=rnd(.5,2);x.beginPath();const sx=p*pw+rnd(2,pw-2);x.moveTo(sx,0);x.bezierCurveTo(sx+rnd(-6,6),h*.3,sx+rnd(-6,6),h*.6,sx+rnd(-4,4),h);x.stroke()}x.fillStyle='rgba(0,0,0,.5)';x.fillRect(p*pw,0,2,h)}});t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep[0],rep[1]);return t}
function carpetTex(){const t=canv(256,1024,(x,w,h)=>{x.fillStyle='#5a0b20';x.fillRect(0,0,w,h);x.fillStyle='#7a1028';x.fillRect(22,0,w-44,h);x.strokeStyle='#d9b26a';x.lineWidth=5;x.strokeRect(16,-10,w-32,h+20);x.lineWidth=2;x.strokeRect(30,-10,w-60,h+20);for(let y=40;y<h;y+=120){x.save();x.translate(w/2,y);x.rotate(Math.PI/4);x.strokeStyle='rgba(217,178,106,.55)';x.lineWidth=2;x.strokeRect(-22,-22,44,44);x.restore()}});t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1,4);return t}
function bannerTex(c1,c2,sym){return canv(256,640,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,c1);g.addColorStop(1,shade(c1,-.35));x.fillStyle=g;x.beginPath();x.moveTo(0,0);x.lineTo(w,0);x.lineTo(w,h);x.lineTo(w/2,h-80);x.lineTo(0,h);x.closePath();x.fill();x.strokeStyle=c2;x.lineWidth=8;x.beginPath();x.moveTo(14,0);x.lineTo(14,h-30);x.lineTo(w/2,h-100);x.lineTo(w-14,h-30);x.lineTo(w-14,0);x.stroke();x.fillStyle=c2;x.font='400 120px "Playfair Display",serif';x.textAlign='center';x.textBaseline='middle';x.fillText(sym,w/2,h*.42);x.font='400 26px "Playfair Display",serif';x.fillText('BLOGVARTS',w/2,h*.68)})}
function plaqueTex(a,b){return canv(512,192,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#3a0a16');g.addColorStop(1,'#1a050b');x.fillStyle=g;x.fillRect(0,0,w,h);x.strokeStyle='#e4c07c';x.lineWidth=6;x.strokeRect(8,8,w-16,h-16);x.lineWidth=1.5;x.strokeRect(18,18,w-36,h-36);x.fillStyle='#f6e2b4';x.textAlign='center';x.font='400 54px "Playfair Display",serif';x.fillText(a,w/2,h*.52);x.fillStyle='#e9c88a';x.font='italic 400 28px "Playfair Display",serif';x.fillText(b,w/2,h*.8)})}
function boardTex(title,lines){return canv(1024,640,(x,w,h)=>{x.fillStyle='#1d2a22';x.fillRect(0,0,w,h);for(let k=0;k<900;k++){x.fillStyle=`rgba(255,255,255,${rnd(0,.03)})`;x.fillRect(rnd(0,w),rnd(0,h),rnd(1,30),1)}x.strokeStyle='#6b4a2e';x.lineWidth=26;x.strokeRect(0,0,w,h);x.fillStyle='rgba(245,240,225,.92)';x.font='400 64px "Playfair Display",serif';x.fillText(title,60,120);x.font='italic 400 34px "Playfair Display",serif';x.fillStyle='rgba(240,215,160,.9)';x.fillText(lines[0]||'',60,175);x.font='300 32px "IBM Plex Sans",sans-serif';x.fillStyle='rgba(245,240,225,.85)';(lines.slice(1)).forEach((l,i)=>x.fillText('·  '+l,70,260+i*58))})}
function windowTex(){return canv(256,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1a2550');g.addColorStop(1,'#3a1a40');x.fillStyle=g;x.fillRect(0,0,w,h);for(let k=0;k<70;k++){x.fillStyle=`rgba(255,255,240,${rnd(.4,1)})`;x.beginPath();x.arc(rnd(0,w),rnd(0,h*.7),rnd(.6,2),0,7);x.fill()}x.fillStyle='rgba(255,248,225,.95)';x.beginPath();x.arc(w*.68,h*.22,26,0,7);x.fill();x.strokeStyle='#120608';x.lineWidth=12;x.beginPath();x.moveTo(w/2,0);x.lineTo(w/2,h);x.moveTo(0,h*.45);x.lineTo(w,h*.45);x.stroke();x.lineWidth=18;x.strokeRect(0,0,w,h)})}
function roseTex(){return canv(512,512,(x,w,h)=>{x.fillStyle='#120408';x.fillRect(0,0,w,h);const cx=w/2,cy=h/2;const cols=['#8c1430','#b3173f','#e4c07c','#2a3a8a','#5a0b20'];for(let r=230;r>20;r-=26){for(let a=0;a<24;a++){x.fillStyle=cols[(a+r/26|0)%cols.length];x.beginPath();x.moveTo(cx,cy);x.arc(cx,cy,r,a/24*Math.PI*2,(a+1)/24*Math.PI*2);x.fill()}}x.strokeStyle='#0a0204';x.lineWidth=6;for(let a=0;a<24;a++){x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(a/24*Math.PI*2)*240,cy+Math.sin(a/24*Math.PI*2)*240);x.stroke()}for(let r=40;r<250;r+=26){x.beginPath();x.arc(cx,cy,r,0,7);x.stroke()}x.fillStyle='#e4c07c';x.beginPath();x.ellipse(cx,cy+6,46,58,0,0,7);x.fill();x.fillStyle='#8c1430';[[0,-14],[-18,10],[18,10],[0,34]].forEach(([a,b])=>{x.beginPath();x.arc(cx+a,cy+b,9,0,7);x.fill()});x.fillRect(cx-1.5,cy-50,3,110)})}
function shade(hex,p){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const f=v=>Math.max(0,Math.min(255,Math.round(p<0?v*(1+p):v+(255-v)*p)));return `rgb(${f(r)},${f(g)},${f(b)})`}

/* ---------- матеріали ---------- */
const M={};
function mats(){
 M.stone=new THREE.MeshStandardMaterial({map:stoneTex('#3a2a2c',[3,2]),roughness:.92,metalness:0});
 M.stoneD=new THREE.MeshStandardMaterial({color:0x2a1c1e,roughness:.95});
 M.floor=new THREE.MeshStandardMaterial({map:floorTex([6,16]),roughness:.55,metalness:.05});
 M.floorS=new THREE.MeshStandardMaterial({map:floorTex([4,4]),roughness:.55});
 M.wood=new THREE.MeshStandardMaterial({map:woodTex('#4a2a18',[1,1]),roughness:.7});
 M.woodD=new THREE.MeshStandardMaterial({map:woodTex('#2a160c',[1,1]),roughness:.75});
 M.gold=new THREE.MeshStandardMaterial({color:0xd9b26a,metalness:1,roughness:.28,emissive:0x2a1a04});
 M.wine=new THREE.MeshStandardMaterial({color:0x7a1028,roughness:.8});
 M.wineD=new THREE.MeshStandardMaterial({color:0x3a0614,roughness:.9});
 M.ivory=new THREE.MeshStandardMaterial({color:0xf3e6d0,roughness:.6});
 M.paper=new THREE.MeshStandardMaterial({color:0xf5ecd8,roughness:.9,emissive:0x2a2010});
 M.carpet=new THREE.MeshStandardMaterial({map:carpetTex(),roughness:1});
 M.flame=new THREE.MeshBasicMaterial({color:0xffc870,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false});
 M.glass=new THREE.MeshBasicMaterial({map:windowTex()});
 M.rose=new THREE.MeshBasicMaterial({map:roseTex()});
 M.glow=new THREE.MeshStandardMaterial({color:0xffe2a8,emissive:0xffc870,emissiveIntensity:2.2,roughness:.3});
}

/* ---------- будівельні блоки ---------- */
const B=(w,h,d,m,x,y,z,g)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);(g||scene).add(o);return o};
const C=(rt,rb,h,m,x,y,z,g,seg)=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg||14),m);o.position.set(x,y,z);(g||scene).add(o);return o};
const FL=[];// полум'я
function candle(g,x,y,z,s=1,light=false){C(.05*s,.06*s,.4*s,M.ivory,x,y,z,g,8);const f=new THREE.Mesh(new THREE.SphereGeometry(.05*s,8,8),M.flame);f.scale.set(1,2,1);f.position.set(x,y+.26*s,z);g.add(f);FL.push({m:f,ph:Math.random()*6,s});if(light){const L=new THREE.PointLight(0xffb060,1.6,7,1.6);L.position.set(x,y+.5*s,z);g.add(L);FL.push({l:L,ph:Math.random()*6,base:1.6})}return f}
function room(o){const g=new THREE.Group();g.position.set(o.x,0,0);scene.add(g);const {w,d,h}=o;[[-w/4,-d/4],[w/4,-d/4],[-w/4,d/4],[w/4,d/4]].forEach(([a,b])=>{const L=new THREE.PointLight(0xffc088,2.2,w*1.1,1.3);L.position.set(a,h-1,b);g.add(L)});
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(w,d),o.floor||M.floorS);fl.rotation.x=-Math.PI/2;g.add(fl);
 const ce=new THREE.Mesh(new THREE.PlaneGeometry(w,d),M.woodD);ce.rotation.x=Math.PI/2;ce.position.y=h;g.add(ce);
 const sm=o.wall||M.stone;
 [[w,h,.4,0,h/2,-d/2-.2],[w,h,.4,0,h/2,d/2+.2],[.4,h,d,-w/2-.2,h/2,0],[.4,h,d,w/2+.2,h/2,0]].forEach(a=>B(a[0],a[1],a[2],sm,a[3],a[4],a[5],g));
 for(let i=-1;i<=1;i+=2){B(w,.3,.3,M.woodD,0,h-.15,i*(d/2-.15),g);}
 for(let k=-(w/2)+1.5;k<w/2;k+=3)B(.25,.25,d,M.woodD,k,h-.12,0,g);
 return g}
function doorMesh(g,x,z,rotY,title,sub){const d=new THREE.Group();d.position.set(x,0,z);d.rotation.y=rotY;g.add(d);
 const arch=new THREE.Mesh(new THREE.TorusGeometry(1.05,.12,10,24,Math.PI),M.gold);arch.position.y=2.6;d.add(arch);
 B(.24,2.6,.24,M.gold,-1.05,1.3,0,d);B(.24,2.6,.24,M.gold,1.05,1.3,0,d);
 const pan=B(1.9,2.6,.12,M.wood,0,1.3,-.02,d);const top=new THREE.Mesh(new THREE.CircleGeometry(.95,24,0,Math.PI),M.wood);top.position.set(0,2.6,.05);d.add(top);
 for(let i=-1;i<=1;i++)B(.04,2.5,.13,M.woodD,i*.48,1.3,0,d);
 B(1.9,.08,.14,M.gold,0,.7,0,d);B(1.9,.08,.14,M.gold,0,2,0,d);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(.09,.02,8,16),M.gold);ring.position.set(.55,1.25,.12);d.add(ring);
 const p=new THREE.Mesh(new THREE.PlaneGeometry(1.7,.64),new THREE.MeshBasicMaterial({map:plaqueTex(title,sub||'')}));p.position.set(0,3.95,.1);d.add(p);
 const glow=new THREE.PointLight(0xffc070,.0,4,2);glow.position.set(0,2,1);d.add(glow);
 candle(d,-1.45,1.6,.25,1.1,false);candle(d,1.45,1.6,.25,1.1,false);
 B(.3,.06,.3,M.gold,-1.45,1.55,.25,d);B(.3,.06,.3,M.gold,1.45,1.55,.25,d);
 d.userData.glow=glow;return d}
function windowM(g,x,y,z,rotY,w=1.6,h=3.4){const o=new THREE.Group();o.position.set(x,y,z);o.rotation.y=rotY;g.add(o);const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),M.glass);o.add(p);const a=new THREE.Mesh(new THREE.CircleGeometry(w/2,20,0,Math.PI),M.glass);a.position.y=h/2;o.add(a);const fr=new THREE.Mesh(new THREE.TorusGeometry(w/2,.07,8,20,Math.PI),M.stoneD);fr.position.set(0,h/2,.02);o.add(fr);B(.12,h,.1,M.stoneD,-w/2,0,.02,o);B(.12,h,.1,M.stoneD,w/2,0,.02,o);B(w+.3,.18,.3,M.stoneD,0,-h/2-.05,.1,o);const L=new THREE.SpotLight(0x8aa0ff,6,14,.6,.6,1.2);L.position.set(0,0,.5);const tg=new THREE.Object3D();tg.position.set(0,-4,5);o.add(tg);L.target=tg;o.add(L);return o}
function bookshelf(g,x,z,rotY,w=3,h=3.2){const o=new THREE.Group();o.position.set(x,0,z);o.rotation.y=rotY;g.add(o);B(w,h,.5,M.woodD,0,h/2,0,o);const rows=Math.floor(h/.6);const cols=[0x7a1028,0x1f3a7a,0x1f5c3e,0xc7a46a,0x5a2a18,0x3a0614,0xe9d8b8];const geo=new THREE.BoxGeometry(1,1,1);const cnt=rows*Math.floor(w/.09);const im=new THREE.InstancedMesh(geo,new THREE.MeshStandardMaterial({roughness:.8}),cnt);let k=0;const mtx=new THREE.Matrix4(),col=new THREE.Color();for(let r=0;r<rows;r++){B(w,.05,.48,M.wood,0,.25+r*.6,.03,o);let px=-w/2+.08;while(px<w/2-.1&&k<cnt){const bw=rnd(.05,.09),bh=rnd(.36,.52);mtx.compose(new THREE.Vector3(px+bw/2,.28+r*.6+bh/2,.12),new THREE.Quaternion().setFromEuler(new THREE.Euler(0,0,Math.random()<.08?.25:0)),new THREE.Vector3(bw,bh,.32));im.setMatrixAt(k,mtx);im.setColorAt(k,col.setHex(cols[(Math.random()*cols.length)|0]));k++;px+=bw+.005}}im.count=k;o.add(im);return o}
function table(g,x,z,w=1.6,d=.8){B(w,.08,d,M.wood,x,.78,z,g);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>B(.07,.76,.07,M.woodD,x+a*(w/2-.08),.38,z+b*(d/2-.08),g))}
function chair(g,x,z,r=0){const o=new THREE.Group();o.position.set(x,0,z);o.rotation.y=r;g.add(o);B(.45,.06,.45,M.wine,0,.46,0,o);B(.45,.6,.06,M.woodD,0,.78,-.2,o);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>B(.05,.46,.05,M.woodD,a*.19,.23,b*.19,o))}
function book(g,x,y,z,open,col=0x7a1028){const o=new THREE.Group();o.position.set(x,y,z);g.add(o);if(open){const L=new THREE.Mesh(new THREE.BoxGeometry(.32,.03,.44),M.paper);L.position.x=-.17;L.rotation.z=.08;o.add(L);const Rr=L.clone();Rr.position.x=.17;Rr.rotation.z=-.08;o.add(Rr);B(.7,.02,.48,new THREE.MeshStandardMaterial({color:col}),0,-.025,0,o)}else{B(.34,.08,.46,new THREE.MeshStandardMaterial({color:col,roughness:.6}),0,0,0,o);B(.32,.06,.44,M.paper,.01,0,0,o)}return o}

/* ---------- артефакти ---------- */
const ARTM=[];
function artifact(g,id,x,y,z){if(ST.arts.includes(id))return;const o=new THREE.Group();o.position.set(x,y,z);g.add(o);let m;
 const em=new THREE.MeshStandardMaterial({color:0xffe6b0,emissive:0xffb050,emissiveIntensity:1.6,metalness:.6,roughness:.25});
 if(id==='stone')m=new THREE.Mesh(new THREE.OctahedronGeometry(.18,0),new THREE.MeshStandardMaterial({color:0xff4a6a,emissive:0xb3173f,emissiveIntensity:2,roughness:.1,metalness:.3}));
 else if(id==='key'){m=new THREE.Group();const r=new THREE.Mesh(new THREE.TorusGeometry(.08,.025,8,16),em);r.position.y=.12;m.add(r);const s=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,.3,8),em);s.position.y=-.06;m.add(s);B(.08,.03,.03,em,.04,-.18,0,m)}
 else if(id==='orb')m=new THREE.Mesh(new THREE.SphereGeometry(.17,24,24),new THREE.MeshStandardMaterial({color:0xc8b8ff,emissive:0x6a4aff,emissiveIntensity:1.6,roughness:.05,metalness:.1,transparent:true,opacity:.9}));
 else if(id==='cup'){const pts=[];for(let i=0;i<10;i++)pts.push(new THREE.Vector2(i<3?.06+i*.02:i<5?.03:.05+(i-5)*.03,i*.04));m=new THREE.Mesh(new THREE.LatheGeometry(pts,20),em)}
 else if(id==='scroll'){m=new THREE.Group();const c=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.34,16),M.paper);c.rotation.z=Math.PI/2;m.add(c);[-1,1].forEach(s=>{const k=new THREE.Mesh(new THREE.SphereGeometry(.04,8,8),em);k.position.x=s*.19;m.add(k)});const rb=new THREE.Mesh(new THREE.TorusGeometry(.065,.01,6,16),M.wine);rb.rotation.y=Math.PI/2;m.add(rb)}
 else if(id==='quill'){m=new THREE.Group();const f=new THREE.Mesh(new THREE.ConeGeometry(.07,.5,10),new THREE.MeshStandardMaterial({color:0xfff6e8,emissive:0xffd8a0,emissiveIntensity:1.2}));f.scale.z=.25;m.add(f);m.rotation.z=.5}
 else {m=new THREE.Group();const c=new THREE.Mesh(new THREE.CircleGeometry(.12,24),em);m.add(c);for(let i=0;i<12;i++){const r=new THREE.Mesh(new THREE.ConeGeometry(.025,.1,6),em);const a=i/12*Math.PI*2;r.position.set(Math.cos(a)*.16,Math.sin(a)*.16,0);r.rotation.z=a-Math.PI/2;m.add(r)}}
 o.add(m);const halo=new THREE.Mesh(new THREE.SphereGeometry(.32,16,16),new THREE.MeshBasicMaterial({color:0xffd08a,transparent:true,opacity:.12,blending:THREE.AdditiveBlending,depthWrite:false}));o.add(halo);
 const L=new THREE.PointLight(0xffc070,1.2,3,2);o.add(L);
 const it={g:o,name:'Артефакт',label:'Взяти артефакт',r:2.2,obj:o,act:()=>collect(id,it)};ARTM.push({o,y,ph:Math.random()*6});INTER.push(it);return it}
function collect(id,it){if(ST.arts.includes(id))return;ST.arts.push(id);save();S.pick();const v=it.g.getWorldPosition(new THREE.Vector3()).project(cam);const x=(v.x+1)/2*innerWidth,y=(1-v.y)/2*innerHeight;window.Magic&&Magic.burst(x,y,46,true);it.g.parent.remove(it.g);INTER.splice(INTER.indexOf(it),1);const a=ARTS.find(q=>q[0]===id);toast(a[1],'Артефакт '+ST.arts.length+' з '+ARTS.length);hudArts();if(ST.arts.length===ARTS.length)setTimeout(()=>toast('Усі артефакти зібрано!','Ти справжній майстер BLOGVARTS'),2800)}

/* ---------- світ ---------- */
const INTER=[];const ROOMS={};
function hall(){const g=new THREE.Group();scene.add(g);const W=16,D=46,H=12,z0=4;
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(W,D),M.floor);fl.rotation.x=-Math.PI/2;fl.position.z=z0-D/2;g.add(fl);
 const cp=new THREE.Mesh(new THREE.PlaneGeometry(3.2,D-6),M.carpet);cp.rotation.x=-Math.PI/2;cp.position.set(0,.01,z0-D/2+1);g.add(cp);
 B(.5,H,D,M.stone,-W/2-.25,H/2,z0-D/2,g);B(.5,H,D,M.stone,W/2+.25,H/2,z0-D/2,g);B(W,H,.5,M.stone,0,H/2,z0+.25,g);B(W,H,.5,M.stone,0,H/2,z0-D-.25,g);
 const vault=new THREE.Mesh(new THREE.CylinderGeometry(W/2,W/2,D,24,1,true,Math.PI/2,Math.PI),new THREE.MeshStandardMaterial({color:0x1c0a0e,roughness:.95,side:THREE.BackSide}));vault.rotation.x=Math.PI/2;vault.rotation.z=Math.PI/2;vault.position.set(0,H-1,z0-D/2);g.add(vault);
 for(let z=z0-3;z>z0-D;z-=6){[-1,1].forEach(s=>{C(.45,.55,H-1,M.stoneD,s*(W/2-.5),(H-1)/2,z,g,12);C(.6,.6,.4,M.gold,s*(W/2-.5),.2,z,g,12);C(.6,.55,.3,M.gold,s*(W/2-.5),H-1.2,z,g,12)});const rib=new THREE.Mesh(new THREE.TorusGeometry(W/2-.5,.18,8,32,Math.PI),M.stoneD);rib.position.set(0,H-1.4,z);g.add(rib)}
 // вікна
 for(let z=z0-6;z>z0-D+4;z-=6){if(Math.abs(z-(z0-12))<.5||Math.abs(z-(z0-24))<.5||Math.abs(z-(z0-36))<.5){windowM(g,-W/2+.02,7.2,z,Math.PI/2);windowM(g,W/2-.02,7.2,z,-Math.PI/2)}}
 // троянда-вітраж
 const rose=new THREE.Mesh(new THREE.CircleGeometry(2.6,48),M.rose);rose.position.set(0,8.2,z0-D+.02);g.add(rose);const rr=new THREE.Mesh(new THREE.TorusGeometry(2.6,.16,10,48),M.gold);rr.position.copy(rose.position);g.add(rr);
 const rl=new THREE.PointLight(0xff6a8a,4,16,1.5);rl.position.set(0,7,z0-D+2);g.add(rl);
 // помост і кафедра з книгою
 B(8,.4,4,M.woodD,0,.2,z0-D+3,g);B(8.3,.1,4.3,M.gold,0,.42,z0-D+3,g);
 B(.9,1.2,.6,M.wood,0,1,z0-D+3.6,g);const bk=book(g,0,1.68,z0-D+3.6,true,0x8c1430);bk.rotation.x=-.4;
 const bl=new THREE.PointLight(0xffd8a0,2.2,4,2);bl.position.set(0,2.4,z0-D+4.2);g.add(bl);
 INTER.push({g:bk,name:'Розклад семестру',label:'Відкрити розклад',r:3.2,act:showSchedule,hall:1});
 // прапори
 const BAN=[['#7a1028','#e4c07c','✦'],['#1f3a7a','#c7a46a','☾'],['#1f5c3e','#c9ced3','♛'],['#c59a2a','#2a2522','❦']];
 let bi=0;for(let z=z0-6;z>z0-D+4;z-=6){[-1,1].forEach(s=>{const b=BAN[bi++%4];const p=new THREE.Mesh(new THREE.PlaneGeometry(1.4,3.5),new THREE.MeshStandardMaterial({map:bannerTex(b[0],b[1],b[2]),transparent:true,side:THREE.DoubleSide,roughness:.9}));p.position.set(s*(W/2-1.05),7.5,z+3);p.rotation.y=s>0?-Math.PI/2:Math.PI/2;g.add(p);BAN_M.push({m:p,ph:Math.random()*6})})}
 // свічки, що ширяють
 const cnt=MOBILE?70:130,cg=new THREE.CylinderGeometry(.04,.05,.36,6),im=new THREE.InstancedMesh(cg,M.ivory,cnt),fm=new THREE.InstancedMesh(new THREE.SphereGeometry(.05,6,6),M.flame,cnt);const mt=new THREE.Matrix4();FLOAT.length=0;
 for(let i=0;i<cnt;i++){const p={x:rnd(-W/2+1.5,W/2-1.5),y:rnd(5,9.5),z:rnd(z0-D+5,z0-2),ph:Math.random()*6};FLOAT.push(p)}g.add(im);g.add(fm);FLOATM.im=im;FLOATM.fm=fm;
 [[-4,6.5,z0-8],[4,6.5,z0-20],[-4,6.5,z0-32],[4,6.8,z0-40]].forEach(([x,y,z])=>{const L=new THREE.PointLight(0xffb060,3,14,1.6);L.position.set(x,y,z);g.add(L);FL.push({l:L,ph:Math.random()*6,base:3})});
 // світильники біля килима
 for(let z=z0-4;z>z0-D+6;z-=8){[-1,1].forEach(s=>{const x=s*2.6;C(.05,.08,1.6,M.gold,x,.8,z,g,8);C(.22,.08,.1,M.gold,x,1.62,z,g,10);candle(g,x,1.7,z,1.2,false)})}
 // двері
 const doors=[];MODS.forEach((m,i)=>{const left=i<3,z=z0-8-12*(i%3);const d=doorMesh(g,left?-W/2+.08:W/2-.08,z,left?Math.PI/2:-Math.PI/2,'Клас '+m[0],m[1]);doors.push({d,to:'m'+i,z,x:left?-W/2+1.2:W/2-1.2})});
 const dd=doorMesh(g,-4.2,z0-.05,Math.PI,'Твоя кімната','спальня і підручники');doors.push({d:dd,to:'dorm',x:-4.2,z:z0-1.2});
 const dl=doorMesh(g,-5.6,z0-D+.08,0,'Бібліотека','матеріали і посібники');doors.push({d:dl,to:'lib',x:-5.6,z:z0-D+1.3});
 const dc=doorMesh(g,5.6,z0-D+.08,0,'Вітальня','спільнота біля каміна');doors.push({d:dc,to:'common',x:5.6,z:z0-D+1.3});
 doors.forEach(o=>INTER.push({g:o.d,name:o.d.children.find(c=>c.geometry&&c.geometry.type==='PlaneGeometry')?'':'',label:'Увійти: '+(o.to==='dorm'?'Твоя кімната':o.to==='lib'?'Бібліотека':o.to==='common'?'Вітальня':'Клас '+MODS[+o.to.slice(1)][0]),r:3.2,door:o,hall:1,act:()=>go(o.to)}));
 ROOMS.hall={g,bounds:[-W/2+.8,W/2-.8,z0-D+1,z0-.8],spawn:[0,1.65,z0-2,0],name:'Велика зала',kick:'BLOGVARTS',sub:'Обери двері, щоб почати урок'};
 // ARTS 'sun' перенесено у вітальню, тут — ні
 return g}
const BAN_M=[],FLOAT=[],FLOATM={};
function classroom(i){const m=MODS[i],x=60+i*40,g=room({x,w:12,d:14,h:6.5});const z0=0;
 const bd=new THREE.Mesh(new THREE.PlaneGeometry(6.4,3.6),new THREE.MeshStandardMaterial({map:boardTex('Клас '+m[0]+' · '+m[1],[m[2],'Уроки модуля біля книги на кафедрі','Домашнє завдання в зошиті','Питання — у Деканат']),roughness:.9}));bd.position.set(0,3,-6.95);g.add(bd);
 B(6.8,.12,.25,M.woodD,0,1.15,-6.85,g);
 B(2.6,1,1,M.wood,0,.5,-4.6,g);B(2.7,.06,1.1,M.gold,0,1.02,-4.6,g);const bk=book(g,0,1.1,-4.6,true,[0x8c1430,0x1f3a7a,0x1f5c3e,0xc59a2a,0x5a2a18,0x3a0614][i]);
 const bl=new THREE.PointLight(0xffd8a0,2.4,4,2);bl.position.set(0,1.9,-4.2);g.add(bl);
 INTER.push({g:bk,name:'Уроки модуля',label:'Відкрити уроки',r:3,room:'m'+i,act:()=>showLessons(i)});
 for(let r=0;r<3;r++)for(let c=-1;c<=1;c+=2){table(g,c*2.4,-1.4+r*2.2,1.8,.7);chair(g,c*2.4-.4,-.8+r*2.2,Math.PI);chair(g,c*2.4+.4,-.8+r*2.2,Math.PI);book(g,c*2.4-.3,.85,-1.4+r*2.2,false,0x7a1028)}
 bookshelf(g,-5.7,-1,Math.PI/2,4,3.4);bookshelf(g,5.7,-1,-Math.PI/2,4,3.4);
 windowM(g,-5.98,3.4,4,Math.PI/2,1.4,2.6);windowM(g,5.98,3.4,4,-Math.PI/2,1.4,2.6);
 [[-4.5,-6.6],[4.5,-6.6],[-5.5,5],[5.5,5]].forEach(([a,b])=>{C(.05,.08,1.7,M.gold,a,.85,b,g,8);candle(g,a,1.75,b,1.3,true)});
 // постамент з емблемою
 C(.35,.45,1.1,M.stoneD,3.8,.55,-5.2,g,12);C(.42,.42,.08,M.gold,3.8,1.12,-5.2,g,12);
 const door=doorMesh(g,0,6.92,Math.PI,'Велика зала','повернутися');INTER.push({g:door,name:'',label:'Вийти у Велику залу',r:3,room:'m'+i,act:()=>go('hall',{from:'m'+i})});
 const ids=['stone','key','orb','cup',null,'quill'];if(ids[i])artifact(g,ids[i],3.8,1.5,-5.2);
 ROOMS['m'+i]={g,bounds:[x-5.3,x+5.3,-6,6.2],spawn:[x,1.65,5.6,0],name:m[1],kick:'Клас '+m[0],sub:m[2]};g.visible=false}
function dorm(){const x=-60,g=room({x,w:9,d:9,h:5,floor:new THREE.MeshStandardMaterial({map:woodTex('#5a3420',[3,3]),roughness:.7})});
 const rug=new THREE.Mesh(new THREE.CircleGeometry(2,40),new THREE.MeshStandardMaterial({color:0x7a1028,roughness:1}));rug.rotation.x=-Math.PI/2;rug.position.y=.01;g.add(rug);const rug2=new THREE.Mesh(new THREE.RingGeometry(1.75,1.85,40),M.gold);rug2.rotation.x=-Math.PI/2;rug2.position.y=.02;g.add(rug2);
 // ліжко з балдахіном
 B(2.2,.5,3,M.woodD,-2.6,.25,-2.4,g);B(2,.3,2.8,M.ivory,-2.6,.6,-2.4,g);B(2.05,.12,2,M.wine,-2.6,.78,-2,g);B(1.5,.2,.5,M.ivory,-2.6,.85,-3.4,g);
 [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>C(.06,.06,3,M.gold,-2.6+a*1.05,1.5,-2.4+b*1.45,g,8));B(2.3,.1,3.1,M.wineD,-2.6,3,-2.4,g);
 const cur=new THREE.MeshStandardMaterial({color:0x6a0d22,roughness:.95,side:THREE.DoubleSide});[-1,1].forEach(s=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(.9,2.8),cur);p.position.set(-2.6+s*1.1,1.6,-1);p.rotation.y=Math.PI/2;g.add(p)});
 // стіл і підручники
 table(g,2.6,-3.6,2,.9);chair(g,2.6,-2.8,Math.PI);const st=new THREE.Group();g.add(st);for(let k=0;k<5;k++){const b=book(st,2.1,.86+k*.085,-3.7,false,[0x8c1430,0x1f3a7a,0xc59a2a,0x1f5c3e,0x3a0614][k]);b.rotation.y=rnd(-.2,.2)}
 candle(g,3.3,.82,-3.8,1,true);
 INTER.push({g:st,name:'Мої підручники',label:'Відкрити підручники',r:2.6,room:'dorm',act:showBooks});
 // скриня
 const ch=new THREE.Group();ch.position.set(-.2,0,-3.8);g.add(ch);B(1.3,.6,.8,M.wood,0,.3,0,ch);B(1.32,.08,.82,M.gold,0,.6,0,ch);const lid=new THREE.Mesh(new THREE.CylinderGeometry(.4,.4,1.3,16,1,false,0,Math.PI),M.wood);lid.rotation.z=Math.PI/2;lid.position.y=.6;ch.add(lid);B(.14,.18,.04,M.gold,0,.55,.41,ch);
 INTER.push({g:ch,name:'Скриня артефактів',label:'Відкрити скриню',r:2.4,room:'dorm',act:showArts});
 // портрет персонажа
 const pf=new THREE.Group();pf.position.set(3.2,2.3,-4.46);g.add(pf);B(1.3,1.6,.08,M.gold,0,0,0,pf);const pic=new THREE.Mesh(new THREE.PlaneGeometry(1.1,1.4),new THREE.MeshBasicMaterial({map:avatarTex()}));pic.position.z=.05;pf.add(pic);
 INTER.push({g:pf,name:'Мій персонаж',label:'Змінити персонажа',r:2.6,room:'dorm',act:()=>{location.href='../app/#hero'}});
 windowM(g,-4.48,2.4,1.5,Math.PI/2,1.3,2.2);
 const L=new THREE.PointLight(0xffb070,2.2,9,1.4);L.position.set(0,3.6,0);g.add(L);
 const door=doorMesh(g,0,4.42,Math.PI,'Велика зала','повернутися');INTER.push({g:door,name:'',label:'Вийти у Велику залу',r:3,room:'dorm',act:()=>go('hall',{from:'dorm'})});
 ROOMS.dorm={g,bounds:[x-3.9,x+3.9,-3.9,3.8],spawn:[x,1.65,3.2,0],name:'Твоя кімната',kick:'Спальня',sub:'Підручники, скриня і твій персонаж'};g.visible=false}
function library(){const x=-100,g=room({x,w:14,d:18,h:9});
 for(let i=-1;i<=1;i++){bookshelf(g,-6.7,i*4.5,Math.PI/2,4,7);bookshelf(g,6.7,i*4.5,-Math.PI/2,4,7)}
 bookshelf(g,-3.2,-8.7,0,5,7);bookshelf(g,3.2,-8.7,0,5,7);
 for(let r=-1;r<=1;r+=2){bookshelf(g,-2.5,r*3,0,3,3);bookshelf(g,2.5,r*3,Math.PI,3,3)}
 table(g,0,0,3,1.4);[[-1,0],[1,0]].forEach(([a])=>chair(g,a*1,1,Math.PI));
 const bk=book(g,-.4,.84,0,true,0x1f5c3e);INTER.push({g:bk,name:'Матеріали',label:'Відкрити матеріали',r:2.6,room:'lib',act:showLib});
 const lamp=new THREE.Group();lamp.position.set(.8,.82,0);g.add(lamp);C(.03,.08,.5,M.gold,0,.25,0,lamp,8);const sh=new THREE.Mesh(new THREE.ConeGeometry(.22,.22,16,1,true),new THREE.MeshStandardMaterial({color:0x1f5c3e,side:THREE.DoubleSide}));sh.position.y=.55;lamp.add(sh);const ll=new THREE.PointLight(0xffd090,3,6,1.6);ll.position.set(0,.45,0);lamp.add(ll);
 for(let k=0;k<9;k++){const b=book(g,0,0,0,k%3===0,[0x8c1430,0x1f3a7a,0xc59a2a,0x1f5c3e][k%4]);FLYB.push({b,r:rnd(2,4.5),h:rnd(3.5,6.5),ph:k/9*Math.PI*2,sp:rnd(.15,.3),cx:x})}
 artifact(g,'scroll',2.2,2.1,-8.3);
 [[-5,-8],[5,-8],[-5,8],[5,8]].forEach(([a,b])=>{C(.05,.08,1.8,M.gold,a,.9,b,g,8);candle(g,a,1.85,b,1.3,true)});
 const door=doorMesh(g,0,8.92,Math.PI,'Велика зала','повернутися');INTER.push({g:door,name:'',label:'Вийти у Велику залу',r:3,room:'lib',act:()=>go('hall',{from:'lib'})});
 ROOMS.lib={g,bounds:[x-5.8,x+5.8,-7.8,8.2],spawn:[x,1.65,7.4,0],name:'Бібліотека',kick:'Знання',sub:'Посібники, зошити і підручник заклинань'};g.visible=false}
const FLYB=[];let FIRE=null;
function common(){const x=-140,g=room({x,w:12,d:12,h:6,floor:new THREE.MeshStandardMaterial({map:woodTex('#4a2a18',[4,4]),roughness:.7})});
 const rug=new THREE.Mesh(new THREE.PlaneGeometry(5,3.4),new THREE.MeshStandardMaterial({map:carpetTex(),roughness:1}));rug.rotation.x=-Math.PI/2;rug.rotation.z=Math.PI/2;rug.position.set(0,.01,-1.5);g.add(rug);
 // камін
 const fp=new THREE.Group();fp.position.set(0,0,-5.6);g.add(fp);B(3.6,3.2,.9,M.stoneD,0,1.6,0,fp);B(2.2,1.6,.6,new THREE.MeshBasicMaterial({color:0x0a0202}),0,.9,.2,fp);B(4,.25,1.1,M.gold,0,3.25,.05,fp);B(3.8,.15,1.05,M.woodD,0,1.85,.15,fp);
 const fire=new THREE.Group();fire.position.set(0,.3,.3);fp.add(fire);const fl=[];for(let k=0;k<22;k++){const f=new THREE.Mesh(new THREE.ConeGeometry(rnd(.08,.18),rnd(.3,.8),8),new THREE.MeshBasicMaterial({color:k%3?0xff7a20:0xffd070,transparent:true,opacity:.75,blending:THREE.AdditiveBlending,depthWrite:false}));f.position.set(rnd(-.6,.6),.2,rnd(-.15,.15));fire.add(f);fl.push({f,ph:Math.random()*6,s:rnd(.8,1.4)})}
 const FL1=new THREE.PointLight(0xff8030,5,12,1.4);FL1.position.set(0,1.2,1.2);fp.add(FL1);FIRE={fl,L:FL1};
 INTER.push({g:fp,name:'Камін спільноти',label:'Відкрити спільноту',r:3.2,room:'common',act:showCommunity});
 // дивани
 const sofa=(sx,sz,r)=>{const o=new THREE.Group();o.position.set(sx,0,sz);o.rotation.y=r;g.add(o);B(2.6,.45,1,M.wine,0,.3,0,o);B(2.6,.8,.25,M.wine,0,.8,-.4,o);B(.25,.6,1,M.wine,-1.3,.6,0,o);B(.25,.6,1,M.wine,1.3,.6,0,o);B(2.4,.12,.8,new THREE.MeshStandardMaterial({color:0x8c1430,roughness:.9}),0,.58,.05,o)};
 sofa(-3,-1.5,Math.PI/2);sofa(3,-1.5,-Math.PI/2);sofa(0,1.5,Math.PI);
 table(g,0,-1.5,1.4,.8);candle(g,0,.84,-1.5,1,false);
 // дошка оголошень
 const nb=new THREE.Group();nb.position.set(5.92,2,2.5);nb.rotation.y=-Math.PI/2;g.add(nb);B(2.2,1.5,.08,M.wood,0,0,0,nb);for(let k=0;k<5;k++){const n=new THREE.Mesh(new THREE.PlaneGeometry(.5,.6),M.paper);n.position.set(-.7+(k%3)*.7,k<3?.3:-.35,.05);n.rotation.z=rnd(-.1,.1);nb.add(n);const pin=new THREE.Mesh(new THREE.SphereGeometry(.03,8,8),M.wine);pin.position.set(n.position.x,n.position.y+.25,.08);nb.add(pin)}
 INTER.push({g:nb,name:'Дошка оголошень',label:'Читати оголошення',r:2.6,room:'common',act:showNotices});
 artifact(g,'sun',-4.6,1.4,-4.6);
 windowM(g,-5.98,3,3,Math.PI/2,1.3,2.4);
 const L=new THREE.PointLight(0xffb070,1.2,10,1.4);L.position.set(0,4.5,1);g.add(L);
 const door=doorMesh(g,0,5.92,Math.PI,'Велика зала','повернутися');INTER.push({g:door,name:'',label:'Вийти у Велику залу',r:3,room:'common',act:()=>go('hall',{from:'common'})});
 ROOMS.common={g,bounds:[x-5.2,x+5.2,-4.6,5.2],spawn:[x,1.65,4.6,0],name:'Вітальня',kick:'Спільнота',sub:'Тепло каміна і твої колеги'};g.visible=false}

function avatarTex(){return canv(256,320,(x,w,h)=>{const g=x.createRadialGradient(w/2,h*.4,10,w/2,h*.4,h*.7);g.addColorStop(0,'#5a0b20');g.addColorStop(1,'#14040a');x.fillStyle=g;x.fillRect(0,0,w,h);try{const raw=localStorage.getItem('mos_ws')||'';const nm=(raw.match(/"name":"([^"]{1,20})"/)||[])[1];x.fillStyle='#e4c07c';x.font='italic 400 26px "Playfair Display",serif';x.textAlign='center';x.fillText(nm||'Твій персонаж',w/2,h-26)}catch(e){}x.fillStyle='#f3e6cc';x.beginPath();x.arc(w/2,h*.38,50,0,7);x.fill();x.fillStyle='#3a2418';x.beginPath();x.arc(w/2,h*.33,54,Math.PI,0);x.fill();x.fillStyle='#1d1418';x.beginPath();x.moveTo(w/2-80,h-40);x.quadraticCurveTo(w/2,h*.52,w/2+80,h-40);x.fill()})}

/* ---------- гравець і керування ---------- */
const P={x:0,z:0,yaw:0,pitch:-.04,room:'hall',vx:0,vz:0,bob:0,stepT:0,locked:true};
const keys={};addEventListener('keydown',e=>{keys[e.code]=1;if(e.code==='KeyE'||e.code==='Enter'){const t=near();if(t)t.act()}});addEventListener('keyup',e=>keys[e.code]=0);
let look=null,joy={x:0,y:0,id:null};
cv.addEventListener('pointerdown',e=>{ac();ambient();look={id:e.pointerId,x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,t:performance.now()};cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{if(!look||look.id!==e.pointerId)return;const dx=e.clientX-look.x,dy=e.clientY-look.y;look.x=e.clientX;look.y=e.clientY;const k=MOBILE?.0055:.0035;P.yaw-=dx*k;P.pitch=Math.max(-1.1,Math.min(1.1,P.pitch-dy*k))});
cv.addEventListener('pointerup',e=>{if(!look)return;const moved=Math.hypot(e.clientX-look.sx,e.clientY-look.sy),dt=performance.now()-look.t;look=null;if(moved<8&&dt<400)tapAt(e.clientX,e.clientY)});
const jy=$('#joy'),jk=jy.querySelector('i');
jy.addEventListener('pointerdown',e=>{ac();ambient();joy.id=e.pointerId;jy.setPointerCapture(e.pointerId);jmove(e)});
jy.addEventListener('pointermove',e=>{if(joy.id===e.pointerId)jmove(e)});
const jend=()=>{joy.id=null;joy.x=joy.y=0;jk.style.transform=''};jy.addEventListener('pointerup',jend);jy.addEventListener('pointercancel',jend);
function jmove(e){const r=jy.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let dx=e.clientX-cx,dy=e.clientY-cy;const m=Math.hypot(dx,dy),mx=r.width/2-14;if(m>mx){dx*=mx/m;dy*=mx/m}joy.x=dx/mx;joy.y=dy/mx;jk.style.transform=`translate(${dx}px,${dy}px)`}
const RC=new THREE.Raycaster();
function tapAt(x,y){RC.setFromCamera(new THREE.Vector2(x/innerWidth*2-1,-(y/innerHeight)*2+1),cam);const cand=INTER.filter(t=>t.g.visible!==false&&inRoom(t));const objs=cand.map(t=>t.g);const hits=RC.intersectObjects(objs,true);if(!hits.length)return;let o=hits[0].object;while(o&&!objs.includes(o))o=o.parent;const t=cand.find(c=>c.g===o);if(!t)return;const wp=t.g.getWorldPosition(new THREE.Vector3());if(Math.hypot(wp.x-P.x,wp.z-P.z)>t.r+4){toast('Підійди ближче','');return}S.tap();t.act()}
const inRoom=t=>t.hall?P.room==='hall':t.room?P.room===t.room:true;
function near(){let best=null,bd=1e9;const fw=new THREE.Vector3(-Math.sin(P.yaw),0,-Math.cos(P.yaw));for(const t of INTER){if(!inRoom(t))continue;const wp=t.g.getWorldPosition(new THREE.Vector3());const dx=wp.x-P.x,dz=wp.z-P.z,d=Math.hypot(dx,dz);if(d>t.r)continue;const dot=(dx*fw.x+dz*fw.z)/(d||1);if(dot<.35&&d>1.2)continue;if(d<bd){bd=d;best=t}}return best}

/* ---------- кімнати і переходи ---------- */
let busy=false;
function go(to,opt){if(busy)return;busy=true;S.door();const f=$('#fade');f.classList.add('on');ov(false);
 setTimeout(()=>{Object.values(ROOMS).forEach(r=>r.g.visible=false);const R0=ROOMS[to];R0.g.visible=true;P.room=to;
  if(to==='hall'&&opt&&opt.from){const d=INTER.find(t=>t.door&&t.door.to===opt.from);if(d){P.x=d.door.x;P.z=d.door.z;P.yaw=d.door.x<-7?-Math.PI/2:d.door.x>7?Math.PI/2:d.door.z>0?0:Math.PI}}
  else{P.x=R0.spawn[0];P.z=R0.spawn[2];P.yaw=R0.spawn[3]}
  P.pitch=-.04;fireSound(to==='common');place(R0);f.classList.remove('on');setTimeout(()=>busy=false,400);ST.room=to;save()},520)}
function place(r){const p=$('#place');$('#pk').textContent=r.kick;$('#pn').textContent=r.name;$('#pi').textContent=r.sub||'';p.classList.add('on');clearTimeout(place.t);place.t=setTimeout(()=>p.classList.remove('on'),3200)}

/* ---------- дані уроків ---------- */
let sb=null,LESS=null,ME=null;
async function data(){if(LESS)return LESS;try{if(window.supabase){sb=sb||supabase.createClient(SB_URL,SB_KEY);const {data:s}=await sb.auth.getSession();ME=s&&s.session&&s.session.user;if(ME){const r=await sb.from('lessons').select('*').in('product',['blogvarts','demo']).order('module').order('ord');if(!r.error){LESS=r.data||[];return LESS}}}}catch(e){}LESS=[];return LESS}
async function signed(v){if(!v)return '';if(v.startsWith('st:')){const r=await sb.storage.from('lessons').createSignedUrl(v.slice(3),3600*3);return r.error?'':r.data.signedUrl}return v}

/* ---------- панелі ---------- */
const esc=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function ov(on,html){const o=$('#ov');if(on){$('#pnl').innerHTML=`<button class="x" data-x>✕</button>`+html;o.classList.add('on');S.open()}else o.classList.remove('on')}
$('#ov').addEventListener('click',e=>{if(e.target.id==='ov'||e.target.closest('[data-x]'))ov(false);const l=e.target.closest('[data-les]');if(l)openLesson(l.dataset.les);const sl=e.target.closest('[data-sl]');if(sl)slide(+sl.dataset.sl)});
function showSchedule(){ov(true,`<span class="k">Семестр BLOGVARTS</span><h2>Шість класів, <em>одна мета</em></h2><p>Заходь у класи по черзі: у кожному уроки, домашнє і артефакт, який варто знайти</p><ul class="ls">${MODS.map((m,i)=>`<li><button data-les="mod:${i}"><i>${m[0]}</i><span><b>${m[1]}</b><small>${m[2]}</small></span></button></li>`).join('')}</ul>`)}
async function showLessons(i){const m=MODS[i];ov(true,`<span class="k">Клас ${m[0]}</span><h2>${m[1]}</h2><p>${m[2]}</p><ul class="ls" id="lsl"><li><button><span><small>Відкриваю книгу…</small></span></button></li></ul>`);S.page();const L=(await data()).filter(l=>+l.module===i+1||+l.module===i);
 const el=$('#lsl');if(!el)return;if(!ME){el.innerHTML=`<li class="lock"><button onclick="location.href='../app/'"><i>🔒</i><span><b>Увійди в застосунок</b><small>Уроки відкриваються після входу в акаунт Marketing AS</small></span></button></li>`;return}
 if(!L.length){el.innerHTML=`<li class="lock"><button><i>✦</i><span><b>Уроки скоро з’являться</b><small>Щойно Алена завантажить їх, вони будуть тут</small></span></button></li>`;return}
 el.innerHTML=L.map((l,k)=>`<li><button data-les="${l.id}"><i>${k+1}</i><span><b>${esc(l.title)}</b><small>${l.video?'Відео':''}${l.video&&l.files?' · ':''}${l.files?'Презентація':''}</small></span></button></li>`).join('')}
async function openLesson(id){if(id.startsWith('mod:'))return showLessons(+id.slice(4));const l=(LESS||[]).find(x=>x.id===id);if(!l)return;
 ov(true,`<span class="k">Урок</span><h2>${esc(l.title)}</h2>${l.body?`<p>${esc(l.body)}</p>`:''}<div id="lv"></div><div id="lsd"></div>`);
 if(l.video){const u=await signed(l.video),yt=u.match(/(?:youtu\.be\/|v=)([\w-]{6,})/),vm=u.match(/vimeo\.com\/(\d+)/);$('#lv').innerHTML=`<div class="vid">${yt?`<iframe src="https://www.youtube.com/embed/${yt[1]}" allowfullscreen allow="autoplay; encrypted-media"></iframe>`:vm?`<iframe src="https://player.vimeo.com/video/${vm[1]}" allowfullscreen></iframe>`:`<video src="${esc(u)}" controls playsinline preload="metadata"></video>`}</div>`}
 if(l.files){const f=l.files.split(/\s*\n\s*/).find(x=>/\.pdf($|\?)/i.test(x)||x.startsWith('st:'));if(f)pdf(await signed(f))}}
let PDF=null,PG=1;
async function pdf(u){const box=$('#lsd');if(!box||!u)return;box.innerHTML=`<div class="sl"><canvas id="pdfc"></canvas></div><div class="slc"><button class="btn gl" data-sl="-1">←</button><span id="pgn">1</span><button class="btn gl" data-sl="1">→</button></div>`;try{const lib=await import('https://cdn.jsdelivr.net/npm/pdfjs-dist@4.6.82/build/pdf.min.mjs');lib.GlobalWorkerOptions.workerSrc='https://cdn.jsdelivr.net/npm/pdfjs-dist@4.6.82/build/pdf.worker.min.mjs';PDF=await lib.getDocument(u).promise;PG=1;render()}catch(e){box.innerHTML=`<a class="btn" href="${esc(u)}" target="_blank" rel="noopener">Відкрити презентацію</a>`}}
async function render(){if(!PDF)return;const p=await PDF.getPage(PG),c=$('#pdfc');if(!c)return;const w=c.parentElement.clientWidth*Math.min(devicePixelRatio,2),v=p.getViewport({scale:1}),sc=w/v.width,vp=p.getViewport({scale:sc});c.width=vp.width;c.height=vp.height;await p.render({canvasContext:c.getContext('2d'),viewport:vp}).promise;$('#pgn').textContent=PG+' / '+PDF.numPages}
function slide(d){if(!PDF)return;PG=Math.max(1,Math.min(PDF.numPages,PG+d));S.page();render()}
function showBooks(){ov(true,`<span class="k">Твоя кімната</span><h2>Мої <em>підручники</em></h2><p>Усі уроки й презентації семестру зібрані тут. Обери клас</p><ul class="ls">${MODS.map((m,i)=>`<li><button data-les="mod:${i}"><i>${m[0]}</i><span><b>${m[1]}</b><small>${m[2]}</small></span></button></li>`).join('')}</ul>`)}
function showArts(){ov(true,`<span class="k">Скриня</span><h2>Мої <em>артефакти</em></h2><p>Знайди всі сім у класах, бібліотеці й вітальні</p><div class="arts">${ARTS.map(a=>{const h=ST.arts.includes(a[0]);return `<div class="art ${h?'':'no'}"><div class="g">${a[3]}</div><b>${h?a[1]:'???'}</b><small>${h?a[2]:'Ще не знайдено'}</small></div>`}).join('')}</div>`)}
function showLib(){ov(true,`<span class="k">Бібліотека</span><h2>Посібники <em>і зошити</em></h2><ul class="ls"><li><button onclick="open('https://scenariinamillion.netlify.app','_blank')"><i>✦</i><span><b>Підручник заклинань</b><small>Посібник зі сценаріїв рілс</small></span></button></li><li><button onclick="open('https://aleneasolovejko.github.io/masterclass/stattya/','_blank')"><i>✦</i><span><b>Стаття про формати рілс</b><small>Які формати приносять гроші</small></span></button></li><li><button data-les="mod:0"><i>✦</i><span><b>Зошити до уроків</b><small>Лежать у кожному класі разом з уроками</small></span></button></li></ul>`)}
function showCommunity(){ov(true,`<span class="k">Вітальня</span><h2>Біля <em>каміна</em></h2><p>Тут збираються всі учні: питання, кейси, підтримка. Відкрий спільноту в застосунку</p><button class="btn" onclick="location.href='../app/#club'">Відкрити спільноту</button>`)}
function showNotices(){ov(true,`<span class="k">Дошка оголошень</span><h2>Новини <em>замку</em></h2><ul class="ls"><li><button><i>✦</i><span><b>Демо-навчання стартує в січні</b><small>Живі дзвінки з Аленою</small></span></button></li><li><button><i>✦</i><span><b>Знайди всі 7 артефактів</b><small>Хто збере першим, отримає подарунок</small></span></button></li><li><button onclick="location.href='../app/#club'"><i>✦</i><span><b>Питання до колег</b><small>У спільноті застосунку</small></span></button></li></ul>`)}
function toast(a,b){const t=$('#toast');t.innerHTML=(b?`<small>${b}</small>`:'')+a;t.classList.remove('on');void t.offsetWidth;t.classList.add('on')}
function hudArts(){$('#artn').textContent=ST.arts.length+'/'+ARTS.length}
$('#arts').onclick=showArts;$('#map').onclick=()=>ov(true,`<span class="k">Карта замку</span><h2>Куди <em>йдемо?</em></h2><ul class="ls">${[['hall','Велика зала','Головний хол'],['dorm','Твоя кімната','Підручники і скриня'],['lib','Бібліотека','Матеріали'],['common','Вітальня','Спільнота'],['forest','Зачарований ліс','Подарунки і світлячки'],...MODS.map((m,i)=>['m'+i,'Клас '+m[0]+' · '+m[1],m[2]])].map(([k,a,b])=>`<li><button data-go="${k}"><i>${k===P.room?'●':'✦'}</i><span><b>${a}</b><small>${b}</small></span></button></li>`).join('')}</ul>`);
$('#ov').addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g&&g.dataset.go!==P.room)go(g.dataset.go,{from:P.room})});
$('#back').onclick=()=>{location.href='../app/'};
const sb2=$('#snd');const paintS=()=>sb2.textContent=sndOn()?'🔊':'🔈';paintS();sb2.onclick=()=>{try{localStorage.setItem('mg_sound',sndOn()?'off':'on')}catch(e){}paintS();if(MG)MG.gain.value=sndOn()?.8:0;ac();ambient()};

/* ---------- цикл ---------- */
const clock=new THREE.Clock();const tmpM=new THREE.Matrix4(),tq=new THREE.Quaternion(),tv=new THREE.Vector3(),ts=new THREE.Vector3(1,1,1);let curT=null,introT=0;
function frame(){const dt=Math.min(clock.getDelta(),.05),t=clock.elapsedTime;
 if(!P.locked){let fx=0,fz=0;if(keys.KeyW||keys.ArrowUp)fz-=1;if(keys.KeyS||keys.ArrowDown)fz+=1;if(keys.KeyA||keys.ArrowLeft)fx-=1;if(keys.KeyD||keys.ArrowRight)fx+=1;fx+=joy.x;fz+=joy.y;const m=Math.min(1,Math.hypot(fx,fz));
  if(m>.05){const sp=(keys.ShiftLeft?5:3.2)*m,a=Math.atan2(fx,fz)+P.yaw;const nx=P.x+Math.sin(a)*sp*dt,nz=P.z+Math.cos(a)*sp*dt,b=ROOMS[P.room].bounds;P.x=Math.max(b[0],Math.min(b[1],nx));P.z=Math.max(b[2],Math.min(b[3],nz));P.bob+=dt*sp*2.4;P.stepT+=dt*sp;if(P.stepT>1.55){P.stepT=0;S.step()}}}
 cam.position.set(P.x,1.65+Math.sin(P.bob)*.035,P.z);cam.rotation.set(0,0,0);cam.rotateY(P.yaw);cam.rotateX(P.pitch);
 // свічки
 FL.forEach(f=>{if(f.m){const k=1+Math.sin(t*9+f.ph)*.12+Math.sin(t*23+f.ph)*.06;f.m.scale.set(k,2*k,k)}else f.l.intensity=f.base*(.85+Math.sin(t*7+f.ph)*.1+Math.random()*.05)});
 if(FLOATM.im&&P.room==='hall'){FLOAT.forEach((p,i)=>{tv.set(p.x,p.y+Math.sin(t*.8+p.ph)*.15,p.z);tmpM.compose(tv,tq,ts);FLOATM.im.setMatrixAt(i,tmpM);tv.y+=.24;const k=1+Math.sin(t*10+p.ph)*.15;tmpM.compose(tv,tq,new THREE.Vector3(k,1.8*k,k));FLOATM.fm.setMatrixAt(i,tmpM)});FLOATM.im.instanceMatrix.needsUpdate=true;FLOATM.fm.instanceMatrix.needsUpdate=true}
 BAN_M.forEach(b=>{b.m.rotation.x=Math.sin(t*.9+b.ph)*.03});
 ARTM.forEach(a=>{if(!a.o.parent)return;a.o.rotation.y+=dt*1.2;a.o.position.y=a.y+Math.sin(t*1.6+a.ph)*.08});
 if(P.room==='lib')FLYB.forEach(f=>{const a=t*f.sp+f.ph;f.b.position.set(f.cx+Math.cos(a)*f.r,f.h+Math.sin(t*.7+f.ph)*.3,Math.sin(a)*f.r);f.b.rotation.set(Math.sin(t+f.ph)*.3,-a,Math.sin(t*.8+f.ph)*.25)});
 if(FIRE&&P.room==='common'){FIRE.fl.forEach(o=>{const k=.7+Math.abs(Math.sin(t*6+o.ph))*.6*o.s;o.f.scale.set(1,k,1);o.f.position.y=.15+k*.2});FIRE.L.intensity=4+Math.sin(t*11)*.8+Math.random()*.6}
 // підказка
 const n=P.locked?null:near();if(n!==curT){if(curT&&curT.g.userData.glow)curT.g.userData.glow.intensity=0;curT=n;const pr=$('#prompt');if(n){$('#pbtn').textContent=n.label;pr.classList.add('on');if(n.g.userData.glow)n.g.userData.glow.intensity=2.5}else pr.classList.remove('on')}
 if(P.locked&&introT>0&&P.room==='hall'){introT-=dt;const k=1-Math.max(0,introT)/4.5;P.z=2+(1-Math.pow(1-k,3))*-5;P.pitch=.25-.29*k;if(introT<=0){P.locked=false;place(ROOMS.hall)}}
 comp.render(dt);requestAnimationFrame(frame)}
$('#pbtn').onclick=()=>{if(curT){S.tap();curT.act()}};

/* ---------- старт ---------- */
async function boot(){const bar=$('#lbar'),msg=$('#lmsg');bar.style.width='15%';
 try{await Promise.all(['400 40px "Playfair Display"','italic 400 30px "Playfair Display"','300 30px "IBM Plex Sans"'].map(f=>document.fonts.load(f)))}catch(e){}
 bar.style.width='35%';mats();scene.add(new THREE.AmbientLight(0x6a3a40,1.5));scene.add(new THREE.HemisphereLight(0x8090d0,0x3a1418,.8));
 hall();bar.style.width='55%';msg.textContent='Запалюю свічки';await new Promise(r=>setTimeout(r,30));
 for(let i=0;i<6;i++)classroom(i);dorm();library();common();forest();bar.style.width='85%';msg.textContent='Розкладаю підручники';
 ROOMS.hall.g.visible=true;P.x=0;P.z=2;P.yaw=0;P.pitch=.25;hudArts();if(location.hash==='#forest')setTimeout(()=>go('forest'),300);
 R.compile(scene,cam);frame();bar.style.width='100%';msg.textContent='Замок готовий';$('#load').classList.add('ready');
 if(!MOBILE)$('#hint').innerHTML='Тягни мишкою, щоб роззирнутися.<br>W A S D — іти, Shift — швидше.<br>Натисни на предмет або E, щоб відкрити';
 setTimeout(()=>$('#hint').style.opacity=0,14000);data()}
$('#go').onclick=()=>{ac();ambient();S.door();$('#load').classList.add('off');introT=4.5;if(window.Magic){const r=$('#go').getBoundingClientRect();Magic.burst(r.left+r.width/2,r.top+r.height/2,40,true)}};
/* ---------- Зачарований ліс ---------- */
const GIFTS=[['g1','Карта афірмацій','Мої ідеї варті того, щоб їх побачили. Сьогодні я знімаю одне відео без страху'],['g2','Сувій хуків','Почни відео з дивного питання: «А ви б віддали…?» Цікавість тримає людей перші 3 секунди'],['g3','Компас клієнтів','Напиши сьогодні 3 брендам, яким щиро подобається твоя робота. Один лист = один крок до клієнта']];
ST.gifts=ST.gifts||[];
function forest(){const x=220,g=new THREE.Group();g.position.set(x,0,0);scene.add(g);
 const gm=new THREE.MeshStandardMaterial({color:0x0f2416,roughness:1});const ground=new THREE.Mesh(new THREE.CircleGeometry(40,64),gm);ground.rotation.x=-Math.PI/2;g.add(ground);
 // стежка з каменів
 for(let z=14;z>-16;z-=1.3){const s=new THREE.Mesh(new THREE.CylinderGeometry(rnd(.35,.5),rnd(.4,.55),.08,9),new THREE.MeshStandardMaterial({color:0x5a5048,roughness:.9}));s.position.set(Math.sin(z*.35)*1.6+rnd(-.2,.2),.04,z);g.add(s)}
 // дерева
 const N=MOBILE?90:160,trunkG=new THREE.CylinderGeometry(.12,.22,2,7),coneG=new THREE.ConeGeometry(1.3,2.6,8);const TI=new THREE.InstancedMesh(trunkG,new THREE.MeshStandardMaterial({color:0x2a1a10,roughness:1}),N),CI=new THREE.InstancedMesh(coneG,new THREE.MeshStandardMaterial({color:0x123a22,roughness:.95}),N*3);
 const mm=new THREE.Matrix4();let ci=0;for(let i=0;i<N;i++){let px,pz;do{px=rnd(-30,30);pz=rnd(-30,30)}while(Math.abs(px-Math.sin(pz*.35)*1.6)<4.2&&pz<16&&pz>-18||Math.hypot(px,pz)<3.5);const sc=rnd(.8,1.7);mm.compose(new THREE.Vector3(px,sc,pz),new THREE.Quaternion(),new THREE.Vector3(sc,sc,sc));TI.setMatrixAt(i,mm);for(let k=0;k<3;k++){const s2=sc*(1.15-k*.25);mm.compose(new THREE.Vector3(px,sc*(2+k*1.1),pz),new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),rnd(0,6)),new THREE.Vector3(s2,s2,s2));CI.setMatrixAt(ci++,mm)}}
 g.add(TI);g.add(CI);
 // гриби, що світяться
 for(let i=0;i<26;i++){const px=rnd(-12,12),pz=rnd(-14,12);if(Math.abs(px-Math.sin(pz*.35)*1.6)<1.4)continue;const m=new THREE.Group();m.position.set(px,0,pz);const st=new THREE.Mesh(new THREE.CylinderGeometry(.04,.06,.25,6),new THREE.MeshStandardMaterial({color:0xf3e2c0}));st.position.y=.12;m.add(st);const cap=new THREE.Mesh(new THREE.SphereGeometry(.14,10,8,0,Math.PI*2,0,Math.PI/2),new THREE.MeshStandardMaterial({color:i%3?0xff6a8a:0x8ad8ff,emissive:i%3?0xb3173f:0x2a8cff,emissiveIntensity:1.8}));cap.position.y=.24;m.add(cap);g.add(m)}
 // місяць і світло
 const moon=new THREE.Mesh(new THREE.SphereGeometry(3,32,24),new THREE.MeshBasicMaterial({color:0xfff2d0,fog:false}));moon.position.set(-14,22,-40);g.add(moon);
 const dl=new THREE.DirectionalLight(0x9ab0ff,1.1);dl.position.set(-14,22,-40);g.add(dl);g.add(new THREE.HemisphereLight(0x405a90,0x0a1a10,.9));
 const pl=new THREE.PointLight(0xffd890,3,14,1.6);pl.position.set(0,3,-6);g.add(pl);
 // світлячки
 const FN=MOBILE?120:240,fg=new THREE.BufferGeometry(),fp=new Float32Array(FN*3),ph=[];for(let i=0;i<FN;i++){fp[i*3]=rnd(-16,16);fp[i*3+1]=rnd(.4,4);fp[i*3+2]=rnd(-18,14);ph.push(rnd(0,6))}fg.setAttribute('position',new THREE.BufferAttribute(fp,3));
 const ff=new THREE.Points(fg,new THREE.PointsMaterial({map:(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,250,210,1)');g.addColorStop(.3,'rgba(255,220,120,.8)');g.addColorStop(1,'rgba(255,200,80,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})(),color:0xffe27a,size:.15,transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false}));g.add(ff);FOREST.ff={pts:ff,base:fp.slice(),ph};
 // скрині з подарунками
 [[-3.5,.0,-3],[3.6,0,-9],[-2.8,0,-14]].forEach(([cx,cy,cz],i)=>{const id=GIFTS[i][0];const c=new THREE.Group();c.position.set(cx,0,cz);g.add(c);const open=ST.gifts.includes(id);
  B(.9,.55,.6,M.wood,0,.28,0,c);B(.94,.08,.64,M.gold,0,.56,0,c);const lid=new THREE.Group();lid.position.set(0,.6,-.3);c.add(lid);B(.94,.22,.64,M.wood,0,.11,.3,lid);if(open)lid.rotation.x=-1.1;
  const gl=new THREE.PointLight(0xffc870,open?0:2.4,3.5,2);gl.position.set(0,.9,0);c.add(gl);const sp=new THREE.Mesh(new THREE.OctahedronGeometry(.12),new THREE.MeshBasicMaterial({color:0xffe6a0}));sp.position.y=1.1;sp.visible=!open;c.add(sp);FOREST.spark.push(sp);
  INTER.push({g:c,name:GIFTS[i][1],label:open?'Подарунок уже відкрито':'Відкрити скриню',r:2.6,room:'forest',act:()=>{if(!ST.gifts.includes(id)){ST.gifts.push(id);save();lid.rotation.x=-1.1;gl.intensity=0;sp.visible=false;S.pick();const v=c.getWorldPosition(new THREE.Vector3()).project(cam);window.Magic&&Magic.burst((v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight,46,true)}ov(true,`<span class="k">Подарунок із лісу · ${ST.gifts.length} з ${GIFTS.length}</span><h2>${GIFTS[i][1]}</h2><p class="lead">${GIFTS[i][2]}</p>`)}})});
 // портал назад
 const door=doorMesh(g,0,15.5,Math.PI,'Замок','повернутися');INTER.push({g:door,name:'',label:'Повернутися в замок',r:3,room:'forest',act:()=>go('hall',{from:'forest'})});
 ROOMS.forest={g,bounds:[x-16,x+16,-18,15],spawn:[x,1.65,13,0],name:'Зачарований ліс',kick:'Прогулянка',sub:'Знайди три скрині з\u00a0подарунками'};g.visible=false}
const FOREST={spark:[],ff:null};
/* двері з Великої зали в ліс */
{const hg=ROOMS.hall?ROOMS.hall.g:null;}
const _hallB=hall;hall=function(){const g=_hallB();const d=doorMesh(g,-5.6,3.9,Math.PI,'Ліс','прогулянка');INTER.push({g:d,name:'Зачарований ліс',label:'Вийти в ліс',r:3,hall:1,door:{to:'forest',x:-5.6,z:2.6},act:()=>go('forest')});return g};
/* туман у лісі */
const _goB=go;go=function(to,opt){if(to!=='hall'){P.locked=false;introT=0}_goB(to,opt);setTimeout(()=>{scene.fog=to==='forest'?new THREE.FogExp2(0x0a1a14,.045):new THREE.FogExp2(0x14050a,.02)},540)};
/* ходьба дотиком */
let TGT=null;window.__tgt=()=>TGT;const MK=new THREE.Mesh(new THREE.RingGeometry(.22,.32,36),new THREE.MeshBasicMaterial({color:0xffd890,transparent:true,opacity:.9,side:THREE.DoubleSide,depthWrite:false}));MK.rotation.x=-Math.PI/2;MK.visible=false;scene.add(MK);
const GP=new THREE.Plane(new THREE.Vector3(0,1,0),0);
tapAt=function(x,y){RC.setFromCamera(new THREE.Vector2(x/innerWidth*2-1,-(y/innerHeight)*2+1),cam);const cand=INTER.filter(t=>t.g.visible!==false&&inRoom(t));const objs=cand.map(t=>t.g);const hits=RC.intersectObjects(objs,true);
 if(hits.length){let o=hits[0].object;while(o&&!objs.includes(o))o=o.parent;const t=cand.find(c=>c.g===o);if(t){const wp=t.g.getWorldPosition(new THREE.Vector3());if(Math.hypot(wp.x-P.x,wp.z-P.z)<=t.r+.5){S.tap();t.act();return}TGT={x:wp.x,z:wp.z,stop:Math.max(1.2,t.r-.6),it:t};S.tap();return}}
 const pt=new THREE.Vector3();if(!RC.ray.intersectPlane(GP,pt))return;const b=ROOMS[P.room].bounds;TGT={x:Math.max(b[0],Math.min(b[1],pt.x)),z:Math.max(b[2],Math.min(b[3],pt.z)),stop:.2};MK.position.set(TGT.x,.03,TGT.z);MK.visible=true;MK.scale.setScalar(1);S.tap()};
let lastT=performance.now();
const _frameB=frame;frame=function(){const now=performance.now(),dt=Math.min((now-lastT)/1000,.05),t=now/1000;lastT=now;
 const manual=keys.KeyW||keys.KeyA||keys.KeyS||keys.KeyD||keys.ArrowUp||keys.ArrowDown||keys.ArrowLeft||keys.ArrowRight||Math.abs(joy.x)+Math.abs(joy.y)>.05;
 if(TGT&&(manual||busy)){TGT=null;MK.visible=false}
 if(TGT&&!P.locked){const dx=TGT.x-P.x,dz=TGT.z-P.z,d=Math.hypot(dx,dz);if(d<=TGT.stop){const it=TGT.it;TGT=null;MK.visible=false;if(it){S.tap();it.act()}}else{const want=Math.atan2(-dx,-dz);let da=want-P.yaw;while(da>Math.PI)da-=Math.PI*2;while(da<-Math.PI)da+=Math.PI*2;P.yaw+=da*Math.min(1,dt*6);const sp=3.4*Math.min(1,d);P.x+=dx/d*sp*dt;P.z+=dz/d*sp*dt;P.bob+=dt*sp*2.4;P.stepT+=dt*sp;if(P.stepT>1.55){P.stepT=0;S.step()}}}
 if(MK.visible){MK.scale.setScalar(1+Math.sin(t*6)*.12);MK.material.opacity=.6+Math.sin(t*6)*.3}
 if(FOREST.ff&&P.room==='forest'){const a=FOREST.ff.pts.geometry.attributes.position,B0=FOREST.ff.base,ph=FOREST.ff.ph;for(let i=0;i<ph.length;i++){a.array[i*3]=B0[i*3]+Math.sin(t*.6+ph[i])*.8;a.array[i*3+1]=B0[i*3+1]+Math.sin(t*1.3+ph[i]*2)*.4;a.array[i*3+2]=B0[i*3+2]+Math.cos(t*.5+ph[i])*.8}a.needsUpdate=true;FOREST.ff.pts.material.opacity=.7+Math.sin(t*3)*.25;FOREST.spark.forEach((s,i)=>{s.rotation.y=t*2+i;s.position.y=1.1+Math.sin(t*2+i)*.12})}
 return _frameB()};

boot();
window.__castle={P,go,ROOMS,INTER,near};
