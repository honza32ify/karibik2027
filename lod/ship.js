import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {NOS,DECK,TYPES,CAB,HALL,V,VENUES,LIFTS,FH,F,idx,px,cl,mix,ss,bowX,sternX,hullHW,hullTop,hullProf,PLATE,HOLE,VOID,TALL,tallOf,TOP,plateHW,inHall,door,route} from './data.js';
import {createControls} from './controls.js';
import {Bld,MAT,meshes,base,detail,frame,WH,DECKF,tile} from './interior.js';
import {deckU,loadTiles,loadFurn,lightmap,sliced} from './deckmat.js';
import {voids,tall as tallSet} from './patra.js';
import {icon} from './icons.js';
import {loadExt,createSky,createSea} from './ext.js';
export * from './data.js';
export function createShip(el,labelsEl,cb){
const r=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});r.setPixelRatio(Math.min(2,devicePixelRatio));r.localClippingEnabled=true;r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.shadowMap.autoUpdate=false;r.toneMapping=THREE.NeutralToneMapping;el.append(r.domElement);
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(32,1,1,9000);
const TL=new THREE.TextureLoader();let texN=0;const ldt=(u,c)=>{texN++;const t=TL.load(u,()=>{texN--;texIn()},undefined,()=>{texN--;texIn()});if(c)t.colorSpace=u.includes('obloha')?THREE.NoColorSpace:THREE.SRGBColorSpace;return t};let texIn=()=>{};
const SUN=new THREE.Vector3(.42,.60,.68).normalize();
const sun=new THREE.DirectionalLight('#fff3dc',2.6);sun.castShadow=true;sun.shadow.mapSize.set(r.capabilities.maxTextureSize>=8192?4096:2048,r.capabilities.maxTextureSize>=8192?4096:2048);sc.add(sun,sun.target);
const hemi=new THREE.HemisphereLight('#dff6ff','#2a8fa0',.7);sc.add(hemi);
const cut=new THREE.Plane(new THREE.Vector3(0,-1,0),90),CP=[cut];
const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.5,metalness:0,...o});
const shellM=(c,o={})=>M(c,{clippingPlanes:CP,side:THREE.DoubleSide,...o});
const lit=[];
// textury oken
function tex(draw,w=1024,h=64){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const white=shellM('#ffffff',{roughness:.38}),plain=shellM('#f3f6f7'),blue=shellM('#1a6fa3',{roughness:.12,metalness:.1,transparent:true,opacity:.86}),orange=shellM('#f58220'),yellow=shellM('#ffb81c',{roughness:.4}),black=shellM('#1b2328'),steel=shellM('#cfd8dc',{metalness:.3});
const glassRoof=shellM('#8fd6e8',{roughness:.05,transparent:true,opacity:.42,metalness:.1});

const shell=new THREE.Group(),root=new THREE.Group();root.add(shell);sc.add(root);
const add=(g,geo,mat,sh=true)=>{const m=new THREE.Mesh(geo,mat);m.castShadow=sh;m.receiveShadow=true;g.add(m);return m};
const box=(g,mat,x,y,z,a,b,c)=>{const m=add(g,new THREE.BoxGeometry(a,b,c),mat);m.position.set(x,y,z);return m};


const wmPoly=0;const poly=pr=>[...pr.map(p=>[p[0],-p[1]]),...[...pr].reverse()];
let ext=null;const ready=loadExt(ldt,CP).then(async g=>{await loadFurn();furnIn();loadTiles('tx/dlazdice.jpg').then(()=>{dirty=true},()=>{});ext=g;shell.add(g);if(mode==='deck'&&!G[deck].det)build(deck);apply();g.userData.night(night);r.shadowMap.needsUpdate=true;dirty=true;cb.ready?.()});
/* ---------- paluby zevnitř ---------- */
const slabSide=M('#ffffff',{roughness:.45}),wallM=M('#ffffff',{roughness:.6});
const doorM=M('#ffffff',{roughness:.5}),ceilM=M('#f6f3ec',{roughness:.9,side:THREE.DoubleSide,emissive:'#f6f3ec',emissiveIntensity:.28});
const cup=mergeGeometries([[1,1,.03,0,-.485],[1,1,.03,0,.485],[.045,1,.94,-.4775,0],[.045,1,.94,.4775,0]].map(a=>new THREE.BoxGeometry(a[0],a[1],a[2]).translate(a[3],.5,a[4])));
const G={},T=new THREE.Object3D(),pick=[];
const plateGeo=(d,hole=true)=>PLATE[d].map(pr=>{const s=new THREE.Shape(poly(pr).map(p=>new THREE.Vector2(p[0],-p[1])));const h=hole&&HOLE[d];if(h){const q=new THREE.Path(),R=3,[a,b,w]=h;q.moveTo(a+R,-w);q.lineTo(b-R,-w);q.quadraticCurveTo(b,-w,b,-w+R);q.lineTo(b,w-R);q.quadraticCurveTo(b,w,b-R,w);q.lineTo(a+R,w);q.quadraticCurveTo(a,w,a,w-R);q.lineTo(a,-w+R);q.quadraticCurveTo(a,-w,a+R,-w);s.holes.push(q)}if(hole)for(const P of VOID[d]||[])if(P[0][0]>pr[0][0]&&P[0][0]<pr[pr.length-1][0])s.holes.push(new THREE.Path(P.map(p=>new THREE.Vector2(p[0],-p[1]))));return s});
for(const d of NOS){const g=new THREE.Group();g.position.y=F(d);root.add(g);const o=G[d]={g,low:new THREE.Group(),det:null,list:[...CAB.values()].filter(c=>c.d===d)};
 plateGeo(d).forEach(s=>{const eg=new THREE.ExtrudeGeometry(s,{depth:.34,bevelEnabled:false}).rotateX(-Math.PI/2).translate(0,-.3,0),P=eg.attributes.position,n=P.count,[tn,tc]=DECKF(d),k=new THREE.Color(tc),aT=new Float32Array(n*3),aC=new Float32Array(n*3),aR=new Uint8Array(n*4);for(let i=0;i<n;i++){aT.set([P.getX(i),P.getZ(i),tile(tn)],i*3);k.toArray(aC,i*3);aR.set([255,d>8?170:235,0,0],i*4)}eg.setAttribute('aT',new THREE.BufferAttribute(aT,3));eg.setAttribute('color',new THREE.BufferAttribute(aC,3));eg.setAttribute('aR',new THREE.BufferAttribute(aR,4,true));const m=add(g,eg,[MAT.f,slabSide]);m.userData.deck=d;pick.push(m)});
 o.base=new THREE.Group();o.vp=new THREE.Group();g.add(o.base,o.vp);
 // jednoduché kajuty pro rozložený pohled
 const L=o.list;if(L.length){const fl=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),M('#fff',{roughness:.75}),L.length),wa=new THREE.InstancedMesh(cup,wallM,L.length),k=new THREE.Color();L.forEach((c,i)=>{T.scale.set(c.w*.98,.12,c.h*.98);T.position.set(c.x,.1,c.z);T.updateMatrix();fl.setMatrixAt(i,T.matrix);fl.setColorAt(i,k.set(TYPES[c.t][1]));T.scale.set(c.w,1.35,c.h);T.position.y=.1;T.updateMatrix();wa.setMatrixAt(i,T.matrix)});wa.castShadow=true;fl.receiveShadow=wa.receiveShadow=true;o.low.add(fl,wa);g.add(o.low)}}
const vis=(m,b)=>{m.visible=b};let tl=null;const TP=new THREE.Plane(new THREE.Vector3(0,0,-1),0),TG=new Map();let TM=null;
// patra nad spodní palubou, postaví se při prvním zobrazení
function tallUp(t){if(TG.has(t))return TG.get(t);TM??=sliced([TP]);const g=new THREE.Group();for(const d of t.up){const q=new THREE.Group();q.position.y=F(d);meshes(tallSet(t,d),q,TM);g.add(q)}root.add(g);TG.set(t,g);return g}
function furnIn(){for(const d of NOS){meshes(base(d),G[d].base);if(d>2&&d<12)meshes(voids(d),G[d].vp)}if(mode==='deck'&&!G[deck].det)build(deck);apply()}
// podrobná paluba se postaví, až když je potřeba; v paměti zůstávají poslední tři
const kept=[];
function build(d){const o=G[d];const i=kept.indexOf(d);if(i>=0)kept.splice(i,1);kept.push(d);if(kept.length>3){const x=kept.shift(),q=G[x];q.det.traverse(m=>{if(m.isMesh){m.geometry.dispose();m.material.map&&m.userData.own&&(m.material.map.dispose(),m.material.dispose())}});q.g.remove(q.det);q.det=null}
 if(o.det||!ext)return;const{B,L,lamps}=detail(d),g=o.det=new THREE.Group();meshes(B,g);
 const DR=o.doors=L.filter(door);if(DR.length){const dm=o.dm=new THREE.InstancedMesh(mergeGeometries([new THREE.BoxGeometry(.86,1.94,.045).translate(.43,.97,0),new THREE.BoxGeometry(.12,.03,.09).translate(.74,.95,0)]),doorM,DR.length),k=new THREE.Color();dm.castShadow=dm.receiveShadow=true;DR.forEach((c,i)=>{setDoor(o,i,0);dm.setColorAt(i,k.set('#a8643a'))});g.add(dm);
  // čísla kajut vedle dveří
  const cv=document.createElement('canvas');cv.width=1024;cv.height=1024;const x=cv.getContext('2d');x.textAlign='center';x.textBaseline='middle';x.font='800 27px system-ui,sans-serif';const ps=[];DR.forEach((c,i)=>{const a=i%12,b=Math.floor(i/12),X=a*85,Y=b*40;x.fillStyle='#17313c';x.fillRect(X,Y,85,40);x.fillStyle='#ffd98a';x.fillText(c.no,X+42.5,Y+21);const p=new THREE.PlaneGeometry(.46,.215),u=p.attributes.uv;for(let q=0;q<4;q++)u.setXY(q,(X+2+u.getX(q)*81)/1024,1-(Y+2+(1-u.getY(q))*36)/1024);const f=c.dr,sd=.72*(f.m||1);p.rotateY(Math.atan2(f.a,f.b));p.translate(f.x+f.a*.02+(f.b?sd:0),1.5,f.z+f.b*.02+(f.a?sd:0));ps.push(p)});
  const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;const pl=new THREE.Mesh(mergeGeometries(ps),new THREE.MeshBasicMaterial({map:t}));pl.userData.own=1;g.add(pl)}
 // strop, je vidět jen při procházce
 const ce=o.ceil=new THREE.Group();const top=(x0,x1,z0,z1)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(x1-x0,z1-z0).rotateX(-Math.PI/2),ceilM);m.position.set((x0+x1)/2,WH-.004,(z0+z1)/2);ce.add(m)};
 if(d<9)PLATE[d].forEach(pr=>{const m=new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(poly(d>5?pr.map(p=>[p[0],Math.min(p[1],15.9)]):pr).map(p=>new THREE.Vector2(p[0],-p[1])))).rotateX(-Math.PI/2),ceilM);m.position.y=WH-.004;ce.add(m)});
 else if(d<12){for(const[x]of LIFTS(d))top(x-8,x+10,-6,6);for(const h of HALL[d])top(h[0]-.35,h[1]+.35,h[2]-.35,h[3]+.35);for(const c of L)top(c.x-c.w/2,c.x+c.w/2,c.z-c.h/2,c.z+c.h/2);for(const v of V)if(v.d===d&&!['pool','sun','aperol','terrace','lidobar'].includes(v.k))top(v.x0,v.x1,v.z0,v.z1)}
 if(d<12){const lg=lamps.geo();if(lg)ce.add(new THREE.Mesh(lg,MAT.e))}
 ce.visible=false;g.add(ce);o.g.add(g)}
function setDoor(o,i,open){const c=o.doors[i],f=c.dr;// závěs na straně blíž ke stěně kajuty
 const dir=f.b?[f.m,0]:[0,f.m],hx=f.x-dir[0]*.43-f.a*.035,hz=f.z-dir[1]*.43-f.b*.035;T.scale.set(1,1,1);T.position.set(hx,.05,hz);const to=open?[-f.a,-f.b]:dir;T.rotation.set(0,Math.atan2(-to[1],to[0]),0);T.updateMatrix();o.dm.setMatrixAt(i,T.matrix);o.dm.instanceMatrix.needsUpdate=true;T.rotation.set(0,0,0)}
const doorOf=(c,open)=>{const o=G[c.d],i=o.doors?.indexOf(c)??-1;if(o.det&&i>=0)setDoor(o,i,open)};
const skyO=createSky(ldt,SUN);sc.add(skyO.mesh);const sea=createSea(ldt,skyO);sc.add(sea);
// odrazy okolí: obloha nahoře, moře dole
const envS=new THREE.Scene();{const m=skyO.mesh.clone();m.scale.setScalar(.01);envS.add(m);const f=new THREE.Mesh(new THREE.CircleGeometry(75,32).rotateX(-Math.PI/2).translate(0,-3,0),new THREE.MeshBasicMaterial({color:'#2b6f86'}));envS.add(f)}
const pm=new THREE.PMREMGenerator(r);function envUp(){const o=sc.environment;skyO.U.gray.value=.55;sc.environment=pm.fromScene(envS,0,.1,200).texture;skyO.U.gray.value=0;o?.dispose();dirty=true}
texIn=()=>{if(!texN)envUp();dirty=true};

/* vybraná kajuta a cesta */
const mk=new THREE.Group(),mkm=new THREE.MeshBasicMaterial({color:'#ff7a00'}),fr=[];{for(let i=0;i<4;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),mkm);fr.push(m);mk.add(m)}mk.visible=false;sc.add(mk)}
const rt=new THREE.Group();sc.add(rt);const rtm=new THREE.MeshBasicMaterial({color:'#ff7a00',depthTest:false,transparent:true,opacity:.95}),rtw=new THREE.MeshBasicMaterial({color:'#ff9a3d'});
function drawRoute(q){rt.children.forEach(m=>m.geometry.dispose());rt.clear();if(!q)return;const mkG=(w,h,y)=>{const G2=[];for(let i=1;i<q.pts.length;i++){const a=q.pts[i-1],b=q.pts[i],n=Math.hypot(b[0]-a[0],b[1]-a[1]);G2.push(new THREE.BoxGeometry(n+w,h,w).rotateY(-Math.atan2(b[1]-a[1],b[0]-a[0])).translate((a[0]+b[0])/2,y,(a[1]+b[1])/2))}G2.push(new THREE.CylinderGeometry(w*2,w*2,h,28).translate(q.pts[0][0],y+.01,q.pts[0][1]));return mergeGeometries(G2.map(x=>x.toNonIndexed()))};
 const m=new THREE.Mesh(mkG(.3,.06,.12),rtm);m.renderOrder=5;const n=new THREE.Mesh(mkG(.16,.012,.06),rtw);n.visible=false;rt.add(m,n)}

/* ---------- stav ---------- */
const amb=new THREE.AmbientLight('#fff1dc',0);sc.add(amb);
const BG=[new THREE.Color('#8ccbe0'),new THREE.Color('#06303d')];let pause=false,hold=false,mode='ship',deck=null,sel=null,ven=null,ex=0,dirty=true,tw=null,W=1,H=1,piv=null,night=false,WK=null,lastS='';const still=matchMedia('(prefers-reduced-motion:reduce)');
const yOf=d=>F(d)+ex*(idx(d)*(tall()?16:11)-20),SY=1.14,EYE=1.62;
const V3=(x,y,z)=>new THREE.Vector3(x,y,z),tall=()=>W/H<.95;
const ct=createControls(cam,r.domElement,{pad:()=>cb.pad?.()||{t:0,b:0,r:0},level:()=>mode==='deck'?F(deck):mode==='all'?-14:3,
 pick:rc=>{if(mode==='deck'){const p=rc.ray.intersectPlane(new THREE.Plane(V3(0,1,0),-F(deck)-.7),V3());return p&&Math.abs(p.x)<150&&Math.abs(p.z)<22?p:null}const h=rc.intersectObjects(mode==='all'?pick:ext?ext.children:pick,false)[0];return h?.point},
 pivot:p=>{piv=p?p.clone():null;dirty=true},used:()=>cb.used?.(),instant:()=>!!WK,flat:()=>mode==='deck',whole:()=>mode==='ship'?MID:null,
 tap:rc=>tap(rc),hit:(x,y)=>{if(tw||WK)return;for(const l of LB)if(l.fn&&l.R){const w=(l.m?l.pt?30:38:l.w)/2+4,h=(l.m?l.pt?30:38:l.h)/2+4;if(Math.abs(x-l.x)<w&&Math.abs(y-l.y)<h)return l.fn}},double:p=>{if(WK||tw)return;if(mode==='ship'){const d=dAt(p.y);if(d)cb.deck(d);return}const s=cam.position.clone().sub(ct.target),k=cl(s.length()*.45,14,400);fly({t:p.clone().setY(ct.target.y),p:p.clone().setY(ct.target.y).add(s.setLength(k))},600)},
 look:(dx,dy)=>{if(!WK)return;WK.yaw+=dx*.0045;WK.pit=cl(WK.pit+dy*.0035,-.9,.9);WK.hand=performance.now();dirty=true}});
const dAt=y=>[...NOS].reverse().find(d=>y>=F(d)-.1)||(y>1.5?1:null);
function apply(){lamps2();const tv=tl&&mode==='deck'&&deck===tl.d&&ex<.01&&!WK&&!!ext&&G[3].base.children.length>0;if(tv){tallUp(tl);TP.constant=tl.zc}for(const[t,g]of TG)g.visible=!!tv&&t===tl;const all=ex>.01,show=mode==='deck'?deck:null;for(const d of NOS){const o=G[d];o.g.position.y=yOf(d);o.g.scale.y=WK&&d===deck?SY:1;const full=all||(!show?d>8||!ext:F(d)<cut.constant-.01&&(!WK||d===show));o.g.visible=full;o.vp.visible=!all&&(show?d===show||d<show&&!WK:d>8);const det=d===show&&!all&&o.det;o.low.visible=all;for(const m of o.base.children){const k=m.userData.k;if(k==='i')m.visible=!all;if(k==='j')m.visible=!all&&!!show&&(d===show||d>show||d===3&&show>3&&show<11||d===4&&show===5||d===9&&show===10)}if(o.det)o.det.visible=!!det;if(o.ceil)o.ceil.visible=!!(WK&&det)}
 shell.visible=ex<.01;sea.visible=ex<.5;rt.visible=mk.visible&&!WK?.free;if(sel&&mk.visible)mk.position.y=rt.position.y=yOf(sel.d);const w=!!WK;mk.children.forEach(m=>m.visible=!w);if(rt.children[1]){rt.children[0].visible=!w;rt.children[1].visible=w}r.shadowMap.needsUpdate=true;dirty=true}
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function fly(o,ms=1000){const s={p:cam.position.clone(),t:ct.target.clone(),c:cut.constant,e:ex},t0=performance.now();ct.enabled=false;ct.stop();const chg=(o.c!=null&&Math.abs(o.c-s.c)>.001)||(o.e!=null&&Math.abs(o.e-s.e)>.001);tw=n=>{const k=still.matches?1:cl((n-t0)/ms),q=ease(k);ct.target.lerpVectors(s.t,o.t,q);const a=new THREE.Spherical().setFromVector3(s.p.clone().sub(s.t)),b=new THREE.Spherical().setFromVector3(o.p.clone().sub(o.t));let dt=b.theta-a.theta;if(dt>Math.PI)dt-=2*Math.PI;if(dt<-Math.PI)dt+=2*Math.PI;cam.position.setFromSpherical(new THREE.Spherical(mix(a.radius,b.radius,q),mix(a.phi,b.phi,q),a.theta+dt*q)).add(ct.target);cam.lookAt(ct.target);
  if(o.c!=null)cut.constant=mix(s.c,o.c,q);if(o.e!=null)ex=mix(s.e,o.e,q);if(chg||k>=1)apply();dirty=true;if(k>=1){tw=null;ct.enabled=true;ct.focus=null;o.done?.()}};dirty=true}
const sph=(t,rad,phi,th)=>({t,p:V3(rad*Math.sin(phi)*Math.sin(th),rad*Math.cos(phi),rad*Math.sin(phi)*Math.cos(th)).add(t)});
const fit=(w,h)=>{const v=Math.tan(cam.fov*Math.PI/360);const p=cb.pad?.()||{t:0,b:0,r:0};return Math.max(h/2/v*H/Math.max(120,H-p.t-p.b),w/2/(v*cam.aspect)*W/Math.max(120,W-p.r))};
function view(){ if(mode==='ship')return tall()?sph(V3(6,16,0),fit(178,150),1.3,1.13):sph(V3(2,14,0),fit(322,130),1.25,.6);
 if(mode==='all')return tall()?sph(V3(6,72,0),fit(205,330),1.12,1.1):sph(V3(-6,56,0),fit(400,262),1.16,.5);
 if(sel){const s=Math.sign(sel.z)||1,m=Math.max(sel.w,sel.h);return tall()?sph(V3(sel.x,F(deck),sel.z*.94),fit(m+6,m+9),.55,Math.PI*1.5+.16):sph(V3(sel.x,F(deck),sel.z*.9),fit(m+17,m+7),.62,s>0?.3:-.3)}
 if(ven&&tl&&deck===tl.d){const b=tl.b,w=b[1]-b[0],q=b[3]-b[2],c=V3((b[0]+b[1])/2,F(tl.d)+tl.h*.46,Math.min(tl.zc,(b[2]+b[3])/2)-1);return tall()?sph(c,fit(w*.62+q*.42,tl.h+q*.6),1.12,tl.th):sph(c,fit(w*.95+q*.45,tl.h+q*.6),1.12,tl.th)}
 if(ven){const w=ven.x1-ven.x0,h=ven.z1-ven.z0,c=V3((ven.x0+ven.x1)/2,F(deck),(ven.z0+ven.z1)/2);return tall()?sph(c,fit(h+7,w+9),.6,Math.PI*1.5+.2):sph(c,fit(w+12,h+7),.76,.3)}
 return tall()?sph(V3(-4,F(deck),0),fit(46,262),.42,Math.PI*1.5):sph(V3(0,F(deck),2),fit(312,96),.68,.12)}
function go(ms){labels();fly({...view(),c:mode==='deck'&&deck<14?F(deck)+.02:90,e:mode==='all'?1:0},ms)}
function sunFit(){const D=cam.position.distanceTo(ct.target),h=[16,30,60,170].find(q=>q>=D*.42)||170,q=h>100?0:1,s=h/3,cx=q?Math.round(ct.target.x/s)*s:0,cz=q?Math.round(ct.target.z/s)*s:0,cy=q?ct.target.y:0,k=[h,cx,cz,cy,mode,deck].join();if(k===lastS)return;lastS=k;sun.position.set(cx+SUN.x*280,cy+SUN.y*280,cz+SUN.z*280);sun.target.position.set(cx,cy,cz);sun.target.updateMatrixWorld();Object.assign(sun.shadow.camera,{left:-h,right:h,top:h>100?120:h,bottom:h>100?-120:-h,near:20,far:560});sun.shadow.camera.updateProjectionMatrix();sun.shadow.bias=h>100?-.0006:-.00025;sun.shadow.normalBias=h>100?.25:h/700;r.shadowMap.needsUpdate=true}

/* ---------- procházka v úrovni očí ---------- */
const MID=new THREE.Vector3(0,18,0);
function walkStart(o){build(deck);WK={pts:o.pts,len:0,s:0,play:!!o.play,free:!!o.free,yaw:o.yaw||0,pit:o.pit||0,hand:0,from:{p:cam.position.clone(),t:ct.target.clone()},pos:V3(),end:o.end};let l=0;WK.cum=WK.pts.map((p,i)=>i?l+=Math.hypot(p[0]-WK.pts[i-1][0],p[1]-WK.pts[i-1][1]):0);WK.len=l;ct.look=true;ct.stop();tw=null;ct.enabled=true;cam.fov=tall()?82:62;cam.near=.08;cam.updateProjectionMatrix();if(sel)doorOf(sel,1);labels();apply();WK.pos.set(WK.pts[0][0],0,WK.pts[0][1]);if(!o.free)WK.yaw=headAt(0);stepCam();cb.walk?.(walkInfo());api.size()}
const at=s=>{const w=WK;s=cl(s,0,w.len);let i=1;while(i<w.cum.length-1&&w.cum[i]<s)i++;const a=w.pts[i-1],b=w.pts[i]||a,k=(s-w.cum[i-1])/((w.cum[i]-w.cum[i-1])||1);return [mix(a[0],b[0],k),mix(a[1],b[1],k)]};
const headAt=s=>{const w=WK;if(w.len<.1)return w.yaw;if(s>w.len-1.4&&w.end!=null)return w.end;const a=at(s),b=at(Math.min(w.len,s+1.6)),c=Math.hypot(b[0]-a[0],b[1]-a[1])>.2?b:null;return c?Math.atan2(c[0]-a[0],c[1]-a[1]):w.end??w.yaw};
const pitAt=s=>s>WK.len-1.6?-.14:-.05;
const walkInfo=()=>({s:WK.s,len:WK.len,play:WK.play,free:WK.free});
function stepCam(){const y=F(deck)+EYE,p=WK.pos;cam.position.set(p.x,y,p.z);ct.target.set(p.x+Math.sin(WK.yaw)*Math.cos(WK.pit)*3,y+Math.sin(WK.pit)*3,p.z+Math.cos(WK.yaw)*Math.cos(WK.pit)*3);cam.lookAt(ct.target);dirty=true}
function step(n,dt){const w=WK;if(w.to){const d=w.to.clone().sub(w.pos),l=d.length(),m=Math.min(l,dt*(still.matches?1e3:Math.max(3,l*2.4)));if(l<.02)w.to=null;else w.pos.add(d.multiplyScalar(m/l));stepCam();return}
 if(w.play){w.s=Math.min(w.len,w.s+dt*2.6);const p=at(w.s);w.pos.set(p[0],0,p[1]);if(n-w.hand>900){let a=headAt(w.s)-w.yaw;a=Math.atan2(Math.sin(a),Math.cos(a));w.yaw+=a*Math.min(1,dt*2.6);w.pit+=(pitAt(w.s)-w.pit)*Math.min(1,dt*2);if(w.s>=w.len&&Math.abs(a)<.02)w.play=false}else if(w.s>=w.len)w.play=false;stepCam();cb.walk?.(walkInfo())}
 else if(w.hand&&n-w.hand<80)stepCam();else if(w.hand){stepCam();w.hand=0}}
function walkEnd(){if(!WK)return;const f=WK.from;WK=null;ct.look=false;if(sel)doorOf(sel,0);cam.fov=32;cam.near=1;cam.updateProjectionMatrix();cam.position.copy(f.p);ct.target.copy(f.t);cam.lookAt(ct.target);labels();apply();cb.walk?.(null)}

/* popisky: ikona s názvem, při nedostatku místa jen ikona */
let LB=[];const nums=[...Array(26)].map(()=>{const b=document.createElement('span');b.className='lb n';return b});const pvE=document.createElement('i');pvE.className='pv';
function labels(){labelsEl.textContent='';LB=[];labelsEl.append(pvE,...nums);nums.forEach(b=>b.style.visibility='hidden');if(WK)return;
 const mkL=(txt,cls,pos,pr,fn,ic,aria)=>{const b=document.createElement(fn?'button':'span');b.className='lb '+cls;if(ic)b.innerHTML=icon(ic);const s=document.createElement('span');s.textContent=txt;b.append(s);if(ic)b.setAttribute('aria-label',txt);if(fn)b.onclick=fn;labelsEl.append(b);LB.push({b,pos,pr,ic,fn,pt:cls.includes(' pt')})};
 if(mode==='deck'&&tl){const b=tl.b;[tl.d,...tl.up].forEach(d=>{if(d===11&&tl.d===3)return;mkL('Paluba '+d,'d',()=>tl.th<0?[b[0]-1.5,F(d)+1.2,b[2]]:[b[0]-1.5,F(d)+1.2,Math.min(tl.zc,b[3])],1,()=>cb.deck(d))});return}
 if(mode==='deck'){for(const v of VENUES)if(v.d===deck)mkL(v.n,'v'+(v.pt?' pt':'')+(v===ven?' on':''),()=>[(v.x0+v.x1)/2,yOf(deck)+2.4,(v.z0+v.z1)/2],v===ven?0:v.p,()=>cb.venue(v),v.ic);for(const l of LIFTS(deck))mkL('Výtahy','h',()=>[l[0],yOf(deck)+2.4,0],4,null,'lift');if(deck>2&&deck<11)mkL('Prosklené výtahy','h',()=>[37.8,yOf(deck)+2.4,0],6,null,'lift');
  if([1,2,6,7,8,9,10].includes(deck))for(const s of[-1,1])mkL(s<0?'Levá chodba':'Pravá chodba','h t',()=>[deck>8?72:8,yOf(deck)+.3,s*9],7);if(deck===4)for(const s of[-1,1])mkL('Venkovní promenáda','h t',()=>[-40,yOf(deck)+.3,s*12.3],7);if(sel)mkL('Kajuta '+sel.no,'c',()=>[sel.x,yOf(deck)+3.2,sel.z],-1)}
 if(mode==='all')for(const d of NOS)mkL(d+' '+DECK[d][0],'d',()=>[tall()?20:-135,yOf(d)+1,tall()?17:12],1,()=>cb.deck(d));
 if(mode==='deck')for(const[t,x]of[['Příď',152],['Záď',-152]])mkL(t,'q',()=>[x,mode==='deck'?yOf(deck):8,0],3)}
const pv=new THREE.Vector3();
const prj=(x,y,z)=>{pv.set(x,y,z).project(cam);return [(pv.x+1)/2*W,(1-pv.y)/2*H,pv.z<1]};
function placeLabels(){if(piv&&!WK){const[x,y,o]=prj(piv.x,piv.y,piv.z);pvE.style.cssText=`visibility:${o?'visible':'hidden'};transform:translate(${x-15}px,${y-15}px)`}else pvE.style.visibility='hidden';if(WK)return;
 const used=(cb.cover?.()||[]).slice(),far=cam.position.distanceTo(ct.target);
 const S2=[...LB].sort((a,b)=>a.pr-b.pr),box=(x,y,w,h)=>[x-w/2-2,y-h/2-2,x+w/2+2,y+h/2+2],inn=R=>R[0]>2&&R[2]<W-2&&R[1]>2&&R[3]<H-2,hit=(R,me)=>used.some(u=>u!==me&&R[0]<u[2]&&R[2]>u[0]&&R[1]<u[3]&&R[3]>u[1]);
 // nejdřív ikony všech podniků, potom názvy tam, kde se vejdou
 for(const l of S2){const[x,y,f]=prj(...l.pos());l.w??=l.b.offsetWidth;l.h??=l.b.offsetHeight;l.x=x;l.y=y;const m=l.ic&&l.pr>0&&l.pr<4,z=l.pt?30:38,R=box(x,y,m?z:l.w,m?z:l.h);l.R=f&&inn(R)&&!(l.pt&&l.pr>0&&far>190)&&!(l.pr>=4&&far>(l.pr>5?150:400))&&!hit(R)?R:null;l.m=m;if(l.R)used.push(l.R)}
 for(const l of S2){if(l.R&&l.m&&!l.pt){const R=box(l.x,l.y,l.w,l.h);if(inn(R)&&!hit(R,l.R)){used[used.indexOf(l.R)]=R;l.m=false}}l.b.style.visibility=l.R?'visible':'hidden';if(l.R){if(l.ic)l.b.classList.toggle('mini',!!l.m);const w=l.m?l.pt?30:38:l.w,h=l.m?l.pt?30:38:l.h;l.b.style.transform=`translate(${(l.x-w/2).toFixed(1)}px,${(l.y-h/2).toFixed(1)}px)`}}
 // čísla kajut při přiblížení
 let i=0;if(mode==='deck'&&far<62&&!tw){const y=F(deck)+WH,c=G[deck].list.map(k=>[Math.hypot(k.x-ct.target.x,k.z-ct.target.z),k]).filter(k=>k[0]<34).sort((a,b)=>a[0]-b[0]);for(const[,k]of c){if(i>=nums.length)break;if(k===sel)continue;const[x,Y,f]=prj(k.x,y,k.z);const R=[x-23,Y-12,x+23,Y+12];if(!f||!inn(R)||used.some(u=>R[0]<u[2]&&R[2]>u[0]&&R[1]<u[3]&&R[3]>u[1]))continue;used.push(R);const b=nums[i++];if(b.textContent!==''+k.no)b.textContent=k.no;b.style.visibility='visible';b.style.transform=`translate(${(x-20).toFixed(1)}px,${(Y-10).toFixed(1)}px)`}}
 for(;i<nums.length;i++)nums[i].style.visibility='hidden'}

/* klepnutí */
function tap(rc){if(tw)return;
 if(WK){const o=G[deck],h=rc.intersectObjects([...o.base.children,...o.det.children.filter(m=>m.isMesh&&!(m.material===MAT.g)),...pick.filter(p=>p.userData.deck===deck)].filter(m=>m&&m.material!==MAT.g),false)[0];if(h&&h.point.y<F(deck)+.6&&h.distance<30){WK.play=false;WK.to=V3(h.point.x,0,h.point.z);cb.walk?.(walkInfo());dirty=true}return}
 if(mode==='deck'){const y=k=>rc.ray.intersectPlane(new THREE.Plane(V3(0,1,0),-F(deck)-k),V3()),a=y(WH),b=y(.1);if(a){const c=G[deck].list.find(c=>Math.abs(a.x-c.x)<=c.w/2&&Math.abs(a.z-c.z)<=c.h/2);if(c)return cb.cabin(c)}for(const p of[b,a])if(p){const v=V.find(v=>v.d===deck&&p.x>v.x0&&p.x<v.x1&&p.z>v.z0&&p.z<v.z1);if(v)return cb.venue(v.n?v:V.slice(0,v.id).reverse().find(q=>q.n))}}
 else if(mode==='all'){const h=rc.intersectObjects(pick)[0];if(h)cb.deck(h.object.userData.deck)}
 else{const h=rc.intersectObject(shell,true)[0];if(h&&h.point.y>2.5)cb.deck(dAt(h.point.y)||1)}}

function light(){const n=night;skyO.U.nite.value=n?1:0;skyO.U.hz.value.set(n?'#0c1a2c':'#cfe3ee');ext?.userData.night(n);envUp();lamps2()}
// světlo podle toho, co je vidět: celá loď ve dne, vnitřek paluby jako rozsvícený
function lamps2(){const n=night,w=!!WK,all=mode==='all',inn=w&&deck<12,dk=mode==='deck'&&!w&&(deck<9||!!sel||!!ven&&!['pool','sun','sport','terrace','aperol','none','lidobar'].includes(ven.k));sc.background=all?BG[n?1:0]:null;skyO.mesh.visible=!all;const lit3=dk||inn;deckU.uIn.value=lit3?1:0;if(mode==='deck'&&!all)lightmap(deck,TL,d=>{if(d===deck&&mode==='deck')lamps2()});else deckU.lmOn.value=0;deckU.lmY.value=deck?F(deck):-99;sun.castShadow=!lit3;
 sun.intensity=inn?.7:all?2.2:dk?1.35:n?.85:mode==='deck'?3.5:3.1;sun.color.set(n&&!dk?'#9cc4ff':'#fff0d8');amb.color.set(n&&!dk&&!inn?'#ffb066':'#fff1dc');amb.intensity=inn?1.1:dk?1.15:all?.5:n?(mode==='deck'?.6:.16):0;hemi.intensity=inn?1.0:n&&!dk?.35:dk?1.7:.28;hemi.groundColor.set(inn||dk?'#d8c6a8':'#3f7f92');hemi.color.set(inn||dk?'#fff6ea':'#dff6ff');sc.environmentIntensity=inn?.42:dk?.5:n?1.5:mode==='deck'?1.25:.92;r.shadowMap.needsUpdate=true;dirty=true}
const limits=()=>{ct.maxPhi=mode==='deck'?1.32:1.5;ct.minD=mode==='deck'?5:30};
const api={
 mode(m,d,ms){if(WK)walkEnd();mode=m;ven=null;tl=null;if(d)deck=d;ct.one=m==='deck'?api.pref||'pan':'orbit';limits();if(m==='deck')build(deck);if(m!=='deck'||sel&&sel.d!==deck){sel=null;mk.visible=rt.visible=false}go(ms)},
 cabin(c,move=true){if(WK)walkEnd();const was=deck;sel=c;ven=tl=null;mode='deck';deck=c.d;limits();ct.one=api.pref||'pan';build(deck);mk.visible=true;mk.position.set(c.x,yOf(c.d),c.z);rt.position.y=yOf(c.d);drawRoute(route(c));[[0,-1],[0,1],[-1,0],[1,0]].forEach(([a,b],i)=>{fr[i].scale.set(a?.16:c.w+.16,.1,b?.16:c.h+.16);fr[i].position.set(a*c.w/2,WH+.06,b*c.h/2)});if(move||was!==deck)go();else{labels();apply()}},
 venue(v,t){if(WK)walkEnd();sel=null;mk.visible=rt.visible=false;ven=v;mode='deck';const q=tallOf(v);tl=q&&(t??v.d===q.d)?q:null;deck=tl?tl.d:v.d;limits();ct.one=api.pref||'pan';build(deck);go()},
 clear(){sel=ven=tl=null;mk.visible=rt.visible=false;labels();apply()},
 one(k){api.pref=ct.one=k},
 walk(c){const q=route(c),f=frame(c);if(!q)return false;if(sel!==c||mode!=='deck')api.cabin(c,false);if(tw){const t=tw;tw(performance.now()+1e6);if(tw===t)tw=null}const back=[-f.a,-f.b],inn=f.at(Math.min(1.75,f.D*.36),f.v0),far=f.at(f.D,f.W*.06);walkStart({pts:[...q.pts,inn],play:true,end:Math.atan2(far[0]-inn[0],far[1]-inn[1])});return true},
 stand(v){if(tw){tw(performance.now()+1e6);tw=null}const cx=(v.x0+v.x1)/2,cz=(v.z0+v.z1)/2,ins=cz>2?-1:cz<-2?1:0,p=ins?[cx+.3,ins>0?v.z1+.9:v.z0-.9]:[v.x0-1.2,cz],q=ins?p:v.k==='theatre'?[v.x0+1.4,cz]:v.x0<-135?[v.x1+1.2,cz]:p;walkStart({pts:[q,q],free:true,yaw:Math.atan2(cx-q[0],cz-q[1])||0,pit:-.12})},
 play(b){if(!WK)return;WK.to=null;if(b&&WK.s>=WK.len-.05)WK.s=0;WK.play=b;WK.hand=0;cb.walk?.(walkInfo());dirty=true},
 seek(k){if(!WK)return;WK.play=false;WK.to=null;WK.s=k*WK.len;const p=at(WK.s);WK.pos.set(p[0],0,p[1]);WK.yaw=headAt(WK.s);WK.pit=pitAt(WK.s);stepCam();cb.walk?.(walkInfo())},
 exit:walkEnd,ready,set pause(v){pause=v;dirty=true},redraw(){dirty=true},set hold(v){hold=v;dirty=true},night(n){night=n;light()},
 size(){const b=el.getBoundingClientRect();if(!b.width)return;const t0=tall();W=b.width;H=b.height;cam.aspect=W/H;const p=cb.pad?.()||{t:0,b:0,r:0};cam.setViewOffset(W,H,p.r/2,(p.b-p.t)/2,W,H);cam.updateProjectionMatrix();r.setSize(W,H);dirty=true;return t0!==tall()},
 key:k=>ct.key(k),go,get mode_(){return mode},get deck_(){return deck},get sel_(){return sel},get ven_(){return ven},get tall_(){return !!tl},get walk_(){return WK},get one_(){return ct.one},dbg:{r,cam,ct,sc,G,T:()=>tw}};
api.size();{const v=view();cam.position.copy(v.p);ct.target.copy(v.t);cam.lookAt(v.t)}labels();apply();light();let ln=0,seaT=0;
(function loop(n){requestAnimationFrame(loop);if(hold){ln=n;return}const dt=Math.min(.06,(n-ln)/1000);ln=n;if(tw)tw(n);if(WK)step(n,dt);if(ct.update())dirty=true;if(mode==='ship'&&!still.matches&&!document.hidden&&n-seaT>33&&!pause){seaT=n;dirty=true}if(dirty||tw){dirty=false;if(!WK){sunFit();const D=cam.position.distanceTo(ct.target),q=Math.max(.6,D*.14);if(Math.abs(cam.near-q)>q*.02){cam.near=q;cam.updateProjectionMatrix()}}skyO.mesh.position.copy(cam.position);if(sea.visible&&ext&&mode==='ship'){sea.material.uniforms.t.value=n/1000;sea.userData.reflect(r,sc,cam,[sea,skyO.mesh,mk,rt],ct.target);sea.material.uniforms.ro.value=1}else sea.material.uniforms.ro.value=0;r.render(sc,cam);placeLabels()}})(performance.now());
return api}
