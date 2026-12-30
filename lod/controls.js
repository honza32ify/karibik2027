import * as THREE from 'three';
/* Ovládání jako v mapách:
   1 prst posun (nebo otáčení, podle přepínače), 2 prsty přiblížení a otočení kolem místa mezi prsty,
   2 prsty svisle naklopení, dvojité klepnutí zaostří. Střed otáčení je vždy na ploše, kterou uživatel sleduje. */
export function createControls(cam,el,o){
const V=(x,y,z)=>new THREE.Vector3(x,y,z),c={target:V(),enabled:true,one:'orbit',minD:5,maxD:950,minPhi:.06,maxPhi:1.5,focus:null,look:false};
const pts=new Map(),rc=new THREE.Raycaster(),nd=new THREE.Vector2(),pl=new THREE.Plane(),up=V(0,1,0),q=new THREE.Quaternion(),q2=new THREE.Quaternion();
let moved=0,g=null,vel=null,last=0,tap=null,P=null,single=0,dirty=false;
const xy=e=>{const b=el.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top]},size=()=>[el.clientWidth,el.clientHeight];
const ray=(x,y)=>{const[w,h]=size();nd.set(x/w*2-1,1-y/h*2);rc.setFromCamera(nd,cam);return rc};
c.ray=ray;
const phi=()=>{const v=cam.position.clone().sub(c.target);return Math.acos(THREE.MathUtils.clamp(v.y/v.length(),-1,1))};
function plane(p){phi()<1.12?pl.set(up,-p.y):pl.setFromNormalAndCoplanarPoint(cam.getWorldDirection(V()),p);return pl}
const under=(x,y,p)=>ray(x,y).ray.intersectPlane(plane(p),V());
// bod na povrchu pod prstem, jinak na rovině paluby
c.at=(x,y)=>o.pick(ray(x,y))||(()=>{const p=rc.ray.intersectPlane(new THREE.Plane(up,-o.level()),V());return p&&p.distanceTo(cam.position)<1400?p:c.target.clone()})();
const centre=()=>{const[w,h]=size(),p=o.pad();return [(w-p.r)/2,p.t+(h-p.t-p.b)/2]};
const visible=p=>{const v=p.clone().project(cam);return v.z<1&&Math.abs(v.x)<.92&&Math.abs(v.y)<.92};
function rot(p,dt,dp){const v=cam.position.clone().sub(c.target),f=phi();dp=THREE.MathUtils.clamp(f+dp,c.minPhi,c.maxPhi)-f;q.setFromAxisAngle(up,dt);q2.setFromAxisAngle(V().crossVectors(up,v).normalize(),dp);q.multiply(q2);for(const a of[cam.position,c.target])a.sub(p).applyQuaternion(q).add(p);fin()}
function zoom(p,k){const d=cam.position.distanceTo(p);k=THREE.MathUtils.clamp(d*k,c.minD,c.maxD)/d;for(const a of[cam.position,c.target])a.sub(p).multiplyScalar(k).add(p);fin()}
function shift(a,b){if(!a||!b)return;const d=a.clone().sub(b);if(d.length()>200)return;const t=c.target.clone().add(d);t.x=THREE.MathUtils.clamp(t.x,-175,175);t.z=THREE.MathUtils.clamp(t.z,-75,75);d.copy(t).sub(c.target);cam.position.add(d);c.target.add(d);fin()}
function fin(){if(cam.position.y<o.level()+1){const a=o.level()+1-cam.position.y;cam.position.y+=a;c.target.y+=a}cam.lookAt(c.target);cam.updateMatrixWorld();dirty=true}
// cíl pohledu zpět na podlahu, záběr se tím nezmění
c.settle=()=>{const d=c.target.clone().sub(cam.position).normalize();if(d.y>-.06)return;const k=(o.level()-cam.position.y)/d.y;if(k>1&&k<1300)c.target.copy(cam.position).addScaledVector(d,k)};
const pivot=()=>o.whole?.()&&cam.position.distanceTo(o.whole())>230&&visible(o.whole())?o.whole().clone():c.focus&&visible(c.focus)?c.focus:c.at(...centre());
// uchopené místo jde za prstem: při pohledu shora se za středem otáčení směr obrací, loď z boku se točí bližší stranou za prstem
let side=1;function drag(kind,dx,dy,x,y){if(c.look)return o.look(dx,dy);if(kind==='orbit')rot(P,-dx*.0062*side,-dy*.005);else shift(under(x-dx,y-dy,P),under(x,y,P))}
const kindOf=e=>(e.button===2||e.button===1||e.shiftKey||e.ctrlKey||e.metaKey)?(c.one==='orbit'?'pan':'orbit'):c.one;
function begin(){const a=[...pts.values()];vel=null;if(a.length===1){const p=a[0];g={k:p.kind};P=p.kind==='orbit'?pivot():c.at(p.x,p.y);if(p.kind==='orbit'&&!c.look){const v=P.clone().project(cam);side=(o.flat?.()||phi()<.75)&&p.y<(1-v.y)/2*size()[1]?-1:1;o.pivot(P)}}
 else if(a.length===2){const m=[(a[0].x+a[1].x)/2,(a[0].y+a[1].y)/2];P=c.at(...m);c.focus=P.clone();g={k:'two',mode:null,m,d:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y),a:Math.atan2(a[1].y-a[0].y,a[1].x-a[0].x),s:a.map(p=>[p.x,p.y]),tw:0};g.d0=g.d;if(!c.look)o.pivot(P)}}
el.addEventListener('pointerdown',e=>{if(!c.enabled)return;el.setPointerCapture?.(e.pointerId);const[x,y]=xy(e);if(!pts.size)moved=0;pts.set(e.pointerId,{x,y,kind:kindOf(e)});if(pts.size===1)tap={x,y,t:e.timeStamp};else tap=null;begin()});
el.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p||!c.enabled)return;const[x,y]=xy(e),dx=x-p.x,dy=y-p.y;if(pts.size===1&&moved<6){if(!tap||Math.hypot(x-tap.x,y-tap.y)<6)return;moved=99;p.x=x;p.y=y;last=performance.now();return}p.x=x;p.y=y;
 o.used();if(pts.size===1&&g){drag(p.kind,dx,dy,x,y);const n=performance.now(),dt=Math.max(8,n-last);last=n;vel={k:p.kind,dx:dx/dt*16*.6+(vel?.dx||0)*.4,dy:dy/dt*16*.6+(vel?.dy||0)*.4,x,y,t:n}}
 else if(pts.size===2&&g?.k==='two'){const a=[...pts.values()],m=[(a[0].x+a[1].x)/2,(a[0].y+a[1].y)/2],d=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y),an=Math.atan2(a[1].y-a[0].y,a[1].x-a[0].x);moved=99;if(c.look){o.look(m[0]-g.m[0],m[1]-g.m[1]);g.m=m;return}
  if(!g.mode){const u=a.map((p,i)=>[p.x-g.s[i][0],p.y-g.s[i][1]]),big=u.filter(v=>Math.hypot(...v)>9).length;if(!big)return;const same=u[0][1]*u[1][1]>0&&u.every(v=>Math.abs(v[1])>Math.abs(v[0])*1.3);if(same&&Math.abs(d/g.d0-1)<.12)g.mode='tilt';else if(big===2||Math.abs(d/g.d0-1)>.06||Math.hypot(m[0]-g.m[0],m[1]-g.m[1])>12)g.mode='pinch';else return;g.m=m;g.d=d;g.a=an}
  if(g.mode==='tilt')rot(P,0,-(m[1]-g.m[1])*.006);
  else{let da=an-g.a;if(da>Math.PI)da-=2*Math.PI;if(da<-Math.PI)da+=2*Math.PI;g.tw+=da;zoom(P,g.d/d);if(Math.abs(g.tw)>.13)rot(P,da,0);shift(under(...g.m,P),under(...m,P))}
  g.m=m;g.d=d;g.a=an}});
function end(e){if(!pts.has(e.pointerId))return;const p=pts.get(e.pointerId);pts.delete(e.pointerId);if(!pts.size){o.pivot(null);if(!c.look)c.settle();const n=e.timeStamp;if(vel&&performance.now()-vel.t>60)vel=null;if(vel&&vel.k==='pan')c.focus=null;
  if(e.type==='pointerup'&&tap&&moved<6&&n-tap.t<500){vel=null;const t=tap,hf=o.hit?.(t.x,t.y);if(hf){if(single)clearTimeout(single.id);single=0;g=null;tap=null;hf();return}if(single&&n-single.t<300&&Math.hypot(t.x-single.x,t.y-single.y)<28){clearTimeout(single.id);single=0;const b=c.at(t.x,t.y);c.focus=b.clone();o.double(b)}else{const s={x:t.x,y:t.y,t:n};single=s;if(o.instant())o.tap(ray(t.x,t.y));else s.id=setTimeout(()=>{if(single===s)single=0;o.tap(ray(t.x,t.y))},290)}}
  g=null;tap=null}else{tap=null;begin()}}
for(const n of['pointerup','pointercancel'])el.addEventListener(n,end);
el.addEventListener('pointermove',e=>{if(!pts.size&&e.pointerType==='mouse'&&o.hit)el.style.cursor=o.hit(...xy(e))?'pointer':'grab'});
el.addEventListener('contextmenu',e=>e.preventDefault());
el.addEventListener('wheel',e=>{e.preventDefault();if(!c.enabled||c.look)return;o.used();const p=c.at(...xy(e));c.focus=p.clone();zoom(p,Math.exp(THREE.MathUtils.clamp(e.deltaY,-120,120)*(e.ctrlKey?.009:.0022)))},{passive:false});
c.key=k=>{if(c.look)return;const[x,y]=centre(),p=c.at(x,y),s=70;({ArrowLeft:()=>shift(under(x,y,p),under(x+s,y,p)),ArrowRight:()=>shift(under(x,y,p),under(x-s,y,p)),ArrowUp:()=>shift(under(x,y,p),under(x,y+s,p)),ArrowDown:()=>shift(under(x,y,p),under(x,y-s,p)),'+':()=>zoom(p,.8),'-':()=>zoom(p,1.25),q:()=>rot(p,.2,0),e:()=>rot(p,-.2,0)})[k]?.()};
c.stop=()=>{vel=null;pts.clear();g=null};
c.update=()=>{if(vel&&!pts.size&&c.enabled&&P){vel.dx*=.92;vel.dy*=.92;if(Math.hypot(vel.dx,vel.dy)<.12)vel=null;else drag(vel.k,vel.dx,vel.dy,vel.x,vel.y)}const d=dirty;dirty=false;return d};
return c}
