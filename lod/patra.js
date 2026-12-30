import {VOID,FH,F,V,TALL,inVoid,cl} from './data.js';
import {set,put_ as put,K_,venueInto,DECKF} from './interior.js';
/* Prostory přes více pater: zábradlí kolem otvorů, schody, prosklené výtahy, balkony divadla */
const {WD,GM,GOLD,WHITE}=K_,BL='#4f74ff',Y=.10;
const LZ=[-3.95,-1.25,1.7,4.35],CAB={3:[0],4:[],5:[2],6:[3],7:[],8:[1],9:[],10:[]};
const edges=P=>P.map((a,i)=>[a,P[(i+1)%P.length]]);
// zábradlí: obklad se svítícími kosočtverci, sklo a madlo
function rail(B,P,skip,o={}){let area=0;for(const[a,b]of edges(P))area+=a[0]*b[1]-b[0]*a[1];const sg=area>0?1:-1;
 for(const[a,b]of edges(P)){const l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<.15||skip?.(a,b))continue;const ry=-Math.atan2(b[1]-a[1],b[0]-a[0]),x=(a[0]+b[0])/2,z=(a[1]+b[1])/2,nx=-(b[1]-a[1])/l*sg,nz=(b[0]-a[0])/l*sg;// normála do otvoru
  B.s.box(x,-.46,z,l+.10,.80,.12,o.c||'#ffffff',o.c||'#ffffff',ry,{l:o.l||'onyx'});B.g.box(x,.34,z,l,.62,.03,'#bfe3ea','#bfe3ea',ry);B.s.box(x,.96,z,l+.08,.07,.12,WHITE,WHITE,ry,WD);
  const n=Math.max(1,Math.round(l/.95));for(let i=0;i<n;i++){const t=(i+.5)/n,X=a[0]+(b[0]-a[0])*t,Z=a[1]+(b[1]-a[1])*t;B.s.box(a[0]+(b[0]-a[0])*i/n,.34,a[1]+(b[1]-a[1])*i/n,.05,.64,.05,GOLD,GOLD,ry,GM);if(o.d!==0){B.e.dia(X+nx*.075,-.06,Z+nz*.075,.17,.26,nx,nz,BL);B.s.dia(X-nx*.02,.65,Z-nz*.02,.15,.27,nx,nz,'#23306e');B.s.dia(X-nx*.02,.65,Z-nz*.02,.15,.27,-nx,-nz,'#23306e')}}}}
const stairs=(B,p,n,w,H=FH,c='#7a5136')=>{for(let i=0;i<n;i++){const[x,z,ry]=p((i+.5)/n),L=p(1/n),K=p(0),d=Math.hypot(L[0]-K[0],L[1]-K[1])+.06;B.s.box(x,Math.max(.02,(i+1)*H/n-.42),z,d,Math.min(.40,(i+1)*H/n),w,'#ffffff',c,ry,{l:'onyx',lt:'koberec'});for(const q of[-1,1])if(i%2===0){const X=x+Math.sin(ry)*q*w/2,Z=z+Math.cos(ry)*q*w/2;B.s.cyl(X,(i+1)*H/n,Z,.025,.92,GOLD,GOLD,6,.025,GM)}for(const q of[-1,1]){const X=x+Math.sin(ry)*q*w/2,Z=z+Math.cos(ry)*q*w/2;B.s.box(X,(i+1)*H/n+.90,Z,d+.04,.07,.09,WHITE,WHITE,ry,WD);B.g.box(X,(i+1)*H/n+.05,Z,d,.8,.02,'#bfe3ea','#bfe3ea',ry)}}};
function atrium(B,d){const P=VOID[d]?.[0];
 // šachta: sloupy mezi výtahy, zrcadlové kosočtverce, kabiny
 const zs=[-5.55,-2.6,.22,3.02,5.6];if(d<11){for(const z of zs){B.s.box(38.6,0,z,1.9,FH,.42,'#ffffff','#ffffff',0,{l:'dyha'});B.s.box(37.62,0,z,.05,FH,.30,'#ffffff','#ffffff',0,{l:'onyx'});B.e.dia(37.58,.75,z,.12,.2,-1,0,BL);B.e.dia(37.58,2.2,z,.12,.2,-1,0,BL)}
  LZ.forEach((z,i)=>{B.s.box(39.42,0,z,.08,FH,2.3,'#3a2a20','#3a2a20');for(const y of[.75,1.55,2.35])for(const e of[-.55,.55])B.s.dia(39.36,y,z+e,.42,.40,-1,0,'#d9b86a');if(CAB[d]?.includes(i)){put(B,'lift',37.5,.25,z,Math.PI/8,null,1,.98);B.g.cyl(37.5,.4,z,1.02,1.85,'#bfe3ea','#bfe3ea',8);B.e.cyl(37.5,2.2,z,.8,.05,'#ffe2a8','#ffe2a8',8)}for(const e of[-.95,.95])B.s.box(38.0,0,z+e,.06,FH,.05,GOLD,GOLD,0,GM)})}
 // obloukové schody 3→4→5
 if(d===3||d===4){const C=18.9,r=6.15,H=FH;stairs(B,t=>{const a=(-.72+t*1.44);return[C+Math.cos(a)*r,Math.sin(a)*r,Math.atan2(-Math.cos(a),-Math.sin(a))+Math.PI/2]},18,1.55,H,'#8a2f2c')}
 if(P&&d<11)rail(B,P,(a,b)=>(a[0]>36.5&&b[0]>36.5)||(d===4&&Math.max(a[0],b[0])<24.7&&Math.max(a[1],b[1])<0&&false));
 if(d===5||d===4){B.s.box(23.35,-.1,4.95,2.0,.16,1.0,WHITE,WHITE,.0,WD)}
 // rozsvícené lampy pod stropem spodní části
 if(d===5)for(const[x,z]of[[24.6,0],[26.8,-2.7],[26.8,2.7],[29.2,-4.6],[29.2,4.6],[29.4,0]])for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)B.e.box(x+(i+j)*.36,2.55,z+(i-j)*.36,.44,.05,.44,'#fff0d6',undefined,Math.PI/4)}
function theatre(B,d){const P=VOID[d]?.[1];
 // jeviště přes tři patra
 for(let i=0;i<14;i++)B.s.box(95.2,0,-6.5+(i+.5)*.93,.16,FH,.86,i%2?'#26329a':'#1f2a80','#1f2a80',0,{l:'koberec'});if(d<5)B.e.box(95.05,d===3?1.2:0,0,.03,d===3?FH-1.2:2.2,8,'#4a6cff');
 for(const q of[-1,1]){for(const e of[0,.7,1.4])B.s.cyl(86.9,0,q*(7.4+e),.26,FH,'#d8b48a','#d8b48a',14,.26,{l:'onyx',r:.2});B.s.box(88.6,0,q*9.6,3.2,FH,.2,'#4a2f26','#4a2f26',0,{l:'dyha'});if(d===4){B.s.box(87.2,.8,q*10.6,.2,1.7,2.4,'#22262a','#22262a');B.e.box(87.08,.9,q*10.6,.02,1.5,2.2,'#6fa8ff')}}
 if(d===5){B.s.box(87.0,1.6,0,1.0,1.3,16.5,'#5a2f22','#5a2f22',0,{l:'dyha'});for(let i=0;i<12;i++)B.e.box(86.45,2.0,-7+i*1.27,.04,.35,.5,'#7a8cff')}
 if(!P)return;rail(B,P,(a,b)=>Math.min(a[0],b[0])>85.2,{d:0,c:'#d9a86a',l:'dyha'});
 // řady sedadel podél podkovy
 const r0=d===4?7.1:6.9,T=d===4?[.75,1.95,3.15]:[.75,1.95,3.75,4.95,6.15,7.35],up=d===4?.20:.27;T.forEach((t,k)=>{const r=r0+t,y=k*up,sg=(x,z,ry,l)=>{if(k)B.s.box(x,Y,z,1.22,y,l,'#ffffff','#ffffff',ry,{l:'divadlo'})};
  const n=Math.round(Math.PI*r/.68);for(let i=0;i<n;i++){const a=-Math.PI/2+(i+.5)/n*Math.PI,x=75-Math.cos(a)*r,z=Math.sin(a)*r;if(x<61.2)continue;sg(x,z,a,Math.PI*r/n+.12);if(Math.abs(Math.abs(a)-.55)<.05||Math.abs(Math.abs(a)-1.2)<.05)continue;put(B,'seat',x,Y+y,z,a,k%2?'#ffffff':'#f0d9c4')}
  for(const q of[-1,1])for(let i=0;i<13;i++){const x=75.35+i*.7,z=q*r;if(Math.abs(z)>14.6)continue;sg(x,z,q*Math.PI/2,.74);if(i===5)continue;put(B,'seat',x,Y+y,z,Math.atan2(z,92-x),k%2?'#ffffff':'#f0d9c4')}})}
function dineUp(B,d,i,st){rail(B,VOID[d][i],(a,b)=>false,{d:0,c:'#e6cfa2'})}
function dineStairs(B,o){for(const q of[-1,1])stairs(B,t=>{const x=o[0]+(o[2]-o[0])*t,z=q*(o[1]+(o[3]-o[1])*t);return[x,z,-Math.atan2(q*(o[3]-o[1]),o[2]-o[0])]},14,1.25,FH,'#7a2430')}
// části, které patří k palubě vždy
export function voids(d){const B=set();if(d>2&&d<11)atrium(B,d);if(d>2&&d<6)theatre(B,d);
 if(d===3){dineStairs(B,[-3.2,4.15,2.0,4.15]);dineStairs(B,[-121.6,5.5,-116.6,5.2])}
 if(d===4){dineUp(B,4,2);dineUp(B,4,3)}
 if(d===10)rail(B,VOID[10][1],(a,b)=>Math.max(a[0],b[0])<-87,{d:0,c:'#d9b06a'});
 if(d===9){for(const q of[-1,1])stairs(B,t=>[-90.4+t*2.6,q*(1.0+t*.9),-Math.atan2(q*.9,2.6)],12,1.0,FH,'#7a2430')}
 if(d===10||d===11)lidoRail(B,d);return B}
const LH={10:[-18.6,10.3,9.8],11:[-23.3,11,10.4]},lidoP=d=>{const[a,b,w]=LH[d],c=2.2;return[[a,-w+c],[a+c,-w],[b-c,-w],[b,-w+c],[b,w-c],[b-c,w],[a+c,w],[a,w-c]]};
function lidoRail(B,d){for(const[a,b]of edges(lidoP(d))){const l=Math.hypot(b[0]-a[0],b[1]-a[1]),ry=-Math.atan2(b[1]-a[1],b[0]-a[0]),x=(a[0]+b[0])/2,z=(a[1]+b[1])/2;B.s.box(x,-.42,z,l+.1,.62,.14,'#f4f2ec','#f4f2ec',ry);for(const y of[-.25,-.08])B.s.box(x,y,z,l+.12,.05,.17,'#b0683a','#b0683a',ry);B.g.box(x,.2,z,l,.75,.03,'#9fdbe6','#9fdbe6',ry);B.s.box(x,.95,z,l+.08,.07,.12,WHITE,WHITE,ry,WD);const n=Math.round(l/1.5);for(let i=0;i<n;i++)B.s.box(a[0]+(b[0]-a[0])*i/n,.1,a[1]+(b[1]-a[1])*i/n,.05,.88,.05,'#f4f2ec','#f4f2ec',ry)}}
// zatahovací prosklená střecha nad bazénem a skleněný jehlan nad atriem
function lidoRoof(B){const R=t=>[Math.sin(t)*10.6,2.6+Math.cos(t)*1.9*1.0],N=10,a0=1.35;for(let x=-22.5;x<11;x+=3){for(let i=0;i<N;i++){const p=R(-a0+2*a0*i/N),q=R(-a0+2*a0*(i+1)/N),l=Math.hypot(q[0]-p[0],q[1]-p[1]),z=(p[0]+q[0])/2,y=(p[1]+q[1])/2,s=(q[1]-p[1]);for(const e of[0,.75]){B.s.quad([x-.08,p[1]+e,p[0]],[x-.08,q[1]+e,q[0]],[x+.08,q[1]+e,q[0]],[x+.08,p[1]+e,p[0]],[0,1,0],[.92,.92,.9],[[0,0],[1,0],[1,1],[0,1]]);B.s.quad([x-.08,p[1]+e,p[0]],[x-.08,q[1]+e,q[0]],[x-.08,q[1]+e-.14,q[0]],[x-.08,p[1]+e-.14,p[0]],[-1,0,0],[.85,.85,.83],[[0,0],[1,0],[1,1],[0,1]])}B.s.box(x,y,z,.05,.75,.05,'#f4f2ec');if(x<7.5){B.g.quad([x,p[1]+.8,p[0]],[x+3,p[1]+.8,p[0]],[x+3,q[1]+.8,q[0]],[x,q[1]+.8,q[0]],[0,1,0],[.55,.8,.9],[[0,0],[1,0],[1,1],[0,1]]);B.s.box(x+1.5,q[1]+.78,q[0],3,.06,.07,'#f4f2ec')}}}}
function atriumRoof(B){const P=[[28.9,0],[31.8,-5.5],[39.4,-5.5],[39.4,5.5],[31.8,5.5]],T=[35.2,3.4,0];for(const[a,b]of edges(P)){const l=Math.hypot(b[0]-a[0],b[1]-a[1]);B.g.quad([a[0],.4,a[1]],[b[0],.4,b[1]],T,T,[0,1,0],[.5,.75,.85],[[0,0],[1,0],[1,1],[0,1]]);B.s.box((a[0]+b[0])/2,0,(a[1]+b[1])/2,l+.1,.42,.2,'#f4f2ec','#f4f2ec',-Math.atan2(b[1]-a[1],b[0]-a[0]));for(let k=0;k<=2;k++){const x=a[0]+(b[0]-a[0])*k/2,z=a[1]+(b[1]-a[1])*k/2,ux=(b[0]-a[0])/l*.07,uz=(b[1]-a[1])/l*.07;B.s.quad([x-ux,.45,z-uz],[x+ux,.45,z+uz],[T[0]+ux,T[1]+.05,T[2]+uz],[T[0]-ux,T[1]+.05,T[2]-uz],[0,1,0],[.9,.9,.88],[[0,0],[1,0],[1,1],[0,1]])}}}
// patra nad spodní palubou jako řez
export function tall(t,d){const B=set(),b=t.b;const lido=t.n.startsWith('Lido'),atr=t.n.startsWith('Atrio');
 const box=atr&&d>5?[31.1,41.4,-8.2,8.2]:lido&&d===11?[-24.5,12.6,-16.4,16.4]:b,G=[[box[0],box[2]],[box[1],box[2]],[box[1],box[3]],[box[0],box[3]]];
 const hs=(lido?[lidoP(d)]:VOID[d]||[]).filter(P=>P.some(p=>p[0]>box[0]&&p[0]<box[1]&&p[1]>box[2]&&p[1]<box[3])).map(P=>P.map(([x,z])=>[cl(x,box[0]+.05,box[1]-.05),cl(z,box[2]+.05,box[3]-.05)]));
 if(d<11||lido){const[tn,tc]=DECKF(d);B.f.shape(G,hs,.02,atr&&d<6?'sachovnice':tn,tc);B.s.shape(G,hs,-.32,'plain','#efe8da',1);for(const[p,q]of edges(G)){const l=Math.hypot(q[0]-p[0],q[1]-p[1]);B.s.box((p[0]+q[0])/2,-.32,(p[1]+q[1])/2,l,.34,.06,'#e9e2d2','#e9e2d2',-Math.atan2(q[1]-p[1],q[0]-p[0]))}}
 if(atr){if(d<11)atrium(B,d);else atriumRoof(B)}
 else if(lido){lidoRail(B,d);if(d===10)for(const v of V)if(v.d===10&&v.k==='sun')venueInto(v,B);if(d===11)lidoRoof(B);for(const q of[-1,1])if(d===10)for(const x of[-15.6,-9.4,-3.2,3.0,8.6])B.s.box(x,.02,q*10.4,.5,FH-.3,.5,'#a5643a','#a5643a',0,{l:'dyha'})}
 else for(const v of V)if(v.d===d&&v.x0>b[0]-1.5&&v.x1<b[1]+1.5&&v.z0>b[2]-1.5&&v.z1<b[3]+1.5||v.d===d&&t.n.startsWith('Teatro')&&v.k==='theatre'){venueInto(v,B);if(v.k==='theatre')theatre(B,d)}
 if(d===4&&t.n.includes('Borgogna'))dineUp(B,4,2);if(d===4&&t.n.includes('Orl'))dineUp(B,4,3);if(d===10&&!lido&&!atr)rail(B,VOID[10][1],(a,b)=>Math.max(a[0],b[0])<-87,{d:0,c:'#d9b06a'});
 return B}
