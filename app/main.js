// DataNusa — hash router and page renderers. One route per statistics topic;
// every page is rendered from data.js and drawn with charts.js.

import {
  HEADLINE, YEARS, GROWTH, INFLATION, UNEMPLOYMENT, TRADE,
  SECTORS, ISLANDS, PROVINCES, TRADE_PARTNERS, COMMODITIES,
} from './data.js';
import { drawLineChart, drawBarChart, drawGroupedBarChart, drawDonut } from './charts.js';

const app = document.getElementById('app');

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

function cardHtml(c) {
  return `<a class="card" href="${c.route}" style="text-decoration:none;color:inherit;display:block">
    <div class="label">${esc(c.label)}</div>
    <div class="value">${esc(c.value)} <span class="unit">${esc(c.unit)}</span></div>
    <div class="delta ${c.deltaDir}">${esc(c.delta)}</div>
    <div class="note">${esc(c.note)}</div>
  </a>`;
}

function barRowsHtml(rows, valueKey, max, colors) {
  return rows.map((r, i) => {
    const v = r[valueKey];
    const pct = Math.round((v / max) * 100);
    const cls = colors ? colors[i % colors.length] : '';
    const shown = valueKey === 'share'
      ? v.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '%'
      : v.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return `<div class="bar-row">
      <span>${esc(r.name)}</span>
      <span class="bar-track"><span class="bar-fill ${cls}" style="display:block;width:${pct}%"></span></span>
      <span class="num">${shown}</span>
    </div>`;
  }).join('');
}

function sourceLine(source) {
  return `<p class="src">Sumber: ${esc(source)}. Angka resmi yang dipublikasikan; dibulatkan untuk tampilan.</p>`;
}

function renderHome() {
  app.innerHTML = `
    <span class="kicker">Indonesia · Data resmi BPS</span>
    <h1>Statistik Indonesia,<br>dalam satu tempat.</h1>
    <p class="lede">Penduduk, ekonomi, perdagangan, dan provinsi — angka resmi Badan Pusat
    Statistik dengan tahun sumber yang jelas, dalam grafik yang bisa dibaca sekilas.</p>
    <section class="cards" aria-label="Angka utama">${HEADLINE.map(cardHtml).join('')}</section>

    <section class="panel">
      <div class="panel-head"><h3>Pertumbuhan ekonomi 2020–2024</h3><span class="src">${esc(GROWTH.source)}</span></div>
      <div class="chart-wrap"><canvas class="chart" id="home-growth" role="img"
        aria-label="Grafik garis pertumbuhan ekonomi Indonesia 2020 sampai 2024"></canvas></div>
      <p>Setelah kontraksi −2,07% pada 2020, ekonomi tumbuh di atas 5% selama tiga tahun
      berturut-turut. Tahun 2024 tumbuh 5,03% dengan PDB Rp22.139 triliun.</p>
    </section>

    <div class="grid-2">
      <section class="panel">
        <h3>Jelajahi berdasarkan topik</h3>
        <ul class="link-list">
          <li><a href="#/penduduk">Penduduk</a> — 281,6 juta jiwa, sebaran per pulau dan provinsi.</li>
          <li><a href="#/ekonomi">Ekonomi</a> — PDB, inflasi, pengangguran, kemiskinan, dan sektor.</li>
          <li><a href="#/perdagangan">Perdagangan</a> — ekspor, impor, mitra dagang, dan komoditas.</li>
          <li><a href="#/provinsi">Provinsi</a> — 15 provinsi terbesar, bisa dicari dan diurutkan.</li>
        </ul>
      </section>
      <section class="panel">
        <h3>Yang perlu diketahui</h3>
        <p>Indonesia adalah negara berpenduduk terbesar keempat di dunia. Lebih dari separuh
        penduduk tinggal di Pulau Jawa, dan ekonomi terbesar di Asia Tenggara.</p>
        <p>Semua angka di situs ini statis dan berasal dari publikasi BPS 2024–2025.
        Lihat <a href="#/tentang">halaman Tentang</a> untuk daftar publikasi dan catatan metodologi.</p>
      </section>
    </div>`;
  drawLineChart(document.getElementById('home-growth'), YEARS, [{ values: GROWTH.values }], { decimals: 2, unit: '%' });
}

function renderPopulation() {
  app.innerHTML = `
    <span class="kicker">Penduduk</span>
    <h1>281,6 juta jiwa</h1>
    <p class="lede">Estimasi penduduk Indonesia pertengahan 2024 (BPS). Sensus Penduduk 2020
    mencatat 270,2 juta jiwa; laju tumbuh rata-rata 0,82% per tahun.</p>
    <section class="cards" aria-label="Angka penduduk">${HEADLINE.filter((c) => c.id === 'penduduk' || c.id === 'kemiskinan').map(cardHtml).join('')}</section>

    <section class="panel">
      <div class="panel-head"><h3>${esc(ISLANDS.title)}</h3><span class="src">${esc(ISLANDS.source)}</span></div>
      <div class="chart-wrap"><canvas class="chart" id="island-donut" role="img"
        aria-label="Diagram donat penduduk menurut pulau besar"></canvas></div>
      <p>Lebih dari separuh penduduk Indonesia tinggal di Jawa (151,6 juta jiwa),
      padahal luas Jawa hanya sekitar 7% wilayah daratan.</p>
      ${sourceLine(ISLANDS.source)}
    </section>

    <section class="panel">
      <div class="panel-head"><h3>${esc(PROVINCES.title)}</h3><span class="src">${esc(PROVINCES.source)}</span></div>
      <p class="small">Lima provinsi teratas menampung lebih dari separuh penduduk Indonesia.
      Lihat daftar lengkap yang bisa dicari di <a href="#/provinsi">halaman Provinsi</a>.</p>
      ${barRowsHtml(PROVINCES.rows.slice(0, 8), 'pop', PROVINCES.rows[0].pop, ['amber', 'sky', 'coral'])}
      ${sourceLine(PROVINCES.source)}
    </section>

    <div class="callout">
      <p><strong>Kenapa ini penting?</strong> Sebaran penduduk menentukan kebutuhan sekolah,
      rumah sakit, dan infrastruktur. Jawa menampung 53,9% penduduk di 7% daratan —
      itulah alasan pembangunan ibu kota baru dan pemerataan menjadi agenda nasional.</p>
    </div>`;
  drawDonut(
    document.getElementById('island-donut'),
    ISLANDS.rows.map((r) => ({ name: r.name, value: r.pop })),
  );
}

function renderEconomy() {
  app.innerHTML = `
    <span class="kicker">Ekonomi</span>
    <h1>Ekonomi terbesar di Asia Tenggara</h1>
    <p class="lede">PDB 2024 mencapai Rp22.139 triliun dengan pertumbuhan 5,03%. Inflasi
    terkendali di 1,57% dan pengangguran turun ke 4,91% — level terendah sejak 2019.</p>
    <section class="cards" aria-label="Angka ekonomi">
      ${HEADLINE.filter((c) => ['pdb', 'inflasi', 'pengangguran', 'kemiskinan'].includes(c.id)).map(cardHtml).join('')}
    </section>

    <section class="panel">
      <div class="panel-head"><h3 id="chart-title">${esc(GROWTH.title)}</h3><span class="src" id="chart-source">${esc(GROWTH.source)}</span></div>
      <div class="controls" role="group" aria-label="Pilih indikator">
        <label for="indicator">Indikator:</label>
        <select id="indicator">
          <option value="growth">Pertumbuhan ekonomi</option>
          <option value="inflation">Inflasi</option>
          <option value="unemployment">Pengangguran</option>
        </select>
        <button class="ghost" id="toggle-period" aria-pressed="false">Tampilkan 2022–2024 saja</button>
      </div>
      <div class="chart-wrap"><canvas class="chart" id="eco-chart" role="img"
        aria-label="Grafik indikator ekonomi pilihan"></canvas></div>
      <p id="chart-note"></p>
      ${sourceLine('BPS, publikasi PDB, IHK, dan Sakernas 2020–2024')}
    </section>

    <section class="panel">
      <div class="panel-head"><h3>${esc(SECTORS.title)}</h3><span class="src">${esc(SECTORS.source)}</span></div>
      ${barRowsHtml(SECTORS.rows, 'share', SECTORS.rows[0].share, ['amber', 'sky', 'coral'])}
      <p>Industri pengolahan tetap menjadi penyumbang terbesar PDB (18,67%), diikuti
      perdagangan (12,82%) dan pertanian (12,53%).</p>
      ${sourceLine(SECTORS.source)}
    </section>

    <div class="callout">
      <p><strong>Baca angka ini dengan benar.</strong> PDB per kapita 2024 sebesar Rp78,6 juta
      (≈US$4.919) adalah rata-rata — bukan pendapatan tiap orang. Ketimpangan diukur
      dengan rasio gini: 0,379 pada Maret 2024 (BPS).</p>
    </div>`;

  const chart = document.getElementById('eco-chart');
  const select = document.getElementById('indicator');
  const toggle = document.getElementById('toggle-period');
  const title = document.getElementById('chart-title');
  const sourceEl = document.getElementById('chart-source');
  const note = document.getElementById('chart-note');
  const notes = {
    growth: 'Kontraksi 2020 akibat pandemi, lalu pulih dan stabil di atas 5% sejak 2022.',
    inflation: 'Inflasi melonjak ke 5,51% pada 2022 (kenaikan harga BBM), lalu mereda ke 1,57% pada 2024.',
    unemployment: 'Pengangguran memuncak 7,07% pada 2020 dan turun setiap tahun hingga 4,91% pada 2024.',
  };
  let shortPeriod = false;

  function draw() {
    const series = { growth: GROWTH, inflation: INFLATION, unemployment: UNEMPLOYMENT }[select.value];
    const labels = shortPeriod ? YEARS.slice(2) : YEARS;
    const values = shortPeriod ? series.values.slice(2) : series.values;
    title.textContent = series.title;
    sourceEl.textContent = series.source;
    note.textContent = notes[select.value];
    drawLineChart(chart, labels, [{ values }], { decimals: 2, unit: '%' });
  }
  select.addEventListener('change', draw);
  toggle.addEventListener('click', () => {
    shortPeriod = !shortPeriod;
    toggle.setAttribute('aria-pressed', String(shortPeriod));
    toggle.textContent = shortPeriod ? 'Tampilkan 2020–2024' : 'Tampilkan 2022–2024 saja';
    draw();
  });
  draw();
}

function renderTrade() {
  app.innerHTML = `
    <span class="kicker">Perdagangan</span>
    <h1>Surplus dagang lima tahun berturut-turut</h1>
    <p class="lede">Ekspor 2024 sebesar US$264,70 miliar dan impor US$233,66 miliar —
    surplus US$31,04 miliar. Tiongkok tetap menjadi tujuan ekspor terbesar.</p>
    <section class="cards" aria-label="Angka perdagangan">${HEADLINE.filter((c) => c.id === 'ekspor').map(cardHtml).join('')}</section>

    <section class="panel">
      <div class="panel-head"><h3>${esc(TRADE.title)}</h3><span class="src">${esc(TRADE.source)}</span></div>
      <div class="controls" role="group" aria-label="Pilih tampilan perdagangan">
        <button id="trade-both" aria-pressed="true">Ekspor + impor</button>
        <button id="trade-exp" class="ghost" aria-pressed="false">Ekspor saja</button>
        <button id="trade-imp" class="ghost" aria-pressed="false">Impor saja</button>
      </div>
      <div class="chart-wrap"><canvas class="chart" id="trade-chart" role="img"
        aria-label="Grafik batang ekspor dan impor 2020 sampai 2024"></canvas></div>
      <div class="legend"><span><span class="swatch" style="background:#0e6b5c"></span>Ekspor</span>
      <span><span class="swatch" style="background:#e8a13a"></span>Impor</span></div>
      <p>Ekspor mencapai rekor US$291,90 miliar pada 2022 saat harga komoditas melambung,
      lalu menetap di kisaran US$259–265 miliar pada 2023–2024.</p>
      ${sourceLine(TRADE.source)}
    </section>

    <div class="grid-2">
      <section class="panel">
        <h3>${esc(TRADE_PARTNERS.title)}</h3>
        ${barRowsHtml(TRADE_PARTNERS.rows, 'value', TRADE_PARTNERS.rows[0].value, ['sky'])}
        ${sourceLine(TRADE_PARTNERS.source)}
      </section>
      <section class="panel">
        <h3>${esc(COMMODITIES.title)}</h3>
        ${barRowsHtml(COMMODITIES.rows, 'value', COMMODITIES.rows[0].value, ['coral'])}
        ${sourceLine(COMMODITIES.source)}
      </section>
    </div>`;

  const chart = document.getElementById('trade-chart');
  const buttons = {
    both: document.getElementById('trade-both'),
    exp: document.getElementById('trade-exp'),
    imp: document.getElementById('trade-imp'),
  };
  function drawTrade(mode) {
    Object.entries(buttons).forEach(([key, btn]) => {
      btn.setAttribute('aria-pressed', String(key === mode));
      btn.classList.toggle('ghost', key !== mode);
    });
    if (mode === 'exp') {
      drawBarChart(chart, YEARS, TRADE.exports, { decimals: 2, color: '#0e6b5c', unit: '' });
    } else if (mode === 'imp') {
      drawBarChart(chart, YEARS, TRADE.imports, { decimals: 2, color: '#e8a13a', unit: '' });
    } else {
      drawGroupedBarChart(chart, YEARS, [
        { values: TRADE.exports },
        { values: TRADE.imports },
      ], { decimals: 0 });
    }
  }
  buttons.both.addEventListener('click', () => drawTrade('both'));
  buttons.exp.addEventListener('click', () => drawTrade('exp'));
  buttons.imp.addEventListener('click', () => drawTrade('imp'));
  drawTrade('both');
}

function renderProvinces() {
  const total = PROVINCES.rows.reduce((a, r) => a + r.pop, 0);
  app.innerHTML = `
    <span class="kicker">Provinsi</span>
    <h1>15 provinsi terbesar</h1>
    <p class="lede">Lima belas provinsi ini menampung ${total.toLocaleString('id-ID', { maximumFractionDigits: 1 })} juta jiwa —
    sekitar ${Math.round((total / 281.6) * 100)}% dari seluruh penduduk Indonesia (BPS, estimasi pertengahan 2024).
    Cari berdasarkan nama atau ibu kota, lalu urutkan.</p>
    <section class="panel">
      <div class="controls">
        <label for="prov-search">Cari provinsi:</label>
        <input type="search" id="prov-search" placeholder="mis. Jawa, Medan, Makassar…" aria-label="Cari provinsi">
        <button class="ghost" id="sort-name">Urutkan nama A–Z</button>
        <button class="ghost" id="sort-pop">Urutkan penduduk ↓</button>
      </div>
      <div class="chart-wrap">
      <table class="data" id="prov-table">
        <thead><tr><th>Provinsi</th><th>Ibu kota</th><th class="num">Penduduk (juta)</th><th class="num">Pangsa nasional</th></tr></thead>
        <tbody id="prov-body"></tbody>
      </table>
      </div>
      <p class="small" id="prov-count"></p>
      ${sourceLine(PROVINCES.source)}
    </section>
    <p>Indonesia memiliki 38 provinsi. Tiga provinsi dengan penduduk terbanyak — Jawa Barat,
    Jawa Timur, dan Jawa Tengah — semuanya berada di Pulau Jawa.</p>`;

  const body = document.getElementById('prov-body');
  const count = document.getElementById('prov-count');
  const search = document.getElementById('prov-search');
  let rows = [...PROVINCES.rows];

  function paint() {
    const q = search.value.trim().toLowerCase();
    const shown = rows.filter((r) => !q || r.name.toLowerCase().includes(q) || r.capital.toLowerCase().includes(q));
    body.innerHTML = shown.map((r) => `<tr>
      <td>${esc(r.name)}</td><td>${esc(r.capital)}</td>
      <td class="num">${r.pop.toLocaleString('id-ID', { minimumFractionDigits: 2 })}</td>
      <td class="num">${((r.pop / 281.6) * 100).toLocaleString('id-ID', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%</td>
    </tr>`).join('') || `<tr><td colspan="4">Tidak ada provinsi yang cocok dengan “${esc(search.value.trim())}”.</td></tr>`;
    count.textContent = `Menampilkan ${shown.length} dari ${PROVINCES.rows.length} provinsi.`;
  }
  search.addEventListener('input', paint);
  document.getElementById('sort-name').addEventListener('click', () => {
    rows = [...rows].sort((a, b) => a.name.localeCompare(b.name, 'id'));
    paint();
  });
  document.getElementById('sort-pop').addEventListener('click', () => {
    rows = [...rows].sort((a, b) => b.pop - a.pop);
    paint();
  });
  paint();
}

function renderAbout() {
  app.innerHTML = `
    <span class="kicker">Tentang</span>
    <h1>Tentang DataNusa</h1>
    <p class="lede">DataNusa adalah portal statistik Indonesia yang disusun dari publikasi resmi
    Badan Pusat Statistik (BPS). Situs ini statis: semua angka tertulis di dalam berkasnya
    sendiri dan tidak ada permintaan jaringan saat dibuka.</p>

    <section class="panel">
      <h3>Publikasi sumber</h3>
      <ul>
        <li><strong>Statistik Indonesia 2025</strong> (BPS) — penduduk, PDB, dan indikator sosial.</li>
        <li><strong>Berita Resmi Statistik</strong> (BPS, 2024–2025) — inflasi, pengangguran, kemiskinan, perdagangan.</li>
        <li><strong>PDB Indonesia Triwulanan 2024</strong> (BPS) — pertumbuhan dan struktur ekonomi.</li>
        <li><strong>Statistik Perdagangan Luar Negeri 2024</strong> (BPS) — ekspor, impor, mitra, dan komoditas.</li>
        <li><strong>Hasil Sensus Penduduk 2020</strong> (BPS) — jumlah penduduk dasar.</li>
      </ul>
      <p class="small">Angka-angka di situs ini adalah angka headline yang dipublikasikan dan
      dibulatkan untuk tampilan. Untuk angka detail sampai tingkat kabupaten, kunjungi
      bps.go.id.</p>
    </section>

    <section class="panel">
      <h3>Catatan metodologi</h3>
      <ul>
        <li>Pertumbuhan ekonomi: perubahan PDB atas dasar harga konstan 2010, year-on-year.</li>
        <li>Inflasi: perubahan Indeks Harga Konsumen, year-on-year per Desember.</li>
        <li>Pengangguran terbuka: persentase angkatan kerja yang tidak bekerja dan mencari kerja, Survei Angkatan Kerja Nasional (Sakernas) Agustus.</li>
        <li>Kemiskinan: persentase penduduk dengan pengeluaran di bawah garis kemiskinan, September.</li>
        <li>Perdagangan: nilai ekspor dan impor menurut dokumen kepabeanan (f.o.b. untuk ekspor).</li>
      </ul>
    </section>

    <section class="panel">
      <h3>Keterbatasan</h3>
      <p>DataNusa menampilkan angka tahunan 2020–2024 dan estimasi 2024. Angka dapat direvisi
      oleh BPS pada publikasi berikutnya. Situs ini bukan situs resmi pemerintah dan tidak
      berafiliasi dengan BPS.</p>
      <p><a href="#/">Kembali ke Beranda</a></p>
    </section>`;
}

function renderNotFound(route) {
  app.innerHTML = `<div class="not-found">
    <h1>Halaman tidak ditemukan</h1>
    <p>Rute “${esc(route)}” tidak ada di DataNusa.</p>
    <p><a href="#/">Kembali ke Beranda</a></p>
  </div>`;
}

const ROUTES = {
  '': renderHome,
  'penduduk': renderPopulation,
  'ekonomi': renderEconomy,
  'perdagangan': renderTrade,
  'provinsi': renderProvinces,
  'tentang': renderAbout,
};

function route() {
  const hash = window.location.hash.replace(/^#\/?/, '').split('?')[0];
  const render = ROUTES[hash] || null;
  document.querySelectorAll('.site-nav a').forEach((a) => {
    a.classList.toggle('active', a.dataset.route === hash);
  });
  if (render) render();
  else renderNotFound(hash);
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
