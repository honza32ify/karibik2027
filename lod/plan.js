import {NOS,DECK,TYPES,CAB,HALL,SOLID,BLK,V,VENUES,LIFTS,PLATE,HOLE,VOID,route,door} from './data.js';
import {icon} from './icons.js';
/* 2D plánek jedné paluby na plátně. Na výšku je příď nahoře jako v aplikaci Costa, na šířku vpravo. */
export function createPlan(el,cb){
const cv=document.createElement('canvas'),g=cv.getContext('2d');cv.setAttribute('role','img');el.append(cv);
let W=1,H=1,R=1,s=2,cx=0,cy=0,up=true,d=5,sel=null,ven=null,wide=false,rt=null,night=false,on=false,raf=0,an=null;
const FN='-apple-system,BlinkMacSystemFont,"SF Pro Text",Inter,system-ui,sans-serif',still=matchMedia('(prefers-reduced-motion:reduce)');
// x podél lodi, z na šířku; cx, cz je místo uprostřed volné plochy
const X=(x,z)=>up?W/2+(z-cy)*s:W/2+(x-cx)*s,Y=(x,z)=>up?H/2-(x-cx)*s:H/2+(z-cy)*s;
const inv=(a,b)=>up?[cx-(b-H/2)/s,cy+(a-W/2)/s]:[cx+(a-W/2)/s,cy+(b-H/2)/s];
const rect=(x0,x1,z0,z1)=>up?[X(0,z0),Y(x1,0),(z1-z0)*s,(x1-x0)*s]:[X(x0,0),Y(0,z0),(x1-x0)*s,(z1-z0)*s];
const DAY={sea:'#bfe6ee',sil:'#e4f0f2',sile:'#7f9fa9',silt:'#b4ccd2',hull:'#d3dbde',walk:'#ffffff',open:'#f5e8cd',edge:'#5f7d88',hall:'#ffffff',wall:'#8fa2aa',door:'#8a4b1f',solid:'#d3dbde',ink:'#0b2a35',mut:'#4b6873',hole:'#e6eef0',lift:'#0f5561',step:'#8ba0a8',chip:'#ffffff'},
 NITE={sea:'#06222c',sil:'#12343f',sile:'#54798a',silt:'#2b505c',hull:'#0d2731',walk:'#3d5a64',open:'#3d3a2c',edge:'#7fa3ae',hall:'#4a6872',wall:'#88a5ae',door:'#ffb25c',solid:'#0d2731',ink:'#eef8fa',mut:'#a9c4cc',hole:'#0c242d',lift:'#8fd8e4',step:'#5c7f8a',chip:'#0b2029'};
// barvy ploch podle druhu: [den, noc]
const KIND={rest:['#f8cfc9','#6d3a38'],pizza:['#f8cfc9','#6d3a38'],ice:['#fbd5e2','#6b3a50'],bar:['#fbdcb0','#6a4a1f'],theatre:['#dccdf2','#4a3a6b'],casino:['#dccdf2','#4a3a6b'],disco:['#dccdf2','#4a3a6b'],pool:['#a9def2','#1f5a75'],sun:['#fdeeb4','#5e5420'],sport:['#cbe8bd','#35592c'],run:['#cbe8bd','#35592c'],gym:['#cbe8bd','#35592c'],spa:['#c3ebdd','#20594a'],kids:['#ffe08a','#6b551a'],shop:['#c5d8f5','#2e4870'],photo:['#c5d8f5','#2e4870'],info:['#d3e4e8','#2c4d58'],book:['#e6d8c4','#54442f'],chapel:['#e6d8c4','#54442f'],med:['#f6c9c9','#6d3434']};
const CABN={i:'#8a7434',o:'#a3602a',b:'#2a6f9f',m:'#9c5f56',s:'#97405c',g:'#6d3340'};
const mixW=c=>{const n=parseInt(c.slice(1),16);return `rgb(${[n>>16,n>>8&255,n&255].map(v=>Math.round(v+(255-v)*.45)).join()})`},CABD=Object.fromEntries(Object.entries(TYPES).map(([k,t])=>[k,mixW(t[1])]));
const IC={},ico=k=>IC[k]??=[...icon(k).matchAll(/<path ([^>]*?)d="([^"]+)"/g)].filter(m=>!/stroke="none"/.test(m[1])).map(m=>new Path2D(m[2])).concat([...icon(k).matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/g)].map(m=>{const p=new Path2D();p.arc(+m[1],+m[2],+m[3],0,7);return p}));
const drawI=(k,x,y,z,c)=>{g.save();g.translate(x-z/2,y-z/2);g.scale(z/24,z/24);g.strokeStyle=c;g.lineWidth=2;g.lineCap=g.lineJoin='round';for(const p of ico(k))g.stroke(p);g.restore()};
const path=P=>{P.forEach(([x,z],i)=>i?g.lineTo(X(x,z),Y(x,z)):g.moveTo(X(x,z),Y(x,z)));g.closePath()};
const rr=(x,y,w,h,r)=>{g.beginPath();g.roundRect?g.roundRect(x,y,w,h,r):g.rect(x,y,w,h)};
const seen=q=>q[0]<W&&q[1]<H&&q[0]+q[2]>0&&q[1]+q[3]>0;
// podnik bez názvu patří k předchozímu pojmenovanému
const named=v=>v.n?v:V.slice(0,v.id).reverse().find(q=>q.n);
const pad=()=>cb.pad?.()||{t:0,b:0,r:0};
function draw(){raf=0;if(!on)return;const C=night?NITE:DAY;g.setTransform(R,0,0,R,0,0);g.fillStyle=C.sea;g.fillRect(0,0,W,H);
 const list=[...CAB.values()].filter(c=>c.d===d),vs=V.filter(v=>v.d===d&&v.k!=='none');
 // celá loď pod palubou: trup (paluba 5) a všechny nižší paluby, nejdřív obrys, potom výplň
 const both=pr=>{g.beginPath();path([...pr,...[...pr].reverse().map(([x,z])=>[x,-z])])},low=[5];for(const n of NOS)if(n>5&&n<d)low.push(n);
 g.lineJoin='round';g.lineWidth=3;g.strokeStyle=C.sile;for(const n of low)for(const pr of PLATE[n]){both(pr);g.stroke()}
 g.lineWidth=1;for(const n of low)for(const pr of PLATE[n]){both(pr);g.fillStyle=C.sil;g.fill();if(n>5){g.strokeStyle=C.silt;g.stroke()}}
 // popis volných konců, ať je jasné, že na tuhle palubu nepatří
 {const a=Math.min(...PLATE[d].flat().map(p=>p[0])),b=Math.max(...PLATE[d].flat().map(p=>p[0]));g.font=`600 12px ${FN}`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=C.mut;const w=g.measureText('Nižší paluby').width+10;
  for(const[m,l,h]of[[(b+130)/2,130-b,22],[(a-142)/2,a+142,30]]){const L=up?h*s:l*s,T=up?l*s:h*s;const tx=X(m,0),ty=Y(m,0);if(l>9&&L>w&&T>22&&!(cb.cover?.()||[]).some(u=>tx-w/2<u[2]&&tx+w/2>u[0]&&ty-9<u[3]&&ty+9>u[1]))g.fillText('Nižší paluby',tx,ty)}}
 g.lineWidth=1.5;for(const pr of PLATE[d]){both(pr);g.fillStyle=d>8?C.open:d>2&&d<6?C.walk:C.hull;g.fill();g.strokeStyle=C.edge;g.stroke()}
 const fill=(r,c)=>{const q=rect(...r);if(seen(q)){g.fillStyle=c;g.fillRect(...q)}};
 for(const r of SOLID[d])fill(r,C.solid);
 // chodby: nejdřív obrys všech, potom výplň, aby se spojily v jeden tvar
 const pro=r=>d===4&&Math.abs(r[2]+r[3])>18,HL=HALL[d].map(r=>[r,rect(...r)]).filter(q=>seen(q[1])),t=Math.min(1.6,Math.max(.7,s*.18));g.fillStyle=C.wall;for(const[r,q]of HL)g.fillRect(q[0]-t,q[1]-t,q[2]+2*t,q[3]+2*t);for(const[r,q]of HL){g.fillStyle=pro(r)?C.open:C.hall;g.fillRect(...q)}
 for(const v of vs){const q=rect(v.x0,v.x1,v.z0,v.z1);if(!seen(q))continue;const o=named(v),K=KIND[o.ic]||KIND.info;g.fillStyle=K[night?1:0];rr(q[0]+.5,q[1]+.5,q[2]-1,q[3]-1,Math.min(5,s));g.fill();g.strokeStyle=night?'#ffffff40':'#0b2a3540';g.lineWidth=1;g.stroke()}
 for(const r of BLK[d]||[])fill(r,C.solid);
 // otvory do nižší paluby
 g.setLineDash([4,3]);g.lineWidth=1;g.strokeStyle=C.edge;for(const P of VOID[d]||[]){g.beginPath();path(P);g.fillStyle=C.hole;g.fill();g.stroke()}if(HOLE[d]){const[a,b,w]=HOLE[d],q=rect(a,b,-w,w);rr(...q,3*s);g.fillStyle=C.hole;g.fill();g.stroke()}g.setLineDash([]);
 // schody a výtahy
 for(const[x,n]of LIFTS(d)){const st=x===46.5?54.1:x===-27.7?-35:-90.6;for(let i=0;i<7;i++){const q=rect(st-1.3+i*.4,st-1.1+i*.4,-2.2,2.2);if(seen(q)){g.fillStyle=C.step;g.fillRect(...q)}}for(const e of[-1,1])for(let i=0;i<n;i++){const m=x+(i-(n-1)/2)*2.75,q=rect(m-1.2,m+1.2,e>0?3.2:-5.5,e>0?5.5:-3.2);if(seen(q)){g.fillStyle=C.lift;rr(...q,Math.min(3,s*.4));g.fill()}}}
 if(d>2&&d<11)for(const z of[-4.6,-1.7,1.7,4.6]){const q=rect(37.1,39.3,z-1.1,z+1.1);if(seen(q)){g.fillStyle=C.lift;rr(...q,Math.min(3,s*.4));g.fill()}}
 // kajuty, číslo se otočí podle delší strany
 g.lineWidth=.8;g.textAlign='center';g.textBaseline='middle';const fs=c=>{const a=c.w*s,b=c.h*s;return Math.min(13,Math.max(a,b)/2.75,Math.min(a,b)*.72)};
 for(const c of list){const q=rect(c.x-c.w/2,c.x+c.w/2,c.z-c.h/2,c.z+c.h/2);if(!seen(q))continue;const me=c===sel;g.fillStyle=me?'#ff7a00':night?CABN[c.t]:CABD[c.t];g.fillRect(...q);g.strokeStyle=C.hull;g.strokeRect(...q);const f=fs(c);if(f<6||me)continue;g.fillStyle=night?'#fff':'#0b2a35';g.font=`600 ${f.toFixed(1)}px ${FN}`;const mx=q[0]+q[2]/2,my=q[1]+q[3]/2;if(q[3]>q[2]*1.15){g.save();g.translate(mx,my);g.rotate(-Math.PI/2);g.fillText(c.no,0,.5);g.restore()}else g.fillText(c.no,mx,my+.5)}
 // dveře kajut do chodby
 if(s>4.5){g.strokeStyle=C.door;g.lineWidth=Math.min(3.5,s*.3);g.lineCap='butt';g.beginPath();for(const c of list){const o=door(c);if(!o)continue;const e=o.b?[.45,0]:[0,.45],a=X(o.x-e[0],o.z-e[1]),b=Y(o.x-e[0],o.z-e[1]);if(a<-20||a>W+20||b<-20||b>H+20)continue;g.moveTo(a,b);g.lineTo(X(o.x+e[0],o.z+e[1]),Y(o.x+e[0],o.z+e[1]))}g.stroke()}
 // názvy chodeb uvnitř chodby, opakují se po délce
 for(const[r]of HL){const l=r[1]-r[0],w=r[3]-r[2],z=(r[2]+r[3])/2;if(l<20||w>4)continue;const f=Math.min(12,Math.min(w,1.7)*s*.62);if(f<7)continue;const n=pro(r)?'Venkovní promenáda':Math.abs(z)<4?'Vnitřní chodba':z<0?'Levá chodba':'Pravá chodba',k=Math.max(1,Math.round(l/26));g.font=`600 ${f.toFixed(1)}px ${FN}`;g.fillStyle=C.mut;for(let i=0;i<k;i++){const x=r[0]+(i+.5)*l/k,a=X(x,z),b=Y(x,z);if(a<-60||a>W+60||b<-60||b>H+60)continue;g.save();g.translate(a,b);if(up)g.rotate(-Math.PI/2);g.fillText(n,0,.5);g.restore()}}
 if(rt){g.beginPath();rt.pts.forEach(([x,z],i)=>i?g.lineTo(X(x,z),Y(x,z)):g.moveTo(X(x,z),Y(x,z)));g.strokeStyle='#ff7a00';g.lineWidth=Math.max(3,s*.35);g.lineCap=g.lineJoin='round';g.stroke();const[a,b]=rt.pts[0];g.beginPath();g.arc(X(a,b),Y(a,b),Math.max(5,s*.6),0,7);g.fillStyle='#ff7a00';g.fill()}
 if(ven&&!ven.pt){const q=rect(ven.x0,ven.x1,ven.z0,ven.z1);rr(...q,Math.min(5,s));g.strokeStyle='#ff7a00';g.lineWidth=3;g.stroke()}
 labels(C)}
/* popisky: nejdřív ikony, potom názvy tam, kde se vejdou */
let LB=[];
function labels(C){const p=pad(),U=(cb.cover?.()||[]).slice(),hit=(r,me)=>U.some(u=>u!==me&&r[0]<u[2]&&r[2]>u[0]&&r[1]<u[3]&&r[3]>u[1]),inn=r=>r[0]>4&&r[2]<W-4&&r[1]>4&&r[3]<H-4;
 const L=VENUES.filter(v=>v.d===d&&(!v.pt||s>2.3||v===ven)).map(v=>({v,t:v.n,ic:v.ic,x:(v.x0+v.x1)/2,z:(v.z0+v.z1)/2,p:v===ven?0:v.p,pt:v.pt&&v!==ven}));
 for(const l of LIFTS(d))L.push({t:'Výtahy',ic:'lift',x:l[0],z:0,p:3.2,h:1});if(d>2&&d<11)L.push({t:'Prosklené výtahy',ic:'lift',x:36,z:0,p:3.5,h:1});
 if(sel)L.push({t:'Kajuta '+sel.no,x:sel.x,z:sel.z,p:-1,off:1});
 L.sort((a,b)=>a.p-b.p);g.textAlign='left';g.textBaseline='middle';
 for(const l of L){l.f=l.pt?0:l.p<=0?14:13;l.X=X(l.x,l.z);l.Y=Y(l.x,l.z)-(l.off?Math.max(sel.w,sel.h)*s/2+18:0);const z=l.pt?24:30;l.m=!!l.ic&&l.p>0;if(l.f){g.font=`${l.p<=0?750:650} ${l.f}px ${FN}`;l.w=g.measureText(l.t).width+(l.ic?40:22)}const w=l.m?z:l.w,h=l.m?z:30;l.r=[l.X-w/2,l.Y-h/2,l.X+w/2,l.Y+h/2];if(!inn(l.r)||hit(l.r)){l.r=null;continue}U.push(l.r)}
 for(const l of L)if(l.r&&l.m&&!l.pt){const r=[l.X-l.w/2,l.Y-15,l.X+l.w/2,l.Y+15];if(inn(r)&&!hit(r,l.r)){U[U.indexOf(l.r)]=r;l.r=r;l.m=false}}
 for(const l of [...L].reverse()){if(!l.r)continue;const[a,b,c,e]=l.r,hot=l.p<=0;g.fillStyle=hot?'#ff7a00':l.h?'#0f5561':C.chip;g.shadowColor='#0003';g.shadowBlur=4;g.shadowOffsetY=1;rr(a,b,c-a,e-b,(e-b)/2);g.fill();g.shadowColor='transparent';if(night&&!hot){g.strokeStyle='#ffffff38';g.lineWidth=1;g.stroke()}const k=hot?'#1d0f00':l.h?'#fff':C.ink,ki=hot?k:l.h?'#ffd98a':night?'#62d3e4':'#0a7185';if(l.ic)drawI(l.ic,l.m?(a+c)/2:a+17,(b+e)/2,l.pt?15:18,ki);if(!l.m){g.fillStyle=k;g.font=`${hot?750:650} ${l.f}px ${FN}`;g.fillText(l.t,a+(l.ic?29:11),(b+e)/2+.5)}}
 LB=L.filter(l=>l.r&&l.v);
 g.font=`700 13px ${FN}`;g.fillStyle=C.mut;g.textAlign='center';for(const[t,x]of[['Příď',149],['Záď',-149]]){const a=X(x,0),b=Y(x,0),r=[a-22,b-10,a+22,b+10];if(inn(r)&&!hit(r))g.fillText(t,a,b)}}
const ask=()=>{raf||=requestAnimationFrame(draw)};
/* pohyb */
const lim=()=>{s=Math.min(26,Math.max(smin(),s));cx=Math.min(146,Math.max(-146,cx));cy=Math.min(24,Math.max(-24,cy))};
const free=()=>{const p=pad();return {w:Math.max(80,W-p.r-8),h:Math.max(80,H-p.t-p.b),x:(W-p.r)/2,y:p.t+(H-p.t-p.b)/2}};
const smin=()=>{const f=free();return Math.min(up?f.h/304:f.w/304,up?f.w/44:f.h/44)};
const aim=(x,z,k)=>{const f=free(),a=f.x-W/2,b=f.y-H/2;return up?[x+b/k,z-a/k,k]:[x-a/k,z-b/k,k]};
function to(x,z,k,ms=450){const e=aim(x,z,k),b=[cx,cy,s];an=null;if(still.matches||!ms){[cx,cy,s]=e;return ask()}const t0=performance.now(),me=an={};(function f(){if(an!==me)return;const q=Math.min(1,(performance.now()-t0)/ms),w=1-Math.pow(1-q,3);s=b[2]*Math.pow(e[2]/b[2],w);cx=b[0]+(e[0]-b[0])*w;cy=b[1]+(e[1]-b[1])*w;ask();if(q<1)requestAnimationFrame(f);else an=null})()}
function go(ms){const f=free();if(sel)return to(sel.x,sel.z,Math.min(12,f.w/24),ms);if(ven){// ze seznamu se ukáže celá šířka lodi i s nejbližšími výtahy, po klepnutí v plánku bližší záběr
 const a=Math.max(ven.x1-ven.x0+(ven.pt?22:12),wide?72:0),b=Math.max(ven.z1-ven.z0+(ven.pt?18:8),wide?46:0);return to((ven.x0+ven.x1)/2,(ven.z0+ven.z1)/2,Math.min(11,up?Math.min(f.h/a,f.w/b):Math.min(f.w/a,f.h/b)),ms)}to(0,0,smin(),ms)}
const zoom=(a,b,k)=>{const p=inv(a,b);s*=k;s=Math.min(26,Math.max(smin(),s));const q=inv(a,b);cx+=p[0]-q[0];cy+=p[1]-q[1];lim();ask()};
const P=new Map();let mv=0,last=0,t0=0,vel=null;const xy=e=>{const b=cv.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top]};
const shift=(a,b)=>{if(up){cy-=a/s;cx+=b/s}else{cx-=a/s;cy-=b/s}};
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);an=null;P.set(e.pointerId,xy(e));if(P.size===1){mv=0;t0=e.timeStamp;vel=[0,0,e.timeStamp]}else mv=99;cb.used?.()});
cv.addEventListener('pointermove',e=>{const o=P.get(e.pointerId);if(!o)return;const n=xy(e);if(P.size===1){const a=n[0]-o[0],b=n[1]-o[1];mv+=Math.hypot(a,b);if(mv<6)return;shift(a,b);const dt=Math.max(1,e.timeStamp-vel[2]);vel=[a/dt,b/dt,e.timeStamp];P.set(e.pointerId,n);lim();ask()}
 else if(P.size===2){const q=[...P.entries()].find(([k])=>k!==e.pointerId)[1],D=Math.hypot(o[0]-q[0],o[1]-q[1])||1,E=Math.hypot(n[0]-q[0],n[1]-q[1])||1;shift((n[0]-o[0])/2,(n[1]-o[1])/2);P.set(e.pointerId,n);zoom((n[0]+q[0])/2,(n[1]+q[1])/2,E/D)}});
const end=e=>{if(!P.delete(e.pointerId)||e.type!=='pointerup'||P.size)return;if(mv<6){const p=xy(e);if(e.timeStamp-last<320){last=0;const f=inv(...p),k=s;to(f[0],f[1],Math.min(26,k*2.2),300);return}last=e.timeStamp;tap(...p);return}
 if(mv<90&&e.timeStamp-vel[2]<60&&!still.matches){let[a,b]=vel;const me=an={};let n0=performance.now();(function f(){if(an!==me)return;const n=performance.now(),dt=Math.min(40,n-n0);n0=n;shift(a*dt,b*dt);lim();ask();const k=Math.pow(.995,dt);a*=k;b*=k;if(Math.hypot(a,b)>.02)requestAnimationFrame(f);else an=null})()}};
cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
cv.addEventListener('wheel',e=>{e.preventDefault();an=null;zoom(...xy(e),Math.exp(-e.deltaY*(e.ctrlKey?.01:.0016)))},{passive:false});
function tap(a,b){for(const l of LB){const r=l.r;if(a>r[0]-5&&a<r[2]+5&&b>r[1]-5&&b<r[3]+5)return cb.venue(l.v)}
 const[x,z]=inv(a,b),c=[...CAB.values()].find(c=>c.d===d&&Math.abs(x-c.x)<=c.w/2&&Math.abs(z-c.z)<=c.h/2);if(c)return cb.cabin(c);
 const v=V.find(v=>v.d===d&&v.k!=='none'&&x>v.x0&&x<v.x1&&z>v.z0&&z<v.z1);if(v)cb.venue(named(v))}
return {
 show(b){on=b;el.hidden=!b;if(b){this.size();ask()}},
 deck(n){d=n;sel=ven=rt=null;cv.setAttribute('aria-label',`Plánek paluby ${d}, ${DECK[d][0]}`);ask()},
 cabin(c){d=c.d;sel=c;ven=null;rt=route(c);cv.setAttribute('aria-label',`Plánek paluby ${d}, kajuta ${c.no}`);ask()},
 venue(v,near){d=v.d;ven=v;wide=!near;sel=rt=null;cv.setAttribute('aria-label',`Plánek paluby ${d}, ${v.n}`);ask()},
 clear(){sel=ven=rt=null;ask()},redraw:ask,night(n){night=n;ask()},go,
 size(){const b=el.getBoundingClientRect();if(!b.width)return;W=b.width;H=b.height;R=Math.min(3,devicePixelRatio||1);if(cv.width!==Math.round(W*R)||cv.height!==Math.round(H*R)){cv.width=Math.round(W*R);cv.height=Math.round(H*R)}const o=up;up=W/H<.95;ask();return o!==up},
 key(k){const m={ArrowLeft:[60,0],ArrowRight:[-60,0],ArrowUp:[0,60],ArrowDown:[0,-60]}[k];if(m){an=null;shift(...m);lim();ask()}else if(k==='+'||k==='-')zoom(W/2,H/2,k==='+'?1.3:1/1.3)},
 get deck_(){return d},get sel_(){return sel},get ven_(){return ven},get dbg(){return {s,cx,cy,up,W,H,LB}}};
}
