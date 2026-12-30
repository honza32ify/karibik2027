import * as THREE from 'three';
import {J,B} from './ext_data.js';
/* Trup a nástavby: hotová síť s barvou, drsností a zapečeným zastíněním ve vrcholech */
export async function unzip(b64){const s=atob(b64),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer()}
// zapečené zastínění platí pro okolní světlo, slunce řeší stínová mapa
export function vary(m,{nite=0}={}){m.onBeforeCompile=s=>{s.uniforms.uNite=m.userData.n??={value:0};
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aR;varying vec4 vR;varying vec3 vWp;').replace('#include <begin_vertex>','#include <begin_vertex>\nvR=aR;{vec4 q=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nq=instanceMatrix*q;\n#endif\nvWp=(modelMatrix*q).xyz;}');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec4 vR;varying vec3 vWp;uniform float uNite;')
 .replace('#include <alphatest_fragment>','diffuseColor.a*=vR.w;').replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(vR.y,.04,1.);').replace('#include <metalnessmap_fragment>','float metalnessFactor=clamp(vR.z,0.,1.);')
 .replace('#include <aomap_fragment>','float ao=pow(clamp(vR.x,.0,1.),.8);reflectedLight.indirectDiffuse*=ao;reflectedLight.indirectSpecular*=mix(.3,1.,ao);')
 .replace('#include <emissivemap_fragment>',nite?`{vec3 c=floor(vWp/vec3(1.5,3.05,40.));float h=fract(sin(dot(c,vec3(12.9,78.2,37.7)))*43758.5);totalEmissiveRadiance+=uNite*step(.30,h)*mix(vec3(1.,.62,.25),vec3(1.,.80,.5),fract(h*7.))*1.35;}`:'')};
 m.customProgramCacheKey=()=>'vary'+nite;return m}
export async function loadExt(tex,CP){const buf=await unzip(B),g=new THREE.Group(),o={clippingPlanes:CP,clipShadows:true,vertexColors:true,side:THREE.DoubleSide};
 const nap=tex('tx/nap.png',1);nap.anisotropy=8;
 const M={o:vary(new THREE.MeshStandardMaterial(o)),g:vary(new THREE.MeshStandardMaterial({...o,envMapIntensity:1.5}),{nite:1}),t:vary(new THREE.MeshStandardMaterial({...o,transparent:true,depthWrite:false,envMapIntensity:1.3})),d:vary(new THREE.MeshStandardMaterial({...o,map:nap,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}))};
 const at=(d,T,n,z)=>new THREE.BufferAttribute(new T(buf,d[0],d[1]),n,z),m4=new THREE.Matrix4(),q=new THREE.Quaternion(),Y=new THREE.Vector3(0,1,0);
 for(const k in J){const {s,m,inst}=J[k];for(const c in m){const d=m[c],G=new THREE.BufferGeometry(),p=at(d.p,Int16Array,4,true);
   G.setAttribute('position',p);G.setAttribute('normal',at(d.n,Int8Array,4,true));G.setAttribute('color',lin(new Uint8Array(buf,d.c[0],d.c[1])));G.setAttribute('aR',at(d.r,Uint8Array,4,true));if(d.u)G.setAttribute('uv',flip(at(d.u,Uint16Array,2,true)));G.setIndex(at(d.i,d.w?Uint32Array:Uint16Array,1));
   let o;if(inst){const a=new Float32Array(buf,inst[0],inst[1]),n=a.length/5;o=new THREE.InstancedMesh(G,M[c],n);for(let i=0;i<n;i++){m4.compose(new THREE.Vector3(a[i*5],a[i*5+1],a[i*5+2]),q.setFromAxisAngle(Y,a[i*5+3]),new THREE.Vector3(s*a[i*5+4],s,s));o.setMatrixAt(i,m4)}o.computeBoundingSphere()}else{o=new THREE.Mesh(G,M[c]);o.scale.setScalar(s)}
   o.castShadow=c==='o'||c==='g';o.receiveShadow=true;o.userData.c=c;if(c==='t')o.renderOrder=4;if(c==='d')o.renderOrder=1;g.add(o)}}
 g.userData.night=n=>{for(const k in M)(M[k].userData.n??={value:0}).value=n?1:0};return g}
// barvy jsou uložené v sRGB, vykreslování je chce lineární
const LUT=[...Array(256)].map((_,i)=>{const c=i/255;return Math.round((c<=.04045?c/12.92:((c+.055)/1.055)**2.4)*65535)});
export const lin=u=>{const n=u.length/4,a=new Uint16Array(n*4);for(let i=0;i<n;i++){a[i*4]=LUT[u[i*4]];a[i*4+1]=LUT[u[i*4+1]];a[i*4+2]=LUT[u[i*4+2]];a[i*4+3]=65535}return new THREE.BufferAttribute(a,4,true)};
const flip=a=>{const u=a.array;for(let i=1;i<u.length;i+=2)u[i]=65535-u[i];return a};

/* ---------- obloha a moře ---------- */
export function createSky(tex,sunDir){const t=tex('tx/obloha.jpg',1);t.wrapS=THREE.RepeatWrapping;t.minFilter=THREE.LinearFilter;t.generateMipmaps=false;
 const U={sky:{value:t},sun:{value:sunDir},nite:{value:0},gray:{value:0},hz:{value:new THREE.Color('#cfe3ee')}};
 const glsl=`uniform sampler2D sky;uniform vec3 sun;uniform float gray;uniform float nite;uniform vec3 hz;
 vec3 skyAt(vec3 d,float blur){float e=max(d.y,0.);vec2 u=vec2(atan(d.z,d.x)/6.2831853+.5,clamp(asin(min(1.,e))/1.5707963,.004,.996));vec3 c=pow(textureLod(sky,u,0.).rgb,vec3(2.2));if(blur>0.){vec3 g=mix(vec3(.30,.48,.66),vec3(.06,.20,.46),smoothstep(0.,.75,pow(e,.6)));c=mix(g,c,.22);}c=mix(c,hz,exp(-e*22.)*(blur>0.?.25:.65));float s=max(dot(d,sun),0.);c+=vec3(1.,.93,.8)*(pow(s,900.)*9.*(1.-blur)+pow(s,48.)*.22);vec3 n=mix(vec3(.030,.055,.10),vec3(.008,.016,.040),smoothstep(0.,.6,e));c=mix(c,vec3(dot(c,vec3(.3,.5,.2)))*vec3(1.02,1.,.97)*1.15,gray);return mix(c,n+c*.012,nite);}`;
 const m=new THREE.Mesh(new THREE.SphereGeometry(8000,48,24),new THREE.ShaderMaterial({uniforms:U,side:THREE.BackSide,depthWrite:false,fog:false,vertexShader:'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:glsl+'varying vec3 vD;void main(){vec3 d=normalize(vD);gl_FragColor=vec4(skyAt(d,0.),1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'}));m.renderOrder=-10;m.frustumCulled=false;
 return {mesh:m,U,glsl}}
export function createSea(tex,sky){const n=tex('tx/vlny.jpg');n.wrapS=n.wrapT=THREE.RepeatWrapping;n.anisotropy=8;const p=tex('tx/pena.jpg');p.anisotropy=4;
 const rt=new THREE.WebGLRenderTarget(768,768,{type:THREE.HalfFloatType,samples:2}),U={...sky.U,wn:{value:n},pn:{value:p},t:{value:0},rf:{value:rt.texture},rm:{value:new THREE.Matrix4()},ro:{value:1}};
 const mat=new THREE.ShaderMaterial({uniforms:U,vertexShader:'varying vec3 vP;varying vec4 vR;uniform mat4 rm;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vR=rm*w;gl_Position=projectionMatrix*viewMatrix*w;}',
 fragmentShader:sky.glsl+`uniform sampler2D wn,pn,rf;uniform float t,ro;varying vec3 vP;varying vec4 vR;
 vec4 G(vec2 u){vec4 c=texture2D(rf,clamp(u,.002,.998));return any(isnan(c))||any(isinf(c))?vec4(0.):c;}
 vec3 W(vec2 u){return texture2D(wn,u).xyz*2.-1.;}
 void main(){vec3 V=cameraPosition-vP;float D=length(V);V/=D;vec2 p=vP.xz;
  vec3 a=W(p/64.+t*vec2(.011,.006)),b=W(mat2(.8,.6,-.6,.8)*p/23.-t*vec2(.014,.021)),c=W(mat2(.28,.96,-.96,.28)*p/211.+t*vec2(.004,.002)),e=W(p/7.3+t*vec2(.05,.031));
  float far=smoothstep(60.,1500.,D);vec2 s=a.xy*mix(1.,.45,far)+b.xy*.55*(1.-far)+c.xy*mix(.9,1.1,far)+e.xy*.35*(1.-smoothstep(20.,260.,D));
  float ns=mix(.42,.30,far);vec3 N=normalize(vec3(s.x*ns,1.,s.y*ns));float nv=clamp(dot(N,V),.02,1.);float F=.02+.98*pow(1.-nv,5.);F=min(F,mix(.75,.48,far));
  vec3 R=reflect(-V,N);R.y=abs(R.y)+.02;R=normalize(R);vec3 sk=skyAt(R,1.);
  vec2 du=vec2(s.x*.5,s.y)*mix(.05,.016,smoothstep(150.,1000.,D)),u=vR.xy/vR.w+du;vec4 r=(G(u)+G(u+du*.45)+G(u-du*.4))/3.;float in_=step(0.,vR.w)*step(abs(u.x-.5),.498)*step(abs(u.y-.5),.498)*ro;sk=mix(sk,r.rgb/max(r.a,.001),clamp(r.a,0.,1.)*in_);
  float up=max(0.,s.x*sun.x+s.y*sun.z);vec3 deep=mix(vec3(.004,.050,.105),vec3(.002,.130,.195),.25+.6*nv*nv);vec3 body=deep*(1.+up*.9)+vec3(.0,.075,.085)*max(0.,c.x*.5+a.y*.35);body*=mix(1.,.10,nite);
  vec3 H=normalize(sun+V);float nh=max(dot(N,H),0.);float gl=pow(nh,mix(900.,260.,far))*mix(26.,7.,far)*(1.-nite*.9);
  vec3 col=mix(body,sk,F)+vec3(1.,.95,.84)*gl*F*6.;
  vec2 q=vec2((vP.x+360.)/512.,vP.z/128.+.5);q+=s*.004;float m=step(abs(q.x-.5),.5)*step(abs(q.y-.5),.5);float f=texture2D(pn,clamp(q,0.,1.)).r*m;float br=texture2D(wn,p/5.+s*.1).x*.6+texture2D(wn,p/17.).y*.6;f=smoothstep(.0,.85,f*(.35+br*1.25));
  col=mix(col,vec3(.80,.88,.90)*mix(1.,.12,nite)*(.8+.35*N.x),f*.9);
  col=mix(col,mix(hz,vec3(.03,.055,.10),nite)*.96,smoothstep(1400.,5600.,D)*.92);
  gl_FragColor=vec4(col,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}`.replace(/\\n/g,'\n')});
 const m=new THREE.Mesh(new THREE.CircleGeometry(7000,72).rotateX(-Math.PI/2),mat);m.renderOrder=-5;
 const vc=new THREE.PerspectiveCamera(),bias=new THREE.Matrix4().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),tg=new THREE.Vector3(),pl=new THREE.Plane(),q4=new THREE.Vector4(),cp=new THREE.Vector4();
 // zrcadlový pohled na loď zpod hladiny
 m.userData.reflect=(r,sc,cam,hide,at)=>{const d=cam.position;vc.position.set(d.x,-d.y,d.z);vc.up.set(0,-1,0);tg.set(at.x,-at.y,at.z);vc.lookAt(tg);vc.fov=Math.min(100,cam.fov*1.3);vc.aspect=Math.max(1,cam.aspect*1.15);vc.near=cam.near;vc.far=2600;vc.updateProjectionMatrix();vc.updateMatrixWorld();vc.matrixWorldInverse.copy(vc.matrixWorld).invert();
  U.rm.value.copy(bias).multiply(vc.projectionMatrix).multiply(vc.matrixWorldInverse);
  pl.set(new THREE.Vector3(0,1,0),.05).applyMatrix4(vc.matrixWorldInverse);cp.set(pl.normal.x,pl.normal.y,pl.normal.z,pl.constant);const P=vc.projectionMatrix.elements;q4.set((Math.sign(cp.x)+P[8])/P[0],(Math.sign(cp.y)+P[9])/P[5],-1,(1+P[10])/P[14]);cp.multiplyScalar(2/cp.dot(q4));P[2]=cp.x;P[6]=cp.y;P[10]=cp.z+1;P[14]=cp.w;vc.projectionMatrixInverse.copy(vc.projectionMatrix).invert();
  const v=hide.map(o=>o.visible),tm=r.toneMapping,ca=r.getClearAlpha(),bg=sc.background,fg=sc.fog,cc=r.getClearColor(new THREE.Color());hide.forEach(o=>o.visible=false);sc.background=null;sc.fog=null;r.toneMapping=THREE.NoToneMapping;r.setClearColor(0,0);r.setRenderTarget(rt);r.clear();r.render(sc,vc);r.setRenderTarget(null);r.toneMapping=tm;r.setClearColor(cc,ca);sc.background=bg;sc.fog=fg;hide.forEach((o,i)=>o.visible=v[i])};
 return m}
