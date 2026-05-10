
const CARS = [
  { id:'K001', name:'Toyota Avanza Veloz', cat:'mpv', sub:'MPV Compact', year:2023, seats:7, trans:'Otomatis', fuel:'Bensin', price:350000, rating:4.9, reviews:128, badge:'terlaris', available:true,  tags:['AC','GPS','USB'], emoji:'🚐', bg:'#0f172a', accent:'#1e293b', src:'https://www.newtoyotajakarta.com/ss/pm/toyotajakarta03u6ti1na3Mm020100g4c78878.webp', isAvanza:true },
  { id:'K002', name:'Toyota Innova Reborn', cat:'mpv', sub:'MPV Standar', year:2022, seats:7, trans:'Otomatis', fuel:'Solar',  price:650000, rating:4.9, reviews:211, badge:'favorit',  available:true,  tags:['AC','GPS','Audio Premium'], emoji:'🚙', bg:'#1a1a2e', accent:'#323259', src:'https://www.newtoyotajakarta.com/ss/pm/toyotajakarta02uneMi6tb1m281954gc9ea459.webp' },
  { id:'K003', name:'Mitsubishi Pajero Sport', cat:'suv', sub:'SUV Premium', year:2023, seats:7, trans:'Otomatis', fuel:'Solar',  price:850000, rating:4.8, reviews:74,  badge:'premium',  available:true,  tags:['AC','GPS','Sunroof'], emoji:'🚗', bg:'#0a0a0a', accent:'#1a1a1a', src:'https://mitsubishimahakam.id/wp-content/uploads/2021/09/Pajero-Sport2-scaled.jpg', isPajero:true },
  { id:'K004', name:'Toyota Alphard Executive', cat:'luxury', sub:'Luxury MPV', year:2023, seats:7, trans:'Otomatis', fuel:'Bensin', price:1800000,rating:5.0, reviews:32,  badge:'vip',     available:true,  tags:['AC','Massage Seat','TV'], emoji:'🏎️', bg:'#1a120b', accent:'#422b17', src:'https://global.toyota/pages/news/images/2023/06/21/1330/001.jpg' },
  { id:'K005', name:'Daihatsu Xenia Deluxe', cat:'hemat', sub:'MPV Ekonomi', year:2022, seats:7, trans:'Manual',   fuel:'Bensin', price:300000, rating:4.7, reviews:96,  badge:'hemat',    available:true,  tags:['AC','USB'], emoji:'🚕', bg:'#0f1e14', accent:'#1b3d27', src:'https://upload.wikimedia.org/wikipedia/commons/b/b1/2022_Daihatsu_Xenia_1.3_R_W100RG_%2820220506%29.jpg' },
  { id:'K006', name:'Honda CR-V Turbo', cat:'suv', sub:'SUV', year:2022, seats:5, trans:'Otomatis', fuel:'Bensin', price:650000, rating:4.8, reviews:55,  badge:'premium',  available:false, tags:['AC','GPS','Panoramic'], emoji:'🚙', bg:'#1e0f14', accent:'#451d2c', src:'https://www.hondaunionmotor.co.id/wp-content/uploads/2021/12/hitam10-use.jpg' },
  { id:'K007', name:'Kia Carnival', cat:'luxury', sub:'Luxury MPV', year:2023, seats:8, trans:'Otomatis', fuel:'Bensin', price:1200000,rating:4.8, reviews:45,  badge:'premium',  available:true,  tags:['AC','GPS','TV'], emoji:'🚌', bg:'#120f1e', accent:'#251c45', src:'https://www.ccarprice.com/products/Kia_Carnival_2025_2.jpg' },
  { id:'K008', name:'Honda Freed Facelift', cat:'mpv', sub:'MPV Compact', year:2023, seats:7, trans:'Otomatis', fuel:'Bensin', price:420000, rating:4.7, reviews:83,  badge:'favorit',  available:true,  tags:['AC','GPS','USB'], emoji:'🚐', bg:'#16161a', accent:'#2d2d35', src:'https://www.carmudi.co.id/journal/wp-content/uploads/2017/01/54d65afae2154-freed.jpg', isFreed:true },
];

const PROMOS = {
  'MEMBER10':   { pct:10, label:'Diskon Member Baru 10%' },
  'WEEKEND25':  { pct:25, label:'Diskon Weekend 25%'     },
  'KORPORAT15': { pct:15, label:'Diskon Korporat 15%'    },
};

let activeCar   = null;
let activePromo = null;
let activeCat   = 'semua';
let activeSort  = 'default';

(function runLoader() {
  const fill  = document.getElementById('ldrFill');
  const label = document.getElementById('ldrLabel');
  const loader= document.getElementById('loader');
  if (!fill) return;

  let pct = 0;
  const timer = setInterval(() => {
    pct += Math.random() * 18 + 4;
    if (pct >= 100) { pct = 100; clearInterval(timer); }
    fill.style.width = pct + '%';
    label.textContent = Math.round(pct) + '%';
    if (pct >= 100) {
      setTimeout(() => loader.classList.add('hidden'), 300);
    }
  }, 80);
})();

function renderCars(data) {
  const grid = document.getElementById('gridMobil');
  const countEl = document.getElementById('jumlahHasil');
  if (countEl) countEl.textContent = data.length + ' kendaraan';

  if (!data.length) {
    grid.innerHTML = `
      <div class="empty">
        <div class="ei">🔍</div>
        <h3>Tidak ada kendaraan</h3>
        <p>Coba filter atau kategori lain</p>
      </div>`;
    return;
  }

  grid.innerHTML = data.map((c, i) => `
    <article class="car-card${c.available ? '' : ' unavailable'} ${c.isPajero ? 'card-pajero' : ''} ${c.isFreed ? 'card-freed' : ''} ${c.isAvanza ? 'card-avanza' : ''}"
             style="animation-delay:${i * 60}ms;background:${c.bg}">
      <div class="car-photo" style="background:${c.isPajero ? '#000' : (c.isFreed || c.isAvanza ? '#f3f4f6' : '#f9fafb')}">
        <div class="car-visual car-card-img-wrapper">
          <img src="${c.src}" alt="${c.name}" loading="lazy" onerror="this.src='${c.src}'" class="car-image-real" />
        </div>
        <span class="car-badge badge-${c.badge}">${badgeText(c.badge)}</span>
        <div class="car-status">
          <span class="status-dot"></span>
          ${c.available ? 'Tersedia' : 'Tidak Tersedia'}
        </div>
      </div>
      <div class="car-body">
        <div class="car-name">${c.name}</div>
        <div class="car-cat">${c.sub} · ${c.year} · ${c.seats} Kursi</div>
        <div class="car-tags">
          <span class="tag">⚙ ${c.trans}</span>
          <span class="tag">⛽ ${c.fuel}</span>
          ${c.tags.slice(0,2).map(t => `<span class="tag">${t}</span>`).join('')}
        </div>
        <div class="car-rating">
          <span class="stars">${'★'.repeat(Math.floor(c.rating))}</span>
          <span class="r-num">${c.rating}</span>
          <span class="r-cnt">(${c.reviews} ulasan)</span>
        </div>
        <div class="car-footer">
          <div class="price-wrap">
            <div class="price">${fmtRp(c.price)}</div>
            <div class="price-note">per hari · belum PPN</div>
          </div>
          <button class="btn-book"
            ${!c.available ? 'disabled' : `onclick="openModal('${c.id}')"`}>
            ${c.available ? 'Pesan →' : 'Penuh'}
          </button>
        </div>
      </div>
    </article>
  `).join('');
}

function carSVG(type, bg, accent, available) {
  const o = available ? 1 : 0.5;
  const baseFill = available ? '#f3f4f6' : '#9ca3af';
  const darkFill = available ? '#1f2937' : '#4b5563';
  
  let bodyPath, windowPath, wheelOffsets, extraDetails;
  if (type === 'mpv') {
    bodyPath = `M60,145 C65,100 130,80 180,80 L290,85 C330,85 365,110 375,145 C380,165 380,175 370,185 L55,185 C45,175 50,155 60,145 Z`;
    windowPath = `M90,140 L110,105 C140,95 180,95 200,95 L200,140 Z M210,140 L210,95 L270,95 C295,95 315,110 330,140 Z M340,140 L330,115 C340,125 355,135 360,140 Z`;
    wheelOffsets = [110, 310];
    extraDetails = `<path d="M55,160 L65,150 L80,150" stroke="${darkFill}" fill="none" stroke-width="2"/>`;
  } else if (type === 'suv') {
    bodyPath = `M50,140 C55,100 110,75 160,75 L300,75 C345,75 380,105 385,140 C390,160 390,170 380,175 L50,175 C40,165 40,150 50,140 Z`;
    windowPath = `M80,135 L105,95 C140,85 160,85 180,85 L180,135 Z M190,135 L190,85 L280,85 C310,85 330,105 345,135 Z M355,135 L345,110 C360,120 370,130 375,135 Z`;
    wheelOffsets = [120, 320];
    extraDetails = `<path d="M120,70 L280,70 M130,70 L130,75 M270,70 L270,75" stroke="${darkFill}" stroke-width="3" fill="none"/>`;
  } else if (type === 'luxury') {
    bodyPath = `M40,145 C50,90 120,70 200,70 L330,75 C370,75 390,115 395,145 C398,165 390,185 380,185 L35,185 C25,175 30,155 40,145 Z`;
    windowPath = `M80,140 L110,95 C150,85 200,85 220,85 L220,140 Z M230,140 L230,85 L320,85 C345,85 365,110 380,140 Z`;
    wheelOffsets = [100, 330];
    extraDetails = `<circle cx="50" cy="160" r="5" fill="#d4a84b"/>`;
  } else {
    bodyPath = `M70,145 C75,110 130,90 170,90 L270,90 C305,90 340,115 345,145 C350,165 350,175 340,185 L65,185 C55,175 60,155 70,145 Z`;
    windowPath = `M100,140 L120,110 C145,100 170,100 190,100 L190,140 Z M200,140 L200,100 L250,100 C270,100 295,115 310,140 Z`;
    wheelOffsets = [120, 290];
    extraDetails = `<circle cx="75" cy="160" r="4" fill="#34d399"/>`;
  }

  const wheels = wheelOffsets.map(x => `
    <path d="M${x-25},185 A25,25 0 0,1 ${x+25},185" fill="none" stroke="${baseFill}" stroke-width="4"/>
    <circle cx="${x}" cy="185" r="18" fill="#111"/>
    <circle cx="${x}" cy="185" r="10" fill="none" stroke="#d4a84b" stroke-width="3"/>
    <circle cx="${x}" cy="185" r="4" fill="#d4a84b"/>
  `).join('');

  const headlights = `
    <path d="M${type==='luxury'? 35 : 45},155 L${type==='luxury'? 55 : 60},145 L${type==='luxury'? 55 : 60},165 Z" fill="#fff" opacity="0.9"/>
    ${available ? `<path d="M${type==='luxury'? 35 : 45},155 L-50,120 L-50,190 Z" fill="url(#ray-${type})" opacity="0.3"/>` : ''}
  `;
  const taillights = `
    <path d="M${type==='luxury'? 395 : 380},150 L${type==='luxury'? 380 : 365},150 L${type==='luxury'? 380 : 365},165 Z" fill="#ef4444"/>
  `;

  const doorLines = `
    <line x1="180" y1="140" x2="180" y2="180" stroke="${darkFill}" stroke-width="2" opacity="0.5"/>
    <line x1="280" y1="140" x2="280" y2="180" stroke="${darkFill}" stroke-width="2" opacity="0.5"/>
    <line x1="185" y1="150" x2="195" y2="150" stroke="${darkFill}" stroke-width="2"/>
    <line x1="285" y1="150" x2="295" y2="150" stroke="${darkFill}" stroke-width="2"/>
  `;

  return `
  <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" style="opacity:${o}">
    <defs>
      <linearGradient id="bg-${type}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${bg}"/>
        <stop offset="100%" stop-color="${accent}"/>
      </linearGradient>
      <linearGradient id="ray-${type}" x1="1" y1="0" x2="0" y2="0">
        <stop offset="0%" stop-color="#fff" stop-opacity="0.8"/>
        <stop offset="100%" stop-color="#fff" stop-opacity="0"/>
      </linearGradient>
      <radialGradient id="shadow-${type}" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#000" stop-opacity="0.8"/>
        <stop offset="100%" stop-color="#000" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="100%" height="100%" fill="url(#bg-${type})"/>
    <line x1="0" y1="185" x2="400" y2="185" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>
    <line x1="0" y1="200" x2="400" y2="200" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>
    <line x1="0" y1="215" x2="400" y2="215" stroke="rgba(255,255,255,0.02)" stroke-width="1"/>
    <ellipse cx="200" cy="185" rx="160" ry="15" fill="url(#shadow-${type})"/>
    <path d="${bodyPath}" fill="${baseFill}"/>
    <path d="${windowPath}" fill="#111" opacity="0.8"/>
    ${doorLines}
    ${extraDetails}
    ${headlights}
    ${taillights}
    ${wheels}
  </svg>
  `;
}

function badgeText(b) {
  return { terlaris:'⭐ Terlaris', premium:'💎 Premium', hemat:'💚 Hemat', vip:'👑 VIP', favorit:'❤ Favorit' }[b] || b;
}

function filterKategori(cat, btn) {
  document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
  if (btn) btn.classList.add('active');
  activeCat = cat;
  applyFilter();
}

function urutkan(val) {
  activeSort = val;
  applyFilter();
}

function applyFilter() {
  let list = [...CARS];
  if (activeCat !== 'semua') list = list.filter(c => c.cat === activeCat);
  if (activeSort === 'termurah') list.sort((a,b) => a.price - b.price);
  else if (activeSort === 'termahal') list.sort((a,b) => b.price - a.price);
  else if (activeSort === 'rating') list.sort((a,b) => b.rating - a.rating);
  renderCars(list);
}

function cariMobil() {
  const kota = document.getElementById('selectKota').value;
  const a = document.getElementById('tglAmbil').value;
  const k = document.getElementById('tglKembali').value;
  if (!kota)   { showToast('⚠ Pilih kota terlebih dahulu'); return; }
  if (!a || !k){ showToast('⚠ Lengkapi tanggal ambil & kembali'); return; }
  if (new Date(k) <= new Date(a)) { showToast('⚠ Tanggal kembali harus setelah tanggal ambil'); return; }
  document.getElementById('armada').scrollIntoView({ behavior:'smooth' });
  setTimeout(() => showToast(`✓ Kendaraan tersedia di ${kota} ditampilkan`), 700);
  document.getElementById('inputTglAmbil').value = a;
  document.getElementById('inputTglKembali').value = k;
}

function openModal(id) {
  activeCar = CARS.find(c => c.id === id);
  if (!activeCar) return;

  activePromo = null;
  document.getElementById('inputPromo').value = '';
  document.getElementById('rbDiskonBaris').style.display = 'none';
  document.getElementById('inputNama').value = '';
  document.getElementById('inputTelp').value = '';
  document.getElementById('inputEmail').value = '';

  document.getElementById('modalNamaMobil').textContent = activeCar.name;
  document.getElementById('modalHargaMobil').textContent = fmtRp(activeCar.price) + '/hari · ' + activeCar.sub;
  const mImg = document.getElementById('modalImgMobil');
  if (mImg) {
    mImg.src = activeCar.src;
    mImg.alt = activeCar.name;
    mImg.style.background = activeCar.isPajero ? '#000' : '#f9fafb';
  }

  const d1 = new Date(); d1.setDate(d1.getDate()+1);
  const d2 = new Date(); d2.setDate(d2.getDate()+4);
  document.getElementById('inputTglAmbil').value  = toDateStr(d1);
  document.getElementById('inputTglKembali').value = toDateStr(d2);
  document.getElementById('inputPengemudi').value = 'tidak';

  calcTotal();
  document.getElementById('modalPemesanan').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function bukaPemesananCepat() { openModal('K001'); }

function tutupModal() {
  document.getElementById('modalPemesanan').classList.remove('open');
  document.body.style.overflow = '';
}

function tutupSemua() {
  document.getElementById('modalSukses').classList.remove('open');
  document.body.style.overflow = '';
}

function hitungTotal() { calcTotal(); }

function calcTotal() {
  if (!activeCar) return;
  const a = document.getElementById('inputTglAmbil').value;
  const k = document.getElementById('inputTglKembali').value;
  if (!a || !k) { document.getElementById('ringkasanBiaya').style.display='none'; return; }
  if (new Date(k) <= new Date(a)) {
    showToast('⚠ Tanggal kembali harus setelah tanggal ambil');
    document.getElementById('ringkasanBiaya').style.display='none'; return;
  }

  const days    = Math.max(1, Math.round((new Date(k)-new Date(a))/86400000));
  const driver  = document.getElementById('inputPengemudi').value === 'ya';
  const dFee    = driver ? 200000 : 0;
  const sub     = (activeCar.price + dFee) * days;
  const disc    = activePromo ? sub * (activePromo.pct/100) : 0;
  const after   = sub - disc;
  const tax     = after * 0.11;
  const total   = after + tax;

  document.getElementById('rbSewa').textContent   = `${fmtRp(activeCar.price)} × ${days} hari = ${fmtRp(activeCar.price*days)}`;
  document.getElementById('rbSopirBaris').style.display = driver ? 'flex' : 'none';
  if (driver) document.getElementById('rbSopir').textContent = `${fmtRp(dFee)} × ${days} hari = ${fmtRp(dFee*days)}`;
  document.getElementById('rbDiskonBaris').style.display = activePromo ? 'flex' : 'none';
  if (activePromo) document.getElementById('rbDiskon').textContent = `−${fmtRp(Math.round(disc))} (${activePromo.pct}%)`;
  document.getElementById('rbPajak').textContent  = fmtRp(Math.round(tax));
  document.getElementById('rbTotal').textContent  = fmtRp(Math.round(total));
  document.getElementById('ringkasanBiaya').style.display = 'block';
}

function cekPromo() {
  const code = (document.getElementById('inputPromo').value || '').trim().toUpperCase();
  if (!code) { showToast('⚠ Masukkan kode promo terlebih dahulu'); return; }
  if (PROMOS[code]) {
    activePromo = PROMOS[code];
    showToast(`🎉 "${code}" berhasil! Diskon ${activePromo.pct}%`);
    calcTotal();
  } else {
    activePromo = null;
    showToast('✕ Kode promo tidak valid atau kadaluarsa');
  }
}

function pakaiPromo(code) {
  document.getElementById('inputPromo').value = code;
  if (activeCar) { cekPromo(); }
  else { showToast(`✓ Kode "${code}" siap digunakan saat checkout`); }
}

function konfirmasipesan() {
  const nama  = (document.getElementById('inputNama').value || '').trim();
  const telp  = (document.getElementById('inputTelp').value || '').trim();
  const email = (document.getElementById('inputEmail').value || '').trim();
  const a     = document.getElementById('inputTglAmbil').value;
  const k     = document.getElementById('inputTglKembali').value;

  if (!nama)  { showToast('⚠ Nama lengkap wajib diisi'); return; }
  if (!telp)  { showToast('⚠ Nomor WhatsApp wajib diisi'); return; }
  if (!email) { showToast('⚠ Email wajib diisi'); return; }
  if (!a||!k) { showToast('⚠ Tanggal wajib diisi'); return; }
  if (new Date(k) <= new Date(a)) { showToast('⚠ Tanggal kembali harus setelah tanggal ambil'); return; }

  const days   = Math.max(1,Math.round((new Date(k)-new Date(a))/86400000));
  const driver = document.getElementById('inputPengemudi').value === 'ya';
  const dFee   = driver ? 200000 : 0;
  const sub    = (activeCar.price + dFee) * days;
  const disc   = activePromo ? sub*(activePromo.pct/100) : 0;
  const total  = Math.round((sub-disc)*1.11);
  const bookId = 'BK' + Date.now().toString().slice(-8).toUpperCase();

  // Store booking data for sendWhatsApp
  window._lastBooking = { bookId, nama, telp, carName: activeCar.name, carPrice: activeCar.price, days, driver, total, periodFrom: a, periodTo: k };

  // Populate receipt
  document.getElementById('nomorBooking').textContent = bookId;
  document.getElementById('detailRingkas').innerHTML = [
    ['Nama Pelanggan', nama],
    ['Kendaraan', activeCar.name],
    ['Periode Sewa', `${a} → ${k}`],
    ['Durasi', `${days} hari`],
    ['Opsi Pengemudi', driver ? 'Dengan Pengemudi' : 'Lepas Kunci'],
  ].map(([l,v]) => `
    <div class="receipt-row">
      <span>${l}</span>
      <strong>${v}</strong>
    </div>`).join('');

  // Populate total value
  document.getElementById('receiptTotalValue').textContent = fmtRp(total);

  tutupModal();
  setTimeout(() => {
    document.getElementById('modalSukses').classList.add('open');
    document.body.style.overflow = 'hidden';
  }, 200);
}

function sendWhatsApp() {
  const b = window._lastBooking;
  if (!b) { showToast('⚠ Data pemesanan tidak ditemukan', true); return; }

  const msg = encodeURIComponent(
    `Halo DriveEasyCar! 👋\n\n` +
    `Saya ingin mengkonfirmasi pemesanan Mobil dengan detail berikut:\n\n` +
    `• Kode Booking: ${b.bookId}\n` +
    `• Nama: ${b.nama}\n` +
    `• Jenis Mobil: ${b.carName}\n` +
    `• Harga: Rp ${b.carPrice.toLocaleString('id-ID')}/hari\n` +
    `• Durasi: ${b.days} hari\n` +
    `• Periode: ${b.periodFrom} → ${b.periodTo}\n` +
    `• Pengemudi: ${b.driver ? 'Dengan Pengemudi' : 'Lepas Kunci'}\n` +
    `• Total Tagihan: Rp ${b.total.toLocaleString('id-ID')}\n` +
    `• WA: ${b.telp}\n\n` +
    `Mohon informasi lebih lanjut terkait pembayaran. Terima kasih! 🙏`
  );
  window.open('https://wa.me/6285892791446?text=' + msg, '_blank');
}

function toggleMenu() {
  const b = document.getElementById('burger');
  const m = document.getElementById('mobileNav');
  b.classList.toggle('open');
  m.classList.toggle('open');
}
function tutupMenu() {
  document.getElementById('burger').classList.remove('open');
  document.getElementById('mobileNav').classList.remove('open');
}

let toastT;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastT);
  toastT = setTimeout(() => el.classList.remove('show'), 3000);
}

window.addEventListener('scroll', () => {
  const hdr = document.getElementById('header');
  const top = document.getElementById('backTop');
  const y   = window.scrollY;
  hdr.classList.toggle('stuck', y > 60);
  top.classList.toggle('show',  y > 400);

  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progEl = document.getElementById('scrollProgress');
  if (progEl) progEl.style.width = (y / docHeight * 100) + '%';

  // Active nav link
  ['beranda','armada','keunggulan','promo','kontak'].forEach(id => {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top < 100) {
      document.querySelectorAll('.nav-links a').forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#'+id);
      });
    }
  });
}, { passive:true });

document.addEventListener('mousemove', e => {
  const glow = document.getElementById('cursorGlow');
  if (!glow) return;
  glow.style.left = e.clientX + 'px';
  glow.style.top = e.clientY + 'px';
  if (!glow.classList.contains('active')) glow.classList.add('active');
});

const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); revealObs.unobserve(e.target); } });
}, { threshold:.12, rootMargin:'0px 0px -40px 0px' });

function countUp(id, target, suffix='') {
  const el = document.getElementById(id);
  if (!el) return;
  let n = 0;
  const step = Math.ceil(target / 55);
  const t = setInterval(() => {
    n = Math.min(n + step, target);
    el.textContent = n + suffix;
    if (n >= target) clearInterval(t);
  }, 22);
}

const statsObs = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) {
    countUp('counterArmada', 50, '+');
    countUp('counterTrip',   5000, '+');
    countUp('counterTahun',  6, '+');
    statsObs.disconnect();
  }
}, { threshold:.3 });

['modalPemesanan','modalSukses'].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('click', e => { if (e.target === el) { tutupModal(); tutupSemua(); } });
});

function fmtRp(n) { return 'Rp\u00A0' + Math.round(n).toLocaleString('id-ID'); }
function toDateStr(d) { return d.toISOString().split('T')[0]; }

document.addEventListener('DOMContentLoaded', () => {
  renderCars(CARS);

  const d1 = new Date(); d1.setDate(d1.getDate()+1);
  const d2 = new Date(); d2.setDate(d2.getDate()+4);
  const minStr = toDateStr(d1);
  const defStr = toDateStr(d2);

  ['tglAmbil','inputTglAmbil'].forEach(id => {
    const el = document.getElementById(id);
    if (el) { el.min = minStr; el.value = minStr; }
  });
  ['tglKembali','inputTglKembali'].forEach(id => {
    const el = document.getElementById(id);
    if (el) { el.min = defStr; el.value = defStr; }
  });

  document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

  const statsEl = document.querySelector('.hero-stats');
  if (statsEl) statsObs.observe(statsEl);
});
