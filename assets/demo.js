/* Tương tác của bản demo. Không gửi dữ liệu, không đo lường. */
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],B=document.body;
const el=h=>{const d=document.createElement('div');d.innerHTML=h;B.appendChild(d.firstElementChild);return B.lastElementChild};
const toastEl=el('<div class="dm-toast" role="status"></div>');let tm;
const toast=t=>{toastEl.textContent=t;toastEl.classList.add('is-on');clearTimeout(tm);tm=setTimeout(()=>toastEl.classList.remove('is-on'),3800)};
const SENT='Bản demo: không gửi dữ liệu. Trên website thật, trợ lý bác sĩ sẽ gọi lại cho bạn.';
let last;
const dlg=(cls,label)=>{const d=el(`<div class="dm-dr ${cls}" role="dialog" aria-modal="true" aria-label="${label}"><div class="dm-dr__p" tabindex="-1"><button type="button" class="dm-x" aria-label="Đóng">×</button><div class="b"></div></div></div>`);
  d.onclick=e=>{if(e.target===d||e.target.closest('.dm-x'))close()};return d};
const open=d=>{last=document.activeElement;d.classList.add('is-on');$('.dm-dr__p',d).scrollTop=0;setTimeout(()=>$('.dm-dr__p',d).focus({preventScroll:true}),80)};
const close=()=>{$$('.dm-dr.is-on').forEach(d=>d.classList.remove('is-on'));last&&last.focus({preventScroll:true})};
const note=dlg('','Ghi chú thay đổi'),book=dlg('dm-md','Đặt lịch khám'),nav=dlg('','Menu');
$('.b',book).innerHTML=`<h2>Đặt lịch khám</h2><p>Trợ lý bác sĩ sẽ gọi lại cho bạn để xác nhận lịch và hướng dẫn chuẩn bị.</p><form data-demo-form><input aria-label="Tên của bạn" placeholder="Tên của bạn" autocomplete="off"><input aria-label="Số điện thoại của bạn" placeholder="Số điện thoại của bạn" inputmode="tel" autocomplete="off"><select aria-label="Chọn gói khám"><option>Chọn gói khám</option><option>Nội Soi Dạ Dày</option><option>Nội Soi Đại Tràng</option><option>Nội Soi Dạ Dày & Đại Tràng</option><option>Khám chuyên sâu dạ dày</option></select><label class="c"><input type="checkbox" checked><span>Tôi đồng ý để Doctor Check dùng thông tin này để liên hệ tư vấn, theo <a href="https://www.doctorcheck.vn/dieu-khoan-bao-mat/" target="_blank" rel="noopener">chính sách bảo vệ dữ liệu cá nhân</a></span></label><button class="dm-btn">Đăng ký khám</button><small>Form giữ như hiện có. Bản demo không gửi dữ liệu.</small></form>`;
$('.b',nav).innerHTML='<ul class="dm-nav">'+$$('.dc-chrome-header nav>ul>li>a').map(a=>`<li><a href="${a.getAttribute('href')}"${a.target?' target="_blank" rel="noopener"':''}>${a.textContent}</a></li>`).join('')+'</ul>';
const booking=g=>{const s=$('select',book);s.selectedIndex=Math.max(0,[...s.options].findIndex(o=>o.text===g));open(book)};
const showNote=k=>{const n=(window.DM_NOTES||{})[k];if(!n)return;
  $('.b',note).innerHTML=`<span class="dm-pin dm-pin--i ${n.n==='+'?'dm-pin--plus':''}"><b>${n.n}</b><span>${n.k}</span></span><h2>${n.t}</h2><h3>Hiện trạng</h3><p>${n.ht}</p>${n.img?`<img src="assets/img/truoc/${n.img}.jpg" alt="Ảnh chụp giao diện hiện tại"><small>Ảnh chụp doctorcheck.vn ngày 31/12/2026</small>`:''}<h3>Yêu cầu</h3><ul>${n.yc.map(x=>`<li>${x}</li>`).join('')}</ul><h3>Vì sao quan trọng</h3><p>${n.vs}</p>`;open(note)};
/* khối nội dung dài: thu gọn bằng CSS, không có JS thì hiện đủ */
$$('[data-seo]').forEach(x=>{const b=$('.dm-seo__m button',x);const set=o=>{x.classList.toggle('is-clamp',!o);b.setAttribute('aria-expanded',o);b.textContent=o?'Thu gọn':'Xem thêm'};b.hidden=false;set(false);
  b.onclick=()=>{const o=x.classList.contains('is-clamp');set(o);if(!o)x.closest('section').scrollIntoView({block:'start'})};
  $('.dm-seo__b',x).addEventListener('focusin',()=>{if(x.classList.contains('is-clamp')){$('.dm-seo__b',x).scrollTop=0;set(true)}})});
/* hồ sơ bác sĩ trên điện thoại: thu gọn các mục sau, chữ vẫn có sẵn trong HTML */
if(innerWidth<768)$$('.dm-acc[data-m]').forEach(d=>d.open=false);
/* ghim */
const pb=$('[data-dm=pins]'),setPin=on=>{B.classList.toggle('dm-nopin',!on);pb.textContent=on?'Ẩn ghim':'Hiện ghim';$$('main a[href$=".html"],header a[href$=".html"],.dm-bar a[href$=".html"]').forEach(a=>{const h=a.getAttribute('href').replace('?pins=0','');if(!/^http/.test(h))a.setAttribute('href',on?h:h.replace('.html','.html?pins=0'))})};
setPin(new URLSearchParams(location.search).get('pins')!=='0');
/* đầu trang: đậm nền khi cuộn như website */
const hd=$('.dc-chrome-header'),ov=hd&&hd.classList.contains('dc-chrome-header--overlay');
const sc=()=>{if(ov)hd.style.setProperty('--dc-header-bg-alpha',Math.min(1,scrollY/120))};if(B.dataset.page==='index'&&hd){hd.style.setProperty('--dc-header-bg-alpha',1)}else{addEventListener('scroll',sc,{passive:true});sc()}
document.addEventListener('submit',e=>{e.preventDefault();toast(SENT);if(e.target.closest('.dm-md'))close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
document.addEventListener('click',e=>{const t=e.target,c=s=>t.closest(s);let x;
  if(x=c('.dm-pin[data-n]'))return showNote(x.dataset.n);
  if(x=c('[data-dm]')){const k=x.dataset.dm;if(k==='pins')setPin(B.classList.contains('dm-nopin'));if(k==='ok')toast('Bản demo: đã ghi nhận lượt bấm trên màn hình, không gửi dữ liệu.');if(k==='err'){const f=$('.dm-fb__f');f.hidden=!f.hidden;x.setAttribute('aria-expanded',!f.hidden)}return}
  if(x=c('[data-book]'))return booking(x.dataset.book);
  if(x=c('[data-booking-trigger],a[href="#dat-lich"]')){e.preventDefault();const f=$('#dat-lich');return f&&!x.dataset.bookingTrigger?f.scrollIntoView({behavior:'smooth'}):booking('')}
  if(c('.dc-chrome-header button')){if(/menu/i.test(c('button').getAttribute('aria-label')))open(nav);else toast('Ô tìm kiếm giữ như website hiện tại.');return}
  if(x=c('a[href="#chon-trung-tam"]')){e.preventDefault();return toast('Nút Nhắn tin giữ như website hiện tại.')}
  if(x=c('aside button,.dc-cta-bar button')){if(x.closest('.dm-side'))return;if(/đặt lịch/i.test(x.textContent+x.getAttribute('aria-label')))return booking('');return toast('Hotline: 0799 01 01 01 (Nội soi), 0939 01 01 01 (Tầm soát)')}
  if(x=c('[data-tb-pillar-btn]')){const r=x.closest('[data-tb-pillars]'),i=x.dataset.tbPillarBtn;$$('[data-tb-pillar-btn]',r).forEach(b=>b.classList.toggle('is-active',b===x));$$('[data-tb-pillar-panel]',r).forEach(p=>{const on=p.dataset.tbPillarPanel===i;p.hidden=!on;p.classList.toggle('is-active',on)});return}
  if(x=c('button[class*="nav--"],button[class*="-nav"]')){const w=x.parentElement,tr=$('ul',w);if(tr)tr.scrollBy({left:(/prev|trước/i.test(x.className+x.getAttribute('aria-label'))?-1:1)*tr.clientWidth*.8,behavior:'smooth'})}
});
})();
