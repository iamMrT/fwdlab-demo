/* Dữ liệu mẫu và phép tính dùng chung cho mẫu giao diện 2 và 3 · Nhà Vuông (thương hiệu mẫu FwdLab) */
window.NV=(()=>{
const fmt=n=>Math.round(n).toLocaleString('vi-VN');
const ty=n=>(n/1e9).toFixed(2).replace('.',',')+' tỷ';
const GOI=[{k:'tho',n:'Phần thô + nhân công',p:3850000,d:'Móng, khung, xây tô, điện nước âm, chống thấm. Chủ nhà tự mua gạch lát, sơn, thiết bị.'},
{k:'tc',n:'Tiêu chuẩn',p:5900000,d:'Granite 60×60, sơn Maxilite, cửa sắt sơn tĩnh điện, thiết bị Viglacera.',hot:1},
{k:'kha',n:'Khá',p:6700000,d:'Granite 80×80, sơn Dulux, nhôm Xingfa hệ 55, thiết bị Inax.'},
{k:'cc',n:'Cao cấp',p:7900000,d:'Granite 120×60 hoặc sàn gỗ, cửa gỗ căm xe, thiết bị TOTO, lan can kính.'}];
const MONG={don:[.3,'Móng đơn 30%'],bang:[.5,'Móng băng 50%'],coc:[.4,'Móng cọc 40%']};
const MAI={tum:'Sân thượng + tum',btct:'Mái bằng bê tông',thai:'Mái Thái, kèo thép',ngoibt:'Mái ngói đổ bê tông',ton:'Mái tôn'};
const TYPE={pho:'Nhà phố',bt:'Biệt thự',c4:'Nhà cấp 4'};
function calc(o){ // o:{type,w,l,yard,fl,mong,mai,goi,ham}
 const W=Math.max(3,+o.w||5),L=Math.max(5,+o.l||16),Y=Math.max(0,+o.yard||0),fl=o.type==='c4'?1:Math.max(1,Math.min(6,+o.fl||1));
 const mai=o.type==='c4'&&o.mai==='tum'?'thai':o.mai,A=W*L,rows=[];
 rows.push([MONG[o.mong][1]+' × '+fmt(A)+' m²',A*MONG[o.mong][0]]);
 if(o.ham)rows.push(['Hầm 150% × '+fmt(A)+' m²',A*1.5]);
 rows.push([(fl>1?fl+' tầng':'Tầng trệt')+' × '+fmt(A)+' m²',A*fl]);
 let T=0;
 if(mai==='tum'){T=Math.round(A*.25);rows.push(['Tum 100% × '+T+' m²',T],['Sân thượng 50% × '+fmt(A-T)+' m²',(A-T)*.5],['Mái trên tum 50% × '+T+' m²',T*.5]);}
 else{const m={btct:[.5,'Mái bê tông 50%'],thai:[.7,'Mái Thái 70%'],ngoibt:[1,'Mái ngói bê tông 100%'],ton:[.3,'Mái tôn 30%']}[mai];rows.push([m[1]+' × '+fmt(A)+' m²',A*m[0]]);}
 if(Y>0)rows.push(['Sân trước 50% × '+fmt(Y)+' m²',Y*.5]);
 const area=rows.reduce((s,r)=>s+r[1],0),g=GOI.find(x=>x.k===o.goi),f=o.type==='bt'?1.08:1,tot=area*g.p*f;
 const days=Math.round((25+10+(40+17*fl+(o.ham?20:0))+(o.goi==='tho'?20+5*fl:25+5*fl))*(o.type==='bt'?1.15:1));
 const floor=A*fl+T+(o.ham?A:0);
 const law=(fl<7&&floor<500)?`Nhà ${fl} tầng, ${fmt(floor)} m² sàn có thể được miễn giấy phép theo Luật Xây dựng 135/2025 (hiệu lực 1/7/2026) nếu đất nằm ngoài khu vực phát triển đô thị và khu có quy chế kiến trúc. Nhà trong nội thành TP.HCM thường vẫn phải xin.`:`Nhà ${fl} tầng, ${fmt(floor)} m² sàn phải xin giấy phép xây dựng. Nhà Vuông làm hồ sơ trong lúc thiết kế.`;
 const pay=[['Ký hợp đồng',10],['Xong móng',15],['Đổ xong các sàn',30],['Xong xây tô',15],['Xong hoàn thiện cơ bản',20],['Bàn giao',7],['Hết 12 tháng bảo hành',3]].map(p=>[p[0],p[1],tot*p[1]/100]);
 return {rows,area,tot,days,floor,law,pay,g,f,fl,A};
}
const PJ=[
 {c:'NV-25-087',t:'pho',h:'Nhà phố 1 trệt 2 lầu, sân thượng',w:'Phường Hiệp Bình, TP.HCM',img:'nha-pho-hoang-hon.jpg',m2:350,g:'Tiêu chuẩn',dt:'2,07 tỷ',qt:'2,10 tỷ (+1,9%)',d:152,done:'10/2025'},
 {c:'NV-26-014',t:'c4',h:'Nhà cấp 4, 3 phòng ngủ, hiên rộng',w:'Xã Cần Giuộc, Tây Ninh',img:'nha-cap4-hien.jpg',m2:255,g:'Tiêu chuẩn',dt:'1,50 tỷ',qt:'1,51 tỷ (+0,5%)',d:118,done:'06/2026'},
 {c:'NV-25-112',t:'bt',h:'Biệt thự 2 tầng sân vườn',w:'Phường Dĩ An, TP.HCM',img:'biet-thu-san-vuon.jpg',m2:585,g:'Cao cấp',dt:'4,99 tỷ',qt:'5,14 tỷ (+3,0%)',d:214,done:'03/2026'},
 {c:'NV-26-041',t:'run',h:'Nhà phố 4 tầng + tum, móng cọc',w:'Phường Thạnh Mỹ Tây, TP.HCM',img:'do-be-tong-san.jpg',m2:334,g:'Khá',dt:'2,24 tỷ + ép cọc',qt:'đang thi công, 62%',d:176,done:'dự kiến 04/2027'},
 {c:'NV-26-052',t:'run',h:'Nhà phố 3 tầng trong hẻm 3 m',w:'Phường Tân Tạo, TP.HCM',img:'cong-truong-hem.jpg',m2:298,g:'Tiêu chuẩn',dt:'1,76 tỷ',qt:'đang thi công, 35%',d:160,done:'dự kiến 05/2027'},
 {c:'NV-24-066',t:'bt',h:'Biệt thự 3 tầng mái ngói đỏ',w:'Xã Long Thành, Đồng Nai',img:'biet-thu-dong-nai.jpg',m2:612,g:'Khá',dt:'4,43 tỷ',qt:'4,51 tỷ (+1,8%)',d:226,done:'08/2024'}];
const STEPS=[['Khảo sát và báo giá','ngày 1–3','Kỹ sư tới đo đất, xem hẻm, tra quy hoạch. Báo giá theo m² quy đổi gửi trong 24 giờ.'],
['Thiết kế','ngày 4–25','Kiến trúc, kết cấu, điện nước, phối cảnh 3D. Duyệt mặt bằng trước, mặt tiền sau.'],
['Hồ sơ phép, hợp đồng','ngày 20–35','Nộp phép trực tuyến. Hợp đồng ghi giá chốt, danh mục vật tư, ngày bàn giao, mức phạt chậm.'],
['Phần thô','ngày 36–125','Móng, khung, sàn, xây tô. Nghiệm thu cốt thép có chữ ký kỹ sư trước mỗi lần đổ bê tông.'],
['Hoàn thiện, bàn giao','ngày 120–168','Chống thấm ngâm nước 48 giờ, ốp lát, sơn, lắp thiết bị. Nghiệm thu 86 mục, giao chìa khoá.']];
// zalo + toast helpers
function toast(m){let t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';t.setAttribute('role','status');document.body.appendChild(t)}t.textContent=m;t.className='toast on';clearTimeout(t._t);t._t=setTimeout(()=>t.className='toast',3400)}
document.addEventListener('click',e=>{const a=e.target.closest('[data-zalo]');if(a){e.preventDefault();toast('Bản mẫu: khi làm thật, nút này mở Zalo của công ty.')}});
function lead(f,prefix){const s=f.sdt.value.replace(/[\s.]/g,'');if(!f.ten.value.trim()){f.ten.focus();toast('Anh/chị cho xin họ tên.');return null}
 if(!/^(0|\+84)\d{9,10}$/.test(s)){f.sdt.focus();toast('Số điện thoại chưa đúng, ví dụ 0903 123 456');return null}
 const L=JSON.parse(localStorage.getItem('nv_leads')||'[]'),code='NV-2612-'+String(119+L.length);
 L.unshift({code,ten:f.ten.value.trim(),sdt:s,kv:(f.kv&&f.kv.value)||'TP.HCM',loai:(f.loai&&f.loai.value)||'Nhà phố',info:(f.note&&f.note.value?f.note.value.slice(0,120):'Gửi từ '+prefix),d:'22/12/2026',st:'Mới'});
 localStorage.setItem('nv_leads',JSON.stringify(L));return code}
return {fmt,ty,GOI,MONG,MAI,TYPE,calc,PJ,STEPS,toast,lead};
})();
