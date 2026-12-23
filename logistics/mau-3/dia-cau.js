import * as T from '../vendor/three.min.js';
const G=Math.PI/180,xyz=(la,lo,r=1)=>new T.Vector3(Math.cos(la*G)*Math.sin(lo*G)*r,Math.sin(la*G)*r,Math.cos(la*G)*Math.cos(lo*G)*r);
export function diaCau(cv,box,tuyen,opt={}){
 const mob=innerWidth<800,R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});R.setPixelRatio(opt.dpr||Math.min(devicePixelRatio||1,mob?1.5:1.75));
 const S=new T.Scene(),cam=new T.PerspectiveCamera(30,1,.1,50),W=new T.Group(),Y=new T.Group();S.add(W);W.add(Y);
 const TL=new T.TextureLoader(),tx1=(f,c)=>{const t=TL.load(new URL(f,import.meta.url).href,()=>{api&&api.ve&&api.ve()});if(c)t.colorSpace=T.SRGBColorSpace;t.wrapS=T.RepeatWrapping;t.anisotropy=8;return t};let api=null;
 // ảnh vệ tinh NASA Blue Marble, đèn đêm, mây, mặt nước
 const U={d:{value:tx1(mob?'dat-nho.webp':'dat.webp',1)},n:{value:tx1('dem.webp')},l:{value:tx1('lop.webp')},s:{value:new T.Vector3(-.52,.42,.74).normalize()},t:{value:0}};
 const dat=new T.Mesh(new T.SphereGeometry(1,128,96),new T.ShaderMaterial({uniforms:U,vertexShader:'varying vec3 n,p,e,b;varying vec2 u;void main(){u=uv;n=normalize(normalMatrix*normal);e=normalize(normalMatrix*normalize(vec3(-normal.z,0.,normal.x)+vec3(1e-5)));b=cross(e,n);vec4 q=modelViewMatrix*vec4(position,1.);p=q.xyz;gl_Position=projectionMatrix*q;}'}));
 dat.material.fragmentShader=`uniform sampler2D d,l;uniform sampler2D n2;uniform vec3 s;uniform float t;varying vec3 n,p,e,b;varying vec2 u;
void main(){vec3 L=texture2D(l,u).rgb;float dx=texture2D(l,u+vec2(.0009,0.)).b-texture2D(l,u-vec2(.0009,0.)).b,dy=texture2D(l,u+vec2(0.,.0018)).b-texture2D(l,u-vec2(0.,.0018)).b;
vec3 N=normalize(n),V=normalize(-p),M=normalize(N+e*dx*1.6-b*dy*1.6*-1.);float c=dot(N,s),day=smoothstep(-.16,.28,c),li=max(dot(M,s),0.);
float cl=texture2D(l,u+vec2(t*.0011,0.)).r,sh=texture2D(l,u+vec2(t*.0011+.0035,.002)).r;
vec3 a=texture2D(d,u).rgb;a=mix(vec3(dot(a,vec3(.3,.59,.11))),a,.92);a=mix(a,a*vec3(.62,.7,.78),L.g*.75);vec3 col=a*(li*2.5+.03)*(1.-sh*.35);
float sp=pow(max(dot(reflect(-s,N),V),0.),26.)*L.g*(1.-cl);col+=vec3(1.,.86,.66)*sp*.42*day;
col=mix(col,vec3(1.)*(max(c,0.)*1.15+.012),cl*.82);
float g=texture2D(n2,u).r;col+=vec3(1.,.72,.38)*pow(g,1.6)*1.1*(1.-day)*(1.-cl*.6);
float f=pow(1.-max(dot(N,V),0.),3.4);col+=vec3(.32,.56,1.)*f*(day*.62+.02);
gl_FragColor=vec4(col,1.);
#include <colorspace_fragment>
}`;dat.material.uniforms.n2=U.n;delete dat.material.uniforms.n;dat.rotation.y=-Math.PI/2;Y.add(dat);
 S.add(new T.Mesh(new T.SphereGeometry(1.035,96,64),new T.ShaderMaterial({side:T.BackSide,transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{s:U.s},vertexShader:'varying vec3 n,p;void main(){n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);p=q.xyz;gl_Position=projectionMatrix*q;}',fragmentShader:'uniform vec3 s;varying vec3 n,p;void main(){vec3 N=normalize(n);float f=max(-dot(N,normalize(-p)),0.);float d=smoothstep(-.25,.5,dot(N,s));gl_FragColor=vec4(.33,.58,1.,1.)*pow(f*3.1,2.4)*d*.5;}'})));
 const arcs=[],lab=[];
 tuyen.forEach((t,i)=>{const a=xyz(...t.a),b=xyz(...t.b),an=a.angleTo(b),h=.04+an*.2,P=[];for(let k=0;k<=70;k++){const s=k/70,v=new T.Vector3().copy(a).multiplyScalar(Math.sin((1-s)*an)).addScaledVector(b,Math.sin(s*an)).divideScalar(Math.sin(an));P.push(v.multiplyScalar(1.003+Math.sin(s*Math.PI)*h))}
  const c=new T.Color(t.nhap?'#5CB8FF':'#FF9A2E'),m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0},c:{value:c},o:{value:.75},k:{value:i*.17}},vertexShader:'varying float x;void main(){x=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying float x;uniform float t,o,k;uniform vec3 c;void main(){float p=fract(t*.16+k),d=p-x;float h=d>0.?exp(-d*16.):0.;gl_FragColor=vec4(c+h*.5,o*(.42+h*1.5));}'});
  if(t.nhap)P.reverse();const tb=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(P),70,.0036,6),m);Y.add(tb);arcs.push(m);
  const e=document.createElement('button');e.className='pin'+(t.nhap?' nh':'');e.innerHTML='<i></i><span>'+t.n+'</span>';e.onclick=()=>api.go(i,true);box.appendChild(e);lab.push([e,b,i])});
 const e0=document.createElement('div');e0.className='pin vn';e0.innerHTML='<i></i><span>Hải Phòng</span>';box.appendChild(e0);lab.push([e0,xyz(20.8,106.7),-1]);
 let w=0,h=0;function size(){w=cv.clientWidth;h=cv.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;const nar=w/h<1;cam.position.set(0,0,nar?6.4:4.6);cam.updateProjectionMatrix();if(nar)cam.setViewOffset(w,h,0,h*.2,w,h);else cam.setViewOffset(w,h,-w*.17,0,w,h)}size();addEventListener('resize',size);
 let ry=-118*G,rx=20*G,ty=ry,tx=rx,vy=0,dr=null,sel=-1,tm=0,last=0;
 const v=new T.Vector3();api={sel:-1,go(i,fire){sel=i;const t=tuyen[i];if(t){let lo=(t.b[1]+t.a[1])/2;if(Math.abs(t.b[1]-t.a[1])>180)lo+=180;let d=-lo*G;while(d-ry>Math.PI)d-=2*Math.PI;while(ry-d>Math.PI)d+=2*Math.PI;ty=d;tx=Math.max(-.2,Math.min(.75,(t.b[0]+t.a[0])/2*G+.05))}arcs.forEach((m,k)=>m.uniforms.o.value=k===i?1.5:.6);lab.forEach(l=>l[0].classList.toggle('on',l[2]===i));if(fire&&api.on)api.on(i)},
 frame(now,f){const dt=Math.min(.05,(now-last)/1000||.016);last=now;tm+=dt;if(!dr&&sel<0)ty-=dt*.035;if(!dr){ty+=vy;vy*=.94}const k=f?1:Math.min(1,dt*4.2);ry+=(ty-ry)*k;rx+=(tx-rx)*k;W.rotation.x=rx;Y.rotation.y=ry;arcs.forEach(m=>m.uniforms.t.value=tm);U.t.value=tm;Y.updateWorldMatrix(true,false);
  R.render(S,cam);lab.forEach(([e,p])=>{v.copy(p).applyMatrix4(Y.matrixWorld);const fr=v.z>.16;v.project(cam);e.style.transform=`translate(${(v.x*.5+.5)*w}px,${(-v.y*.5+.5)*h}px)`;e.classList.toggle('hd',!fr)})}};
 cv.addEventListener('pointerdown',e=>{dr=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId)});cv.addEventListener('pointermove',e=>{if(!dr)return;const dx=(e.clientX-dr[0])*.0052;ty+=dx;ry+=dx;vy=dx*.35;if(e.pointerType==='mouse'){tx=Math.max(-.7,Math.min(.95,tx+(e.clientY-dr[1])*.004))}dr=[e.clientX,e.clientY]});['pointerup','pointercancel'].forEach(x=>cv.addEventListener(x,()=>dr=null));
 api.ve=()=>api.frame(performance.now(),true);api.go(-1);return api}
