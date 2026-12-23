// Xếp thùng vào container: đặt từ trong ra cửa, có đỡ đáy từ 70%
export const CO={20:{n:'Container 20 feet',l:589,w:235,h:239,kg:21700},40:{n:'Container 40 feet HC',l:1203,w:235,h:269,kg:26500}};
export function xep(loai,items,max=400){const C=CO[loai],L=[];items.forEach((it,k)=>{for(let i=0;i<Math.min(it.q,max);i++)L.push({k,l:it.l,w:it.w,h:it.h,kg:it.kg,de:it.de})});L.sort((a,b)=>(a.de-b.de)||(b.l*b.w-a.l*a.w)||(b.h-a.h));
 const P=[],E=[[0,0,0]];let miss=[],kg=0;const e=.01;
 const hit=(x,y,z,l,h,w)=>P.some(p=>x<p.x+p.l-e&&x+l>p.x+e&&z<p.z+p.w-e&&z+w>p.z+e&&y<p.y+p.h-e&&y+h>p.y+e);
 const sup=(x,y,z,l,w)=>{if(y<e)return true;let a=0;for(const p of P)if(Math.abs(p.y+p.h-y)<1){const o=Math.max(0,Math.min(x+l,p.x+p.l)-Math.max(x,p.x))*Math.max(0,Math.min(z+w,p.z+p.w)-Math.max(z,p.z));if(o>0&&p.de)return false;a+=o}return a>=l*w*.7};
 const fail=new Set();for(const b of L.slice(0,max)){const key=b.k;if(fail.has(key)||kg+b.kg>C.kg){miss.push(b);continue}
  let best=null,bs=1e18;for(const[x,y,z]of E)for(const[l,w]of b.l===b.w?[[b.l,b.w]]:[[b.l,b.w],[b.w,b.l]]){if(x+l>C.l||z+w>C.w||y+b.h>C.h)continue;const s=(x+l)*1000+y*6+z*.5;if(s>=bs)continue;if(hit(x,y,z,l,b.h,w)||!sup(x,y,z,l,w))continue;bs=s;best={x,y,z,l,w,h:b.h,k:b.k,kg:b.kg,de:b.de}}
  if(!best){fail.add(key);miss.push(b);continue}P.push(best);kg+=b.kg;const n=[[best.x+best.l,best.y,best.z],[best.x,best.y+best.h,best.z],[best.x,best.y,best.z+best.w],[best.x+best.l,0,0],[best.x+best.l,0,best.z],[best.x,0,best.z+best.w]];for(const q of n)if(q[0]<C.l&&q[1]<C.h&&q[2]<C.w&&!E.some(r=>Math.abs(r[0]-q[0])<e&&Math.abs(r[1]-q[1])<e&&Math.abs(r[2]-q[2])<e))E.push(q);for(let i=E.length-1;i>=0;i--){const q=E[i];if(P.some(p=>q[0]>=p.x-e&&q[0]<p.x+p.l-e&&q[1]>=p.y-e&&q[1]<p.y+p.h-e&&q[2]>=p.z-e&&q[2]<p.z+p.w-e))E.splice(i,1)}}
 const v=P.reduce((s,p)=>s+p.l*p.w*p.h,0),cx=kg?P.reduce((s,p)=>s+(p.x+p.l/2)*p.kg,0)/kg:C.l/2;P.sort((a,b)=>a.x-b.x||a.y-b.y||a.z-b.z);
 return{P,miss:miss.length,kg,v:v/1e6,pv:v/(C.l*C.w*C.h)*100,pk:kg/C.kg*100,lech:(cx/C.l-.5)*100,C}}
