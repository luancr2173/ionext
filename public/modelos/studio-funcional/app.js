{
const body=document.body;body.classList.remove('no-js');
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(RM)body.classList.add('reduced');
const FINE=matchMedia('(hover: hover) and (pointer: fine)').matches;
const cur_=document.getElementById('curtain');
if(cur_){requestAnimationFrame(()=>cur_.classList.add('out'));
document.querySelectorAll('a[href$=".html"]').forEach(a=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||a.target==='_blank')return;e.preventDefault();cur_.classList.remove('out');cur_.classList.add('in');setTimeout(()=>location.href=a.href,RM?0:520)}));
addEventListener('pageshow',e=>{if(e.persisted){cur_.classList.remove('in');cur_.classList.add('out')}});}
const PHONE='5561998145516';
const MSG={geral:'Olá! Vi o modelo de site de studio de treino funcional no portfólio da IONEXT e quero um site assim para o meu studio.',desafio:'Olá! Vi o modelo de site de studio de treino funcional no portfólio da IONEXT e quero um site assim para o meu studio.'};
document.querySelectorAll('[data-wa]').forEach(a=>{a.href='https://wa.me/'+PHONE+'?text='+encodeURIComponent(MSG[a.dataset.wa]||MSG.geral);a.target='_blank';a.rel='noopener'});
const nav=document.getElementById('nav'),burger=document.getElementById('burger');
burger.addEventListener('click',()=>{const o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
document.querySelectorAll('#menu a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');burger.setAttribute('aria-expanded','false')}));
const START=(()=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()+10);return d})(),END=new Date(START.getTime()+21*864e5-1000);{const f=d=>String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0');document.querySelectorAll('.d-ini').forEach(e=>e.textContent=f(START));document.querySelectorAll('.d-fim').forEach(e=>e.textContent=f(END))};
const cd=document.getElementById('cd'),ch=document.getElementById('ch'),cm=document.getElementById('cm'),cl=document.getElementById('countL'),pt=document.getElementById('pillTxt');
function tick(){
const now=new Date();let target,label,pill;
if(now<START){target=START;label='Começa em';pill='Desafio 21 dias começa dia '+String(START.getDate()).padStart(2,'0')+'/'+String(START.getMonth()+1).padStart(2,'0')+' · vagas limitadas'}
else if(now<=END){target=END;label='Termina em';const day=Math.min(21,Math.floor((now-START)/864e5)+1);pill='Desafio 21 dias em andamento · dia '+day+' de 21'}
else{target=null;label='Desafio encerrado. Fica de olho no próximo!';pill='Matrículas abertas · fale com a gente'}
if(pt)pt.textContent=pill;if(!cd)return;cl.textContent=label;
if(!target){document.getElementById('count').style.display='none';return}
let s=Math.max(0,(target-now)/1000);const D=Math.floor(s/86400);s-=D*86400;const H=Math.floor(s/3600);s-=H*3600;const M=Math.floor(s/60);
cd.textContent=D;cd.nextElementSibling.textContent=D===1?'dia':'dias';ch.nextElementSibling.textContent=H===1?'hora':'horas';ch.textContent=String(H).padStart(2,'0');cm.textContent=String(M).padStart(2,'0');
}
tick();setInterval(tick,30000);
if(FINE){
document.querySelectorAll('.sp').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')}));
if(!RM){
document.querySelectorAll('.tilt').forEach(c=>{c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`rotateY(${x*18}deg) rotateX(${-y*18}deg) translateZ(10px)`});c.addEventListener('pointerleave',()=>c.style.transform='')});
document.querySelectorAll('.mag').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.28}px)`});b.addEventListener('pointerleave',()=>b.style.transform='')});
}
}
let lenis=null,vel=0;
const hasG=typeof gsap!=='undefined'&&typeof ScrollTrigger!=='undefined';
if(hasG&&!RM){
gsap.registerPlugin(ScrollTrigger);
if(typeof Lenis!=='undefined'){
lenis=new Lenis({duration:1.15,smoothWheel:true});
lenis.on('scroll',e=>{vel=e.velocity;ScrollTrigger.update()});
gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');if(id.length>1){const el=document.querySelector(id);if(el){e.preventDefault();lenis.scrollTo(el,{offset:-72})}}}));
}
const h1=document.getElementById('h1');
if(h1)h1.querySelectorAll('.l').forEach(l=>{l.innerHTML=l.textContent.split(' ').map(w=>`<span class="w">${w}</span>`).join(' ')});
gsap.from('#h1 .w',{yPercent:115,rotate:4,duration:1.05,ease:'expo.out',stagger:.07,delay:.15});
gsap.from('.hero .lead,.hero .ctas,.hero .addr,.pill,.crumb',{y:24,opacity:0,duration:.9,ease:'power3.out',stagger:.08,delay:.55});
gsap.from('.hero-pic',{clipPath:'inset(100% 0 0 0)',duration:1.3,ease:'expo.inOut',delay:.1});
ScrollTrigger.batch('.rv',{start:'top 88%',onEnter:els=>gsap.to(els,{opacity:1,y:0,duration:.95,ease:'power3.out',stagger:.09,overwrite:true})});
document.querySelectorAll('.px').forEach(img=>gsap.fromTo(img,{yPercent:-6},{yPercent:6,ease:'none',scrollTrigger:{trigger:img.parentElement,start:'top bottom',end:'bottom top',scrub:true}}));
document.querySelectorAll('.cu').forEach(el=>{const o={v:0};ScrollTrigger.create({trigger:el,start:'top 85%',once:true,onEnter:()=>gsap.to(o,{v:+el.dataset.to,duration:2,ease:'power2.out',onUpdate:()=>el.textContent=Math.round(o.v)})})});
ScrollTrigger.create({start:40,onUpdate:s=>nav.classList.toggle('on',s.scroll()>40)});
}else{
document.querySelectorAll('.cu').forEach(el=>el.textContent=el.dataset.to);
addEventListener('scroll',()=>nav.classList.toggle('on',scrollY>40),{passive:true});
}
const mqs=[...document.querySelectorAll('.mq-t')].map(t=>{const one=t.firstElementChild,w=one.getBoundingClientRect().width||1;const n=Math.max(2,Math.ceil(innerWidth/w)+1);t.innerHTML=one.outerHTML.repeat(n);return{t,x:0,w,dir:+t.dataset.speed}});
addEventListener('resize',()=>mqs.forEach(m=>{m.w=m.t.firstElementChild.getBoundingClientRect().width||1}));
if(!RM){
const loop=()=>{for(const m of mqs){const w=m.w;m.x-=(0.6+Math.min(Math.abs(vel),40)*.35)*m.dir;if(m.x<=-w)m.x+=w;if(m.x>0)m.x-=w;m.t.style.transform=`translateX(${Math.round(m.x)}px)`}vel*=.92;requestAnimationFrame(loop)};
requestAnimationFrame(loop);
}
const cv=document.getElementById('kb');
if(typeof THREE!=='undefined'){
let renderer;
try{renderer=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true})}catch(e){renderer=null}
if(renderer){
const mobile=()=>innerWidth<820;
renderer.setPixelRatio(Math.min(devicePixelRatio,mobile()?1.5:2));
renderer.outputEncoding=THREE.sRGBEncoding;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.1;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(35,1,.1,100);cam.position.z=9;
const env=new THREE.Scene();
env.add(new THREE.Mesh(new THREE.BoxGeometry(30,30,30),new THREE.MeshBasicMaterial({color:0x0c0b08,side:THREE.BackSide})));
const lp=(c,w,h,x,y,z)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:c,side:THREE.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);env.add(m)};
lp(0xffffff,10,3,-6,8,6);lp(0xffe2a0,4,12,10,0,2);lp(0x8a7340,12,2,0,-9,4);lp(0xffffff,3,6,-10,-2,-6);lp(0xc8f03c,2,4,6,6,-8);
const pm=new THREE.PMREMGenerator(renderer);scene.environment=pm.fromScene(env,.03).texture;
const gold=new THREE.MeshStandardMaterial({color:0xe2b12f,metalness:1,roughness:.26});
const steel=new THREE.MeshStandardMaterial({color:0x2a2620,metalness:1,roughness:.38});
const kb=new THREE.Group();
const cyl=(r,l,m,x,open)=>{const g=new THREE.CylinderGeometry(r,r,l,72,1,!!open);g.rotateZ(Math.PI/2);const o=new THREE.Mesh(g,m);o.position.x=x;kb.add(o);return o};
cyl(.13,1.3,steel,0);
for(let i=-5;i<=5;i++)cyl(.138,.035,steel,i*.1);
[-1,1].forEach(sd=>{
cyl(.22,.1,gold,sd*.7);
cyl(.72,.2,gold,sd*.85);
cyl(.62,.16,gold,sd*1.03);
cyl(.5,.12,gold,sd*1.17);
cyl(.24,.1,gold,sd*1.28);
});
const tc=document.createElement('canvas');tc.width=1024;tc.height=64;const g=tc.getContext('2d');
const paint=()=>{g.fillStyle='#0b0b09';g.fillRect(0,0,1024,64);g.fillStyle='#f2c230';g.font='italic 900 44px "Barlow Condensed", Impact, sans-serif';g.textAlign='center';g.textBaseline='middle';for(let i=0;i<6;i++)g.fillText('FIT ✦',85+i*171,34)};
paint();
const tex=new THREE.CanvasTexture(tc);tex.encoding=THREE.sRGBEncoding;
const bandM=new THREE.MeshStandardMaterial({map:tex,metalness:.3,roughness:.5});
[-1,1].forEach(sd=>{const bnd=cyl(.724,.12,bandM,sd*.85,true);bnd.rotation.x=sd>0?0:Math.PI});
document.fonts&&document.fonts.ready.then(()=>{paint();tex.needsUpdate=true});
kb.scale.setScalar(.92);
kb.position.y=0;kb.rotation.z=.32;const pivot=new THREE.Group();pivot.add(kb);scene.add(pivot);
scene.add(new THREE.HemisphereLight(0xfff1cc,0x15120a,.5));
const key=new THREE.DirectionalLight(0xffffff,1.3);key.position.set(-4,6,6);scene.add(key);
const pp=v=>(v||'').split(',').map(Number);
const secs=[...document.querySelectorAll('[data-kb]')];
let tops=[];const measure=()=>{tops=secs.map(s=>({d:pp(s.dataset.kb),m:pp(s.dataset.kbm||'1.4,.8,.3'),y:s.getBoundingClientRect().top+scrollY+s.offsetHeight*.15}));if(tops[0])tops[0].y=Math.max(tops[0].y,innerHeight*.5)};
const resize=()=>{const w=innerWidth,h=innerHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();measure()};
resize();addEventListener('resize',resize);addEventListener('load',measure);setTimeout(measure,1500);
const cur={x:.5,y:0,s:0};let spin=.6,spinV=.006,tiltX=.35,mx=0,my=0;
if(FINE)addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},{passive:true});
const ray=new THREE.Raycaster(),v2=new THREE.Vector2();let drag=null;
const hit=(cx,cy)=>{v2.set(cx/innerWidth*2-1,-(cy/innerHeight)*2+1);ray.setFromCamera(v2,cam);return ray.intersectObject(kb,true).length>0};
const down=(cx,cy,e)=>{if(hit(cx,cy)){drag={x:cx,y:cy,t:performance.now()};e.preventDefault();document.documentElement.style.cursor='grabbing';return true}return false};
addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&!e.target.closest('a,button,summary,input'))down(e.clientX,e.clientY,e)});
addEventListener('touchstart',e=>{const t=e.touches[0];if(t&&!e.target.closest('a,button,summary'))down(t.clientX,t.clientY,e)},{passive:false});
const move=(cx,cy,e)=>{if(!drag)return;const dx=cx-drag.x,dy=cy-drag.y;spinV=dx*.0022;tiltX=Math.max(-.9,Math.min(.9,tiltX+dy*.006));spin+=dx*.012;drag.x=cx;drag.y=cy;e&&e.cancelable&&e.preventDefault()};
addEventListener('pointermove',e=>{if(drag&&e.pointerType==='mouse')move(e.clientX,e.clientY,e)});
addEventListener('touchmove',e=>{if(drag){const t=e.touches[0];move(t.clientX,t.clientY,e)}},{passive:false});
const up=()=>{if(drag){drag=null;document.documentElement.style.cursor=''}};
addEventListener('pointerup',up);addEventListener('touchend',up);
if(FINE)addEventListener('pointermove',e=>{if(!drag)document.documentElement.style.cursor=hit(e.clientX,e.clientY)&&!e.target.closest('a,button')?'grab':''},{passive:true});
const target=()=>{
const y=scrollY+innerHeight*.5,K=mobile()?'m':'d';
let i=0;while(i<tops.length-1&&tops[i+1].y<=y)i++;
const a=tops[i],b=tops[Math.min(i+1,tops.length-1)];
const t=b===a?0:Math.max(0,Math.min(1,(y-a.y)/(b.y-a.y)));
const e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const pa=a[K],pb=b[K];return pa.map((v,j)=>v+(pb[j]-v)*e);
};
let visible=true;document.addEventListener('visibilitychange',()=>visible=!document.hidden);
const intro={v:RM?1:0};if(!RM&&hasG)gsap.to(intro,{v:1,duration:1.8,ease:'elastic.out(1,.6)',delay:.5});else intro.v=1;
const frame=()=>{
requestAnimationFrame(frame);if(!visible)return;
const [tx,ty,ts]=RM?tops[0][mobile()?'m':'d']:target();
const k=RM?1:.07;cur.x+=(tx-cur.x)*k;cur.y+=(ty-cur.y)*k;cur.s+=(ts*intro.v-cur.s)*k*1.4;
const hh=Math.tan(THREE.MathUtils.degToRad(cam.fov/2))*cam.position.z,hw=hh*cam.aspect;
pivot.position.set(cur.x*hw,cur.y*hh,0);pivot.scale.setScalar(Math.max(.0001,cur.s));
if(!drag){spinV+=(.006-spinV)*.02;spinV+=vel*.00004;tiltX+=(.35-tiltX)*.02}
if(!RM)spin+=spinV;
pivot.rotation.set(tiltX+my*.25,spin+mx*.4,Math.sin(performance.now()*.0006)*.08);
kb.position.y=(RM?0:Math.sin(performance.now()*.0012)*.06);
renderer.render(scene,cam);
};
frame();
}
}
}
