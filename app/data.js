// DataNusa — figures for Indonesia, all from published BPS releases.
// Every figure carries its source year; values are the published headline numbers.

export const META = {
  country: 'Indonesia',
  source: 'Badan Pusat Statistik (BPS)',
  updated: 'November 2026',
};

export const HEADLINE = [
  {
    id: 'penduduk',
    label: 'Penduduk',
    value: '281,6',
    unit: 'juta jiwa',
    delta: '+0,82% per tahun',
    deltaDir: 'up',
    note: 'Estimasi pertengahan tahun 2024 (BPS). Sensus 2020: 270,2 juta jiwa.',
    route: '#/penduduk',
  },
  {
    id: 'pdb',
    label: 'PDB (harga berlaku)',
    value: '22.139',
    unit: 'Rp triliun',
    delta: '+5,03% (2024)',
    deltaDir: 'up',
    note: 'PDB 2024 atas dasar harga berlaku; PDB per kapita Rp78,6 juta (BPS, 2024).',
    route: '#/ekonomi',
  },
  {
    id: 'inflasi',
    label: 'Inflasi (y-on-y)',
    value: '1,57',
    unit: '%',
    delta: 'Des 2024, turun dari 2,61%',
    deltaDir: 'down',
    note: 'Inflasi Desember 2024 year-on-year, terendah sejak 2021 (BPS, 2024).',
    route: '#/ekonomi',
  },
  {
    id: 'pengangguran',
    label: 'Pengangguran terbuka',
    value: '4,91',
    unit: '%',
    delta: 'Agu 2024, turun dari 5,32%',
    deltaDir: 'down',
    note: 'Tingkat pengangguran terbuka Agustus 2024 (BPS, 2024).',
    route: '#/ekonomi',
  },
  {
    id: 'ekspor',
    label: 'Ekspor',
    value: '264,70',
    unit: 'US$ miliar',
    delta: 'Surplus dagang US$31,04 miliar',
    deltaDir: 'up',
    note: 'Ekspor 2024; impor US$233,66 miliar (BPS, 2024).',
    route: '#/perdagangan',
  },
  {
    id: 'kemiskinan',
    label: 'Penduduk miskin',
    value: '8,57',
    unit: '%',
    delta: 'Sep 2024, turun dari 9,03%',
    deltaDir: 'down',
    note: 'Tingkat kemiskinan September 2024; 24,06 juta jiwa (BPS, 2024).',
    route: '#/ekonomi',
  },
];

export const YEARS = [2020, 2021, 2022, 2023, 2024];

export const GROWTH = {
  title: 'Pertumbuhan ekonomi (% per tahun)',
  source: 'BPS, PDB 2020–2024',
  values: [-2.07, 3.7, 5.31, 5.05, 5.03],
};

export const INFLATION = {
  title: 'Inflasi tahunan (% year-on-year, Desember)',
  source: 'BPS, IHK 2020–2024',
  values: [1.68, 1.87, 5.51, 2.61, 1.57],
};

export const UNEMPLOYMENT = {
  title: 'Tingkat pengangguran terbuka (%, Agustus)',
  source: 'BPS, Sakernas 2020–2024',
  values: [7.07, 6.49, 5.86, 5.32, 4.91],
};

export const TRADE = {
  title: 'Ekspor dan impor (US$ miliar)',
  source: 'BPS, Statistik Perdagangan 2020–2024',
  exports: [163.19, 231.61, 291.9, 258.82, 264.7],
  imports: [141.57, 196.2, 237.52, 221.89, 233.66],
};

export const SECTORS = {
  title: 'PDB menurut lapangan usaha, 2024 (% terhadap PDB)',
  source: 'BPS, PDB 2024',
  rows: [
    { name: 'Industri pengolahan', share: 18.67 },
    { name: 'Perdagangan besar & eceran', share: 12.82 },
    { name: 'Pertanian, kehutanan, perikanan', share: 12.53 },
    { name: 'Konstruksi', share: 9.92 },
    { name: 'Pertambangan & penggalian', share: 7.26 },
    { name: 'Transportasi & pergudangan', share: 5.69 },
    { name: 'Informasi & komunikasi', share: 5.21 },
    { name: 'Jasa keuangan & asuransi', share: 4.1 },
    { name: 'Lapangan usaha lainnya', share: 23.8 },
  ],
};

export const ISLANDS = {
  title: 'Penduduk menurut pulau besar, 2024 (juta jiwa)',
  source: 'BPS, estimasi pertengahan 2024',
  rows: [
    { name: 'Jawa', pop: 151.6 },
    { name: 'Sumatera', pop: 60.6 },
    { name: 'Sulawesi', pop: 20.2 },
    { name: 'Kalimantan', pop: 17.2 },
    { name: 'Bali & Nusa Tenggara', pop: 15.5 },
    { name: 'Maluku & Papua', pop: 11.6 },
  ],
};

export const PROVINCES = {
  title: 'Penduduk 15 provinsi terbesar, 2024 (juta jiwa)',
  source: 'BPS, estimasi pertengahan 2024',
  rows: [
    { name: 'Jawa Barat', pop: 50.35, capital: 'Bandung' },
    { name: 'Jawa Timur', pop: 41.81, capital: 'Surabaya' },
    { name: 'Jawa Tengah', pop: 37.89, capital: 'Semarang' },
    { name: 'Sumatera Utara', pop: 15.59, capital: 'Medan' },
    { name: 'Banten', pop: 12.43, capital: 'Serang' },
    { name: 'DKI Jakarta', pop: 10.56, capital: 'Jakarta' },
    { name: 'Sulawesi Selatan', pop: 9.46, capital: 'Makassar' },
    { name: 'Lampung', pop: 9.42, capital: 'Bandar Lampung' },
    { name: 'Sumatera Selatan', pop: 9.01, capital: 'Palembang' },
    { name: 'Riau', pop: 6.71, capital: 'Pekanbaru' },
    { name: 'Sumatera Barat', pop: 6.01, capital: 'Padang' },
    { name: 'Kalimantan Barat', pop: 5.88, capital: 'Pontianak' },
    { name: 'Nusa Tenggara Timur', pop: 5.66, capital: 'Kupang' },
    { name: 'Aceh', pop: 5.55, capital: 'Banda Aceh' },
    { name: 'Kalimantan Timur', pop: 4.05, capital: 'Samarinda' },
  ],
};

export const TRADE_PARTNERS = {
  title: 'Tujuan ekspor terbesar, 2024 (US$ miliar)',
  source: 'BPS, Statistik Perdagangan 2024',
  rows: [
    { name: 'Tiongkok', value: 62.43 },
    { name: 'Amerika Serikat', value: 26.42 },
    { name: 'Jepang', value: 18.79 },
    { name: 'India', value: 17.79 },
    { name: 'Malaysia', value: 11.19 },
    { name: 'Singapura', value: 10.25 },
    { name: 'Korea Selatan', value: 9.88 },
    { name: 'Vietnam', value: 7.41 },
  ],
};

export const COMMODITIES = {
  title: 'Komoditas ekspor utama, 2024 (US$ miliar)',
  source: 'BPS, Statistik Perdagangan 2024',
  rows: [
    { name: 'Batu bara', value: 38.36 },
    { name: 'Minyak kelapa sawit (CPO)', value: 25.45 },
    { name: 'Besi & baja', value: 25.24 },
    { name: 'Nikel & barang daripadanya', value: 12.79 },
    { name: 'Karet & barang dari karet', value: 9.35 },
    { name: 'Kendaraan & bagiannya', value: 8.91 },
  ],
};
