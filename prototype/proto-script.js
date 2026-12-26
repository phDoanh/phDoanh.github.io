
const $=s=>document.querySelector(s),root=document.documentElement,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
root.dataset.theme=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
$('#tg').onclick=()=>root.dataset.theme=root.dataset.theme=='dark'?'light':'dark';
const dlg=$('dialog');$('.th').onclick=()=>{const m=$('.th>*').cloneNode();if(m.tagName=='VIDEO')m.controls=true;dlg.replaceChildren(m);dlg.showModal()};dlg.onclick=()=>dlg.close();
const IO=[['Three months of customer messages','A ranked list of repeated complaints'],['That list and your team’s routine','A flow: collect, group with AI, a person approves'],['Your inbox and task board','A working workflow that drafts tasks'],['New kinds of complaints','Adjusted rules and a fresh list']];
let t=0,hold=false,cur=-1,last=0;const nd=document.querySelectorAll('.nd');
let shown=0;function cyc(){const k=Math.floor(t)%4,w=(hold||still?k+1:t)*25,e=$('#bar');if(w!=shown){e.style.transition=Math.abs(w-shown)>2&&!still?'width .9s ease-in-out':(e.getAnimations().length?e.style.transition:'none');e.style.width=w+'%';shown=w}if(k!=cur){cur=k;$('#in').textContent=IO[k][0];$('#ex').textContent=IO[k][1];nd.forEach((n,i)=>n.classList.toggle('on',i==k))}}
nd.forEach(n=>{n.onpointerenter=n.onfocus=n.onclick=()=>{t=+n.dataset.k;hold=true;cyc()};n.onpointerleave=n.onblur=()=>hold=false});
const ev=document.querySelectorAll('.ev');
function film(){if(still)return;ev.forEach(e=>{const r=e.getBoundingClientRect(),d=Math.min(1,Math.abs(r.top+r.height/2-innerHeight/2)/(innerHeight/2));e.style.transform=`scale(${1.1-.35*d})`;e.style.opacity=1-.55*d})}
addEventListener('scroll',film,{passive:true});film();
const c=$('#lv'),g=c.getContext('2d'),P=['M0-14C9-9 11 2 0 14C-11 2-9-9 0-14Z','M0-17C5-9 6 6 0 17C-6 6-5-9 0-17Z','M0-9C5-18 17-7 0 14C-17-7-5-18 0-9Z'].map(d=>new Path2D(d)),COL=['#478559','#7db582','#a3c9a8','#8a9a3b','#2f6b45'];
let H,lines=[],held=null,mx=0,my=0,play=!still;
const R=Math.random,G=600,side=()=>{const w=(innerWidth-1120)/2;if(w<60)return R()*innerWidth;const x=R()*(w+20);return R()<.5?x:innerWidth-x};
const make=y=>({x:side(),y,vx:0,vy:0,v:55+R()*45,p:R()*7,r:R()*6,s:.7+R()*.5,c:COL[R()*5|0],k:R()*3|0,st:false,free:0});
function size(){const d=devicePixelRatio||1;c.width=innerWidth*d;c.height=innerHeight*d;g.setTransform(d,0,0,d,0,0);H=document.body.scrollHeight;const r=document.createRange();r.selectNodeContents($('h1'));lines=[...r.getClientRects()].map(q=>({l:q.left,r:q.right,y:q.top+scrollY+q.height*.18}))}
addEventListener('resize',size);document.fonts.ready.then(size);size();
const leaves=Array.from({length:innerWidth<640?12:36},(_,i)=>{const l=make(R()*H);if(i<8&&lines.length){l.x=lines[0].l+R()*(lines[0].r-lines[0].l);l.y=R()*150}return l});
$('#ps').onclick=e=>{play=!play;held=null;root.classList.remove('gb','gg');e.currentTarget.setAttribute('aria-pressed',play)};
const hit=e=>play?leaves.find(l=>Math.hypot(l.x-e.clientX,l.y-scrollY-e.clientY)<11*l.s+3):null;
let eat=false,trail=[],order=0;
addEventListener('pointerdown',e=>{const l=hit(e);eat=!!l;if(!l)return;e.preventDefault();held=l;trail=[];l.st=false;mx=e.clientX;my=e.clientY;root.classList.add('gg')},true);
addEventListener('click',e=>{if(eat){e.preventDefault();e.stopPropagation();eat=false}},true);
addEventListener('touchstart',e=>{if(hit(e.touches[0]))e.preventDefault()},{passive:false});
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;root.classList.toggle('gb',!held&&!!hit(e))});
const drop=()=>{if(held){const now=performance.now(),p=trail.find(q=>now-q[2]<90);if(p){const d=Math.max(.016,(now-p[2])/1000),lim=v=>Math.max(-900,Math.min(900,v));held.vx=lim((mx-p[0])/d);held.vy=lim((my-p[1])/d)}else held.vx=held.vy=0;held.free=.4;held=null}root.classList.remove('gg')};addEventListener('pointerup',drop);addEventListener('pointercancel',drop);
function tick(now){const dt=Math.min(.05,(now-last)/1000);last=now;if(!still&&!hold){t=(t+dt/4.5)%4}cyc();g.clearRect(0,0,innerWidth,innerHeight);
if(play){if(held){trail.push([mx,my,now]);if(trail.length>12)trail.shift()}
for(const l of leaves){if(l==held){l.x=mx;l.y=my+scrollY;const q=trail[Math.max(0,trail.length-4)],sp=Math.hypot(mx-q[0],my-q[1]);if(sp>10)for(const o of leaves)if(o!=l&&o.st&&Math.hypot(o.x-l.x,o.y-l.y)<24){o.st=false;o.free=3;o.vx=(o.x<innerWidth/2?-1:1)*(320+R()*180);o.vy=-120}}
else if(!l.st){const py=l.y;l.p+=dt*2;l.free-=dt;const k=l.vy<0?.002:G/(l.v*l.v);l.vy+=(G-k*l.vy*Math.abs(l.vy))*dt;l.vy=Math.min(l.vy,900);l.vx*=Math.exp(-1.1*dt);l.x+=(l.vx+Math.sin(l.p)*35)*dt;l.y+=l.vy*dt;l.r+=(Math.cos(l.p)*1.6+l.vx*.01)*dt;
if(l.x<8||l.x>innerWidth-8){l.x=Math.max(8,Math.min(innerWidth-8,l.x));l.vx*=-.5}
if(l.free<=0&&l.vy>0&&leaves.filter(o=>o.st).length<22&&lines.some(n=>l.x>n.l&&l.x<n.r&&py<n.y&&l.y>=n.y)){l.st=true;l.vx=l.vy=0;l.n=++order}
if(l.y>H)Object.assign(l,make(-20))}}
for(const l of leaves){if(l.st||l==held||l.free>0||l.vy<=0)continue;for(const o of leaves){if(o==l||o==held)continue;const dx=l.x-o.x,dy=l.y-o.y;if(Math.abs(dx)>10||Math.abs(dy)>8)continue;if(o.st){l.st=true;l.vx=l.vy=0;l.n=++order;break}l.vx+=dx*.6;o.vx-=dx*.6}}}
if(play)for(const l of [...leaves].sort((a,b)=>(a.st?a.n:1e9)-(b.st?b.n:1e9))){const y=l.y-scrollY;if(y<-30||y>innerHeight+30)continue;g.save();g.translate(l.x,y);g.rotate(l.r);g.scale(l.s,l.s);g.fillStyle=l.c;g.globalAlpha=.9;g.fill(P[l.k]);g.strokeStyle='rgba(20,40,20,.5)';g.beginPath();g.moveTo(0,-9);g.lineTo(0,17);g.stroke();g.restore()}
requestAnimationFrame(tick)}
requestAnimationFrame(tick);
