// Matriks Keputusan Interaktif, Kartu Kilat, Kuis Jebakan & Paket Simulasi UAS (Bahasa Indonesia)
// MA1101 Kalkulus I (Bab 3.8 – 6.6)

export const DECISION_MATRICES_ID = {
  integration: {
    id: 'integration',
    title: 'Pemilih Metode Integrasi (Bab 3.8, 4.4, 4.5, 6.1, 6.3–6.4)',
    subtitle: 'Ikuti daftar periksa 4 tingkat ini dari atas ke bawah sebelum mulai menghitung aljabar.',
    toggles: [
      { id: 'all', label: 'Semua Metode' },
      { id: 'symmetry', label: 'Batas Simetris [-a, a]' },
      { id: 'direct', label: 'Langsung / Aljabar' },
      { id: 'usub', label: 'Substitusi-u' },
      { id: 'triglog', label: 'Log / Eksponen / Trig' }
    ],
    columns: ['Metode', 'Sinyal Visual / Pemicu', 'Langkah & Rumus Eksak', 'Jebakan Klasik Ujian'],
    rows: [
      {
        tag: 'symmetry',
        method: '1. Kesimetrian / Keperiodikan (Bab 4.5)',
        signal: 'Integral tentu pada $[-a, a]$ atau $[0, np]$ dengan integran rumit.',
        action: 'Uji $f(-x)$: GANJIL $\\implies 0$; GENAP $\\implies 2\\int_0^a f(x)\\,dx$. Pecah jumlah campuran per suku.',
        trap: 'Mengira $x^3 + 1$ ganjil (konstanta $1$ itu genap!) atau memakai kesimetrian pada $[-1, 2]$.'
      },
      {
        tag: 'direct',
        method: '2. Tabel Langsung / Ubah Aljabar (Bab 3.8)',
        signal: 'Penyebut satu suku, perkalian bisa dijabarkan, atau pecahan rasional tak sejati ($\\deg N \\ge \\deg D$).',
        action: 'Jabarkan pangkat, bagi per suku, atau lakukan pembagian panjang polinomial DULU, baru integralkan langsung.',
        trap: 'Mengintegralkan pembilang dan penyebut secara terpisah atau lupa menulis $+C$ pada integral tak tentu.'
      },
      {
        tag: 'usub',
        method: '3. Substitusi-$u$ + Substitusi Balik (Bab 4.4)',
        signal: 'Komposisi $f(g(x))$ berdampingan dengan $g\'(x)$ (hingga konstanta), ATAU bentuk $x\\sqrt{ax+b}$.',
        action: 'Misalkan $u = g(x), \\; du = g\'(x)\\,dx$. Untuk integral tentu, WAJIB ganti batas $a \\to g(a), \\; b \\to g(b)$.',
        trap: 'Membiarkan batas $x$ lama pada integral $du$ atau lupa substitusi balik $x = u - 1$ untuk sisa $x$.'
      },
      {
        tag: 'triglog',
        method: '4. Bentuk Log / Eksponen / Trig (Bab 6.1, 6.3–6.4)',
        signal: 'Pecahan $\\frac{g\'(x)}{g(x)}$, eksponensial $e^{u(x)}u\'(x)$, $a^u u\'$, atau $\\tan x = \\frac{\\sin x}{\\cos x}$.',
        action: '$\\int \\frac{du}{u} = \\ln|u|+C$; $\\int e^u du = e^u+C$; $\\int a^u du = \\frac{a^u}{\\ln a}+C$.',
        trap: 'Menghilangkan $|\\cdot|$ pada $\\ln|u|$ atau mengalikan $\\ln a$ (padahal harus dibagi) saat mengintegralkan $a^x$.'
      }
    ]
  },

  volume: {
    id: 'volume',
    title: 'Pemilih Metode Volume: Penampang vs. Cincin vs. Kulit Tabung (Bab 5.2–5.3)',
    subtitle: 'Pilih arah irisan ($dx$ vs. $dy$) untuk langsung mencocokkan sumbu putar ke Cincin atau Kulit Tabung.',
    toggles: [
      { id: 'all', label: 'Bandingkan Semua' },
      { id: 'dx', label: 'Irisan Vertikal (dx)' },
      { id: 'dy', label: 'Irisan Horizontal (dy)' },
      { id: 'slab', label: 'Bukan Putaran (Penampang)' }
    ],
    columns: ['Metode & Irisan', 'Sumbu / Geometri', 'Rumus Integral Inti', 'Jebakan Utama'],
    rows: [
      {
        tag: 'slab',
        method: 'Penampang Melintang Diketahui (Irisan)',
        signal: 'Bukan benda putar; penampang tegak lurus sumbu-$x$ (atau $y$) berupa persegi, segitiga, setengah lingkaran.',
        action: '$V = \\int_a^b A(x)\\,dx$ ($s^2$, $\\frac{\\sqrt{3}}{4}s^2$, $\\frac{\\pi}{8}d^2$).',
        trap: 'Memakai $\\frac{1}{2}\\pi d^2$ alih-alih $\\frac{\\pi}{8}d^2$ padahal segmen alas adalah DIAMETER.'
      },
      {
        tag: 'dx',
        method: 'Cakram / Cincin — Irisan Vertikal ($dx$)',
        signal: 'Sumbu horizontal $y = k$ (irisan $\\perp$ sumbu). Kurva berbentuk $y = f(x)$.',
        action: '$V = \\pi\\int_a^b (R^2 - r^2)\\,dx$, dengan $R = |y_{\\text{jauh}} - k|$, $r = |y_{\\text{dekat}} - k|$.',
        trap: 'Menulis $(R - r)^2$ bukan $R^2 - r^2$, atau terbalik $R$ dan $r$ saat $y = k$ berada di ATAS daerah.'
      },
      {
        tag: 'dx',
        method: 'Kulit Tabung — Irisan Vertikal ($dx$)',
        signal: 'Sumbu vertikal $x = k$ (irisan $\\parallel$ sumbu). Kurva berbentuk $y = f(x)$ (sulit dibalik!).',
        action: '$V = 2\\pi\\int_a^b |x - k|\\,(f_{\\text{atas}} - f_{\\text{bawah}})\\,dx$.',
        trap: 'Menulis $x - k$ saat $k$ di KANAN $[a,b]$ (harus $k - x > 0$), atau memakai $\\pi$ bukan $2\\pi$.'
      },
      {
        tag: 'dy',
        method: 'Cakram / Cincin — Irisan Horizontal ($dy$)',
        signal: 'Sumbu vertikal $x = k$ (irisan $\\perp$ sumbu). Kurva rapi dalam bentuk $x = g(y)$.',
        action: '$V = \\pi\\int_c^d (R^2 - r^2)\\,dy$, dengan $R = |x_{\\text{jauh}} - k|$, $r = |x_{\\text{dekat}} - k|$.',
        trap: 'Memasukkan batas-$x$ ke dalam integral $dy$!'
      },
      {
        tag: 'dy',
        method: 'Kulit Tabung — Irisan Horizontal ($dy$)',
        signal: 'Sumbu horizontal $y = k$ (irisan $\\parallel$ sumbu). Kurva rapi dalam bentuk $x = g(y)$.',
        action: '$V = 2\\pi\\int_c^d |y - k|\\,(g_{\\text{kanan}} - g_{\\text{kiri}})\\,dy$.',
        trap: 'Mengurangkan kiri dikurangi kanan alih-alih kanan dikurangi kiri.'
      }
    ]
  },

  derivatives: {
    id: 'derivatives',
    title: 'Matriks Turunan Pangkat & Eksponensial (Bab 6.3–6.4)',
    subtitle: 'Identifikasi letak peubah $x$ SEBELUM mengambil satu pun turunan!',
    toggles: [
      { id: 'all', label: 'Tampilkan 4 Kasus' },
      { id: 'const', label: 'Kasus 1: a^b (Konst^Konst)' },
      { id: 'power', label: 'Kasus 2: x^n (Peubah^Konst)' },
      { id: 'exp', label: 'Kasus 3: a^x (Konst^Peubah)' },
      { id: 'varvar', label: 'Kasus 4: f(x)^g(x) (Peubah^Peubah)' }
    ],
    columns: ['Pola', 'Di Mana Letak $x$?', 'Aturan Turunan Eksak', 'Contoh & Jebakan'],
    rows: [
      {
        tag: 'const',
        method: '$y = a^b$ (mis. $e^\\pi$, $\\pi^e$, $2^3$)',
        signal: 'Basis konstan, pangkat konstan (TIDAK ada $x$).',
        action: '$\\displaystyle\\frac{d}{dx}(a^b) = 0$',
        trap: '$\\frac{d}{dx}(e^\\pi) = 0$ — BUKAN $\\pi e^{\\pi - 1}$ dan BUKAN $e^\\pi$!'
      },
      {
        tag: 'power',
        method: '$y = [f(x)]^n$ (mis. $x^e$, $(x^2+1)^\\pi$)',
        signal: 'Basis peubah, pangkat konstan.',
        action: 'Aturan Pangkat + Rantai: $n\\,[f(x)]^{n-1} f\'(x)$',
        trap: '$\\frac{d}{dx}(x^e) = e\\,x^{e-1}$ — BUKAN $x^e \\ln x$!'
      },
      {
        tag: 'exp',
        method: '$y = a^{g(x)}$ (mis. $2^{3x}$, $e^{x^2}$)',
        signal: 'Basis konstan ($a > 0$), pangkat peubah.',
        action: 'Aturan Eksponen + Rantai: $a^{g(x)} (\\ln a)\\, g\'(x)$',
        trap: '$\\frac{d}{dx}(3^{x^2}) = 3^{x^2}(\\ln 3)(2x)$ — JANGAN lupa faktor $\\ln 3$!'
      },
      {
        tag: 'varvar',
        method: '$y = [f(x)]^{g(x)}$ (mis. $x^{\\sin x}$, $(1+x)^{1/x}$)',
        signal: 'Peubah berada di BASIS SEKALIGUS PANGKAT.',
        action: 'Diferensiasi Logaritmik: $\\ln y = g(x)\\ln f(x) \\implies y\' = y\\left(g\'\\ln f + g\\frac{f\'}{f}\\right)$',
        trap: '$\\frac{d}{dx}(x^x) = x^x(\\ln x + 1)$ — TIDAK PERNAH $x\\cdot x^{x-1}$!'
      }
    ]
  },

  ode: {
    id: 'ode',
    title: 'Pemilih Metode PDB Orde Satu (Bab 3.9, 6.5, 6.6)',
    subtitle: 'Klasifikasikan persamaan diferensial dalam 5 detik lalu jalankan metode yang tepat.',
    toggles: [
      { id: 'all', label: 'Semua Jenis PDB' },
      { id: 'sep', label: 'Terpisah (Bab 3.9)' },
      { id: 'growth', label: 'Eksponensial / Newton (Bab 6.5)' },
      { id: 'linear', label: 'Linear Orde 1 (Bab 6.6)' }
    ],
    columns: ['Jenis PDB', 'Bentuk Kanonik', 'Alur Penyelesaian Eksak', 'Aplikasi Khas & Jebakan'],
    rows: [
      {
        tag: 'sep',
        method: 'PDB Terpisah (Bab 3.9)',
        signal: '$\\displaystyle\\frac{dy}{dx} = \\frac{g(x)}{h(y)}$ (perkalian/pembagian murni $x$ dan $y$).',
        action: 'Pisahkan $h(y)\\,dy = g(x)\\,dx$, integralkan kedua ruas, tambah SATU $+C$, cek syarat awal & cabang tanda.',
        trap: 'Gerak lurus, kurva implisit. Jebakan: memaksakan pemisahan pada penjumlahan $y\' = x + y$.'
      },
      {
        tag: 'growth',
        method: 'Pertumbuhan / Peluruhan & Newton (Bab 6.5)',
        signal: '$\\displaystyle\\frac{dy}{dt} = ky$ atau $\\displaystyle\\frac{dT}{dt} = k(T - T_m)$.',
        action: 'Rumus langsung: $y = y_0 e^{kt}$ atau $T = T_m + (T_0 - T_m)e^{kt}$; pertahankan $k$ dalam bentuk log eksak!',
        trap: 'Karbon-14 ($k = -\\frac{\\ln 2}{T_{1/2}}$), kopi mendingin, bunga kontinu. Jebakan: lupa pergeseran $T_m$.'
      },
      {
        tag: 'linear',
        method: 'PDB Linear Orde Satu (Bab 6.6)',
        signal: '$a(x)y\' + b(x)y = c(x) \\xrightarrow{\\div a(x)} y\' + P(x)y = Q(x)$.',
        action: 'Normalkan koefisien $y\'$ jadi $1$; cari $\\mu = e^{\\int P\\,dx}$; integralkan $\\mu y = \\int \\mu Q\\,dx + C$; bagi SEMUA dengan $\\mu$.',
        trap: 'Tangki pencampuran ($V(t) = V_0 + (r_{\\text{in}}-r_{\\text{out}})t$) & rangkaian RL ($L I\' + R I = E(t)$). Jebakan: lupa membagi $C$ dengan $\\mu(x)$!'
      }
    ]
  }
};

export const FLASHCARDS_ID = [
  { id: 'fc-1', section: '4.1', front: 'Rumus tertutup eksak untuk $\\sum_{i=1}^n i$, $\\sum_{i=1}^n i^2$, dan $\\sum_{i=1}^n i^3$?', back: '$$\\sum i = \\frac{n(n+1)}{2}, \\quad \\sum i^2 = \\frac{n(n+1)(2n+1)}{6}, \\quad \\sum i^3 = \\left[\\frac{n(n+1)}{2}\\right]^2$$' },
  { id: 'fc-2', section: '4.3', front: 'Tuliskan TDK I + Aturan Rantai saat KEDUA batas berupa fungsi $x$: $\\frac{d}{dx}\\int_{g(x)}^{h(x)} f(t)\\,dt$.', back: '$$f\\big(h(x)\\big)\\cdot h\'(x) - f\\big(g(x)\\big)\\cdot g\'(x)$$ (Mensyaratkan $f$ kontinu serta $g, h$ terdiferensialkan.)' },
  { id: 'fc-3', section: '4.3', front: 'Nyatakan Sifat Keterbatasan (Boundedness) untuk $\\int_a^b f(x)\\,dx$ bila $m \\le f(x) \\le M$ pada $[a,b]$.', back: '$$m(b - a) \\le \\int_a^b f(x)\\,dx \\le M(b - a) \\qquad (a \\le b)$$' },
  { id: 'fc-4', section: '4.5', front: 'Apa bunyi Teorema Nilai Rata-Rata untuk Integral dan rumus nilai rata-rata $f_{\\text{avg}}$ pada $[a,b]$?', back: 'Jika $f$ kontinu pada $[a,b]$, maka $\\exists\\, c \\in (a,b)$ sehingga $$f(c) = f_{\\text{avg}} = \\frac{1}{b-a}\\int_a^b f(x)\\,dx$$' },
  { id: 'fc-5', section: '4.6', front: 'Tulis batas galat Aturan Trapesium $|E_T|$ dan Aturan Simpson $|E_S|$ (beserta syarat $n$-nya!).', back: '$$|E_T| \\le \\frac{(b-a)^3}{12n^2}\\max|f\'\'(x)|, \\qquad |E_S| \\le \\frac{(b-a)^5}{180n^4}\\max|f^{(4)}(x)|$$ Aturan Simpson secara ketat mensyaratkan <strong>$n$ GENAP</strong>!' },
  { id: 'fc-6', section: '4.6', front: 'Apa pola bobot koefisien Aturan Trapesium vs. Aturan Simpson?', back: 'Trapesium ($\\frac{h}{2}$): $1, 2, 2, \\dots, 2, 1$.<br>Simpson ($\\frac{h}{3}$, $n$ genap): $1, 4, 2, 4, 2, \\dots, 4, 1$.' },
  { id: 'fc-7', section: '5.2', front: 'Rumus luas penampang beralas $s$: Persegi, Segitiga Sama Sisi, dan Setengah Lingkaran (diameter $s$).', back: 'Persegi: $A = s^2$<br>Segitiga sama sisi: $A = \\frac{\\sqrt{3}}{4}s^2$<br>Setengah lingkaran (diameter $s$): $A = \\frac{\\pi}{8}s^2$' },
  { id: 'fc-8', section: '5.2', front: 'Rumus Metode Cincin terhadap sumbu horizontal $y = k$ dan kesalahan fatal #1 yang harus dihindari?', back: '$$V = \\pi\\int_a^b \\big([R(x)]^2 - [r(x)]^2\\big)\\,dx$$ Jangan pernah tulis $(R - r)^2$! Jika $y=k$ di atas daerah, kurva bawah memberi jari-jari luar $R$.' },
  { id: 'fc-9', section: '5.3', front: 'Rumus Metode Kulit Tabung terhadap sumbu vertikal $x = k$, dan cara cepat membedakannya dari Cincin?', back: '$$V = 2\\pi\\int_a^b |x - k|\\,(f_{\\text{atas}} - f_{\\text{bawah}})\\,dx$$ Irisan <strong>sejajar</strong> sumbu $\\implies$ Kulit Tabung; irisan <strong>tegak lurus</strong> sumbu $\\implies$ Cakram/Cincin.' },
  { id: 'fc-10', section: '5.4', front: 'Ketiga bentuk diferensial panjang busur $ds$ dan Luas Permukaan Putar mengelilingi sumbu-$x$?', back: '$$ds = \\sqrt{1+(y\')^2}\\,dx = \\sqrt{1+(x\')^2}\\,dy = \\sqrt{(x\'(t))^2+(y\'(t))^2}\\,dt$$ Luas permukaan thd. sumbu-$x$: $S = 2\\pi\\int y\\,ds$ (BUKAN $2\\pi\\int y\\,dx$!).' },
  { id: 'fc-11', section: '5.5', front: 'Rumus integral usaha pemompaan tangki dan gaya fluida hidrostatis pada pelat vertikal?', back: 'Pemompaan: $W = \\int_a^b \\delta \\cdot A(y) \\cdot d_{\\text{angkat}}(y)\\,dy$ (batas integrasi hanya tempat CAIRAN berada!).<br>Gaya Fluida: $F = \\int_a^b \\delta \\cdot h(y) \\cdot w(y)\\,dy$ (cek: $F = \\delta\\bar{h}A$).' },
  { id: 'fc-12', section: '5.6', front: 'Rumus sentroid $(\\bar{x}, \\bar{y})$ lamina homogen antara $y=f(x)$ dan $y=g(x)$ pada $[a,b]$?', back: '$$\\bar{x} = \\frac{1}{A}\\int_a^b x(f - g)\\,dx, \\qquad \\bar{y} = \\frac{1}{A}\\int_a^b \\frac{1}{2}(f^2 - g^2)\\,dx$$' },
  { id: 'fc-13', section: '5.6', front: 'Nyatakan Teorema Pappus dan syarat utamanya.', back: '$$V = 2\\pi\\bar{r}A$$ Volume sama dengan (keliling lintasan sentroid $2\\pi\\bar{r}$) $\\times$ (luas $A$), dengan syarat sumbu putar TIDAK memotong bagian dalam daerah.' },
  { id: 'fc-14', section: '5.7', front: 'Dua syarat PDF sah $f(x)$, ditambah rumus rataan $\\mu$ dan rumus cepat variansi $\\sigma^2$?', back: '1) $f(x) \\ge 0$ di mana-mana; 2) $\\int_{-\\infty}^{\\infty} f(x)\\,dx = 1$.<br>$$\\mu = \\int_{-\\infty}^\\infty x f(x)\\,dx, \\qquad \\sigma^2 = \\int_{-\\infty}^\\infty x^2 f(x)\\,dx - \\mu^2$$' },
  { id: 'fc-15', section: '6.1', front: 'Definisi integral $\\ln x$ dan rumus integral tak tentu $\\int \\frac{1}{u}\\,du$?', back: '$$\\ln x = \\int_1^x \\frac{1}{t}\\,dt \\;\\; (x>0), \\qquad \\int \\frac{1}{u}\\,du = \\ln|u| + C$$ Selalu sertakan tanda nilai mutlak $|u|$!' },
  { id: 'fc-16', section: '6.2', front: 'Teorema Turunan Fungsi Invers: bagaimana menghitung $(f^{-1})\'(b)$ tanpa mencari rumus $f^{-1}(x)$?', back: 'Langkah 1: Inspeksi/tebak nilai tunggal $a$ sehingga $f(a) = b$.<br>Langkah 2: Hitung $$(f^{-1})\'(b) = \\frac{1}{f\'(a)} \\qquad (f\'(a) \\neq 0)$$' },
  { id: 'fc-17', section: '6.4', front: 'Turunan & integral eksponensial umum $a^x$, serta turunan $\\log_a x$?', back: '$$\\frac{d}{dx}(a^x) = a^x\\ln a, \\qquad \\int a^x\\,dx = \\frac{a^x}{\\ln a} + C, \\qquad \\frac{d}{dx}(\\log_a x) = \\frac{1}{x\\ln a}$$' },
  { id: 'fc-18', section: '6.4', front: 'Bagaimana cara menurunkan $y = [f(x)]^{g(x)}$ (mis. $x^{\\sin x}$)?', back: 'Gunakan <strong>Diferensiasi Logaritmik</strong>: ambil $\\ln y = g(x)\\ln f(x)$, turunkan $\\frac{y\'}{y} = g\'\\ln f + g\\frac{f\'}{f}$, lalu kalikan kembali dengan $y = [f(x)]^{g(x)}$.' },
  { id: 'fc-19', section: '6.5', front: 'Solusi Hukum Pendinginan Newton & konstanta peluruhan $k$ dari waktu paruh?', back: '$$T(t) = T_m + (T_0 - T_m)e^{kt} \\;\\; (k < 0), \\qquad k = -\\frac{\\ln 2}{T_{1/2}}$$' },
  { id: 'fc-20', section: '6.6', front: 'Alur 4 langkah lengkap menyelesaikan PDB Linear Orde Satu $a(x)y\' + b(x)y = c(x)$?', back: '1) Bagi $a(x)$ menjadi bentuk baku $y\' + P(x)y = Q(x)$.<br>2) Hitung $\\mu(x) = e^{\\int P(x)\\,dx}$.<br>3) Integralkan $\\mu(x)y = \\int \\mu(x)Q(x)\\,dx + C$.<br>4) Bagi SEMUA suku (termasuk $C$!) dengan $\\mu(x)$.' }
];

export const DIAGNOSTIC_QUIZ_ID = [
  {
    id: 'dq-1',
    section: '4.3',
    question: 'Hitunglah $\\displaystyle\\frac{d}{dx}\\int_{x^2}^{5} \\cos(t^3)\\,dt$.',
    options: [
      '$\\cos(x^6)$',
      '$2x\\cos(x^6)$',
      '$-2x\\cos(x^6)$',
      '$-\\cos(x^6)$'
    ],
    answer: 2,
    explanation: 'Balik batasnya dulu: $-\\int_5^{x^2} \\cos(t^3)\\,dt$. Dengan TDK I + Aturan Rantai, turunannya adalah $-\\cos((x^2)^3)\\cdot(2x) = -2x\\cos(x^6)$.'
  },
  {
    id: 'dq-2',
    section: '4.5',
    question: 'Tentukan nilai $\\displaystyle\\int_{-2}^{2} (x^5\\cos x + x^3 + 3)\\,dx$.',
    options: ['$0$', '$6$', '$12$', '$24$'],
    answer: 2,
    explanation: '$x^5\\cos x$ dan $x^3$ adalah fungsi GANJIL pada selang simetris $[-2, 2]$ sehingga integralnya $0$. Konstanta $3$ bersifat GENAP: $\\int_{-2}^2 3\\,dx = 3(2 - (-2)) = 12$.'
  },
  {
    id: 'dq-3',
    section: '4.6',
    question: 'Dari batas galat Aturan Simpson diperoleh $n \\ge 12.15$ agar galat $\\le 10^{-4}$. Berapa $n$ terkecil yang sah?',
    options: ['$n = 12$', '$n = 13$', '$n = 14$', '$n = 16$'],
    answer: 2,
    explanation: 'Wajib dibulatkan ke ATAS ($12$ terlalu kecil) DAN Aturan Simpson mensyaratkan $n$ GENAP ($13$ tidak sah). Jadi bilangan bulat terkecil yang sah adalah $n = 14$.'
  },
  {
    id: 'dq-4',
    section: '5.2',
    question: 'Daerah antara $y = x^2$ dan $y = 4$ pada $[0, 2]$ diputar mengelilingi garis $y = 5$. Integran Metode Cincin yang tepat adalah:',
    options: [
      '$\\pi\\big[(4 - x^2)^2\\big]$',
      '$\\pi\\big[(5 - x^2)^2 - (5 - 4)^2\\big]$',
      '$\\pi\\big[(5 - 4)^2 - (5 - x^2)^2\\big]$',
      '$\\pi\\big[(x^2 + 5)^2 - (4 + 5)^2\\big]$'
    ],
    answer: 1,
    explanation: 'Sumbu $y = 5$ terletak di ATAS daerah! Kurva bawah $y = x^2$ lebih JAUH dari $y = 5$, sehingga jari-jari luar $R = 5 - x^2$ dan jari-jari dalam $r = 5 - 4 = 1$.'
  },
  {
    id: 'dq-5',
    section: '5.3',
    question: 'Memutar daerah di bawah $y = \\sin(x^2)$ pada $[0, \\sqrt{\\pi}]$ mengelilingi sumbu-$y$ menghasilkan susunan integral:',
    options: [
      '$\\pi\\int_0^{\\sqrt{\\pi}} \\sin^2(x^2)\\,dx$',
      '$2\\pi\\int_0^{\\sqrt{\\pi}} x\\sin(x^2)\\,dx$',
      '$2\\pi\\int_0^{\\sqrt{\\pi}} \\sin(x^2)\\,dx$',
      '$\\pi\\int_0^{\\sqrt{\\pi}} x^2\\sin(x^2)\\,dx$'
    ],
    answer: 1,
    explanation: 'Pita vertikal ($dx$) sejajar sumbu-$y$ $\\implies$ Metode Kulit Tabung! Jari-jari $= x$, tinggi $= \\sin(x^2)$, menghasilkan $2\\pi\\int_0^{\\sqrt{\\pi}} x\\sin(x^2)\\,dx$ (mudah dihitung via $u = x^2$ menjadi $2\\pi$!).'
  },
  {
    id: 'dq-6',
    section: '5.5',
    question: 'Sebuah tangki setinggi $10\\text{ m}$ hanya terisi air hingga $y = 6\\text{ m}$. Untuk memompa seluruh air melewati bibir atas ($y = 10$), batas integrasi dan jarak angkatnya adalah:',
    options: [
      'Batas $[0, 10]$, angkat $10 - y$',
      'Batas $[0, 6]$, angkat $6 - y$',
      'Batas $[0, 6]$, angkat $10 - y$',
      'Batas $[4, 10]$, angkat $10 - y$'
    ],
    answer: 2,
    explanation: 'Batas integrasi hanya mencakup tempat air berada ($[0, 6]$), sedangkan jarak angkat menjangkau penuh sampai bibir atas ($10 - y$).'
  },
  {
    id: 'dq-7',
    section: '5.6',
    question: 'Sebuah lingkaran berjari-jari $3$ berpusat di $(7, 2)$ diputar mengelilingi sumbu-$y$. Menurut Teorema Pappus, volumenya adalah:',
    options: ['$42\\pi^2$', '$126\\pi^2$', '$36\\pi^2$', '$84\\pi^2$'],
    answer: 1,
    explanation: 'Luas $A = \\pi(3)^2 = 9\\pi$. Jarak sentroid $(7,2)$ ke sumbu-$y$ adalah $\\bar{r} = 7$. Jadi $V = 2\\pi(7)(9\\pi) = 126\\pi^2$.'
  },
  {
    id: 'dq-8',
    section: '6.1',
    question: 'Berapakah nilai eksak dari $\\displaystyle\\int_{-e}^{-1} \\frac{1}{x}\\,dx$?',
    options: ['Tak terdefinisi karena $\\ln(-1)$ tidak ada', '$1$', '$-1$', '$e - 1$'],
    answer: 2,
    explanation: '$\\frac{1}{x}$ kontinu pada $[-e, -1]$ (tidak melewati $0$!). Dengan $\\ln|x|$: $[\\ln|x|]_{-e}^{-1} = \\ln(1) - \\ln(e) = 0 - 1 = -1$.'
  },
  {
    id: 'dq-9',
    section: '6.2',
    question: 'Diberikan $f(x) = x^5 + x + 2$. Berapakah nilai $(f^{-1})\'(4)$?',
    options: ['$\\frac{1}{6}$', '$\\frac{1}{1281}$', '$\\frac{1}{4}$', '$6$'],
    answer: 0,
    explanation: 'Selesaikan dulu $f(a) = 4 \\implies a^5 + a + 2 = 4 \\implies a = 1$. Lalu $f\'(x) = 5x^4 + 1 \\implies f\'(1) = 6$, maka $(f^{-1})\'(4) = \\frac{1}{6}$.'
  },
  {
    id: 'dq-10',
    section: '6.4',
    question: 'Hitunglah $\\displaystyle\\frac{d}{dx}\\Big(e^\\pi + x^\\pi + \\pi^x\\Big)$.',
    options: [
      '$e^\\pi + \\pi x^{\\pi - 1} + x\\pi^{x-1}$',
      '$\\pi x^{\\pi - 1} + \\pi^x \\ln\\pi$',
      '$\\pi e^{\\pi - 1} + \\pi x^{\\pi - 1} + \\pi^x \\ln\\pi$',
      '$\\pi x^{\\pi - 1} + \\frac{\\pi^x}{\\ln\\pi}$'
    ],
    answer: 1,
    explanation: '$e^\\pi$ adalah konstanta ($\\to 0$); $x^\\pi$ memakai Aturan Pangkat ($\\pi x^{\\pi-1}$); $\\pi^x$ memakai Aturan Eksponen ($\\pi^x\\ln\\pi$).'
  },
  {
    id: 'dq-11',
    section: '6.5',
    question: 'Suatu zat memiliki waktu paruh $T_{1/2} = 10$ jam. Konstanta peluruhan eksak $k$ dalam $y(t) = y_0 e^{kt}$ adalah:',
    options: ['$k = \\frac{\\ln 2}{10}$', '$k = -\\frac{\\ln 2}{10}$', '$k = -\\frac{10}{\\ln 2}$', '$k = -\\frac{1}{20}$'],
    answer: 1,
    explanation: '$\\frac{1}{2}y_0 = y_0 e^{10k} \\implies 10k = \\ln(1/2) = -\\ln 2 \\implies k = -\\frac{\\ln 2}{10}$.'
  },
  {
    id: 'dq-12',
    section: '6.6',
    question: 'Faktor pengintegral sederhana $\\mu(x)$ untuk $x^2 y\' - 2xy = 5x^4$ ($x > 0$) adalah:',
    options: ['$e^{-x^2}$', '$x^2$', '$x^{-2}$', '$-2x$'],
    answer: 2,
    explanation: 'Bagi DULU dengan $x^2$: $y\' - \\frac{2}{x}y = 5x^2$, jadi $P(x) = -\\frac{2}{x}$. Maka $\\mu(x) = e^{\\int (-2/x)\\,dx} = e^{-2\\ln x} = e^{\\ln(x^{-2})} = x^{-2}$.'
  }
];

export const MOCK_EXAMS_ID = [
  {
    id: 'mock-a',
    title: 'Simulasi UAS Paket A — Standar Final MA1101',
    durationMinutes: 90,
    difficulty: 'Standar UAS',
    description: 'Paket ujian esai 4 soal seimbang mengikuti bobot UAS MA1101 sesungguhnya: TDK I & Kesimetrian, Volume Dua Metode, Invers & Diferensiasi Logaritmik, serta PDB Linear Orde Satu.',
    questions: [
      {
        id: 'ma-q1',
        points: 25,
        chapters: 'Bab 4.3 & 4.5',
        prompt: '(a) [13 poin] Tentukan $F\'(x)$ dan hitung $F\'(0)$ jika $$F(x) = \\int_{2x}^{x^2} \\frac{\\sin t}{t^2 + 1}\\,dt$$ (b) [12 poin] Gunakan sifat kesimetrian untuk menghitung $$\\int_{-1}^{1} \\left(x^3\\sqrt{x^2 + 4} + 3x^2 + 2\\right)\\,dx$$',
        rubric: [
          { pts: 8, text: 'Menerapkan TDK I + Aturan Rantai pada KEDUA batas dengan tanda minus pada batas bawah' },
          { pts: 5, text: 'Menghitung $F\'(0) = 0$ secara tepat' },
          { pts: 6, text: 'Menjelaskan $x^3\\sqrt{x^2+4}$ ganjil ($\\to 0$) dan $3x^2+2$ genap pada selang simetris $[-1,1]$' },
          { pts: 6, text: 'Menghitung $2\\int_0^1 (3x^2+2)\\,dx = 6$' }
        ],
        solutionSteps: [
          { label: 'Bagian (a)', detail: 'Dengan TDK I + Aturan Rantai: $$F\'(x) = \\frac{\\sin(x^2)}{x^4 + 1}\\cdot(2x) - \\frac{\\sin(2x)}{4x^2 + 1}\\cdot 2$$ Substitusi $x = 0$: $F\'(0) = 0 - \\frac{0}{1}\\cdot 2 = 0$.' },
          { label: 'Bagian (b)', detail: 'Selang $[-1,1]$ simetris terhadap $0$. Misal $g_1(x) = x^3\\sqrt{x^2+4}$: $g_1(-x) = -g_1(x)$ (GANJIL $\\implies \\int_{-1}^1 g_1\\,dx = 0$). Misal $g_2(x) = 3x^2 + 2$: $g_2(-x) = g_2(x)$ (GENAP). Jadi: $$2\\int_0^1 (3x^2 + 2)\\,dx = 2\\Big[x^3 + 2x\\Big]_0^1 = 2(1 + 2) = 6$$' }
        ],
        finalAnswer: '(a) $F\'(x) = \\frac{2x\\sin(x^2)}{x^4+1} - \\frac{2\\sin(2x)}{4x^2+1}$, $F\'(0) = 0$; (b) $6$.'
      },
      {
        id: 'ma-q2',
        points: 25,
        chapters: 'Bab 5.2 & 5.3',
        prompt: 'Misalkan $R$ adalah daerah di kuadran pertama yang dibatasi oleh $y = x^2$ dan $y = \\sqrt{x}$.<br>(a) [17 poin] Hitung volume eksak benda putar saat $R$ diputar mengelilingi garis $x = -1$ memakai <strong>Metode Kulit Tabung</strong>.<br>(b) [8 poin] Susun (jangan dihitung) integral setara untuk benda yang sama memakai <strong>Metode Cincin</strong>.',
        rubric: [
          { pts: 4, text: 'Menentukan titik potong $(0,0)$ dan $(1,1)$ dengan $\\sqrt{x} \\ge x^2$ pada $[0,1]$' },
          { pts: 6, text: 'Menyusun jari-jari kulit tabung $r = x - (-1) = x + 1$ dan tinggi $h = \\sqrt{x} - x^2$' },
          { pts: 7, text: 'Menjabarkan dan mengintegralkan dengan akurat hingga $V = \\frac{29\\pi}{30}$' },
          { pts: 8, text: 'Susunan Metode Cincin dalam $dy$ tepat: $\\pi\\int_0^1 [(\\sqrt{y}+1)^2 - (y^2+1)^2]\\,dy$' }
        ],
        solutionSteps: [
          { label: 'Bagian (a) — Susunan Kulit Tabung ($dx$)', detail: 'Titik potong: $x^2 = \\sqrt{x} \\implies x = 0, 1$. Pada $x \\in [0,1]$, jari-jari ke $x = -1$ adalah $r(x) = x + 1$ dan tingginya $h(x) = x^{1/2} - x^2$. $$V = 2\\pi\\int_0^1 (x+1)(x^{1/2}-x^2)\\,dx = 2\\pi\\int_0^1 (x^{3/2} - x^3 + x^{1/2} - x^2)\\,dx$$' },
          { label: 'Bagian (a) — Evaluasi', detail: '$$V = 2\\pi\\left[\\frac{2}{5}x^{5/2} - \\frac{x^4}{4} + \\frac{2}{3}x^{3/2} - \\frac{x^3}{3}\\right]_0^1 = 2\\pi\\left(\\frac{2}{5} - \\frac{1}{4} + \\frac{1}{3}\\right) = 2\\pi\\cdot\\frac{29}{60} = \\frac{29\\pi}{30}$$' },
          { label: 'Bagian (b) — Susunan Metode Cincin ($dy$)', detail: 'Pita horizontal pada $y \\in [0, 1]$ membentang dari $x = y^2$ (dekat $x=-1$) ke $x = \\sqrt{y}$ (jauh dari $x=-1$): $$V = \\pi\\int_0^1 \\Big[(\\sqrt{y} + 1)^2 - (y^2 + 1)^2\\Big]\\,dy$$' }
        ],
        finalAnswer: '(a) $V = \\frac{29\\pi}{30}$; (b) $V = \\pi\\int_0^1 [(\\sqrt{y}+1)^2 - (y^2+1)^2]\\,dy$.'
      },
      {
        id: 'ma-q3',
        points: 25,
        chapters: 'Bab 6.2 & 6.4',
        prompt: '(a) [13 poin] Diberikan $f(x) = e^{2x} + 3x$. Buktikan bahwa $f$ memiliki invers pada $\\mathbb{R}$ dan hitung $(f^{-1})\'(1)$.<br>(b) [12 poin] Tentukan $\\frac{dy}{dx}$ untuk $y = (\\ln x)^x$ ($x > 1$).',
        rubric: [
          { pts: 5, text: 'Membuktikan $f\'(x) = 2e^{2x} + 3 > 0 \\implies$ naik murni $\\implies$ punya invers' },
          { pts: 8, text: 'Mengenali $f(0) = 1 \\implies a = 0$ dan menghitung $(f^{-1})\'(1) = 1/f\'(0) = 1/5$' },
          { pts: 6, text: 'Mengambil $\\ln y = x\\ln(\\ln x)$ lalu menurunkan implisit dengan Aturan Perkalian & Rantai' },
          { pts: 6, text: 'Mengalikan kembali dengan $y = (\\ln x)^x$ secara rapi' }
        ],
        solutionSteps: [
          { label: 'Bagian (a)', detail: '$f\'(x) = 2e^{2x} + 3 \\ge 3 > 0$ untuk semua $x \\in \\mathbb{R}$, jadi $f$ naik murni dan memiliki invers. Dengan inspeksi, $f(0) = e^0 + 0 = 1$, sehingga $a = 0$. Maka: $$(f^{-1})\'(1) = \\frac{1}{f\'(0)} = \\frac{1}{2e^0 + 3} = \\frac{1}{5}$$' },
          { label: 'Bagian (b)', detail: 'Ambil logaritma alami: $\\ln y = x\\ln(\\ln x)$. Turunkan implisit: $$\\frac{y\'}{y} = 1\\cdot\\ln(\\ln x) + x\\cdot\\frac{1/x}{\\ln x} = \\ln(\\ln x) + \\frac{1}{\\ln x}$$ Kalikan dengan $y$: $$y\' = (\\ln x)^x\\left(\\ln(\\ln x) + \\frac{1}{\\ln x}\\right)$$' }
        ],
        finalAnswer: '(a) $(f^{-1})\'(1) = \\frac{1}{5}$; (b) $y\' = (\\ln x)^x\\left(\\ln(\\ln x) + \\frac{1}{\\ln x}\\right)$.'
      },
      {
        id: 'ma-q4',
        points: 25,
        chapters: 'Bab 6.6',
        prompt: 'Selesaikan masalah nilai awal berikut pada $(-\\frac{\\pi}{2}, \\frac{\\pi}{2})$: $$\\frac{dy}{dx} + (\\tan x)\\,y = \\cos^2 x, \\qquad y(0) = 2$$',
        rubric: [
          { pts: 7, text: 'Menghitung faktor pengintegral $\\mu(x) = e^{\\int \\tan x\\,dx} = \\sec x$' },
          { pts: 7, text: 'Menyederhanakan ruas kiri menjadi $\\frac{d}{dx}[(\\sec x)y] = \\cos x$' },
          { pts: 6, text: 'Mengintegralkan ke $(\\sec x)y = \\sin x + C$ lalu mengalikan seluruhnya dengan $\\cos x$ (termasuk $C$!)' },
          { pts: 5, text: 'Memasukkan $y(0) = 2$ untuk mendapat $C = 2$ dan solusi eksplisit akhir' }
        ],
        solutionSteps: [
          { label: 'Langkah 1 — Faktor Pengintegral', detail: 'Sudah dalam bentuk baku dengan $P(x) = \\tan x$. Pada $(-\\pi/2, \\pi/2)$, $\\cos x > 0$, sehingga: $$\\mu(x) = e^{\\int \\frac{\\sin x}{\\cos x}\\,dx} = e^{-\\ln(\\cos x)} = e^{\\ln(\\sec x)} = \\sec x$$' },
          { label: 'Langkah 2 — Kalikan & Integralkan', detail: '$$\\frac{d}{dx}\\big[(\\sec x)y\\big] = \\sec x\\cdot\\cos^2 x = \\cos x \\implies (\\sec x)y = \\sin x + C$$ Kalikan kedua ruas dengan $\\cos x$: $$y(x) = \\sin x\\cos x + C\\cos x$$' },
          { label: 'Langkah 3 — Syarat Awal $y(0) = 2$', detail: '$2 = \\sin(0)\\cos(0) + C\\cos(0) \\implies C = 2$.' }
        ],
        finalAnswer: '$$y(x) = \\sin x\\cos x + 2\\cos x$$'
      }
    ]
  },

  {
    id: 'mock-b',
    title: 'Simulasi UAS Paket B — Tingkat Lanjut / Tantangan',
    durationMinutes: 90,
    difficulty: 'Tantangan Honor',
    description: 'Soal sintesis tingkat tinggi yang memadukan limit jumlah Riemann, batas galat Simpson, panjang busur kuadrat sempurna, usaha tangki setengah bola, dan persamaan integral.',
    questions: [
      {
        id: 'mb-q1',
        points: 25,
        chapters: 'Bab 4.2 & 4.6',
        prompt: '(a) [12 poin] Hitung nilai limit eksak berikut dengan mengenalinya sebagai integral tentu: $$\\lim_{n\\to\\infty} \\frac{1}{n}\\sum_{i=1}^{n} \\frac{1}{1 + \\frac{i}{n}}$$ (b) [13 poin] Tentukan bilangan bulat $n$ terkecil yang sah agar Aturan Simpson menghampiri $\\int_0^2 e^{x/2}\\,dx$ dengan galat mutlak paling besar $10^{-3}$ (boleh memakai $e < 3$).',
        rubric: [
          { pts: 6, text: 'Mengenali $\\Delta x = 1/n$ dan mengubah limit menjadi $\\int_0^1 \\frac{1}{1+x}\\,dx$ (atau $\\int_1^2 \\frac{1}{x}\\,dx$)' },
          { pts: 6, text: 'Menghitung nilai integralnya menjadi $\\ln 2$' },
          { pts: 7, text: 'Menghitung $f^{(4)}(x) = \\frac{1}{16}e^{x/2}$ dan memaksimumkannya pada $[0,2]$ menjadi $K_4 = e/16 < 3/16$' },
          { pts: 6, text: 'Menyelesaikan $n^4 \\ge 33.33 \\implies n \\ge 2.40$ lalu memilih bilangan GENAP terkecil $n = 4$' }
        ],
        solutionSteps: [
          { label: 'Bagian (a)', detail: 'Pada $[0, 1]$, $\\Delta x = \\frac{1}{n}$ dan $x_i = \\frac{i}{n}$, sehingga jumlahan ini merupakan jumlah Riemann kanan bagi $f(x) = \\frac{1}{1+x}$: $$\\int_0^1 \\frac{1}{1+x}\\,dx = \\Big[\\ln(1+x)\\Big]_0^1 = \\ln 2 - \\ln 1 = \\ln 2$$' },
          { label: 'Bagian (b)', detail: '$f^{(4)}(x) = \\frac{1}{16}e^{x/2}$ naik pada $[0,2]$, jadi $K_4 = \\frac{e}{16} < \\frac{3}{16}$. Dari batas galat Simpson: $$|E_S| \\le \\frac{(2-0)^5}{180n^4}\\cdot\\frac{3}{16} = \\frac{1}{30n^4} \\le 10^{-3} \\implies n^4 \\ge \\frac{1000}{30} \\approx 33.33 \\implies n \\ge 2.40$$ Karena $n=2$ memberi $2^4 = 16 < 30.2$ (bahkan dengan $e$ eksak), bilangan bulat GENAP terkecil yang sah adalah $n = 4$.' }
        ],
        finalAnswer: '(a) $\\ln 2$; (b) $n = 4$.'
      },
      {
        id: 'mb-q2',
        points: 25,
        chapters: 'Bab 5.4 & 5.6',
        prompt: '(a) [15 poin] Tentukan panjang busur eksak kurva $y = \\frac{x^4}{8} + \\frac{1}{4x^2}$ untuk $1 \\le x \\le 2$.<br>(b) [10 poin] Gunakan Teorema Pappus untuk menghitung volume benda putar saat segitiga bertitik sudut $(2,0)$, $(5,0)$, dan $(2,6)$ diputar mengelilingi sumbu-$y$.',
        rubric: [
          { pts: 8, text: 'Menghitung $y\' = \\frac{x^3}{2} - \\frac{1}{2x^3}$ dan memfaktorkan $1 + (y\')^2 = \\left(\\frac{x^3}{2} + \\frac{1}{2x^3}\\right)^2$' },
          { pts: 7, text: 'Mengintegralkan pada $[1,2]$ dengan rapi hingga $L = \\frac{33}{16}$' },
          { pts: 5, text: 'Mencari luas segitiga $A = 9$ dan absis sentroid $\\bar{x} = (2+5+2)/3 = 3$' },
          { pts: 5, text: 'Menerapkan Pappus $V = 2\\pi\\bar{r}A = 54\\pi$' }
        ],
        solutionSteps: [
          { label: 'Bagian (a)', detail: '$y\' = \\frac{x^3}{2} - \\frac{1}{2x^3}$, maka $1 + (y\')^2 = 1 + \\frac{x^6}{4} - \\frac{1}{2} + \\frac{1}{4x^6} = \\left(\\frac{x^3}{2} + \\frac{1}{2x^3}\\right)^2$. Pada $[1,2]$: $$L = \\int_1^2 \\left(\\frac{x^3}{2} + \\frac{1}{2}x^{-3}\\right)\\,dx = \\left[\\frac{x^4}{8} - \\frac{1}{4x^2}\\right]_1^2 = \\left(2 - \\frac{1}{16}\\right) - \\left(\\frac{1}{8} - \\frac{1}{4}\\right) = \\frac{33}{16}$$' },
          { label: 'Bagian (b)', detail: 'Alas $= 3$, tinggi $= 6 \\implies A = \\frac{1}{2}(3)(6) = 9$. Sentroid segitiga adalah rata-rata ketiga titik sudutnya: $\\bar{x} = \\frac{2+5+2}{3} = 3$, jadi $\\bar{r} = 3$. Menurut Pappus: $$V = 2\\pi(3)(9) = 54\\pi$$' }
        ],
        finalAnswer: '(a) $L = \\frac{33}{16}$; (b) $V = 54\\pi$.'
      },
      {
        id: 'mb-q3',
        points: 25,
        chapters: 'Bab 5.5',
        prompt: 'Sebuah tangki berbentuk setengah bola berjari-jari $3\\text{ m}$ (dengan mulut lingkaran mendatar di atas) terisi penuh air ($\\delta = 9800\\text{ N/m}^3$). Hitung usaha eksak yang diperlukan untuk memompa seluruh air melewati bibir atas tangki.',
        rubric: [
          { pts: 6, text: 'Menetapkan sumbu koordinat dengan jelas (mis. $y=0$ di bibir atas mengarah ke bawah hingga $y=3$)' },
          { pts: 7, text: 'Memakai Pythagoras untuk memperoleh kuadrat jari-jari irisan $r^2 = 9 - y^2$' },
          { pts: 6, text: 'Menyusun integral usaha $W = 9800\\pi\\int_0^3 y(9 - y^2)\\,dy$' },
          { pts: 6, text: 'Mengevaluasi integral secara akurat menjadi $198{,}450\\pi\\text{ J}$' }
        ],
        solutionSteps: [
          { label: 'Langkah 1 — Sumbu Koordinat & Pythagoras', detail: 'Tetapkan $y = 0$ di bibir atas mengarah ke bawah hingga dasar $y = 3$. Pada kedalaman $y \\in [0,3]$, $r^2 + y^2 = 3^2 \\implies r^2 = 9 - y^2$, sehingga luas irisan $A(y) = \\pi(9 - y^2)$ dan jarak angkat $d(y) = y$.' },
          { label: 'Langkah 2 — Integralkan Usaha', detail: '$$W = \\int_0^3 9800\\pi(9 - y^2)\\,y\\,dy = 9800\\pi\\left[\\frac{9}{2}y^2 - \\frac{y^4}{4}\\right]_0^3 = 9800\\pi\\left(\\frac{81}{2} - \\frac{81}{4}\\right) = 9800\\pi\\cdot\\frac{81}{4} = 198{,}450\\pi\\text{ J}$$' }
        ],
        finalAnswer: '$$W = 198{,}450\\pi\\text{ J} \\approx 6.235 \\times 10^5\\text{ J}$$'
      },
      {
        id: 'mb-q4',
        points: 25,
        chapters: 'Bab 4.3, 6.2 & 6.3',
        prompt: 'Tentukan fungsi kontinu $f(x)$ dan konstanta tunggal $a$ yang memenuhi persamaan berikut untuk semua $x \\in \\mathbb{R}$: $$\\int_a^x f(t)\\,dt = e^{2x} + 3x - 1$$ Kemudian hitung nilai eksak $\\displaystyle\\int_0^{\\ln 2} f(x)\\,dx$.',
        rubric: [
          { pts: 8, text: 'Menurunkan kedua ruas memakai TDK I hingga mendapat $f(x) = 2e^{2x} + 3$' },
          { pts: 9, text: 'Memasukkan $x = a$ ($e^{2a} + 3a - 1 = 0$), memperoleh $a = 0$, dan menjelaskan ketunggalannya karena $f(x) > 0$' },
          { pts: 8, text: 'Menghitung $\\int_0^{\\ln 2} f(x)\\,dx = 3 + 3\\ln 2$ menggunakan $e^{2\\ln 2} = 4$' }
        ],
        solutionSteps: [
          { label: 'Langkah 1 — Turunkan Kedua Ruas via TDK I', detail: 'Menurunkan kedua ruas terhadap $x$ menghasilkan $f(x) = 2e^{2x} + 3$.' },
          { label: 'Langkah 2 — Cari $a$ lewat Sifat Selang Lebar Nol', detail: 'Masukkan $x = a$: $0 = \\int_a^a f(t)\\,dt = e^{2a} + 3a - 1$. Uji $a = 0$ memberi $1 + 0 - 1 = 0$. Karena turunan ruas kanan adalah $2e^{2x} + 3 > 0$, fungsi naik murni sehingga $a = 0$ tunggal!' },
          { label: 'Langkah 3 — Evaluasi Integral Tentu', detail: 'Langsung dari identitas awal dengan $a = 0$: $$\\int_0^{\\ln 2} f(x)\\,dx = e^{2\\ln 2} + 3\\ln 2 - 1 = e^{\\ln 4} + 3\\ln 2 - 1 = 3 + 3\\ln 2$$' }
        ],
        finalAnswer: '$f(x) = 2e^{2x} + 3$, $a = 0$, dan $\\int_0^{\\ln 2} f(x)\\,dx = 3 + 3\\ln 2$.'
      }
    ]
  },

  {
    id: 'mock-c',
    title: 'Simulasi UAS Paket C — Fokus Aplikasi, Peluang & PDB',
    durationMinutes: 90,
    difficulty: 'Fokus Aplikasi',
    description: 'Uji ketangguhan penuh Bab 5–6: Volume Penampang Setengah Lingkaran, PDF/CDF & Median Eksponensial, Forensik Hukum Pendinginan Newton, dan Rangkaian Listrik RL.',
    questions: [
      {
        id: 'mc-q1',
        points: 25,
        chapters: 'Bab 5.1 & 5.2',
        prompt: 'Misalkan $R$ adalah daerah yang dibatasi $y = 4 - x^2$ dan sumbu-$x$.<br>(a) [8 poin] Tentukan luas daerah $R$.<br>(b) [17 poin] Hitung volume eksak benda pejal beralas $R$ jika setiap penampang tegak lurus sumbu-$x$ berbentuk <strong>setengah lingkaran</strong> berdiameter di dalam $R$.',
        rubric: [
          { pts: 8, text: 'Menentukan akar $x = \\pm 2$ dan menghitung luas $A = \\frac{32}{3}$' },
          { pts: 7, text: 'Menulis luas setengah lingkaran $A(x) = \\frac{\\pi}{8}d^2 = \\frac{\\pi}{8}(4 - x^2)^2$ (BUKAN $\\frac{\\pi}{2}d^2$!)' },
          { pts: 10, text: 'Menjabarkan, memanfaatkan kesimetrian genap pada $[-2,2]$, dan menghitung hingga $V = \\frac{64\\pi}{15}$' }
        ],
        solutionSteps: [
          { label: 'Bagian (a)', detail: 'Akar $4 - x^2 = 0 \\implies x = \\pm 2$. Dengan kesimetrian genap: $$A = 2\\int_0^2 (4 - x^2)\\,dx = 2\\left[4x - \\frac{x^3}{3}\\right]_0^2 = 2\\left(8 - \\frac{8}{3}\\right) = \\frac{32}{3}$$' },
          { label: 'Bagian (b)', detail: 'Diameter $d(x) = 4 - x^2 \\implies$ jari-jari $= \\frac{4 - x^2}{2} \\implies A(x) = \\frac{\\pi}{8}(4 - x^2)^2$. Dengan kesimetrian genap: $$V = 2\\cdot\\frac{\\pi}{8}\\int_0^2 (16 - 8x^2 + x^4)\\,dx = \\frac{\\pi}{4}\\left[16x - \\frac{8}{3}x^3 + \\frac{x^5}{5}\\right]_0^2 = \\frac{\\pi}{4}\\left(32 - \\frac{64}{3} + \\frac{32}{5}\\right) = \\frac{64\\pi}{15}$$' }
        ],
        finalAnswer: '(a) $A = \\frac{32}{3}$; (b) $V = \\frac{64\\pi}{15}$.'
      },
      {
        id: 'mc-q2',
        points: 25,
        chapters: 'Bab 5.7 & 6.3',
        prompt: 'Suatu peubah acak kontinu $X$ memiliki PDF $f(x) = c\\,e^{-2x}$ untuk $0 \\le x \\le \\ln 2$, dan $f(x) = 0$ lainnya.<br>(a) [9 poin] Tentukan konstanta $c$.<br>(b) [8 poin] Tuliskan CDF lengkap $F(x)$.<br>(c) [8 poin] Tentukan median eksak $m$ yang memenuhi $P(X \\le m) = \\frac{1}{2}$.',
        rubric: [
          { pts: 9, text: 'Mengintegralkan $\\int_0^{\\ln 2} c e^{-2x}\\,dx = \\frac{3}{8}c = 1 \\implies c = \\frac{8}{3}$' },
          { pts: 8, text: 'Menulis seluruh 3 cabang $F(x)$ ($0$, $\\frac{4}{3}(1 - e^{-2x})$, dan $1$)' },
          { pts: 8, text: 'Menyelesaikan $\\frac{4}{3}(1 - e^{-2m}) = \\frac{1}{2}$ hingga mendapat $m = \\frac{1}{2}\\ln(8/5)$' }
        ],
        solutionSteps: [
          { label: 'Bagian (a)', detail: '$$\\int_0^{\\ln 2} c\\,e^{-2x}\\,dx = c\\left[-\\frac{1}{2}e^{-2x}\\right]_0^{\\ln 2} = -\\frac{c}{2}\\left(\\frac{1}{4} - 1\\right) = \\frac{3c}{8} = 1 \\implies c = \\frac{8}{3}$$' },
          { label: 'Bagian (b)', detail: 'Untuk $0 \\le x \\le \\ln 2$: $F(x) = \\int_0^x \\frac{8}{3}e^{-2t}\\,dt = \\frac{4}{3}(1 - e^{-2x})$. Lengkapnya: $F(x) = 0$ untuk $x < 0$; $\\frac{4}{3}(1-e^{-2x})$ pada $[0, \\ln 2]$; dan $1$ untuk $x > \\ln 2$.' },
          { label: 'Bagian (c)', detail: '$$\\frac{4}{3}(1 - e^{-2m}) = \\frac{1}{2} \\implies 1 - e^{-2m} = \\frac{3}{8} \\implies e^{-2m} = \\frac{5}{8} \\implies m = \\frac{1}{2}\\ln\\!\\left(\\frac{8}{5}\\right) \\approx 0.235$$' }
        ],
        finalAnswer: '(a) $c = \\frac{8}{3}$; (b) $F(x) = \\frac{4}{3}(1 - e^{-2x})$ pada $[0,\\ln 2]$; (c) $m = \\frac{1}{2}\\ln(8/5)$.'
      },
      {
        id: 'mc-q3',
        points: 25,
        chapters: 'Bab 6.5',
        prompt: 'Sebuah benda ditemukan pada $t = 0$ bersuhu $30^\\circ\\text{C}$ di dalam gudang bersuhu konstan $20^\\circ\\text{C}$. Satu jam kemudian ($t = 1$), suhunya turun menjadi $26^\\circ\\text{C}$. Dengan Hukum Pendinginan Newton dan asumsi suhu awal benda $37^\\circ\\text{C}$, berapa jam sebelum ditemukan ($t = 0$) pendinginan dimulai?',
        rubric: [
          { pts: 7, text: 'Menulis $T(t) = 20 + 10e^{kt}$ dengan suhu ruang $T_m = 20$ dan $T(0) = 30$' },
          { pts: 8, text: 'Mencari nilai eksak $e^k = 3/5 \\implies k = \\ln(3/5)$ dari $T(1) = 26$' },
          { pts: 10, text: 'Menyelesaikan $37 = 20 + 10e^{kt}$ hingga $t = \\frac{\\ln(1.7)}{\\ln(0.6)} \\approx -1.04\\text{ jam}$' }
        ],
        solutionSteps: [
          { label: 'Langkah 1 — Cocokkan Model di $t = 0$ dan $t = 1$', detail: '$T(t) = 20 + (30 - 20)e^{kt} = 20 + 10e^{kt}$. Dari $T(1) = 26$: $$26 = 20 + 10e^k \\implies e^k = \\frac{6}{10} = \\frac{3}{5} \\implies k = \\ln(0.6)$$' },
          { label: 'Langkah 2 — Cari Waktu Mundur Saat $T(t) = 37$', detail: '$$37 = 20 + 10e^{kt} \\implies e^{kt} = 1.7 \\implies t = \\frac{\\ln(1.7)}{\\ln(0.6)} \\approx -1.039\\text{ jam}$$ Jadi pendinginan dimulai sekitar $1.04$ jam ($62.3$ menit) sebelum ditemukan.' }
        ],
        finalAnswer: '$$\\left|\\frac{\\ln(1.7)}{\\ln(0.6)}\\right| \\approx 1.04\\text{ jam sebelum ditemukan}$$'
      },
      {
        id: 'mc-q4',
        points: 25,
        chapters: 'Bab 6.6',
        prompt: 'Suatu rangkaian listrik RL memiliki induktansi $L = 2\\text{ H}$, hambatan $R = 10\\,\\Omega$, tegangan konstan $E(t) = 40\\text{ V}$, dan arus awal $I(0) = 0\\text{ A}$.<br>(a) [17 poin] Susun dan selesaikan MNA linear $L\\frac{dI}{dt} + RI = E(t)$ untuk $I(t)$.<br>(b) [8 poin] Tentukan arus tunak (steady-state) $\\lim_{t\\to\\infty} I(t)$ serta waktu eksak $t$ saat $I(t)$ mencapai $90\\%$ arus tunaknya.',
        rubric: [
          { pts: 5, text: 'Membagi dengan $L = 2$ menjadi bentuk baku $I\' + 5I = 20$' },
          { pts: 7, text: 'Memakai faktor pengintegral $\\mu(t) = e^{5t}$ lalu memperoleh $I(t) = 4 + Ce^{-5t}$' },
          { pts: 5, text: 'Memasukkan $I(0) = 0$ untuk mendapat $I(t) = 4(1 - e^{-5t})$' },
          { pts: 8, text: 'Menemukan arus tunak $4\\text{ A}$ dan waktu $90\\%$: $t = \\frac{\\ln 10}{5} \\approx 0.461\\text{ s}$' }
        ],
        solutionSteps: [
          { label: 'Bagian (a) — Solusi PDB Linear', detail: 'Bagi $2I\' + 10I = 40$ oleh $2$: $I\' + 5I = 20$. Faktor pengintegral $\\mu(t) = e^{5t}$: $$\\frac{d}{dt}\\big[e^{5t}I\\big] = 20e^{5t} \\implies e^{5t}I = 4e^{5t} + C \\implies I(t) = 4 + Ce^{-5t}$$ Syarat $I(0) = 0$ memberi $C = -4$, sehingga $I(t) = 4(1 - e^{-5t})\\text{ A}$.' },
          { label: 'Bagian (b) — Arus Tunak & Waktu $90\\%$', detail: 'Saat $t \\to \\infty$, $e^{-5t} \\to 0 \\implies I_{\\text{tunak}} = 4\\text{ A}$. Tetapkan $4(1 - e^{-5t}) = 0.90(4)$: $$1 - e^{-5t} = 0.90 \\implies e^{-5t} = 0.10 \\implies -5t = -\\ln 10 \\implies t = \\frac{\\ln 10}{5} \\approx 0.4605\\text{ s}$$' }
        ],
        finalAnswer: '(a) $I(t) = 4(1 - e^{-5t})\\text{ A}$; (b) Arus tunak $= 4\\text{ A}$, mencapai $90\\%$ pada $t = \\frac{\\ln 10}{5} \\approx 0.461\\text{ s}$.'
      }
    ]
  }
];
