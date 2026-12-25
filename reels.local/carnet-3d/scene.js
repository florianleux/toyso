// Scène du carnet 13, reprise de carnet-3d/source/carnet-12 (fichiers du projet). Empaquetée par rendu.mjs
import * as T from './node_modules/three/build/three.module.js'
// FICHIERS : images intégrées, pour l'essai sans serveur ; un seul fond y sert pour tous les instants
const url=p=>window.FICHIERS?(FICHIERS[p]??FICHIERS['fond/001.jpg']):'/'+p
const W=.7433,H=1,N=40,TH=.0011,SEG=40,ROW=10
const R=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});R.setSize(1080,1920);R.setClearColor(0,0)
const OUT=document.createElement('canvas');OUT.width=1080;OUT.height=1920;document.body.append(OUT);const G=OUT.getContext('2d')
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap
const S=new T.Scene();
const cam=new T.PerspectiveCamera(24,9/16,2,9)
S.add(new T.HemisphereLight('#ffffff','#dbe6f2',2.4))
const L=new T.DirectionalLight('#fff4e2',1.7);L.position.set(-1.6,2.1,3.2);L.castShadow=true;L.shadow.mapSize.set(2048,2048)
Object.assign(L.shadow.camera,{left:-1.1,right:1.1,top:1.1,bottom:-1.1,near:1,far:7});L.shadow.bias=-.0006;L.shadow.normalBias=.004;L.shadow.radius=9;S.add(L)
const ld=new T.TextureLoader(),tex={}
const load=async n=>{const t=await ld.loadAsync(url(`tex/${n}.webp`));t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;tex[n]=t}
const DRAW=[32,48,104,8,92,50,26,114,12,34,112,94,82,84,80,38,76,40,10]
// 91 et 92 forment une double page : 91 remplace le verso du dessin placé avant 92
const BACK=d=>d===8?91:d+1
await Promise.all([0,1,118,119,...DRAW.flatMap(n=>[n,BACK(n)])].map(load))
// kraft à peine ravivé : la couverture de ce carnet est déjà claire, plus de lumière brûle le jaune du titre
for(const n of[0,1,118,119]){const i=tex[n].image,c=document.createElement('canvas');c.width=i.width;c.height=i.height;const g=c.getContext('2d');g.filter='brightness(.98) saturate(1.2)';g.drawImage(i,0,0);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;tex[n]=t}
// feuille vierge : la forme (coins arrondis) d'une page, sans dessin ; seules ses tranches se voient
const blank=(n)=>{const i=tex[n].image,c=document.createElement('canvas');c.width=i.width;c.height=i.height;const g=c.getContext('2d');g.drawImage(i,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#f3f1ec';g.fillRect(0,0,c.width,c.height);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}
const bR=blank(DRAW[0]),bL=blank(BACK(DRAW[0]))
const mat=(map,side)=>new T.MeshStandardMaterial({map,side,roughness:.92,alphaTest:.5,alphaToCoverage:true})
const book=new T.Group();book.scale.setScalar(.93);S.add(book)
const leaves=[]
for(let i=0;i<N;i++){
  const pos=new Float32Array((SEG+1)*(ROW+1)*3),uF=[],uB=[],idx=[]
  for(let k=0;k<=SEG;k++){const u=k/SEG;for(let j=0;j<=ROW;j++){uF.push(u,j/ROW);uB.push(1-u,j/ROW);if(k<SEG&&j<ROW){const a=k*(ROW+1)+j,b=a+ROW+1;idx.push(a,b,a+1,a+1,b,b+1)}}}
  const P=new T.BufferAttribute(pos,3)
  const mk=uv=>{const g=new T.BufferGeometry();g.setAttribute('position',P);g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);return g}
  const d=DRAW[i-1],cover=i==0||i==N-1
  const f=i==0?tex[0]:i==N-1?tex[118]:d?tex[d]:bR,b=i==0?tex[1]:i==N-1?tex[119]:d?tex[BACK(d)]:bL
  const A=new T.Mesh(mk(uF),mat(f,T.FrontSide)),B=new T.Mesh(mk(uB),mat(b,T.BackSide))
  for(const m of[A,B]){m.frustumCulled=false;m.receiveShadow=true;book.add(m)}
  A.castShadow=i<=DRAW.length+2||cover;A.material.shadowSide=T.DoubleSide
  leaves.push({A,B,P,cover})
}
// dos : bande de kraft qui relie les deux plats
const K=10,sp=new T.BufferAttribute(new Float32Array((K+1)*(ROW+1)*3),3),sg=new T.BufferGeometry();sg.setAttribute('position',sp)
{const ix=[];for(let k=0;k<K;k++)for(let j=0;j<ROW;j++){const a=k*(ROW+1)+j,b=a+ROW+1;ix.push(a,b,a+1,a+1,b,b+1)}sg.setIndex(ix)}
const spine=new T.Mesh(sg,new T.MeshStandardMaterial({color:'#d29a58',roughness:.95,side:T.DoubleSide}));spine.frustumCulled=false;book.add(spine)
const cl=x=>Math.min(1,Math.max(0,x)),ez=x=>{x=cl(x);return x*x*x*(x*(x*6-15)+10)},mix=(a,b,x)=>a+(b-a)*x
// temps
const OPEN=1.5,OD=1,FIRST=3.2,TD=.95,STEP=1.6,TURNS=DRAW.length-1
const CLOSE=FIRST+STEP*TURNS+.1,CD=1.4
const DUR=CLOSE+CD+.6
const prog=(i,t)=>{ // 0 = à droite, 1 = tournée
  if(i>TURNS)return 0
  const s=i==0?OPEN:FIRST+(i-1)*STEP,d=i==0?OD:TD
  const back=ez((t-CLOSE-(TURNS-i)/TURNS*.32)/(CD-.32))
  return ez((t-s)/d)*(1-back)}
const keys=[[0,48],[1.5,-24],[2.8,-7],[CLOSE,-7],[DUR,48]] // immobile tant que le carnet est ouvert
const yaw=t=>{let i=0;while(i<keys.length-2&&t>keys[i+1][0])i++;const[a,b]=[keys[i],keys[i+1]];const s=(t-a[0])/(b[0]-a[0]);return mix(a[1],b[1],s*s*(3-2*s))*Math.PI/180}
const track=(ks,t)=>{let i=0;while(i<ks.length-2&&t>ks[i+1][0])i++;const[a,b]=[ks[i],ks[i+1]],s=cl((t-a[0])/(b[0]-a[0]));return mix(a[1],b[1],s*s*(3-2*s))*Math.PI/180}
const pitch=[[0,-16],[1.5,12],[2.8,-5],[CLOSE,-5],[DUR,-16]],roll=[[0,7],[1.5,-4],[2.8,-1.5],[CLOSE,-1.5],[DUR,7]]
const E=new T.Euler(0,0,0,'ZXY'),V=new T.Vector3(),TAU=2*Math.PI
const IMAGES=520,EASE=.8
// Aire sous un trapèze : vitesse nulle aux deux demi-tours, constante entre
const trapeze=(x,h)=>{const a=Math.min(x,EASE),z=Math.max(0,x-(h-EASE));return a*a/2/EASE+Math.max(0,Math.min(x,h-EASE)-EASE)+z-z*z/2/EASE}
const fond=t=>{const h=DUR/2,x=t%DUR;return Math.min(1,(IMAGES-3)/30/(h-EASE))*30*trapeze(x<h?x:DUR-x,h)}
const cache=new Map()
const image=n=>{if(!cache.has(n)){if(cache.size>4){const k=cache.keys().next().value;cache.get(k).then(b=>b.close());cache.delete(k)}
  cache.set(n,fetch(url(`fond/${String(n).padStart(3,'0')}.jpg`)).then(r=>r.blob()).then(b=>createImageBitmap(b)))}return cache.get(n)}
window.fond=fond
window.draw=async t=>{
  // Le fond avance puis revient, avec un demi-tour adouci ; deux images voisines sont fondues
  const p=fond(t),i=Math.floor(p),[f0,f1]=await Promise.all([i,i+1].map(n=>image(n+1)))
  // carnet immobile entre deux pages : son image est gardée, seul le fond avance
  const k=(t-FIRST)/STEP,still=t>2.85&&t<CLOSE&&(k<0||(k%1)*STEP>TD||k>=TURNS)?Math.floor(k):null
  if(still===null||still!==window.held)book3d(t)
  window.held=still
  G.drawImage(f0,0,0);G.globalAlpha=p-i;G.drawImage(f1,0,0);G.globalAlpha=1;G.drawImage(R.domElement,0,0)
}
const book3d=t=>{
  const o=prog(0,t),al=.13*o,roots=[]
  const put=(a,n,x,z)=>{for(let j=0;j<=ROW;j++){const y=j/ROW-.5
    a[n++]=x;a[n++]=y;a[n++]=z}}
  leaves.forEach(({P,cover,A,B},i)=>{
    const p=prog(i,t),base=mix(al,Math.PI-al,p),c=(cover?.6:1.05)*Math.sin(TAU*p)*(1-.9*ez((t-CLOSE+.3)/.3))
    const mid=(N-1)/2*TH*(1-.7*o),rx=Math.sin(Math.PI*p)*(i-N/2)*TH,rz=mix((N-1-i)*TH,i*TH,p)-mid
    let x=0,z=0;const h=W/SEG,a=P.array,side=Math.cos(Math.PI*p)
    const puff=(1-o)*.03*(1-2*i/(N-1)) // fermé, les plats baillent un peu
    for(let k=0;k<=SEG;k++){
      // pli agrafé : les feuilles se rejoignent dans la reliure au lieu d'un dos carré
      const g=.16+.84*(1-Math.exp(-(k/SEG)/.05)),X=x+rx*g,Z=z+mid+rz*g
      put(a,k*(ROW+1)*3,X,Z);if(!k)roots.push([X,Z])
      const s=(k+.5)/SEG,f=base+c*(s-.12)*(s>.12)+side*o*(.62*Math.exp(-s/.1)-.2*s)+puff*(1-1.75*s)
      x+=h*Math.cos(f);z+=h*Math.sin(f)}
    P.needsUpdate=true;A.geometry.computeVertexNormals();B.geometry.setAttribute('normal',A.geometry.attributes.normal)
  })
  const[a,b]=[roots[0],roots[N-1]],m=[(a[0]+b[0])/2,(a[1]+b[1])/2],dx=a[0]-b[0],dz=a[1]-b[1]
  for(let k=0;k<=K;k++){const g=Math.PI*k/K,u=Math.cos(g)/2,v=Math.sin(g)/2
    put(sp.array,k*(ROW+1)*3,m[0]+dx*u-dz*v,m[1]+dz*u+dx*v)}
  sp.needsUpdate=true;sg.computeVertexNormals()
  E.set(track(pitch,t),yaw(t),track(roll,t));book.rotation.copy(E)
  book.position.copy(V.set(-.93*W/2*(1-o),0,0).applyEuler(E));book.position.y+=.015*Math.sin(TAU*t/DUR*6)*(1-o)
  cam.position.set(0,0,mix(5.3,7.1,o));cam.lookAt(0,0,0)
  R.render(S,cam)
}
window.DUR=DUR;await draw(0);window.ready=1
