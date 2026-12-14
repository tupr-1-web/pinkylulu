// main.js — ใช้ร่วมกันทุกหน้า: Navbar, Footer, กรองผลงาน, Modal, Lightbox
const NAME = 'วิชญาดา ทัศนากร'; // เปลี่ยนเป็นชื่อของคุณ
const PAGES = [['index','หน้าแรก'],['about','เกี่ยวกับฉัน'],['projects','ผลงาน'],['activities','กิจกรรมและเกียรติบัตร'],['contact','ติดต่อ']];
const cur = document.body.dataset.page;

document.head.insertAdjacentHTML('beforeend', `<style>
body{font-family:'Prompt',sans-serif;color:#1e293b;background:#fff}
.btn{display:inline-block;padding:.7rem 1.4rem;border-radius:.5rem;background:#12284c;color:#fff;font-weight:500;transition:background .2s}
.btn:hover{background:#1d3a6e}
.btn2{display:inline-block;padding:.7rem 1.4rem;border-radius:.5rem;border:2px solid #12284c;color:#12284c;font-weight:500}
.btn2:hover{background:#12284c;color:#fff}
.h2{font-size:1.75rem;font-weight:600;color:#12284c;margin-bottom:1.5rem;padding-left:.8rem;border-left:5px solid #c8a24a}
.card{background:#fff;border:1px solid #e2e8f0;border-radius:.75rem;overflow:hidden}
.fbtn{padding:.4rem 1.1rem;border-radius:999px;border:1px solid #12284c;color:#12284c}
.fbtn.on{background:#12284c;color:#fff}
.ov{position:fixed;inset:0;background:rgba(10,20,40,.8);display:none;align-items:center;justify-content:center;padding:1rem;z-index:60}
.ov.show{display:flex}
:focus-visible{outline:3px solid #c8a24a;outline-offset:2px}
</style>`);

const links = (cls) => PAGES.map(([p,t]) =>
  `<a href="${p}.html" class="${cls} ${p===cur?'text-[#12284c] font-semibold border-b-2 border-[#c8a24a]':'text-slate-600 hover:text-[#12284c]'}">${t}</a>`).join('');

const nav = document.getElementById('navbar');
if (nav) nav.innerHTML = `<header class="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">
  <div class="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
    <a href="index.html" class="font-semibold text-[#12284c] text-lg">${NAME}</a>
    <nav class="hidden md:flex gap-6 items-center">${links('py-1')}</nav>
    <button id="burger" class="md:hidden text-2xl text-[#12284c]" aria-label="เมนู">☰</button>
  </div>
  <nav id="mnav" class="hidden md:hidden flex-col gap-3 px-4 pb-4">${links('py-1 block')}</nav></header>`;
document.getElementById('burger')?.addEventListener('click', () => document.getElementById('mnav').classList.toggle('hidden'));

const ft = document.getElementById('footer');
if (ft) ft.innerHTML = `<footer class="bg-[#12284c] text-slate-200 mt-16"><div class="max-w-6xl mx-auto px-4 py-8 flex flex-col md:flex-row justify-between gap-4 text-sm">
  <p>© 2026 ${NAME} · Student Portfolio (TCAS)</p>
  <p>nattida.jaidee@example.com · 081-234-5678</p></div></footer>`;

// รูปแตก -> แสดงกรอบสีเทาแทน
document.querySelectorAll('img').forEach(i => i.addEventListener('error', () => {
  i.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600'%3E%3Crect width='100%25' height='100%25' fill='%23e2e8f0'/%3E%3C/svg%3E";
}, {once:true}));

// กรองผลงาน
const fb = document.querySelectorAll('[data-filter]');
fb.forEach(b => b.addEventListener('click', () => {
  fb.forEach(x => x.classList.remove('on')); b.classList.add('on');
  document.querySelectorAll('.proj').forEach(c => c.style.display = (b.dataset.filter==='all'||c.dataset.cat===b.dataset.filter)?'':'none');
}));

// Modal + Lightbox
const ov = document.createElement('div'); ov.className = 'ov'; document.body.appendChild(ov);
ov.addEventListener('click', e => { if (e.target===ov || e.target.dataset.close) ov.classList.remove('show'); });
document.addEventListener('keydown', e => { if (e.key==='Escape') ov.classList.remove('show'); });

document.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => {
  const c = b.closest('.proj'), img = c.querySelector('img').src;
  ov.innerHTML = `<div class="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-auto" role="dialog" aria-modal="true">
    <img src="${img}" alt="${c.dataset.title}" class="w-full aspect-video object-cover">
    <div class="p-6"><h3 class="text-xl font-semibold text-[#12284c] mb-2">${c.dataset.title}</h3>
    <p class="text-slate-600 mb-4">${c.dataset.desc}</p>
    <button data-close="1" class="btn">ปิด</button></div></div>`;
  ov.classList.add('show');
}));

document.querySelectorAll('img[data-lightbox]').forEach(i => { i.style.cursor = 'zoom-in'; i.addEventListener('click', () => {
  ov.innerHTML = `<img src="${i.src.replace('w=800','w=1600')}" alt="${i.alt}" class="max-h-[90vh] max-w-full rounded-lg">`;
  ov.classList.add('show');
}); });

// ฟอร์มติดต่อ (ตัวอย่าง: ยังไม่ได้ส่งข้อมูลไปเซิร์ฟเวอร์)
document.getElementById('cform')?.addEventListener('submit', e => {
  e.preventDefault(); e.target.reset();
  document.getElementById('cmsg').textContent = 'ส่งข้อความเรียบร้อยแล้ว ขอบคุณที่ติดต่อ';
});
