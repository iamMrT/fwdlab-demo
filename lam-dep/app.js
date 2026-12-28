import*as D from'./d.js?3';const{$,$$,E}=D,RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
D.thongTin();const dat=D.datLich($('[data-dat]')),toi=s=>$(s)?.scrollIntoView({behavior:RM?'auto':'smooth'});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();const h=a.getAttribute('href');h==='#'?scrollTo({top:0,behavior:RM?'auto':'smooth'}):toi(h)});
// máy ảnh: [x, y trên ảnh, độ phóng]
const V={mat:[.6,.385,2.5],mui:[.585,.48,3.1],moi:[.53,.575,3.7],da:[.45,.47,3.5],cam:[.52,.575,2.7],tran:[.62,.285,2.4]},im=$('.may img'),kh=$('.may');let chon='mat';
const may=()=>{const w=kh.clientWidth,h=kh.clientHeight,[x,y,z]=V[chon]||[.55,.42,1.3],s=Math.max(z*Math.min(1,Math.max(.72,h/w)),h/(w*1.5),1),k=(a,m,M)=>Math.max(m,Math.min(M,a));im.style.transform=`translate(${k(w/2-x*w*s,w-w*s,0)}px,${k(h/2-y*w*1.5*s,h-w*1.5*s,0)}px) scale(${s})`};
const mo=id=>{chon=id;$$('.dvu li').forEach(l=>{const o=l.dataset.i===id;l.classList.toggle('on',o);$('.ng1',l).setAttribute('aria-expanded',o)});may()};
function ve(){const L=D.hien();$('.dvu').innerHTML=L.map(d=>`<li data-i="${d.id}"><button class="ng1"><span class="ng">${E(d.ten)}</span><b>${D.gia(d)}</b></button><div class="mo"><div><p>${E(d.mo)}</p><small>${E(d.bs)} làm, chừng ${d.phut} phút</small><button class="nut">Đặt lịch khám</button></div></div></li>`).join('');$$('.dvu li').forEach(l=>{$('.ng1',l).onclick=()=>mo(l.dataset.i);$('.nut',l).onclick=()=>{dat(L.find(d=>d.id===l.dataset.i).ten);toi('#dat-lich')}});mo(L.some(d=>d.id===chon)?chon:L[0]?.id);$('[data-bv]').innerHTML=D.doc1('bv').map(b=>`<li><h3>${E(b.t)}</h3><p>${E(b.n)}</p></li>`).join('')}
ve();D.khi(()=>{D.thongTin();ve()});addEventListener('resize',may);
{const h=$('header');let c=0;const f=()=>{const y=scrollY;h.classList.toggle('nen',y>innerHeight-80);h.classList.toggle('giau',y>c&&y>200);c=y};addEventListener('scroll',f,{passive:true});f()}
const G=window.gsap;if(G&&!RM){G.registerPlugin(ScrollTrigger);const R=innerWidth>860;
G.from('h1 .che>span',{yPercent:110,duration:1.2,ease:'power4.out',stagger:.12,delay:.15});if(R)G.from('.dau picture img',{scale:1.08,transformOrigin:'30% 40%',duration:2.2,ease:'power3.out'});
const p=(s,a,b,t)=>G.fromTo(s,a,{...b,ease:'none',scrollTrigger:{trigger:t,start:'top bottom',end:'bottom top',scrub:true}});
if(R){p('.sau>img',{yPercent:-5},{yPercent:5},'.sau');p('.bs .a img',{yPercent:-4},{yPercent:4},'.bs');$$('.the').forEach((t,i)=>p(t,{y:[60,130,90,160][i]},{y:[-60,-130,-90,-160][i]},'.dau2'));
G.from('.hoi li',{rotation:7,x:90,transformOrigin:'50% 100%',stagger:.08,ease:'power2.out',scrollTrigger:{trigger:'.hoi ul',start:'top 98%',end:'top 55%',scrub:.6}})}
G.from('footer .ten',{yPercent:40,ease:'none',scrollTrigger:{trigger:'footer',start:'top bottom',end:'bottom bottom',scrub:.4}})}
