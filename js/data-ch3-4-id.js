// Bab 3.8 – 4.6: Antiturunan, Persamaan Diferensial & Integral Tentu (Bahasa Indonesia)
// Varberg, Purcell, Rigdon — Kalkulus, Edisi ke-9 (MA1101)

export const DATA_CH3_4_ID = [
  {
    id: 'ch-3-8',
    number: '3.8',
    chapter: 3,
    chapterTitle: 'Antiturunan & Pengantar PDB',
    title: 'Antiturunan',
    examWeight: 'Core Foundation',
    intuition: 'Antidiferensiasi membalik mesin turunan: diberikan laju perubahan sesaat $f(x)$, kita mencari kembali seluruh keluarga fungsi asal $F(x) + C$ yang kemiringannya sama dengan $f(x)$ di setiap titik.',
    formulas: [
      {
        id: 'f-3-8-power',
        title: 'Aturan Pangkat untuk Antiturunan',
        latex: '\\int x^r\\,dx = \\frac{x^{r+1}}{r+1} + C \\quad (r \\neq -1)',
        note: 'Tambahkan $1$ pada pangkat lalu bagi dengan pangkat baru. Jangan pernah pakai untuk $r = -1$ (hasilnya $\\ln|x| + C$ di Bab 6.1).',
        tags: ['aturan pangkat', 'antiturunan', 'integral tak tentu', 'power rule']
      },
      {
        id: 'f-3-8-gen-power',
        title: 'Aturan Pangkat yang Diperumum (Aturan Rantai Terbalik)',
        latex: '\\int [g(x)]^r g\'(x)\\,dx = \\frac{[g(x)]^{r+1}}{r+1} + C \\quad (r \\neq -1)',
        note: 'Mengenali turunan fungsi dalam $g\'(x)$ (hingga faktor konstanta) memungkinkan integrasi fungsi komposisi tanpa perlu menjabarkan pangkat.',
        tags: ['aturan pangkat diperumum', 'substitusi', 'aturan rantai']
      },
      {
        id: 'f-3-8-trig',
        title: 'Antiturunan Trigonometri Dasar',
        latex: '\\int \\sin x\\,dx = -\\cos x + C, \\quad \\int \\cos x\\,dx = \\sin x + C, \\quad \\int \\sec^2 x\\,dx = \\tan x + C',
        note: 'Hafalkan juga: $\\int \\csc^2 x\\,dx = -\\cot x + C$, $\\int \\sec x\\tan x\\,dx = \\sec x + C$, $\\int \\csc x\\cot x\\,dx = -\\csc x + C$.',
        tags: ['trigonometri', 'sin', 'cos', 'sec']
      },
      {
        id: 'f-3-8-linearity',
        title: 'Kelinearan Integral Tak Tentu',
        latex: '\\int [k\\,f(x) \\pm m\\,g(x)]\\,dx = k\\int f(x)\\,dx \\pm m\\int g(x)\\,dx',
        note: 'Konstanta dapat ditarik ke luar dan penjumlahan/pengurangan dipecah per suku. Perkalian dan pembagian TIDAK PERNAH bisa dipecah!',
        tags: ['kelinearan', 'integral tak tentu']
      }
    ],
    theorems: [
      {
        name: 'Definisi & Ketunggalan Hingga Konstanta',
        statement: '$F$ adalah antiturunan dari $f$ pada selang $I$ jika $F\'(x) = f(x)$ untuk semua $x \\in I$. Jika $F$ dan $G$ keduanya antiturunan dari $f$ pada selang $I$, maka $G(x) = F(x) + C$ untuk suatu konstanta $C$.',
        conditions: 'Daerah asal $I$ harus berupa satu selang tersambung (jika terpisah, tiap komponen dapat memiliki konstanta berbeda $C_1, C_2$).',
        insight: 'Selalu cek jawaban Anda dengan menurunkannya—jika $\\frac{d}{dx}[\\text{jawaban}] = \\text{integran}$, jawaban Anda dijamin 100% benar.'
      },
      {
        name: 'Kelinearan Operator Integral Tak Tentu',
        statement: 'Operator $D_x^{-1}$ (dinotasikan $\\int \\cdots\\,dx$) bersifat linear pada ruang fungsi yang memiliki antiturunan.',
        conditions: '$k$ dan $m$ wajib berupa konstanta yang bebas dari peubah integrasi $x$.',
        insight: 'Konstanta seperti $3$ boleh ditarik keluar tanda $\\int$, tetapi peubah $x$ TIDAK PERNAH boleh ditarik keluar tanda $\\int$.'
      }
    ],
    traps: [
      {
        title: 'Lupa Menulis Konstanta Integrasi $+C$',
        mistake: 'Menulis $\\int 2x\\,dx = x^2$ pada integral tak tentu atau menghilangkan $+C$ di tengah perhitungan.',
        fix: 'Langsung tulis $+ C$ begitu tanda $\\int$ hilang. Pemeriksa UAS MA1101 rutin memotong nilai bila $+C$ lupa ditulis.'
      },
      {
        title: 'Mengintegralkan Perkalian atau Pembagian Suku demi Suku',
        mistake: 'Menulis $\\int x\\cos x\\,dx = \\left(\\frac{x^2}{2}\\right)(\\sin x) + C$ atau mengintegralkan pembilang dan penyebut secara terpisah.',
        fix: 'TIDAK ADA aturan perkalian/pembagian untuk integral. Jabarkan secara aljabar dulu, pisahkan penyebut bersuku tunggal, atau gunakan substitusi.'
      },
      {
        title: 'Tanda Positif/Negatif Tertukar pada $\\sin x$ dan $\\cos x$',
        mistake: 'Menulis $\\int \\sin x\\,dx = \\cos x + C$ karena tertukar dengan aturan turunan.',
        fix: 'Cek cepat: turunan $-\\cos x$ adalah $-(-\\sin x) = +\\sin x$. Semua hasil antiturunan berawalan "co-" ($\\cos, \\cot, \\csc$) bertanda minus.'
      }
    ],
    examples: [
      {
        title: 'Aturan Pangkat Diperumum dengan Fungsi Trigonometri',
        difficulty: 'Standar UAS',
        problem: 'Hitunglah integral tak tentu berikut: $$\\int \\sin^4(3x)\\cos(3x)\\,dx$$',
        hint: 'Kenali fungsi dalamnya $g(x) = \\sin(3x)$. Apa $g\'(x)$-nya, dan faktor konstanta apa yang perlu diseimbangkan di dalam dan luar integral?',
        steps: [
          {
            label: 'Langkah 1 — Cocokkan Bentuk Aturan Pangkat Diperumum',
            detail: 'Misalkan $g(x) = \\sin(3x)$ dengan $r = 4$. Turunannya adalah $g\'(x) = 3\\cos(3x)$.'
          },
          {
            label: 'Langkah 2 — Seimbangkan Faktor Konstanta',
            detail: 'Sisipkan $3$ di dalam dan $\\frac{1}{3}$ di luar menggunakan kelinearan: $$\\int \\sin^4(3x)\\cos(3x)\\,dx = \\frac{1}{3}\\int [\\sin(3x)]^4 \\cdot 3\\cos(3x)\\,dx$$'
          },
          {
            label: 'Langkah 3 — Terapkan Aturan Pangkat & Verifikasi',
            detail: 'Terapkan $\\int [g(x)]^4 g\'(x)\\,dx = \\frac{[g(x)]^5}{5} + C$: $$\\frac{1}{3}\\cdot\\frac{\\sin^5(3x)}{5} + C = \\frac{1}{15}\\sin^5(3x) + C$$ Cek turunan: $\\frac{5}{15}\\sin^4(3x)\\cdot 3\\cos(3x) = \\sin^4(3x)\\cos(3x)$ ✓.'
          }
        ],
        finalAnswer: '$$\\frac{1}{15}\\sin^5(3x) + C$$'
      },
      {
        title: 'Penyederhanaan Aljabar Sebelum Aturan Pangkat',
        difficulty: 'Klasik UAS',
        problem: 'Tentukan antiturunan umum untuk $x > 0$: $$\\int \\frac{(2x^2 - 3)^2}{\\sqrt{x}}\\,dx$$',
        hint: 'Jangan pernah mengintegralkan pembilang dan penyebut secara terpisah! Jabarkan kuadratnya dahulu, lalu bagi setiap suku dengan $x^{1/2}$.',
        steps: [
          {
            label: 'Langkah 1 — Jabarkan Pembilang',
            detail: '$(2x^2 - 3)^2 = 4x^4 - 12x^2 + 9$.'
          },
          {
            label: 'Langkah 2 — Bagi Suku demi Suku dengan $x^{1/2}$',
            detail: '$$\\frac{4x^4 - 12x^2 + 9}{x^{1/2}} = 4x^{7/2} - 12x^{3/2} + 9x^{-1/2}$$'
          },
          {
            label: 'Langkah 3 — Integralkan Menggunakan Kelinearan & Aturan Pangkat',
            detail: '$$\\int (4x^{7/2} - 12x^{3/2} + 9x^{-1/2})\\,dx = 4\\cdot\\frac{x^{9/2}}{9/2} - 12\\cdot\\frac{x^{5/2}}{5/2} + 9\\cdot\\frac{x^{1/2}}{1/2} + C$$ Sederhanakan pecahan bersusunnya.'
          }
        ],
        finalAnswer: '$$\\frac{8}{9}x^{9/2} - \\frac{24}{5}x^{5/2} + 18\\sqrt{x} + C$$'
      }
    ]
  },

  {
    id: 'ch-3-9',
    number: '3.9',
    chapter: 3,
    chapterTitle: 'Antiturunan & Pengantar PDB',
    title: 'Pengantar Persamaan Diferensial',
    examWeight: 'High Yield',
    decisionMatrixId: 'ode',
    intuition: 'Persamaan diferensial menghubungkan suatu fungsi dengan laju perubahannya sendiri. Metode pemisahan peubah mengumpulkan semua suku $y$ di kiri dan semua suku $x$ di kanan agar keduanya langsung bisa diintegralkan; syarat awal menentukan satu kurva khusus dari keluarga tak hingga tersebut.',
    formulas: [
      {
        id: 'f-3-9-sep',
        title: 'Persamaan Diferensial Terpisah (Separable ODE)',
        latex: '\\frac{dy}{dx} = \\frac{g(x)}{h(y)} \\iff \\int h(y)\\,dy = \\int g(x)\\,dx',
        note: 'Kumpulkan seluruh $y$ bersama $dy$ dan seluruh $x$ bersama $dx$, lalu integralkan kedua ruas. Cukup satu konstanta gabungan $+C$.',
        tags: ['terpisah', 'pdb', 'persamaan diferensial', 'separable']
      },
      {
        id: 'f-3-9-ivp',
        title: 'Masalah Nilai Awal (MNA / IVP)',
        latex: '\\frac{dy}{dx} = F(x, y), \\quad y(x_0) = y_0',
        note: 'Substitusikan $(x_0, y_0)$ segera setelah mengintegralkan untuk mencari $C$, lalu pilih cabang tanda $\\pm$ yang memenuhi $y(x_0) = y_0$.',
        tags: ['mna', 'ivp', 'syarat awal', 'solusi khusus']
      },
      {
        id: 'f-3-9-motion',
        title: 'Rantai Gerak Lurus (Kinematika)',
        latex: 'v(t) = \\int a(t)\\,dt, \\qquad s(t) = \\int v(t)\\,dt',
        note: 'Untuk benda jatuh bebas (arah ke atas positif): $a(t) = -g$ ($-32\\text{ ft/s}^2$ atau $-9.8\\text{ m/s}^2$), menghasilkan $s(t) = -\\frac{1}{2}gt^2 + v_0 t + s_0$.',
        tags: ['gerak lurus', 'kinematika', 'benda jatuh', 'kecepatan']
      }
    ],
    theorems: [
      {
        name: 'Metode Pemisahan Peubah',
        statement: 'Jika suatu PDB orde satu dapat ditulis dalam bentuk terfaktor $h(y)\\,dy = g(x)\\,dx$, maka setiap solusi terdiferensialkan memenuhi $H(y) = G(x) + C$ dengan $H\'(y) = h(y)$ dan $G\'(x) = g(x)$.',
        conditions: 'Periksa pula apakah pembagian oleh faktor $f(y)$ menghilangkan solusi konstan (kesetimbangan) di mana $f(y) = 0$.',
        insight: 'Agar $y\' = F(x,y)$ terpisah, ruas kanan WAJIB bisa difaktorkan menjadi perkalian murni $g(x)\\cdot p(y)$, bukan penjumlahan seperti $x + y$.'
      }
    ],
    traps: [
      {
        title: 'Memperlakukan Penjumlahan sebagai PDB Terpisah',
        mistake: 'Mencoba memisahkan $\\frac{dy}{dx} = x + y$ menjadi $dy - y = x\\,dx$ (suku $y$ tidak punya $dx$!).',
        fix: 'Setiap suku wajib dikalikan diferensial sebelum diintegralkan. Persamaan seperti $y\' - y = x$ adalah PDB Linear yang diselesaikan dengan faktor pengintegral (Bab 6.6).'
      },
      {
        title: 'Salah Memilih Tanda Akar ($+$ vs. $-$) pada MNA',
        mistake: 'Langsung menulis $y = +\\sqrt{\\cdots}$ saat menyelesaikan $(y - k)^2 = G(x) + C$ tanpa menguji $y(x_0) = y_0$.',
        fix: 'Masukkan $x = x_0$ ke cabang $+$ dan $-$; hanya cabang yang menghasilkan nilai $y_0$ yang sah.'
      },
      {
        title: 'Memakai Gravitasi Positif Saat Arah ke Atas Ditetapkan Positif',
        mistake: 'Menulis $a(t) = +32\\text{ ft/s}^2$ padahal kecepatan awal $v_0 > 0$ mengarah ke atas.',
        fix: 'Tetapkan sumbu koordinat sejak awal (biasanya ke atas = positif, tanah = $0$), sehingga $a(t) = -g$ secara konsisten.'
      }
    ],
    examples: [
      {
        title: 'PDB Terpisah MNA dengan Pemilihan Cabang Tanda',
        difficulty: 'Wajib UAS',
        problem: 'Selesaikan masalah nilai awal berikut secara eksplisit untuk $y(x)$: $$\\frac{dy}{dx} = \\frac{3x^2 + 2}{2y - 4}, \\qquad y(1) = 0$$',
        hint: 'Kali silang menjadi $(2y-4)\\,dy = (3x^2+2)\\,dx$, integralkan, cari $C$, lalu lengkapi kuadrat sempurna untuk $y$ dan cek tanda akar yang memberi $y(1)=0$.',
        steps: [
          {
            label: 'Langkah 1 — Pisahkan Peubah & Integralkan',
            detail: '$$(2y - 4)\\,dy = (3x^2 + 2)\\,dx \\implies \\int (2y - 4)\\,dy = \\int (3x^2 + 2)\\,dx$$ $$y^2 - 4y = x^3 + 2x + C$$'
          },
          {
            label: 'Langkah 2 — Terapkan Syarat Awal $y(1) = 0$',
            detail: '$$0^2 - 4(0) = 1^3 + 2(1) + C \\implies C = -3$$ Sehingga $y^2 - 4y = x^3 + 2x - 3$.'
          },
          {
            label: 'Langkah 3 — Kuadrat Sempurna & Pilih Cabang yang Tepat',
            detail: 'Tambahkan $4$ pada kedua ruas: $$(y - 2)^2 = x^3 + 2x + 1 \\implies y = 2 \\pm \\sqrt{x^3 + 2x + 1}$$ Uji $x = 1$: $2 \\pm \\sqrt{4} = 2 \\pm 2$. Agar $y(1) = 0$, kita WAJIB memilih cabang negatif.'
          }
        ],
        finalAnswer: '$$y(x) = 2 - \\sqrt{x^3 + 2x + 1}$$'
      },
      {
        title: 'Gerak Vertikal Benda Dilempar dari Tebing',
        difficulty: 'Klasik UAS',
        problem: 'Sebuah batu dilempar vertikal ke atas dari tepi tebing setinggi $64\\text{ ft}$ di atas tanah dengan kecepatan awal $v_0 = 48\\text{ ft/s}$ (ambil $a(t) = -32\\text{ ft/s}^2$). Tentukan (a) tinggi maksimum dari tanah dan (b) kecepatan saat batu menumbuk tanah.',
        hint: 'Integralkan $a(t)$ dua kali dengan $C_1 = v(0)$ dan $C_2 = s(0)$. Tinggi maksimum terjadi saat $v(t) = 0$; menyentuh tanah saat $s(t) = 0$.',
        steps: [
          {
            label: 'Langkah 1 — Cari Fungsi $v(t)$ dan $s(t)$',
            detail: '$$v(t) = \\int (-32)\\,dt = -32t + C_1 \\xrightarrow{v(0)=48} v(t) = -32t + 48$$ $$s(t) = \\int (-32t + 48)\\,dt = -16t^2 + 48t + C_2 \\xrightarrow{s(0)=64} s(t) = -16t^2 + 48t + 64$$'
          },
          {
            label: 'Langkah 2 — Tinggi Maksimum ($v(t) = 0$)',
            detail: '$-32t + 48 = 0 \\implies t = 1.5\\text{ s}$. Substitusi ke $s(t)$: $$s(1.5) = -16(2.25) + 48(1.5) + 64 = -36 + 72 + 64 = 100\\text{ ft}$$'
          },
          {
            label: 'Langkah 3 — Tumbukan dengan Tanah ($s(t) = 0$)',
            detail: '$-16(t^2 - 3t - 4) = 0 \\implies -16(t - 4)(t + 1) = 0 \\implies t = 4\\text{ s}$ (karena $t \\ge 0$). Kecepatan saat menyentuh tanah: $$v(4) = -32(4) + 48 = -80\\text{ ft/s}$$'
          }
        ],
        finalAnswer: '(a) Tinggi maksimum $= 100\\text{ ft}$; (b) Kecepatan tumbukan $= -80\\text{ ft/s}$ (ke bawah $80\\text{ ft/s}$).'
      }
    ]
  },

  {
    id: 'ch-4-1',
    number: '4.1',
    chapter: 4,
    chapterTitle: 'Integral Tentu',
    title: 'Pengantar Luas & Notasi Sigma',
    examWeight: 'High Yield',
    intuition: 'Untuk menghitung luas daerah melengkung secara eksak, iris daerah menjadi $n$ persegi panjang tipis (poligon dalam di bawah kurva atau poligon luar di atas kurva), jumlahkan luasnya memakai identitas $\\Sigma$, lalu ambil limit $n \\to \\infty$ hingga tangga bergerigi melebur menjadi luas sejati.',
    formulas: [
      {
        id: 'f-4-1-linearity',
        title: 'Kelinearan Notasi Sigma',
        latex: '\\sum_{i=1}^{n} (c\\,a_i \\pm b_i) = c\\sum_{i=1}^{n} a_i \\pm \\sum_{i=1}^{n} b_i, \\qquad \\sum_{i=1}^{n} c = nc',
        note: 'Jumlah konstanta $\\sum_{i=1}^n c$ bernilai $nc$ (BUKAN $c$!). Jika batas bawah $m$: $\\sum_{i=m}^n c = (n - m + 1)c$.',
        tags: ['sigma', 'notasi jumlah', 'kelinearan']
      },
      {
        id: 'f-4-1-i',
        title: 'Jumlah $n$ Bilangan Asli Pertama',
        latex: '\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}',
        note: 'Trik Gauss: pasangkan $1+n$, $2+(n-1)$, dst. Suku dominan asimtotiknya $\\frac{1}{2}n^2$.',
        tags: ['sigma', 'jumlah pangkat']
      },
      {
        id: 'f-4-1-i2',
        title: 'Jumlah Kuadrat',
        latex: '\\sum_{i=1}^{n} i^2 = \\frac{n(n+1)(2n+1)}{6}',
        note: 'Rumus wajib ujian untuk jumlah Riemann fungsi kuadrat. Suku dominannya $\\frac{1}{3}n^3$.',
        tags: ['sigma', 'jumlah kuadrat']
      },
      {
        id: 'f-4-1-i3',
        title: 'Jumlah Pangkat Tiga',
        latex: '\\sum_{i=1}^{n} i^3 = \\left[\\frac{n(n+1)}{2}\\right]^2 = \\frac{n^2(n+1)^2}{4}',
        note: 'Tepat kuadrat dari rumus $\\sum i$! Suku dominannya $\\frac{1}{4}n^4$.',
        tags: ['sigma', 'jumlah kubik']
      },
      {
        id: 'f-4-1-poly',
        title: 'Luas Poligon Dalam vs. Poligon Luar',
        latex: 'A(R_n) = \\sum_{i=1}^{n} f(x_{i-1})\\Delta x \\le A \\le \\sum_{i=1}^{n} f(x_i)\\Delta x = A(S_n)',
        note: 'Arah ketaksamaan ini berlaku untuk fungsi $f$ tak-negatif yang TAK-TURUN pada $[a,b]$; berbalik jika $f$ tak-naik.',
        tags: ['poligon dalam', 'poligon luar', 'luas']
      }
    ],
    theorems: [
      {
        name: 'Sifat Teleskopik (Kolaps)',
        statement: '$\\sum_{i=1}^{n} (a_i - a_{i-1}) = a_n - a_0$.',
        conditions: 'Memerlukan indeks berurutan; berguna untuk membuktikan rumus jumlah pangkat dan menghitung deret pecahan parsial.',
        insight: 'Semua suku tengah saling menghilangkan secara berpasangan, menyisakan batas atas dan batas bawah saja.'
      },
      {
        name: 'Prinsip Apit untuk Luas Poligon',
        statement: 'Jika $f$ kontinu dan tak-negatif pada $[a,b]$, maka $\\lim_{n\\to\\infty} A(\\text{poligon dalam}_n) = \\lim_{n\\to\\infty} A(\\text{poligon luar}_n) = A$.',
        conditions: 'Partisi seragam $\\Delta x = \\frac{b-a}{n} \\to 0$.',
        insight: 'Karena kedua limit pasti sama, pemilihan titik ujung kanan $x_i = a + i\\Delta x$ paling rapi secara aljabar.'
      }
    ],
    traps: [
      {
        title: 'Memakai Rumus Jumlah Pangkat Saat Indeks Bawah $\\neq 1$',
        mistake: 'Langsung memasukkan $n=20$ ke $\\frac{n(n+1)}{2}$ untuk $\\sum_{k=5}^{20} k$.',
        fix: 'Pecah selalu sebagai $\\sum_{k=m}^{n} a_k = \\sum_{k=1}^{n} a_k - \\sum_{k=1}^{m-1} a_k$ (ingat $m - 1$, BUKAN $m$!).'
      },
      {
        title: 'Lupa bahwa $\\sum_{i=1}^n 1 = n$',
        mistake: 'Menulis $\\sum_{i=1}^n (3i + 4) = 3\\frac{n(n+1)}{2} + 4$.',
        fix: 'Konstanta $4$ dijumlahkan sebanyak $n$ kali, sehingga hasilnya $+4n$, bukan $+4$.'
      },
      {
        title: 'Tertukar Indeks $i$ dengan Batas Atas $n$',
        mistake: 'Menarik indeks $i$ keluar dari tanda $\\sum_{i=1}^n$ atau menjumlahkan terhadap $n$.',
        fix: 'Hanya ekspresi yang bebas dari indeks $i$ (seperti $\\frac{1}{n^3}$) yang boleh difaktorkan keluar dari $\\sum_{i=1}^n$.'
      }
    ],
    examples: [
      {
        title: 'Penjumlahan Sigma Kuadrat dengan Pergeseran Indeks',
        difficulty: 'Standar UAS',
        problem: 'Hitunglah nilai eksak dari: $$\\sum_{k=5}^{20} (3k^2 - 2k + 4)$$',
        hint: 'Tulis ulang sebagai $\\sum_{k=1}^{20} - \\sum_{k=1}^{4}$, lalu terapkan rumus tertutup $\\sum k^2$, $\\sum k$, dan $\\sum c$.',
        steps: [
          {
            label: 'Langkah 1 — Susun Rumus Umum $S(n) = \\sum_{k=1}^n (3k^2 - 2k + 4)$',
            detail: '$$S(n) = 3\\cdot\\frac{n(n+1)(2n+1)}{6} - 2\\cdot\\frac{n(n+1)}{2} + 4n = \\frac{n(n+1)(2n+1)}{2} - n(n+1) + 4n$$'
          },
          {
            label: 'Langkah 2 — Evaluasi $S(20)$ dan $S(4)$',
            detail: '$$S(20) = \\frac{20(21)(41)}{2} - 20(21) + 80 = 8610 - 420 + 80 = 8270$$ $$S(4) = \\frac{4(5)(9)}{2} - 4(5) + 16 = 90 - 20 + 16 = 86$$'
          },
          {
            label: 'Langkah 3 — Kurangkan Bagian Kepala yang Tidak Ikut',
            detail: '$$\\sum_{k=5}^{20} = S(20) - S(4) = 8270 - 86 = 8184$$'
          }
        ],
        finalAnswer: '$$8184$$'
      },
      {
        title: 'Luas Kurva Eksak via Limit Poligon Luar',
        difficulty: 'Klasik UAS',
        problem: 'Dengan definisi luas sebagai limit poligon luar (JANGAN gunakan TDK II), tentukan luas eksak di bawah kurva $f(x) = x^2 + 2x$ pada $[0, 3]$.',
        hint: 'Karena $f$ naik murni pada $[0,3]$, titik ujung kanan $x_i = \\frac{3i}{n}$ membentuk poligon luar. Faktorkan pangkat $n$ sebelum mengambil $\\lim_{n\\to\\infty}$.',
        steps: [
          {
            label: 'Langkah 1 — Bentuk Partisi Seragam',
            detail: 'Pada $[0,3]$: $\\Delta x = \\frac{3 - 0}{n} = \\frac{3}{n}$ dan ujung kanan $x_i = \\frac{3i}{n}$. Karena $f\'(x) = 2x + 2 > 0$ pada $[0,3]$, maksimum tiap subselang berada di $x_i$.'
          },
          {
            label: 'Langkah 2 — Jabarkan Jumlah Luas $A_n$',
            detail: '$$A_n = \\sum_{i=1}^n f(x_i)\\Delta x = \\sum_{i=1}^n \\left(\\frac{9i^2}{n^2} + \\frac{6i}{n}\\right)\\frac{3}{n} = \\frac{27}{n^3}\\sum_{i=1}^n i^2 + \\frac{18}{n^2}\\sum_{i=1}^n i$$'
          },
          {
            label: 'Langkah 3 — Substitusi Rumus Sigma & Ambil Limit',
            detail: '$$A_n = \\frac{27}{n^3}\\cdot\\frac{n(n+1)(2n+1)}{6} + \\frac{18}{n^2}\\cdot\\frac{n(n+1)}{2} = \\frac{9}{2}\\left(2 + \\frac{3}{n} + \\frac{1}{n^2}\\right) + 9\\left(1 + \\frac{1}{n}\\right)$$ Saat $n \\to \\infty$: $$A = \\frac{9}{2}(2) + 9(1) = 9 + 9 = 18$$'
          }
        ],
        finalAnswer: '$$A = 18$$'
      }
    ]
  },

  {
    id: 'ch-4-2',
    number: '4.2',
    chapter: 4,
    chapterTitle: 'Integral Tentu',
    title: 'Integral Tentu',
    examWeight: 'Guaranteed UAS',
    visualizer: 'riemann',
    intuition: 'Integral tentu memperumum luas menjadi luas bertanda (luas di atas sumbu-$x$ dikurangi luas di bawah sumbu-$x$). Berbeda dari Bab 4.1, partisi tidak wajib seragam dan titik sampel $\\bar{x}_i$ bebas di dalam tiap subselang—asalkan norma partisi $\\|P\\| \\to 0$.',
    formulas: [
      {
        id: 'f-4-2-riemann',
        title: 'Definisi Integral Tentu (Jumlah Riemann)',
        latex: '\\int_a^b f(x)\\,dx = \\lim_{\\|P\\|\\to 0} \\sum_{i=1}^{n} f(\\bar{x}_i)\\,\\Delta x_i',
        note: '$\\|P\\| = \\max_i \\Delta x_i$ adalah norma partisi dan $\\bar{x}_i \\in [x_{i-1}, x_i]$ adalah titik sampel sembarang.',
        tags: ['jumlah riemann', 'integral tentu', 'partisi', 'riemann sum']
      },
      {
        id: 'f-4-2-uniform',
        title: 'Pintasan Partisi Seragam (Bila Terintegralkan)',
        latex: '\\int_a^b f(x)\\,dx = \\lim_{n\\to\\infty} \\sum_{i=1}^{n} f(a + i\\Delta x)\\,\\Delta x, \\quad \\Delta x = \\frac{b-a}{n}',
        note: 'Setelah keterintegralan dijamin, partisi seragam dengan titik ujung kanan selalu memberi nilai limit eksak.',
        tags: ['partisi seragam', 'limit jumlah']
      },
      {
        id: 'f-4-2-bounds',
        title: 'Selang Lebar Nol & Batas Terbalik',
        latex: '\\int_a^a f(x)\\,dx = 0, \\qquad \\int_b^a f(x)\\,dx = -\\int_a^b f(x)\\,dx',
        note: 'Menukar batas atas dan batas bawah membalik tanda integral tentu.',
        tags: ['batas terbalik', 'lebar nol']
      },
      {
        id: 'f-4-2-additivity',
        title: 'Sifat Penambahan Selang (Aditivitas)',
        latex: '\\int_a^c f(x)\\,dx = \\int_a^b f(x)\\,dx + \\int_b^c f(x)\\,dx',
        note: 'Berlaku untuk urutan $a, b, c$ APA PUN (meskipun $b$ di luar $[a,c]$!), asalkan ketiga integralnya ada.',
        tags: ['aditivitas', 'pemecahan selang']
      }
    ],
    theorems: [
      {
        name: 'Teorema Keterintegralan (Purcell Teorema A)',
        statement: 'Jika $f$ terbatas pada $[a,b]$ dan kontinu di sana kecuali pada sejumlah berhingga titik, maka $f$ terintegralkan pada $[a,b]$. Khususnya, setiap fungsi kontinu pada $[a,b]$ pasti terintegralkan.',
        conditions: 'WAJIB terbatas pada $[a,b]$! Fungsi tak terbatas seperti $f(x) = 1/x^2$ pada $[-1,1]$ TIDAK terintegralkan Riemann (menjadi integral tak wajar di Kalkulus II).',
        insight: 'Diskontinuitas loncatan berhingga (seperti fungsi tangga) TIDAK merusak keterintegralan—hanya asimtot tegak atau diskontinuitas tak hingga yang bisa merusaknya.'
      },
      {
        name: 'Tafsiran Geometris Luas Bertanda',
        statement: '$\\int_a^b f(x)\\,dx = L_{\\text{atas}} - L_{\\text{bawah}}$ untuk $a < b$.',
        conditions: 'Berlaku saat $a < b$; bila $a > b$, tandanya terbalik.',
        insight: 'Selalu cek apakah kurvanya berbentuk geometri sederhana (segitiga, trapesium, setengah lingkaran $\\sqrt{r^2-x^2}$) sebelum menghitung panjang!'
      }
    ],
    traps: [
      {
        title: 'Menyamakan Integral Tentu dengan Luas Geometris Total',
        mistake: 'Mengira $\\int_{-1}^{1} x^3\\,dx$ adalah luas geometris antara $y = x^3$ dan sumbu-$x$.',
        fix: 'Integral tentu menghasilkan luas BERTANDA bersih ($0$ di sini). Luas geometris total wajib memakai mutlak: $\\int_{-1}^1 |x^3|\\,dx = \\frac{1}{2}$.'
      },
      {
        title: 'Lupa Membalik Tanda Saat Batas Terbalik $\\int_b^a$',
        mistake: 'Menghitung $\\int_3^1 4\\,dx = +8$ alih-alih $4(1 - 3) = -8$.',
        fix: 'Selalu cek apakah batas bawah lebih kecil dari batas atas; jika terbalik, tarik tanda minus dulu: $\\int_3^1 = -\\int_1^3$.'
      },
      {
        title: 'Salah Menentukan $\\Delta x$ Saat Mengubah Limit ke Integral',
        mistake: 'Mengubah $\\lim_{n\\to\\infty}\\sum_{i=1}^n \\frac{2}{n}\\left(1+\\frac{2i}{n}\\right)^3$ menjadi $\\int_0^1 (1+2x)^3\\,dx$ tanpa faktor pengali $2$.',
        fix: 'Baik $\\int_1^3 x^3\\,dx$ ($\\Delta x = 2/n$) maupun $2\\int_0^1 (1+2x)^3\\,dx$ ($\\Delta x = 1/n$) bernilai $20$—pastikan $dx$ selalu cocok dengan lebar $\\Delta x$!'
      }
    ],
    examples: [
      {
        title: 'Menghitung Integral Tentu Langsung dari Limit Jumlah Riemann',
        difficulty: 'Wajib UAS',
        problem: 'Nyatakan limit $$L = \\lim_{n\\to\\infty} \\sum_{i=1}^{n} \\frac{2}{n}\\left(1 + \\frac{2i}{n}\\right)^3$$ sebagai integral tentu pada $[1, 3]$, lalu hitung nilai $L$ langsung dengan rumus sigma.',
        hint: 'Cocokkan $\\Delta x = \\frac{2}{n}$ dan $x_i = 1 + \\frac{2i}{n}$. Jabarkan pangkat tiga $(1 + 2i/n)^3$ dengan binomial sebelum menjumlahkan.',
        steps: [
          {
            label: 'Langkah 1 — Identifikasi Integral Tentu',
            detail: 'Dengan $a = 1, b = 3$, diperoleh $\\Delta x = \\frac{3-1}{n} = \\frac{2}{n}$ dan $x_i = 1 + \\frac{2i}{n}$. Jadi $L = \\int_1^3 x^3\\,dx$.'
          },
          {
            label: 'Langkah 2 — Jabarkan Kubik & Terapkan Rumus Sigma',
            detail: '$$\\left(1 + \\frac{2i}{n}\\right)^3 = 1 + \\frac{6i}{n} + \\frac{12i^2}{n^2} + \\frac{8i^3}{n^3}$$ Kalikan $\\frac{2}{n}$ dan jumlahkan dari $i=1$ ke $n$: $$S_n = \\frac{2}{n}(n) + \\frac{12}{n^2}\\cdot\\frac{n(n+1)}{2} + \\frac{24}{n^3}\\cdot\\frac{n(n+1)(2n+1)}{6} + \\frac{16}{n^4}\\cdot\\frac{n^2(n+1)^2}{4}$$'
          },
          {
            label: 'Langkah 3 — Sederhanakan & Ambil Limit $n \\to \\infty$',
            detail: '$$S_n = 2 + 6\\left(1 + \\frac{1}{n}\\right) + 4\\left(2 + \\frac{3}{n} + \\frac{1}{n^2}\\right) + 4\\left(1 + \\frac{2}{n} + \\frac{1}{n^2}\\right)$$ Saat $n \\to \\infty$: $$L = 2 + 6 + 8 + 4 = 20$$'
          }
        ],
        finalAnswer: '$$L = \\int_1^3 x^3\\,dx = 20$$'
      },
      {
        title: 'Sifat Aditivitas, Kelinearan & Batas Terbalik',
        difficulty: 'Standar UAS',
        problem: 'Diketahui $\\int_1^5 f(x)\\,dx = 12$, $\\int_3^5 f(x)\\,dx = 5$, dan $\\int_1^3 g(x)\\,dx = -4$. Hitunglah: $$\\int_3^1 [2f(x) - 3g(x) + 4]\\,dx$$',
        hint: 'Cari dulu $\\int_1^3 f(x)\\,dx$ memakai aditivitas pada $[1,5]$, lalu balik tanda untuk $\\int_3^1 = -\\int_1^3$ dan jangan lupa $\\int_1^3 4\\,dx = 4(3-1)$.',
        steps: [
          {
            label: 'Langkah 1 — Cari $\\int_1^3 f(x)\\,dx$ dengan Aditivitas',
            detail: '$$\\int_1^5 f(x)\\,dx = \\int_1^3 f(x)\\,dx + \\int_3^5 f(x)\\,dx \\implies 12 = \\int_1^3 f(x)\\,dx + 5 \\implies \\int_1^3 f(x)\\,dx = 7$$'
          },
          {
            label: 'Langkah 2 — Balik Batas & Gunakan Kelinearan',
            detail: '$$\\int_3^1 [2f(x) - 3g(x) + 4]\\,dx = -\\left[2\\int_1^3 f(x)\\,dx - 3\\int_1^3 g(x)\\,dx + \\int_1^3 4\\,dx\\right]$$'
          },
          {
            label: 'Langkah 3 — Substitusi Nilai Diketahui',
            detail: '$$= -[2(7) - 3(-4) + 4(3 - 1)] = -(14 + 12 + 8) = -34$$'
          }
        ],
        finalAnswer: '$$-34$$'
      }
    ]
  },

  {
    id: 'ch-4-3',
    number: '4.3',
    chapter: 4,
    chapterTitle: 'Integral Tentu',
    title: 'Teorema Dasar Kalkulus I (TDK I / FTC I)',
    examWeight: 'Guaranteed UAS',
    intuition: 'Jika $A(x) = \\int_a^x f(t)\\,dt$ mengukur luas terakumulasi hingga dinding kanan $x$, maka menggeser dinding sejauh $dx$ menambah irisan tipis setinggi $f(x)$ selebar $dx$—sehingga laju pertambahan luas persis sama dengan tinggi kurva saat itu, yaitu $f(x)$!',
    formulas: [
      {
        id: 'f-4-3-ftc1',
        title: 'Teorema Dasar Kalkulus Pertama (TDK I)',
        latex: '\\frac{d}{dx}\\left[\\int_a^x f(t)\\,dt\\right] = f(x)',
        note: 'Syarat: $f$ kontinu pada $[a,b]$ dan batas bawah $a$ berupa konstanta. Peubah boneka $t$ menghilang total.',
        tags: ['tdk1', 'ftc1', 'teorema dasar kalkulus', 'turunan integral']
      },
      {
        id: 'f-4-3-leibniz',
        title: 'TDK I + Aturan Rantai (Kedua Batas Berupa Fungsi)',
        latex: '\\frac{d}{dx}\\left[\\int_{g(x)}^{h(x)} f(t)\\,dt\\right] = f(h(x))\\cdot h\'(x) - f(g(x))\\cdot g\'(x)',
        note: 'Substitusi batas atas kali turunan atas, DIKURANGI substitusi batas bawah kali turunan bawah. Masuk 3 besar rumus paling sering keluar di UAS!',
        tags: ['tdk1', 'aturan rantai', 'aturan leibniz', 'ftc1']
      },
      {
        id: 'f-4-3-comparison',
        title: 'Sifat Pembandingan',
        latex: 'f(x) \\le g(x) \\text{ pada } [a,b] \\implies \\int_a^b f(x)\\,dx \\le \\int_a^b g(x)\\,dx',
        note: 'Syarat $a \\le b$. Integral mempertahankan arah ketaksamaan!',
        tags: ['pembandingan', 'ketaksamaan']
      },
      {
        id: 'f-4-3-boundedness',
        title: 'Sifat Keterbatasan (Boundedness)',
        latex: 'm \\le f(x) \\le M \\text{ pada } [a,b] \\implies m(b-a) \\le \\int_a^b f(x)\\,dx \\le M(b-a)',
        note: 'Digunakan untuk membuktikan batas atas/bawah integral tak-elementer seperti $\\int e^{-x^2}\\,dx$ atau $\\int \\frac{dx}{\\sqrt{x^2+1}}$.',
        tags: ['keterbatasan', 'taksiran integral', 'boundedness']
      }
    ],
    theorems: [
      {
        name: 'Teorema Dasar Kalkulus Pertama (TDK I)',
        statement: 'Andaikan $f$ kontinu pada selang tertutup $[a,b]$ dan $x$ suatu titik peubah dalam $[a,b]$. Maka $G(x) = \\int_a^x f(t)\\,dt$ terdiferensialkan pada $(a,b)$ dengan $G\'(x) = f(x)$.',
        conditions: '$f$ WAJIB kontinu di $x$. Jika $x$ hanya berada di batas bawah ($\\int_x^a$), balik dulu batasnya sehingga muncul tanda negatif $-f(x)$.',
        insight: 'Untuk sketsa grafik fungsi akumulasi $G(x) = \\int_a^x f(t)\\,dt$: $G\'(x) = f(x)$ menentukan kemonotonan/ekstrem, $G\'\'(x) = f\'(x)$ menentukan kecekungan/titik belok, dan $G(a) = 0$ memberi titik jangkar eksak.'
      }
    ],
    traps: [
      {
        title: 'Lupa Faktor Aturan Rantai $h\'(x)$',
        mistake: 'Menulis $\\frac{d}{dx}\\int_0^{x^3} \\cos(t^2)\\,dt = \\cos(x^6)$ tanpa mengalikan $\\cdot 3x^2$.',
        fix: 'Kapan pun batas integral bukan sekadar $x$, WAJIB kalikan dengan turunan batas tersebut: $3x^2\\cos(x^6)$.'
      },
      {
        title: 'Lupa Tanda Minus Saat $x$ di Batas Bawah',
        mistake: 'Menulis $\\frac{d}{dx}\\int_x^5 f(t)\\,dt = +f(x)$.',
        fix: 'Balik dulu: $\\int_x^5 f(t)\\,dt = -\\int_5^x f(t)\\,dt$, sehingga turunannya adalah $-f(x)$.'
      },
      {
        title: 'Langsung Memakai TDK I Padahal Ada $x$ di Dalam Integran',
        mistake: 'Langsung menurunkan $\\frac{d}{dx}\\int_0^x x\\sin(t)\\,dt$ tanpa mengeluarkan $x$ terlebih dahulu.',
        fix: 'Karena $x$ dianggap konstan terhadap $t$, keluarkan dulu menjadi $x\\int_0^x \\sin(t)\\,dt$, lalu gunakan Aturan Perkalian + TDK I!'
      }
    ],
    examples: [
      {
        title: 'TDK I dengan Kedua Batas Berupa Fungsi & Aturan Rantai',
        difficulty: 'Wajib UAS',
        problem: 'Diberikan $F(x) = \\int_{x^2}^{\\sin x} \\sqrt{t^4 + 1}\\,dt$. Tentukan $F\'(x)$ dan hitung $F\'(0)$.',
        hint: 'Pecah pada konstanta $0$: $\\int_{x^2}^{\\sin x} = \\int_0^{\\sin x} - \\int_0^{x^2}$, atau terapkan langsung rumus TDK I + Aturan Rantai.',
        steps: [
          {
            label: 'Langkah 1 — Pecah pada Konstanta $0$',
            detail: '$$F(x) = \\int_0^{\\sin x} \\sqrt{t^4 + 1}\\,dt - \\int_0^{x^2} \\sqrt{t^4 + 1}\\,dt$$ Perhatikan $f(t) = \\sqrt{t^4 + 1}$ kontinu di mana-mana.'
          },
          {
            label: 'Langkah 2 — Turunkan Masing-Masing dengan TDK I + Aturan Rantai',
            detail: '$$F\'(x) = \\sqrt{(\\sin x)^4 + 1}\\cdot\\frac{d}{dx}(\\sin x) - \\sqrt{(x^2)^4 + 1}\\cdot\\frac{d}{dx}(x^2)$$ $$F\'(x) = \\cos x\\sqrt{\\sin^4 x + 1} - 2x\\sqrt{x^8 + 1}$$'
          },
          {
            label: 'Langkah 3 — Evaluasi pada $x = 0$',
            detail: '$$F\'(0) = \\cos(0)\\sqrt{0 + 1} - 2(0)\\sqrt{0 + 1} = 1\\cdot 1 - 0 = 1$$'
          }
        ],
        finalAnswer: '$$F\'(x) = \\cos x\\sqrt{\\sin^4 x + 1} - 2x\\sqrt{x^8 + 1}, \\qquad F\'(0) = 1$$'
      },
      {
        title: 'Pembuktian Sifat Keterbatasan & Analisis Grafik Fungsi Integral',
        difficulty: 'UAS Lanjutan',
        problem: '(a) Gunakan Sifat Keterbatasan untuk membuktikan $$\\frac{2}{\\sqrt{5}} \\le \\int_0^2 \\frac{1}{\\sqrt{x^2 + 1}}\\,dx \\le 2$$ (b) Tentukan selang buka tempat $G(x) = \\int_1^x \\frac{t^2 - 4}{t^2 + 1}\\,dt$ naik dan tempat $G$ cekung ke atas.',
        hint: 'Untuk (a), cari batas bawah $m$ dan batas atas $M$ dari $(x^2+1)^{-1/2}$ pada $[0,2]$. Untuk (b), hitung $G\'(x)$ dengan TDK I dan $G\'\'(x)$ dengan Aturan Hasil Bagi.',
        steps: [
          {
            label: 'Langkah 1 — Bagian (a): Cari $m$ dan $M$ pada $[0, 2]$',
            detail: 'Untuk $0 \\le x \\le 2$: $0 \\le x^2 \\le 4 \\implies 1 \\le x^2 + 1 \\le 5 \\implies \\frac{1}{\\sqrt{5}} \\le \\frac{1}{\\sqrt{x^2+1}} \\le 1$. Kalikan panjang selang $(b - a) = 2$: $$\\frac{2}{\\sqrt{5}} \\le \\int_0^2 \\frac{1}{\\sqrt{x^2+1}}\\,dx \\le 2$$'
          },
          {
            label: 'Langkah 2 — Bagian (b): Selang Naik ($G\'(x) > 0$)',
            detail: 'Dengan TDK I, $G\'(x) = \\frac{x^2 - 4}{x^2 + 1}$. Karena $x^2 + 1 > 0$ selalu, $G\'(x) > 0 \\iff x^2 - 4 > 0 \\iff x \\in (-\\infty, -2) \\cup (2, \\infty)$.'
          },
          {
            label: 'Langkah 3 — Bagian (b): Selang Cekung ke Atas ($G\'\'(x) > 0$)',
            detail: '$$G\'\'(x) = \\frac{2x(x^2+1) - (x^2-4)(2x)}{(x^2+1)^2} = \\frac{10x}{(x^2+1)^2}$$ Maka $G\'\'(x) > 0 \\iff x > 0$, jadi $G$ cekung ke atas pada $(0, \\infty)$.'
          }
        ],
        finalAnswer: '(a) Terbukti dengan $m=1/\\sqrt{5}, M=1, b-a=2$; (b) Naik pada $(-\\infty,-2) \\cup (2,\\infty)$, cekung ke atas pada $(0,\\infty)$.'
      }
    ]
  },

  {
    id: 'ch-4-4',
    number: '4.4',
    chapter: 4,
    chapterTitle: 'Integral Tentu',
    title: 'Teorema Dasar Kalkulus II (TDK II) & Substitusi',
    examWeight: 'Guaranteed UAS',
    decisionMatrixId: 'integration',
    intuition: 'TDK II adalah keajaiban komputasi kalkulus: alih-alih menjumlahkan tak hingga persegi panjang, cukup temukan SATU antiturunan $F$ lalu hitung $F(b) - F(a)$. Bila integran rumit, substitusi-$u$ mengganti sistem koordinatnya—dan untuk integral tentu, mengganti batas $a \\to g(a), b \\to g(b)$ membuat Anda tidak perlu substitusi balik.',
    formulas: [
      {
        id: 'f-4-4-ftc2',
        title: 'Teorema Dasar Kalkulus Kedua (TDK II)',
        latex: '\\int_a^b f(x)\\,dx = \\Big[F(x)\\Big]_a^b = F(b) - F(a)',
        note: 'Dengan $F\'(x) = f(x)$ pada $[a,b]$ dan $f$ kontinu pada $[a,b]$. Konstanta $+C$ saling meniadakan dalam $F(b) - F(a)$.',
        tags: ['tdk2', 'ftc2', 'integral tentu', 'evaluasi']
      },
      {
        id: 'f-4-4-usub-indef',
        title: 'Aturan Substitusi (Integral Tak Tentu)',
        latex: '\\int f(g(x))\\,g\'(x)\\,dx = \\int f(u)\\,du = F(u) + C = F(g(x)) + C',
        note: 'Misalkan $u = g(x)$, $du = g\'(x)\\,dx$. Selalu kembalikan hasil akhir ke peubah $x$ untuk integral tak tentu!',
        tags: ['substitusi-u', 'integral tak tentu']
      },
      {
        id: 'f-4-4-usub-def',
        title: 'Aturan Substitusi (Integral Tentu — WAJIB Ubah Batas!)',
        latex: '\\int_a^b f(g(x))\\,g\'(x)\\,dx = \\int_{g(a)}^{g(b)} f(u)\\,du',
        note: 'Ganti integran SEKALIGUS batasnya: $x = a \\mapsto u = g(a)$, $x = b \\mapsto u = g(b)$. Jangan pernah campur batas $x$ dengan peubah $u$!',
        tags: ['substitusi-u', 'integral tentu', 'ganti batas']
      }
    ],
    theorems: [
      {
        name: 'Teorema Dasar Kalkulus Kedua (TDK II)',
        statement: 'Jika $f$ kontinu pada $[a,b]$ dan $F$ adalah sembarang antiturunan dari $f$ pada $[a,b]$, maka $\\int_a^b f(x)\\,dx = F(b) - F(a)$.',
        conditions: '$f$ WAJIB kontinu di SELURUH selang $[a,b]$. Memakai TDK II menembus asimtot tegak (seperti $\\int_{-1}^1 x^{-2}\\,dx$) memberi hasil keliru $-2$ untuk integran yang selalu positif!',
        insight: 'Sebelum memakai TDK II pada $\\int_a^b$, lakukan pemindaian domain 2 detik untuk memastikan tidak ada pembuat nol penyebut di dalam $[a,b]$.'
      },
      {
        name: 'Aturan Substitusi untuk Integral Tentu',
        statement: 'Jika $g\'$ kontinu pada $[a,b]$ dan $f$ kontinu pada daerah hasil $u = g(x)$, maka $\\int_a^b f(g(x))g\'(x)\\,dx = \\int_{g(a)}^{g(b)} f(u)\\,du$.',
        conditions: 'Batas bawah baru $g(a)$ boleh saja lebih besar daripada $g(b)$; biarkan sesuai urutannya (atau balik sambil memberi tanda minus).',
        insight: 'Jika masih tersisa peubah $x$ setelah membentuk $du$, selesaikan persamaan $u = g(x)$ untuk $x$ (trik substitusi balik aljabar).'
      }
    ],
    traps: [
      {
        title: 'Mempertahankan Batas $x$ Lama di Dalam Integral $du$',
        mistake: 'Menulis $\\int_0^3 x\\sqrt{x+1}\\,dx = \\int_0^3 (u-1)\\sqrt{u}\\,du$ (kesamaan yang salah!).',
        fix: 'Ubah batas langsung saat substitusi: $x=0 \\Rightarrow u=1$ dan $x=3 \\Rightarrow u=4$, menjadi $\\int_1^4 (u-1)\\sqrt{u}\\,du$.'
      },
      {
        title: 'Mengabaikan Perubahan Tanda Nilai Mutlak',
        mistake: 'Langsung membuang tanda mutlak pada $\\int_{-2}^3 |x^2 - 1|\\,dx$ tanpa memecah di $x = \\pm 1$.',
        fix: 'Cari semua akar pembuat nol di dalam $[a,b]$, pecah integral di tiap akar, lalu ganti $|h(x)|$ dengan $+h(x)$ atau $-h(x)$ sesuai tanda tiap selang.'
      },
      {
        title: 'Memakai TDK II Menembus Diskontinuitas Tak Hingga',
        mistake: 'Menulis $\\int_{-1}^2 \\frac{1}{x^2}\\,dx = \\left[-\\frac{1}{x}\\right]_{-1}^2 = -\\frac{3}{2}$.',
        fix: '$x = 0 \\in [-1,2]$ adalah asimtot tegak, sehingga TDK II TIDAK berlaku (integral divergen).'
      }
    ],
    examples: [
      {
        title: 'Substitusi-$u$ Integral Tentu dengan Substitusi Balik Aljabar',
        difficulty: 'Wajib UAS',
        problem: 'Hitunglah integral tentu berikut dengan substitusi: $$\\int_0^3 x\\sqrt{x + 1}\\,dx$$',
        hint: 'Misalkan $u = x + 1$, sehingga $x = u - 1$ dan $du = dx$. Ubah batas dari $x \\in [0,3]$ menjadi $u \\in [1,4]$.',
        steps: [
          {
            label: 'Langkah 1 — Substitusi & Ganti Batas',
            detail: 'Misalkan $u = x + 1 \\implies x = u - 1, \\; du = dx$. Saat $x = 0, u = 1$; saat $x = 3, u = 4$. $$\\int_0^3 x\\sqrt{x+1}\\,dx = \\int_1^4 (u - 1)u^{1/2}\\,du$$'
          },
          {
            label: 'Langkah 2 — Jabarkan & Cari Antiturunan',
            detail: '$$\\int_1^4 (u^{3/2} - u^{1/2})\\,du = \\left[\\frac{2}{5}u^{5/2} - \\frac{2}{3}u^{3/2}\\right]_1^4$$'
          },
          {
            label: 'Langkah 3 — Evaluasi via TDK II',
            detail: 'Di $u = 4$ ($\\sqrt{4}=2$): $\\frac{2}{5}(32) - \\frac{2}{3}(8) = \\frac{64}{5} - \\frac{16}{3} = \\frac{112}{15}$. Di $u = 1$: $\\frac{2}{5} - \\frac{2}{3} = -\\frac{4}{15}$. Selisihnya: $$\\frac{112}{15} - \\left(-\\frac{4}{15}\\right) = \\frac{116}{15}$$'
          }
        ],
        finalAnswer: '$$\\frac{116}{15}$$'
      },
      {
        title: 'Integral Tentu Fungsi Nilai Mutlak (Sepotong-Sepotong)',
        difficulty: 'Klasik UAS',
        problem: 'Hitunglah nilai eksak dari: $$\\int_{-2}^{3} |x^2 - 1|\\,dx$$',
        hint: 'Faktorkan $x^2 - 1 = (x-1)(x+1)$ untuk mencari titik pergantian tanda di dalam $[-2, 3]$, lalu pecah menjadi tiga subselang.',
        steps: [
          {
            label: 'Langkah 1 — Garis Bilangan Tanda pada $[-2, 3]$',
            detail: 'Akarnya adalah $x = -1$ dan $x = 1$. Pada $[-2, -1]$ dan $[1, 3]$, $x^2 - 1 \\ge 0$. Pada $[-1, 1]$, $x^2 - 1 \\le 0$, sehingga $|x^2 - 1| = 1 - x^2$.'
          },
          {
            label: 'Langkah 2 — Pecah dan Hitung Tiap Bagian',
            detail: '$$I_1 = \\int_{-2}^{-1}(x^2-1)\\,dx = \\left[\\frac{x^3}{3}-x\\right]_{-2}^{-1} = \\frac{2}{3} - \\left(-\\frac{2}{3}\\right) = \\frac{4}{3}$$ $$I_2 = \\int_{-1}^{1}(1-x^2)\\,dx = \\left[x - \\frac{x^3}{3}\\right]_{-1}^{1} = \\frac{2}{3} - \\left(-\\frac{2}{3}\\right) = \\frac{4}{3}$$ $$I_3 = \\int_{1}^{3}(x^2-1)\\,dx = \\left[\\frac{x^3}{3}-x\\right]_{1}^{3} = 6 - \\left(-\\frac{2}{3}\\right) = \\frac{20}{3}$$'
          },
          {
            label: 'Langkah 3 — Jumlahkan Ketiga Bagian',
            detail: '$$I = \\frac{4}{3} + \\frac{4}{3} + \\frac{20}{3} = \\frac{28}{3}$$'
          }
        ],
        finalAnswer: '$$\\frac{28}{3}$$'
      }
    ]
  },

  {
    id: 'ch-4-5',
    number: '4.5',
    chapter: 4,
    chapterTitle: 'Integral Tentu',
    title: 'Teorema Nilai Rata-Rata untuk Integral & Kesimetrian',
    examWeight: 'High Yield',
    intuition: 'Nilai rata-rata meratakan bukit-lembah suatu kurva menjadi persegi panjang datar berluas sama. Sementara itu, sifat fungsi genap/ganjil pada $[-a,a]$ dan keperiodikan adalah jurus tercepat di UAS—mampu menghancurkan integral rumit hanya dalam dua baris!',
    formulas: [
      {
        id: 'f-4-5-avg',
        title: 'Nilai Rata-Rata Fungsi pada $[a,b]$',
        latex: 'f_{\\text{avg}} = \\frac{1}{b-a}\\int_a^b f(x)\\,dx',
        note: 'Makna geometris: tinggi persegi panjang beralas $[a,b]$ yang memiliki luas bertanda sama persis dengan $f$.',
        tags: ['nilai rata-rata', 'teorema nilai rata-rata']
      },
      {
        id: 'f-4-5-mvt',
        title: 'Teorema Nilai Rata-Rata untuk Integral',
        latex: '\\exists\\, c \\in (a,b) \\text{ sehingga } f(c) = \\frac{1}{b-a}\\int_a^b f(x)\\,dx',
        note: 'Setara dengan $\\int_a^b f(x)\\,dx = f(c)(b-a)$. Mensyaratkan $f$ kontinu pada $[a,b]$.',
        tags: ['tnr integral', 'mvt']
      },
      {
        id: 'f-4-5-even',
        title: 'Kesimetrian Fungsi Genap ($f(-x) = f(x)$)',
        latex: '\\int_{-a}^{a} f(x)\\,dx = 2\\int_0^a f(x)\\,dx',
        note: 'Contoh: $x^{2k}, \\cos x, |x|, \\frac{1}{1+x^2}$. HANYA sah pada selang SIMETRIS $[-a, a]$!',
        tags: ['fungsi genap', 'kesimetrian']
      },
      {
        id: 'f-4-5-odd',
        title: 'Kesimetrian Fungsi Ganjil ($f(-x) = -f(x)$)',
        latex: '\\int_{-a}^{a} f(x)\\,dx = 0',
        note: 'Contoh: $x^{2k+1}, \\sin x, \\tan x, x^3\\cos x$. Aturan paritas: $(\\text{ganjil})(\\text{genap}) = \\text{ganjil}$, $(\\text{ganjil})(\\text{ganjil}) = \\text{genap}$.',
        tags: ['fungsi ganjil', 'kesimetrian']
      },
      {
        id: 'f-4-5-periodic',
        title: 'Sifat Pergeseran Fungsi Periodik ($f(x+p)=f(x)$)',
        latex: '\\int_{a+p}^{b+p} f(x)\\,dx = \\int_a^b f(x)\\,dx, \\qquad \\int_0^{np} f(x)\\,dx = n\\int_0^p f(x)\\,dx',
        note: 'Integral pada satu periode penuh $[c, c+p]$ selalu bernilai sama di mana pun titik awalnya.',
        tags: ['periodik', 'keperiodikan']
      }
    ],
    theorems: [
      {
        name: 'Teorema Nilai Rata-Rata untuk Integral',
        statement: 'Jika $f$ kontinu pada $[a,b]$, maka terdapat paling sedikit satu bilangan $c \\in (a,b)$ sedemikian sehingga $\\int_a^b f(x)\\,dx = f(c)(b-a)$.',
        conditions: 'Kekontinuan $f$ pada $[a,b]$ wajib dipenuhi; fungsi tangga yang diskontinu bisa melompati nilai rata-ratanya.',
        insight: 'Hubungan dengan TNR Turunan: terapkan TNR Turunan pada $G(x) = \\int_a^x f(t)\\,dt$ untuk langsung memperoleh $G\'(c) = \\frac{G(b)-G(a)}{b-a} \\implies f(c) = f_{\\text{avg}}$.'
      },
      {
        name: 'Teorema Kesimetrian',
        statement: 'Untuk fungsi $f$ terintegralkan pada $[-a, a]$: jika $f$ genap maka $\\int_{-a}^a f(x)\\,dx = 2\\int_0^a f(x)\\,dx$; jika $f$ ganjil maka $\\int_{-a}^a f(x)\\,dx = 0$.',
        conditions: 'Selang WAJIB berpusat di $0$, yakni $[-a, a]$, DAN $f$ harus terintegralkan (kontinu/terbatas) pada $[-a,a]$.',
        insight: 'Di ujian, begitu melihat batas $[-\\pi/2, \\pi/2]$ atau $[-3, 3]$ dengan integran seram, SELALU uji paritas genap/ganjil terlebih dahulu!'
      }
    ],
    traps: [
      {
        title: 'Memakai Sifat Ganjil pada Selang Tidak Simetris',
        mistake: 'Mengklaim $\\int_{-1}^2 x^3\\,dx = 0$ hanya karena $x^3$ fungsi ganjil.',
        fix: 'Pecah dulu: $\\int_{-1}^2 x^3\\,dx = \\int_{-1}^1 x^3\\,dx + \\int_1^2 x^3\\,dx = 0 + \\frac{15}{4} = \\frac{15}{4}$.'
      },
      {
        title: 'Salah Menilai Paritas Suatu Penjumlahan',
        mistake: 'Mengira $f(x) = x^3 + 1$ adalah fungsi ganjil sehingga integralnya di $[-2,2]$ bernilai $0$.',
        fix: 'Konstanta $1$ adalah fungsi GENAP! Pecah per suku: $\\int_{-2}^2 x^3\\,dx + \\int_{-2}^2 1\\,dx = 0 + 4 = 4$.'
      },
      {
        title: 'Memasukkan Akar $c$ yang Berada di Luar Selang $[a, b]$',
        mistake: 'Menulis kedua akar $c = -2$ dan $c = 8/3$ padahal selangnya $[1, 4]$.',
        fix: 'Selalu saring solusi $f(c) = f_{\\text{avg}}$ agar HANYA menyertakan $c$ yang terletak di dalam $(a, b)$.'
      }
    ],
    examples: [
      {
        title: 'Jurus Cepat UAS: Dekomposisi Kesimetrian',
        difficulty: 'Wajib UAS',
        problem: 'Hitunglah tanpa mencari antiturunan yang rumit: $$\\int_{-\\pi/2}^{\\pi/2} \\left(x^5\\cos x + \\frac{x^3}{1 + x^4} + 3\\cos x\\right)\\,dx$$',
        hint: 'Selang $[-\\pi/2, \\pi/2]$ simetris terhadap $0$. Uji $g(-x)$ untuk masing-masing dari ketiga sukunya secara terpisah.',
        steps: [
          {
            label: 'Langkah 1 — Cek Kekontinuan & Paritas Setiap Suku',
            detail: 'Ketiga suku kontinu pada $[-\\pi/2, \\pi/2]$ (karena $1 + x^4 \\ge 1 > 0$).<br>• $g_1(x) = x^5\\cos x$: $g_1(-x) = (-x)^5\\cos(-x) = -x^5\\cos x \\implies$ <strong>GANJIL</strong>.<br>• $g_2(x) = \\frac{x^3}{1+x^4}$: $g_2(-x) = -g_2(x) \\implies$ <strong>GANJIL</strong>.<br>• $g_3(x) = 3\\cos x$: $g_3(-x) = 3\\cos x \\implies$ <strong>GENAP</strong>.'
          },
          {
            label: 'Langkah 2 — Nol-kan Suku Ganjil & Gandakan Suku Genap',
            detail: '$$\\int_{-\\pi/2}^{\\pi/2} g_1\\,dx = 0, \\quad \\int_{-\\pi/2}^{\\pi/2} g_2\\,dx = 0, \\quad \\int_{-\\pi/2}^{\\pi/2} 3\\cos x\\,dx = 2\\int_0^{\\pi/2} 3\\cos x\\,dx$$'
          },
          {
            label: 'Langkah 3 — Hitung Sisa Integral Sederhana',
            detail: '$$6\\Big[\\sin x\\Big]_0^{\\pi/2} = 6(1 - 0) = 6$$'
          }
        ],
        finalAnswer: '$$6$$'
      },
      {
        title: 'Kombinasi TNR Integral & Keperiodikan',
        difficulty: 'Standar UAS',
        problem: '(a) Tentukan nilai rata-rata $f(x) = 3x^2 - 2x$ pada $[1, 4]$ serta nilai $c \\in (1, 4)$ yang dijamin oleh TNR untuk Integral.<br>(b) Gunakan sifat keperiodikan untuk menghitung $\\int_0^{6\\pi} |\\sin x|\\,dx$.',
        hint: 'Pada (a), selesaikan $3c^2 - 2c = f_{\\text{avg}}$ dan buang akar di luar $(1,4)$. Pada (b), perhatikan bahwa $|\\sin x|$ berperiode $\\pi$ (bukan $2\\pi$).',
        steps: [
          {
            label: 'Langkah 1 — Bagian (a): Hitung Nilai Rata-Rata',
            detail: '$$f_{\\text{avg}} = \\frac{1}{4-1}\\int_1^4 (3x^2 - 2x)\\,dx = \\frac{1}{3}\\Big[x^3 - x^2\\Big]_1^4 = \\frac{1}{3}[(64 - 16) - (1 - 1)] = 16$$'
          },
          {
            label: 'Langkah 2 — Bagian (a): Selesaikan $f(c) = 16$ pada $(1, 4)$',
            detail: '$$3c^2 - 2c - 16 = 0 \\implies (3c - 8)(c + 2) = 0 \\implies c = \\frac{8}{3} \\text{ atau } c = -2$$ Karena $-2 \\notin (1,4)$, satu-satunya nilai sah adalah $c = \\frac{8}{3}$.'
          },
          {
            label: 'Langkah 3 — Bagian (b): Keperiodikan $|\\sin x|$',
            detail: '$|\\sin(x + \\pi)| = |-\\sin x| = |\\sin x|$, sehingga periodenya $p = \\pi$, dan ada $6$ periode penuh pada $[0, 6\\pi]$: $$\\int_0^{6\\pi} |\\sin x|\\,dx = 6\\int_0^{\\pi} \\sin x\\,dx = 6\\Big[-\\cos x\\Big]_0^{\\pi} = 6(1 - (-1)) = 12$$'
          }
        ],
        finalAnswer: '(a) $f_{\\text{avg}} = 16$, $c = \\frac{8}{3}$; (b) $12$.'
      }
    ]
  },

  {
    id: 'ch-4-6',
    number: '4.6',
    chapter: 4,
    chapterTitle: 'Integral Tentu',
    title: 'Integrasi Numerik',
    examWeight: 'Guaranteed UAS',
    visualizer: 'riemann',
    intuition: 'Banyak fungsi nyata (seperti $e^{-x^2}$ atau $\\frac{\\sin x}{x}$) TIDAK punya antiturunan elementer, atau hanya diketahui lewat tabel data. Integrasi numerik menghampiri $\\int_a^b f(x)\\,dx$ memakai atap datar (Riemann), garis miring (Trapesium), atau busur parabola (Simpson)—dan batas galat memberi tahu berapa subselang $n$ yang menjamin ketelitian soal.',
    formulas: [
      {
        id: 'f-4-6-riemann',
        title: 'Aturan Riemann Kiri, Kanan & Titik Tengah',
        latex: 'L_n = h\\sum_{i=0}^{n-1} f(x_i), \\quad R_n = h\\sum_{i=1}^{n} f(x_i), \\quad M_n = h\\sum_{i=1}^{n} f\\!\\left(\\frac{x_{i-1}+x_i}{2}\\right)',
        note: 'Langkah seragam $h = \\frac{b-a}{n}$ dan $x_i = a + ih$. Galat Titik Tengah besarnya setengah dari galat Trapesium dengan tanda berlawanan!',
        tags: ['riemann', 'titik tengah', 'numerik']
      },
      {
        id: 'f-4-6-trap',
        title: 'Aturan Trapesium (Pola Bobot: 1, 2, 2, …, 2, 1)',
        latex: 'T_n = \\frac{h}{2}\\Big[f(x_0) + 2f(x_1) + 2f(x_2) + \\cdots + 2f(x_{n-1}) + f(x_n)\\Big]',
        note: 'Eksak untuk semua fungsi linear. Setiap titik dalam diberi bobot $2$, sedangkan titik ujung diberi bobot $1$.',
        tags: ['trapesium', 'integrasi numerik']
      },
      {
        id: 'f-4-6-trap-err',
        title: 'Batas Galat Aturan Trapesium',
        latex: '|E_T| \\le \\frac{(b-a)^3}{12n^2}\\max_{a \\le x \\le b}|f\'\'(x)|',
        note: 'Galat mengecil orde $O(1/n^2)$: menggandakan $n$ memotong galat menjadi seperempatnya.',
        tags: ['batas galat', 'trapesium']
      },
      {
        id: 'f-4-6-simpson',
        title: 'Aturan Parabolik / Simpson (Pola Bobot: 1, 4, 2, 4, …, 4, 1)',
        latex: 'S_n = \\frac{h}{3}\\Big[f(x_0) + 4f(x_1) + 2f(x_2) + 4f(x_3) + \\cdots + 4f(x_{n-1}) + f(x_n)\\Big]',
        note: 'WAJIB $n$ GENAP! Eksak untuk semua polinomial hingga derajat $3$ (kubik!).',
        tags: ['simpson', 'aturan parabolik', 'integrasi numerik']
      },
      {
        id: 'f-4-6-simpson-err',
        title: 'Batas Galat Aturan Simpson',
        latex: '|E_S| \\le \\frac{(b-a)^5}{180n^4}\\max_{a \\le x \\le b}|f^{(4)}(x)|',
        note: 'Galat mengecil orde $O(1/n^4)$: menggandakan $n$ memangkas galat hingga $16\\times$ lebih kecil!',
        tags: ['batas galat', 'simpson']
      }
    ],
    theorems: [
      {
        name: 'Teorema Galat Integrasi Numerik (Purcell Sub-Bab 4.6)',
        statement: 'Jika $f\'\'$ kontinu pada $[a,b]$, ada $c \\in (a,b)$ sehingga $E_T = -\\frac{(b-a)^3}{12n^2}f\'\'(c)$. Jika $f^{(4)}$ kontinu pada $[a,b]$ dan $n$ genap, ada $c \\in (a,b)$ sehingga $E_S = -\\frac{(b-a)^5}{180n^4}f^{(4)}(c)$.',
        conditions: 'Aturan Simpson mensyaratkan secara ketat bahwa $n$ adalah bilangan bulat positif GENAP ($n = 2, 4, 6, \\dots$).',
        insight: 'Perhatikan tanda minus pada $E_T$: saat $f\'\' > 0$ (cekung ke atas), trapesium berada di ATAS kurva sehingga $T_n$ menaksir terlalu tinggi ($E_T < 0$).'
      }
    ],
    traps: [
      {
        title: 'Memilih $n$ Ganjil pada Soal Batas Galat Simpson',
        mistake: 'Memperoleh $n \\ge 14.37$ lalu menjawab $n = 15$ untuk Aturan Simpson.',
        fix: 'Aturan Simpson memasangkan subselang menjadi parabola sehingga $n$ WAJIB genap! Bulatkan $14.37$ ke bilangan genap berikutnya: $n = 16$.'
      },
      {
        title: 'Salah Pola Koefisien Simpson atau Salah Pembagi $h/3$',
        mistake: 'Menulis pola $1, 4, 4, 2, 4, 1$ atau membagi dengan $2$ alih-alih $3$ pada $\\frac{h}{3}$.',
        fix: 'Titik dalam berindeks ganjil ($x_1, x_3, \\dots$) SELALU berbobot $4$; berindeks genap ($x_2, x_4, \\dots$) berbobot $2$; titik ujung $x_0, x_n$ berbobot $1$.'
      },
      {
        title: 'Lupa Nilai Mutlak Saat Memaksimumkan $|f\'\'(x)|$ atau $|f^{(4)}(x)|$',
        mistake: 'Mengambil $\\max f\'\'(x) = -2$ saat $f\'\'(x) \\in [-6, -2]$ pada $[a,b]$.',
        fix: 'Batas galat menggunakan MAGNITUDO maksimum $\\max|f^{(k)}(x)|$, yakni $|-6| = 6$, tidak pernah negatif!'
      }
    ],
    examples: [
      {
        title: 'Aproksimasi Trapesium vs. Simpson ($n = 4$)',
        difficulty: 'Wajib UAS',
        problem: 'Hampiri $\\int_1^3 \\frac{1}{x}\\,dx$ dengan $n = 4$ subselang menggunakan (a) Aturan Trapesium $T_4$ dan (b) Aturan Simpson $S_4$. Bandingkan keduanya dengan nilai eksak $\\ln 3 \\approx 1.0986$.',
        hint: 'Hitung $h = \\frac{3-1}{4} = 0.5$ dan pertahankan pecahan eksak untuk $f(1), f(1.5), f(2), f(2.5), f(3)$ agar bebas galat pembulatan.',
        steps: [
          {
            label: 'Langkah 1 — Tabel Titik Partisi ($h = 0.5$)',
            detail: '$x_0 = 1 \\Rightarrow 1$; $\\;x_1 = 1.5 \\Rightarrow \\frac{2}{3}$; $\\;x_2 = 2 \\Rightarrow \\frac{1}{2}$; $\\;x_3 = 2.5 \\Rightarrow \\frac{2}{5}$; $\\;x_4 = 3 \\Rightarrow \\frac{1}{3}$.'
          },
          {
            label: 'Langkah 2 — Terapkan Aturan Trapesium ($1, 2, 2, 2, 1$)',
            detail: '$$T_4 = \\frac{0.5}{2}\\left[1 + 2\\left(\\frac{2}{3}\\right) + 2\\left(\\frac{1}{2}\\right) + 2\\left(\\frac{2}{5}\\right) + \\frac{1}{3}\\right] = \\frac{1}{4}\\left(2 + \\frac{5}{3} + \\frac{4}{5}\\right) = \\frac{67}{60} \\approx 1.1167$$'
          },
          {
            label: 'Langkah 3 — Terapkan Aturan Simpson ($1, 4, 2, 4, 1$)',
            detail: '$$S_4 = \\frac{0.5}{3}\\left[1 + 4\\left(\\frac{2}{3}\\right) + 2\\left(\\frac{1}{2}\\right) + 4\\left(\\frac{2}{5}\\right) + \\frac{1}{3}\\right] = \\frac{1}{6}\\left(2 + 3 + \\frac{8}{5}\\right) = \\frac{11}{10} = 1.1000$$ Terlihat $S_4$ lebih dari $12\\times$ lebih akurat mendekati $\\ln 3 \\approx 1.0986$ dibanding $T_4$!'
          }
        ],
        finalAnswer: '(a) $T_4 = \\frac{67}{60} \\approx 1.1167$; (b) $S_4 = \\frac{11}{10} = 1.1000$.'
      },
      {
        title: 'Menentukan Subselang Minimum $n$ agar Galat $\\le 10^{-4}$',
        difficulty: 'Wajib UAS',
        problem: 'Tentukan bilangan bulat $n$ terkecil yang sah untuk menghampiri $\\int_1^3 \\frac{1}{x}\\,dx$ dengan galat mutlak maksimum $10^{-4}$ menggunakan (a) Aturan Trapesium dan (b) Aturan Simpson.',
        hint: 'Turunkan $f(x) = x^{-1}$ sampai orde ke-4, cari maksimum $|f\'\'(x)|$ dan $|f^{(4)}(x)|$ pada $[1,3]$ (keduanya maksimum di $x=1$), selesaikan untuk $n$, dan pastikan $n$ GENAP untuk Simpson!',
        steps: [
          {
            label: 'Langkah 1 — Hitung Turunan Tinggi & Batasnya pada $[1, 3]$',
            detail: '$f(x)=x^{-1}$, $f\'(x)=-x^{-2}$, $f\'\'(x)=2x^{-3}$, $f\'\'\'(x)=-6x^{-4}$, $f^{(4)}(x)=24x^{-5}$. Pada $[1,3]$, baik $|f\'\'(x)|$ maupun $|f^{(4)}(x)|$ monoton turun sehingga maksimumnya di $x = 1$: $$K_2 = 2, \\qquad K_4 = 24$$'
          },
          {
            label: 'Langkah 2 — Cari $n$ Minimum untuk Trapesium',
            detail: '$$|E_T| \\le \\frac{(3-1)^3 \\cdot 2}{12n^2} = \\frac{4}{3n^2} \\le 10^{-4} \\implies n^2 \\ge \\frac{40000}{3} \\approx 13333.33 \\implies n \\ge 115.47$$ Bulatkan ke atas: $n = 116$.'
          },
          {
            label: 'Langkah 3 — Cari $n$ Minimum untuk Simpson (Wajib Genap!)',
            detail: '$$|E_S| \\le \\frac{(3-1)^5 \\cdot 24}{180n^4} = \\frac{64}{15n^4} \\le 10^{-4} \\implies n^4 \\ge \\frac{640000}{15} \\approx 42666.67 \\implies n \\ge 14.37$$ Karena $n$ wajib GENAP untuk Aturan Simpson, $15$ tidak sah; nilai terkecil yang sah adalah $n = 16$.'
          }
        ],
        finalAnswer: '(a) Trapesium: $n = 116$; (b) Simpson: $n = 16$.'
      }
    ]
  }
];
