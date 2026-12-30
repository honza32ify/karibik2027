import * as THREE from 'three';
import {MAT,TILES,setProto} from './interior.js';
import {unzip,lin} from './ext.js';
/* Materiály palub: pole dlaždic, zapečené světlo podlah a barva kusu nábytku */
const U={arr:{value:null},lm:{value:null},lmOn:{value:0},lmY:{value:-99},uIn:{value:0},sz:{value:TILES.map(t=>1/t[1])},hasT:{value:0}};
export const deckU=U;
const white=new THREE.DataTexture(new Uint8Array([255,255,255,255]),1,1);white.needsUpdate=true;U.lm.value=white;
const arr0=new THREE.DataArrayTexture(new Uint8Array(4).fill(255),1,1,1);arr0.needsUpdate=true;U.arr.value=arr0;
function patch(m,kind){m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
 s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
attribute vec4 aR;attribute vec3 aT;varying vec4 vR;varying vec3 vT;varying vec3 vI;varying vec2 vL;varying float vH;
#ifdef USE_INSTANCING
attribute vec3 aI;
#endif`).replace('#include <begin_vertex>',`#include <begin_vertex>
vR=aR;vT=aT;vI=vec3(1.);
#ifdef USE_INSTANCING
if(mod(floor(aR.w*3.19+.5),2.)>.5)vI=aI;
#endif
vL=vec2((position.x+150.)/300.,(position.z+22.5)/45.);vH=(modelMatrix*vec4(position,1.)).y;`);
 s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
precision highp sampler2DArray;uniform sampler2DArray arr;uniform sampler2D lm;uniform float sz[${TILES.length}];uniform float lmOn,lmY,uIn,hasT;varying float vH;varying vec4 vR;varying vec3 vT;varying vec3 vI;varying vec2 vL;vec3 LM=vec3(1.);`)
 .replace('#include <color_fragment>',`#include <color_fragment>
{int l=int(vT.z+.5);vec3 q=hasT>.5?texture(arr,vec3(vT.xy*sz[l],float(l))).rgb:vec3(.75);diffuseColor.rgb*=q*vI;}`)
 .replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(vR.y,.04,1.);').replace('#include <metalnessmap_fragment>','float metalnessFactor=clamp(vR.z,0.,1.);')
 .replace('#include <emissivemap_fragment>',kind==='s'?'if(vR.w>.5)totalEmissiveRadiance+=diffuseColor.rgb*.95;':'')
 .replace('#include <aomap_fragment>',kind==='f'?`LM=mix(vec3(1.),texture2D(lm,vL).rgb,lmOn*step(abs(vH-lmY),.8));LM*=LM;
reflectedLight.indirectDiffuse*=LM;reflectedLight.indirectSpecular*=LM;reflectedLight.directDiffuse*=mix(1.,LM.g,uIn);reflectedLight.directSpecular*=1.-uIn;`:
 'float ao=pow(clamp(vR.x,0.,1.),.75);reflectedLight.indirectDiffuse*=ao;reflectedLight.indirectSpecular*=ao;reflectedLight.directDiffuse*=mix(1.,.45+.55*ao,uIn);')};
 m.customProgramCacheKey=()=>'deck'+kind;return m}
const o={vertexColors:true};
MAT.s=patch(new THREE.MeshStandardMaterial({...o,side:THREE.DoubleSide}),'s');MAT.f=patch(new THREE.MeshStandardMaterial({...o}),'f');
MAT.g=patch(new THREE.MeshStandardMaterial({...o,transparent:true,opacity:.26,depthWrite:false,side:THREE.DoubleSide}),'g');MAT.w=patch(new THREE.MeshStandardMaterial({...o,transparent:true,opacity:.5}),'w');
MAT.e=new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide});
// tytéž materiály oříznuté svislým řezem (patra nad vybranou palubou)
export function sliced(P){const q={clippingPlanes:P,clipShadows:true,...o},D={side:THREE.DoubleSide};return{s:patch(new THREE.MeshStandardMaterial({...q,...D}),'s'),f:patch(new THREE.MeshStandardMaterial({...q,...D}),'s'),g:patch(new THREE.MeshStandardMaterial({...q,...D,transparent:true,opacity:.26,depthWrite:false}),'g'),w:patch(new THREE.MeshStandardMaterial({...q,transparent:true,opacity:.5}),'w'),e:new THREE.MeshBasicMaterial({...q,...D})}}
// dlaždice z jednoho obrázku do pole vrstev
export function loadTiles(url){return new Promise((ok,no)=>{const im=new Image();im.onload=()=>{const S=512,n=TILES.length,c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d',{willReadFrequently:true}),d=new Uint8Array(S*S*4*n);for(let i=0;i<n;i++){x.drawImage(im,(i%5)*S,Math.floor(i/5)*S,S,S,0,0,S,S);d.set(x.getImageData(0,0,S,S).data,S*S*4*i)}
  const t=new THREE.DataArrayTexture(d,S,S,n);t.format=THREE.RGBAFormat;t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;U.arr.value=t;U.hasT.value=1;ok()};im.onerror=no;im.src=url})}
export async function loadFurn(){const{J,B}=await import('./furn_data.js'),buf=await unzip(B),P={},A=(d,T,n,z)=>new THREE.BufferAttribute(new T(buf,d[0],d[1]),n,z);
 for(const k in J){const d=J[k],g=new THREE.BufferGeometry();g.setAttribute('position',A(d.p,Int16Array,4,true));g.setAttribute('normal',A(d.n,Int8Array,4,true));g.setAttribute('color',lin(new Uint8Array(buf,d.c[0],d.c[1])));g.setAttribute('aR',A(d.r,Uint8Array,4,true));const h=new Uint16Array(buf,d.t[0],d.t[1]),f=new Float32Array(h.length);for(let i=0;i<h.length;i++)f[i]=THREE.DataUtils.fromHalfFloat(h[i]);g.setAttribute('aT',new THREE.BufferAttribute(f,4));g.setIndex(A(d.i,Uint16Array,1));P[k]={g,s:d.s}}setProto(P);return P}
// zapečené světlo pro vybranou palubu
const LM={};export function lightmap(d,TL,done){if(LM[d]){U.lm.value=LM[d];U.lmOn.value=1;return}U.lmOn.value=0;TL.load('tx/svetlo'+d+'.jpg',t=>{t.flipY=false;t.anisotropy=8;t.colorSpace=THREE.NoColorSpace;LM[d]=t;done(d,t)},undefined,()=>{})}
