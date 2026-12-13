// Bab 6.1 – 6.6: Fungsi Transenden & PDB Linear Orde Satu (Bahasa Indonesia)
// Varberg, Purcell, Rigdon — Kalkulus, Edisi ke-9 (MA1101)

export const DATA_CH6_ID = [
  {
    id: 'ch-6-1',
    number: '6.1',
    chapter: 6,
    chapterTitle: 'Fungsi Transenden & PDB Linear',
    title: 'Fungsi Logaritma Alami',
    examWeight: 'Guaranteed UAS',
    intuition: 'Aturan Pangkat $\\int x^r\\,dx$ memiliki satu lubang besar pada $r = -1$. Purcell menambal lubang itu dengan MENDEFINISIKAN $\\ln x$ sebagai luas terakumulasi di bawah $y = 1/t$ dari $1$ sampai $x$! Dari satu definisi integral ini, seluruh hukum logaritma, turunan, dan integral $\\int \\frac{du}{u}$ muncul secara otomatis.',
    formulas: [
      {
        id: 'f-6-1-def',
        title: 'Definisi Integral Logaritma Alami',
        latex: '\\ln x = \\int_1^x \\frac{1}{t}\\,dt \\qquad (x > 0)',
        note: 'Konsekuensi langsung: $\\ln 1 = 0$, $\\ln x > 0$ untuk $x > 1$, $\\ln x < 0$ untuk $0 < x < 1$, dan $\\frac{d}{dx}(\\ln x) = \\frac{1}{x}$ menurut TDK I.',
        tags: ['logaritma alami', 'ln', 'definisi', 'tdk1']
      },
      {
        id: 'f-6-1-props',
        title: 'Sifat Aljabar Logaritma ($a, b > 0$)',
        latex: '\\ln(ab) = \\ln a + \\ln b, \\quad \\ln\\!\\left(\\frac{a}{b}\\right) = \\ln a - \\ln b, \\quad \\ln(a^r) = r\\ln a',
        note: 'Pakai sifat ini SEBELUM menurunkan untuk mengubah perkalian, pembagian, dan akar yang rumit menjadi penjumlahan ringan!',
        tags: ['sifat logaritma', 'hukum log']
      },
      {
        id: 'f-6-1-deriv',
        title: 'Turunan $\\ln|u|$ (Aturan Rantai)',
        latex: '\\frac{d}{dx}\\big(\\ln|u|\\big) = \\frac{u\'}{u} \\qquad (u \\neq 0)',
        note: 'Berlaku sama baiknya untuk $\\ln u$ ($u > 0$) maupun $\\ln|u|$ ($u \\neq 0$).',
        tags: ['turunan', 'ln', 'aturan rantai']
      },
      {
        id: 'f-6-1-int',
        title: 'Rumus Integrasi Logaritmik',
        latex: '\\int \\frac{1}{u}\\,du = \\ln|u| + C, \\qquad \\int \\frac{g\'(x)}{g(x)}\\,dx = \\ln|g(x)| + C',
        note: 'JANGAN PERNAH membuang tanda nilai mutlak $|u|$ pada integral tak tentu kecuali $u > 0$ terjamin di seluruh domain!',
        tags: ['integrasi', 'ln|u|', 'du/u']
      },
      {
        id: 'f-6-1-logdiff',
        title: 'Resep Diferensiasi Logaritmik',
        latex: 'y = \\frac{A^p B^q}{C^r} \\implies \\frac{y\'}{y} = p\\frac{A\'}{A} + q\\frac{B\'}{B} - r\\frac{C\'}{C}',
        note: 'Ambil $\\ln$ kedua ruas, pecah dengan sifat logaritma, turunkan secara implisit, lalu kalikan kembali dengan $y$ mula-mula.',
        tags: ['diferensiasi logaritmik', 'logarithmic differentiation']
      }
    ],
    theorems: [
      {
        name: 'Bentuk Grafik & Daerah Hasil $\\ln x$',
        statement: '$f(x) = \\ln x$ memiliki daerah asal $(0, \\infty)$, daerah hasil $(-\\infty, \\infty)$, monoton naik murni ($f\'(x) = 1/x > 0$), dan selalu cekung ke bawah ($f\'\'(x) = -1/x^2 < 0$).',
        conditions: 'Asimtot tegak di $x = 0^+$ ($\\lim_{x\\to 0^+} \\ln x = -\\infty$) dan $\\lim_{x\\to\\infty} \\ln x = +\\infty$.',
        insight: 'Karena $\\ln x$ kontinu dan naik murni dengan daerah hasil $\\mathbb{R}$, terdapat TEPAT SATU bilangan $e \\approx 2.71828$ sehingga $\\ln e = 1$.'
      }
    ],
    traps: [
      {
        title: 'Menghilangkan Tanda Mutlak pada $\\int \\frac{1}{u}\\,du = \\ln|u| + C$',
        mistake: 'Menulis $\\int_{-3}^{-1} \\frac{1}{x}\\,dx = [\\ln x]_{-3}^{-1}$ (tak terdefinisi untuk $x$ negatif!).',
        fix: 'Dengan nilai mutlak: $[\\ln|x|]_{-3}^{-1} = \\ln 1 - \\ln 3 = -\\ln 3$, sepenuhnya sah karena $0 \\notin [-3,-1]$.'
      },
      {
        title: 'Mengarang Identitas Logaritma untuk Penjumlahan',
        mistake: 'Mengklaim $\\ln(a + b) = \\ln a + \\ln b$ atau $\\frac{\\ln a}{\\ln b} = \\ln(a - b)$.',
        fix: 'Logaritma HANYA memecah perkalian ($\\ln(ab)$) dan pembagian ($\\ln(a/b)$), TIDAK PERNAH penjumlahan di dalam argumen!'
      },
      {
        title: 'Lupa Mengalikan Kembali dengan $y$ pada Diferensiasi Logaritmik',
        mistake: 'Berhenti pada $\\frac{y\'}{y} = \\frac{6x}{x^2+1} + \\cdots$ dan menjadikannya jawaban $y\'$.',
        fix: 'Selalu akhiri dengan mengalikan seluruh ruas kanan oleh fungsi asal $y(x)$!'
      }
    ],
    examples: [
      {
        title: 'Diferensiasi Logaritmik pada Perkalian-Pembagian Kompleks',
        difficulty: 'Wajib UAS',
        problem: 'Gunakan diferensiasi logaritmik untuk menentukan $\\frac{dy}{dx}$ bagi $x > \\frac{1}{2}$: $$y = \\frac{(x^2 + 1)^3\\sqrt{2x - 1}}{(3x + 4)^5}$$',
        hint: 'Ambil $\\ln$ kedua ruas, pecah menjadi tiga suku sederhana memakai sifat logaritma, turunkan suku demi suku untuk mendapat $y\'/y$, lalu kalikan dengan $y$.',
        steps: [
          {
            label: 'Langkah 1 — Ambil $\\ln$ & Pecah Memakai Hukum Logaritma',
            detail: 'Karena $x > \\frac{1}{2}$, semua faktor bernilai positif: $$\\ln y = 3\\ln(x^2 + 1) + \\frac{1}{2}\\ln(2x - 1) - 5\\ln(3x + 4)$$'
          },
          {
            label: 'Langkah 2 — Turunkan Implisit terhadap $x$',
            detail: '$$\\frac{y\'}{y} = 3\\cdot\\frac{2x}{x^2 + 1} + \\frac{1}{2}\\cdot\\frac{2}{2x - 1} - 5\\cdot\\frac{3}{3x + 4} = \\frac{6x}{x^2 + 1} + \\frac{1}{2x - 1} - \\frac{15}{3x + 4}$$'
          },
          {
            label: 'Langkah 3 — Kalikan Kedua Ruas dengan $y$ Semula',
            detail: '$$\\frac{dy}{dx} = \\frac{(x^2 + 1)^3\\sqrt{2x - 1}}{(3x + 4)^5}\\left(\\frac{6x}{x^2 + 1} + \\frac{1}{2x - 1} - \\frac{15}{3x + 4}\\right)$$'
          }
        ],
        finalAnswer: '$$y\' = \\frac{(x^2 + 1)^3\\sqrt{2x - 1}}{(3x + 4)^5}\\left(\\frac{6x}{x^2 + 1} + \\frac{1}{2x - 1} - \\frac{15}{3x + 4}\\right)$$'
      },
      {
        title: 'Integrasi Logaritmik: Pembagian Polinomial & Substitusi-$u$',
        difficulty: 'Standar UAS',
        problem: 'Hitunglah kedua integral berikut: (a) $\\displaystyle\\int \\frac{2x^2 + 3x + 5}{x + 1}\\,dx$ dan (b) $\\displaystyle\\int_e^{e^2} \\frac{1}{x\\ln x}\\,dx$.',
        hint: 'Pada (a), derajat pembilang $\\ge$ derajat penyebut, jadi lakukan pembagian panjang polinomial DULU! Pada (b), misalkan $u = \\ln x$.',
        steps: [
          {
            label: 'Langkah 1 — Bagian (a): Pembagian Panjang Dulu',
            detail: 'Membagi $2x^2 + 3x + 5$ oleh $x + 1$ memberi hasil bagi $2x + 1$ dan sisa $4$: $$\\frac{2x^2 + 3x + 5}{x + 1} = 2x + 1 + \\frac{4}{x + 1}$$ Integralkan suku demi suku: $$\\int \\left(2x + 1 + \\frac{4}{x+1}\\right)\\,dx = x^2 + x + 4\\ln|x + 1| + C$$'
          },
          {
            label: 'Langkah 2 — Bagian (b): Substitusi $u = \\ln x$ & Ubah Batas',
            detail: 'Misal $u = \\ln x \\implies du = \\frac{1}{x}\\,dx$. Batas: $x = e \\Rightarrow u = 1$; $x = e^2 \\Rightarrow u = 2$. $$\\int_e^{e^2} \\frac{1}{x\\ln x}\\,dx = \\int_1^2 \\frac{du}{u} = \\Big[\\ln|u|\\Big]_1^2 = \\ln 2 - \\ln 1 = \\ln 2$$'
          }
        ],
        finalAnswer: '(a) $x^2 + x + 4\\ln|x + 1| + C$; (b) $\\ln 2$.'
      }
    ]
  },

  {
    id: 'ch-6-2',
    number: '6.2',
    chapter: 6,
    chapterTitle: 'Fungsi Transenden & PDB Linear',
    title: 'Fungsi Invers dan Turunannya',
    examWeight: 'Guaranteed UAS',
    intuition: 'Mencerminkan grafik terhadap garis $y = x$ menukar koordinat $(a, b)$ menjadi $(b, a)$ sekaligus membalik gradien $\\Delta y/\\Delta x$ menjadi $\\Delta x/\\Delta y$! Itulah sebabnya kemiringan $f^{-1}$ di $b$ cukup berupa KEBALIKAN dari kemiringan $f$ di $a$—Anda TIDAK PERLU mencari rumus eksplisit $f^{-1}(x)$!',
    formulas: [
      {
        id: 'f-6-2-cancel',
        title: 'Identitas Saling Meniadakan Invers',
        latex: 'f^{-1}(f(x)) = x \\;\\; (x \\in \\text{Dom } f), \\qquad f(f^{-1}(y)) = y \\;\\; (y \\in \\text{Ran } f)',
        note: 'Domain $f^{-1} =$ Range $f$, dan Range $f^{-1} =$ Domain $f$. Grafiknya merupakan pencerminan terhadap garis $y = x$.',
        tags: ['fungsi invers', 'pencerminan']
      },
      {
        id: 'f-6-2-mono',
        title: 'Uji Kemonotonan Murni untuk Keberadaan Invers',
        latex: 'f\'(x) > 0 \\;\\; (\\forall x \\in I) \\quad \\text{atau} \\quad f\'(x) < 0 \\;\\; (\\forall x \\in I) \\implies f \\text{ satu-satu dan punya invers pada } I',
        note: 'Cara tercepat di UAS untuk membuktikan $f^{-1}$ ada tanpa perlu membalik fungsi pangkat lima atau fungsi integral!',
        tags: ['kemonotonan', 'satu-satu', 'punya invers']
      },
      {
        id: 'f-6-2-deriv',
        title: 'Teorema Turunan Fungsi Invers',
        latex: '(f^{-1})\'(b) = \\frac{1}{f\'(a)} \\qquad \\text{dengan } f(a) = b \\iff a = f^{-1}(b)',
        note: 'JANGAN cari rumus $f^{-1}(x)$! Cukup tebak/inspeksi nilai sederhana $a$ yang memenuhi $f(a) = b$ (coba $a = 0, \\pm 1, \\pm 2, \\pi/2$, atau batas bawah integral!), lalu hitung $1/f\'(a)$.',
        tags: ['turunan invers', 'wajib uas', 'inverse derivative']
      }
    ],
    theorems: [
      {
        name: 'Teorema Fungsi Invers (Purcell Teorema B)',
        statement: 'Andaikan $f$ terdiferensialkan dan monoton murni pada selang $I$. Jika $f\'(a) \\neq 0$ pada suatu $a \\in I$, maka $f^{-1}$ terdiferensialkan di $b = f(a)$ dengan $(f^{-1})\'(b) = \\frac{1}{f\'(a)}$.',
        conditions: 'Wajib $f\'(a) \\neq 0$! Jika $f\'(a) = 0$ (garis singgung mendatar pada $f$), maka $f^{-1}$ memiliki garis singgung vertikal di $b = f(a)$ dan TIDAK terdiferensialkan di sana (mis. $y = x^3$ di $x=0$).',
        insight: 'Dosen pembuat UAS MA1101 SANGAT suka menggabungkan Bab 4.3 (TDK I) dengan Bab 6.2: misalnya $f(x) = \\int_2^x \\sqrt{t^3+1}\\,dt$ lalu menanyakan $(f^{-1})\'(0)$. Langsung terlihat $f(2) = 0 \\implies a = 2$!'
      }
    ],
    traps: [
      {
        title: 'Memasukkan $b$ ke $f\'$ Alih-Alih $a = f^{-1}(b)$',
        mistake: 'Menghitung $(f^{-1})\'(8) = \\frac{1}{f\'(8)}$ tanpa menyelesaikan $f(a) = 8$ terlebih dulu.',
        fix: 'SELALU tulis dua baris terpisah: Baris 1: "Cari $a$ sehingga $f(a) = b$." Baris 2: "$(f^{-1})\'(b) = 1/f\'(a)$."'
      },
      {
        title: 'Tertukar Fungsi Invers $f^{-1}(x)$ dengan Kebalikan $[f(x)]^{-1} = \\frac{1}{f(x)}$',
        mistake: 'Menurunkan $\\frac{1}{f(x)}$ dengan Aturan Hasil Bagi saat ditanya $(f^{-1})\'(b)$.',
        fix: '$f^{-1}$ melambangkan fungsi invers ($f^{-1}(f(x))=x$), BUKAN kebalikan perkalian $1/f(x)$.'
      },
      {
        title: 'Lupa Membuktikan Keberadaan Invers Saat Diminta Soal',
        mistake: 'Langsung menghitung $(f^{-1})\'(b)$ ketika bagian (a) meminta "Tunjukkan bahwa $f$ memiliki invers."',
        fix: 'Hitung $f\'(x)$ dan tunjukkan secara eksplisit $f\'(x) > 0$ (atau $f\'(x) < 0$) pada domain, lalu simpulkan $f$ monoton murni $\\implies$ satu-satu $\\implies$ $f^{-1}$ ada.'
      }
    ],
    examples: [
      {
        title: 'Membuktikan Punya Invers & Menghitung $(f^{-1})\'(b)$ Tanpa Membalik',
        difficulty: 'Wajib UAS',
        problem: 'Diberikan $f(x) = x^3 + 2x + 5$. (a) Buktikan bahwa $f$ mempunyai fungsi invers $f^{-1}$ pada $\\mathbb{R}$. (b) Hitung $(f^{-1})\'(8)$ tanpa mencari rumus eksplisit $f^{-1}(x)$.',
        hint: 'Tunjukkan $f\'(x) > 0$ di mana-mana untuk (a). Untuk (b), selesaikan $a^3 + 2a + 5 = 8$ dengan menguji bilangan bulat kecil, lalu hitung $1/f\'(a)$.',
        steps: [
          {
            label: 'Langkah 1 — Bagian (a): Bukti Kemonotonan Murni',
            detail: '$$f\'(x) = 3x^2 + 2 \\ge 2 > 0 \\quad \\forall x \\in \\mathbb{R}$$ Karena $f\'(x) > 0$ di seluruh $\\mathbb{R}$, $f$ naik murni sehingga bersifat satu-satu; maka $f^{-1}$ ada.'
          },
          {
            label: 'Langkah 2 — Bagian (b): Cari $a$ yang Memenuhi $f(a) = 8$',
            detail: 'Selesaikan $a^3 + 2a + 5 = 8 \\iff a^3 + 2a - 3 = 0$. Uji $a = 1$: $1^3 + 2(1) - 3 = 0$ ✓. Karena $f$ satu-satu, $a = 1$ adalah solusi TUNGGAL ($f^{-1}(8) = 1$).'
          },
          {
            label: 'Langkah 3 — Terapkan Teorema Turunan Fungsi Invers',
            detail: 'Hitung $f\'(1) = 3(1)^2 + 2 = 5 \\neq 0$. Maka: $$(f^{-1})\'(8) = \\frac{1}{f\'(1)} = \\frac{1}{5}$$'
          }
        ],
        finalAnswer: '(a) $f\'(x) = 3x^2 + 2 > 0 \\implies$ naik murni $\\implies$ punya invers; (b) $(f^{-1})\'(8) = \\frac{1}{5}$.'
      },
      {
        title: 'Soal Khas MA1101: Kombinasi TDK I + Turunan Fungsi Invers',
        difficulty: 'UAS Lanjutan',
        problem: 'Misalkan $f(x) = \\int_2^x \\sqrt{t^3 + 1}\\,dt$ untuk $x \\ge 0$. Buktikan bahwa $f$ memiliki invers pada $[0, \\infty)$ dan hitung $(f^{-1})\'(0)$.',
        hint: 'Gunakan TDK I untuk mendapatkan $f\'(x)$. Nilai $x$ berapa yang otomatis membuat integral dari $2$ sampai $x$ sama dengan $0$?',
        steps: [
          {
            label: 'Langkah 1 — Buktikan Punya Invers via TDK I',
            detail: 'Menurut TDK I, $f\'(x) = \\sqrt{x^3 + 1}$. Untuk semua $x \\ge 0$, $x^3 + 1 \\ge 1 \\implies f\'(x) \\ge 1 > 0$. Maka $f$ naik murni pada $[0, \\infty)$ sehingga memiliki invers $f^{-1}$.'
          },
          {
            label: 'Langkah 2 — Kenali $a$ yang Memenuhi $f(a) = 0$',
            detail: 'Dengan sifat selang lebar nol, $f(2) = \\int_2^2 \\sqrt{t^3 + 1}\\,dt = 0$, sehingga $a = 2$ (tunggal karena monoton murni).'
          },
          {
            label: 'Langkah 3 — Hitung $(f^{-1})\'(0) = 1/f\'(2)$',
            detail: '$$f\'(2) = \\sqrt{2^3 + 1} = \\sqrt{9} = 3 \\implies (f^{-1})\'(0) = \\frac{1}{f\'(2)} = \\frac{1}{3}$$'
          }
        ],
        finalAnswer: '$$(f^{-1})\'(0) = \\frac{1}{3}$$'
      }
    ]
  },

  {
    id: 'ch-6-3',
    number: '6.3',
    chapter: 6,
    chapterTitle: 'Fungsi Transenden & PDB Linear',
    title: 'Fungsi Eksponen Alami',
    examWeight: 'Core Foundation',
    intuition: 'Didefinisikan sebagai invers dari $\\ln x$, fungsi $e^x$ adalah satu-satunya keluarga fungsi yang kemiringannya di setiap titik sama persis dengan nilainya sendiri! Karena $e^u > 0$ selalu, ia tidak pernah menghasilkan pembuat nol atau perubahan tanda saat menganalisis titik kritis.',
    formulas: [
      {
        id: 'f-6-3-def',
        title: 'Definisi Invers & Hukum Saling Meniadakan',
        latex: 'y = e^x \\iff x = \\ln y; \\qquad \\ln(e^x) = x \\; (\\forall x \\in \\mathbb{R}), \\quad e^{\\ln y} = y \\; (y > 0)',
        note: 'Domain $e^x$: $(-\\infty, \\infty)$; Range: $(0, \\infty)$. Selalu naik murni dan cekung ke atas di seluruh $\\mathbb{R}$.',
        tags: ['eksponen alami', 'exp', 'invers']
      },
      {
        id: 'f-6-3-deriv',
        title: 'Turunan $e^u$ (Aturan Rantai)',
        latex: '\\frac{d}{dx}(e^x) = e^x, \\qquad \\frac{d}{dx}(e^u) = e^u \\cdot \\frac{du}{dx}',
        note: 'Salin eksponensialnya persis seperti semula, lalu kalikan dengan turunan pangkatnya!',
        tags: ['turunan', 'e^u']
      },
      {
        id: 'f-6-3-int',
        title: 'Integral $e^u$',
        latex: '\\int e^x\\,dx = e^x + C, \\qquad \\int e^u\\,du = e^u + C',
        note: 'Untuk pangkat linear $ax + b$: $\\int e^{ax+b}\\,dx = \\frac{1}{a}e^{ax+b} + C$.',
        tags: ['integral', 'e^u']
      },
      {
        id: 'f-6-3-limits',
        title: 'Perilaku Asimtotik & Hukum Eksponen',
        latex: '\\lim_{x\\to -\\infty} e^x = 0, \\quad \\lim_{x\\to \\infty} e^x = \\infty, \\quad e^{a+b} = e^a e^b, \\quad e^{a-b} = \\frac{e^a}{e^b}',
        note: 'Pertumbuhan eksponensial akhirnya melampaui semua polinomial $x^n$ saat $x \\to \\infty$.',
        tags: ['limit', 'hukum eksponen']
      }
    ],
    theorems: [
      {
        name: 'Bukti $\\frac{d}{dx}(e^x) = e^x$ via Teorema Fungsi Invers',
        statement: 'Karena $f(x) = \\ln x$ memiliki $f\'(y) = 1/y$ dan $y = e^x \\iff x = \\ln y$, Teorema Turunan Fungsi Invers memberi $\\frac{d}{dx}(e^x) = \\frac{1}{f\'(e^x)} = \\frac{1}{1/e^x} = e^x$.',
        conditions: 'Berlaku untuk seluruh $x \\in \\mathbb{R}$.',
        insight: 'Selalu faktorkan $e^{g(x)}$ ke LUAR saat mencari titik kritis atau titik belok dari $P(x)e^{g(x)}$—karena $e^{g(x)} > 0$ tidak pernah nol, Anda cukup menyelesaikan $P_{\\text{baru}}(x) = 0$!'
      }
    ],
    traps: [
      {
        title: 'Memakai Aturan Pangkat pada $e^x$',
        mistake: 'Menulis $\\frac{d}{dx}(e^x) = x e^{x-1}$ atau $\\int e^x\\,dx = \\frac{e^{x+1}}{x+1} + C$.',
        fix: 'Basis $e$ adalah KONSTANTA dan peubah $x$ ada di PANGKAT—jangan pernah gunakan Aturan Pangkat!'
      },
      {
        title: 'Mengira $e^0 = 0$ Saat Mengevaluasi Integral Tentu',
        mistake: 'Menghilangkan batas bawah pada $\\Big[e^x\\Big]_0^2$ lalu menulis $e^2$ alih-alih $e^2 - 1$.',
        fix: '$e^0 = 1$, BUKAN $0$! Selalu substitusikan batas bawah $0$ secara eksplisit bila ada eksponensial atau kosinus.'
      },
      {
        title: 'Lupa Faktor Aturan Rantai pada $\\frac{d}{dx}(e^{u(x)})$',
        mistake: 'Menulis $\\frac{d}{dx}(e^{-x^2/2}) = e^{-x^2/2}$ tanpa mengalikan $-x$.',
        fix: 'Biasakan menulis $\\frac{d}{dx}(e^{\\Box}) = e^{\\Box}\\cdot (\\Box)\'$ setiap saat.'
      }
    ],
    examples: [
      {
        title: 'Ekstrem Lokal & Titik Belok Fungsi Bertipe Gaussian',
        difficulty: 'Standar UAS',
        problem: 'Tentukan semua nilai ekstrem lokal dan titik belok dari $f(x) = x\\,e^{-x^2/2}$.',
        hint: 'Gunakan Aturan Perkalian + Aturan Rantai untuk $f\'$ dan $f\'\'$, lalu langsung faktorkan keluar $e^{-x^2/2} > 0$ di setiap langkah.',
        steps: [
          {
            label: 'Langkah 1 — Hitung $f\'(x)$ & Cari Titik Kritis',
            detail: '$$f\'(x) = 1\\cdot e^{-x^2/2} + x\\cdot(-x)e^{-x^2/2} = (1 - x^2)e^{-x^2/2}$$ Karena $e^{-x^2/2} > 0$, $f\'(x) = 0 \\iff x = \\pm 1$. Uji tanda: $f\' < 0$ pada $(-\\infty,-1)$, $f\' > 0$ pada $(-1,1)$, $f\' < 0$ pada $(1,\\infty)$.<br>• Minimum lokal: $f(-1) = -e^{-1/2}$.<br>• Maksimum lokal: $f(1) = e^{-1/2}$.'
          },
          {
            label: 'Langkah 2 — Hitung $f\'\'(x)$ & Cari Titik Belok',
            detail: '$$f\'\'(x) = (-2x)e^{-x^2/2} + (1 - x^2)(-x)e^{-x^2/2} = (x^3 - 3x)e^{-x^2/2} = x(x^2 - 3)e^{-x^2/2}$$ Pembuat nol $f\'\'(x) = 0$ adalah $x = 0, \\; \\pm\\sqrt{3}$; ketiganya akar sederhana sehingga kecekungan berubah tanda di tiap titik tersebut.'
          }
        ],
        finalAnswer: 'Min lokal $(-1, -e^{-1/2})$, maks lokal $(1, e^{-1/2})$; titik belok di $x = 0, \\; \\pm\\sqrt{3}$.'
      },
      {
        title: 'Integral Tentu dengan Substitusi $e^u$',
        difficulty: 'Klasik UAS',
        problem: 'Hitunglah: (a) $\\displaystyle\\int_0^{\\ln 2} \\frac{e^x}{1 + e^x}\\,dx$ dan (b) $\\displaystyle\\int_1^4 \\frac{e^{\\sqrt{x}}}{\\sqrt{x}}\\,dx$.',
        hint: 'Pada (a), pembilang tepat merupakan turunan penyebut! Pada (b), misalkan $u = \\sqrt{x}$ dan jaga faktor $2$ dalam $du$.',
        steps: [
          {
            label: 'Langkah 1 — Bagian (a): $u = 1 + e^x$ dengan Batas Baru',
            detail: 'Misal $u = 1 + e^x, \\; du = e^x\\,dx$. Batas: $x = 0 \\Rightarrow u = 2$; $x = \\ln 2 \\Rightarrow u = 1 + 2 = 3$. $$\\int_2^3 \\frac{du}{u} = \\Big[\\ln|u|\\Big]_2^3 = \\ln 3 - \\ln 2 = \\ln\\!\\left(\\frac{3}{2}\\right)$$'
          },
          {
            label: 'Langkah 2 — Bagian (b): $u = \\sqrt{x}$ dengan Batas Baru',
            detail: 'Misal $u = \\sqrt{x} \\implies du = \\frac{1}{2\\sqrt{x}}\\,dx \\implies \\frac{dx}{\\sqrt{x}} = 2\\,du$. Batas: $x = 1 \\Rightarrow u = 1$; $x = 4 \\Rightarrow u = 2$. $$2\\int_1^2 e^u\\,du = 2\\Big[e^u\\Big]_1^2 = 2(e^2 - e)$$'
          }
        ],
        finalAnswer: '(a) $\\ln(3/2)$; (b) $2(e^2 - e)$.'
      }
    ]
  },

  {
    id: 'ch-6-4',
    number: '6.4',
    chapter: 6,
    chapterTitle: 'Fungsi Transenden & PDB Linear',
    title: 'Fungsi Eksponen dan Logaritma Umum',
    examWeight: 'Guaranteed UAS',
    decisionMatrixId: 'derivatives',
    intuition: 'Setiap eksponensial $a^x$ dan logaritma umum $\\log_a x$ hanyalah versi terskala dari $e^x$ dan $\\ln x$ dengan faktor konversi $\\ln a$. Dan bila peubah $x$ muncul di BASIS SEKALIGUS PANGKAT—seperti $x^{\\sin x}$—baik Aturan Pangkat maupun Aturan Eksponen tidak berlaku: ambil $\\ln$ kedua ruas (diferensiasi logaritmik)!',
    formulas: [
      {
        id: 'f-6-4-def',
        title: 'Konversi ke Basis $e$ ($a > 0, a \\neq 1$)',
        latex: 'a^x = e^{x\\ln a}, \\qquad \\log_a x = \\frac{\\ln x}{\\ln a} \\quad (x > 0)',
        note: 'Dua konversi ini memungkinkan Anda menurunkan kembali semua rumus basis umum dalam 3 detik bila lupa saat ujian.',
        tags: ['ganti basis', 'eksponen umum', 'logaritma umum']
      },
      {
        id: 'f-6-4-ax-deriv',
        title: 'Turunan & Integral $a^x$',
        latex: '\\frac{d}{dx}(a^x) = a^x \\ln a, \\qquad \\int a^x\\,dx = \\frac{a^x}{\\ln a} + C',
        note: 'Turunan MENGALIKAN dengan $\\ln a$; Integral MEMBAGI dengan $\\ln a$. Cek: saat $a = e$, $\\ln e = 1$.',
        tags: ['a^x', 'turunan', 'integral']
      },
      {
        id: 'f-6-4-loga-deriv',
        title: 'Turunan $\\log_a |u|$',
        latex: '\\frac{d}{dx}(\\log_a x) = \\frac{1}{x\\ln a}, \\qquad \\frac{d}{dx}(\\log_a |u|) = \\frac{u\'}{u\\ln a}',
        note: 'Akibat langsung dari $\\log_a u = \\frac{1}{\\ln a}\\ln u$.',
        tags: ['log_a', 'turunan']
      },
      {
        id: 'f-6-4-fg',
        title: 'Basis Peubah & Pangkat Peubah: $y = [f(x)]^{g(x)}$',
        latex: '\\ln y = g(x)\\ln f(x) \\implies y\' = [f(x)]^{g(x)}\\left(g\'(x)\\ln f(x) + g(x)\\frac{f\'(x)}{f(x)}\\right)',
        note: 'JANGAN menghafal mentah rumus akhirnya—selalu jalankan prosedur diferensiasi logaritmik 3 baris!',
        tags: ['diferensiasi logaritmik', 'f(x)^g(x)', 'x^sin(x)']
      }
    ],
    theorems: [
      {
        name: 'Klasifikasi Empat Kasus Pangkat & Eksponensial',
        statement: 'Kenali dulu posisi peubah $x$ SEBELUM menurunkan: (1) $a^b$ (konst/konst $\\to 0$); (2) $x^n$ (peubah/konst $\\to n x^{n-1}$); (3) $a^x$ (konst/peubah $\\to a^x\\ln a$); (4) $[f(x)]^{g(x)}$ (peubah/peubah $\\to$ Diferensiasi Logaritmik).',
        conditions: 'Untuk $[f(x)]^{g(x)}$, syaratkan $f(x) > 0$.',
        insight: 'Ingat bahwa $\\frac{d}{dx}(e^\\pi) = 0$ dan $\\frac{d}{dx}(\\pi^e) = 0$—jebakan 1 baris favorit di soal pilihan/isian singkat!'
      }
    ],
    traps: [
      {
        title: 'Hanya Memakai Aturan Pangkat ATAU Aturan Eksponen untuk $x^{\\sin x}$',
        mistake: 'Menulis $\\frac{d}{dx}(x^{\\sin x}) = (\\sin x)x^{\\sin x - 1}$ atau $x^{\\sin x}\\ln x\\cos x$.',
        fix: 'Turunan sejatinya adalah JUMLAH kedua efek tersebut—yang dihasilkan secara otomatis oleh diferensiasi logaritmik!'
      },
      {
        title: 'Mengalikan (Bukannya Membagi) dengan $\\ln a$ Saat Mengintegralkan $a^x$',
        mistake: 'Menulis $\\int 2^x\\,dx = 2^x\\ln 2 + C$.',
        fix: 'Cek dengan menurunkan balik: $\\frac{d}{dx}\\left(\\frac{2^x}{\\ln 2}\\right) = \\frac{2^x\\ln 2}{\\ln 2} = 2^x$ ✓.'
      },
      {
        title: 'Menurunkan Konstanta seperti $e^2$ atau $\\pi^e$ Menjadi Tak Nol',
        mistake: 'Menulis $\\frac{d}{dx}(e^2) = 2e$ atau $e^2$.',
        fix: 'Tidak ada peubah $x$ di mana pun dalam $e^2$ atau $\\pi^e$, sehingga turunannya mutlak $0$!'
      }
    ],
    examples: [
      {
        title: 'Diferensiasi Logaritmik $y = x^{\\sin x}$ & Garis Singgung',
        difficulty: 'Wajib UAS',
        problem: 'Diberikan $y = x^{\\sin x}$ untuk $x > 0$. Tentukan $\\frac{dy}{dx}$ dan persamaan garis singgung kurva di $x = \\frac{\\pi}{2}$.',
        hint: 'Ambil $\\ln$ kedua ruas agar $\\sin x$ turun ke depan, turunkan implisit dengan Aturan Perkalian, kalikan dengan $x^{\\sin x}$, lalu evaluasi di $x = \\pi/2$.',
        steps: [
          {
            label: 'Langkah 1 — Ambil Logaritma Alami Kedua Ruas',
            detail: '$$\\ln y = \\ln(x^{\\sin x}) = (\\sin x)(\\ln x)$$'
          },
          {
            label: 'Langkah 2 — Turunkan Implisit & Isolasi $y\'$',
            detail: '$$\\frac{y\'}{y} = (\\cos x)(\\ln x) + (\\sin x)\\left(\\frac{1}{x}\\right) \\implies \\frac{dy}{dx} = x^{\\sin x}\\left(\\cos x\\ln x + \\frac{\\sin x}{x}\\right)$$'
          },
          {
            label: 'Langkah 3 — Persamaan Garis Singgung di $x = \\frac{\\pi}{2}$',
            detail: 'Titik singgung: $y\\!\\left(\\frac{\\pi}{2}\\right) = \\left(\\frac{\\pi}{2}\\right)^{\\sin(\\pi/2)} = \\frac{\\pi}{2}$. Gradien: $m = \\frac{\\pi}{2}\\left(0\\cdot\\ln\\frac{\\pi}{2} + \\frac{1}{\\pi/2}\\right) = 1$. Garis singgung: $$y - \\frac{\\pi}{2} = 1\\left(x - \\frac{\\pi}{2}\\right) \\implies y = x$$'
          }
        ],
        finalAnswer: '$$y\' = x^{\\sin x}\\left(\\cos x\\ln x + \\frac{\\sin x}{x}\\right), \\qquad \\text{Garis singgung: } y = x$$'
      },
      {
        title: 'Turunan & Integral Tentu Basis Umum',
        difficulty: 'Standar UAS',
        problem: '(a) Hitung $\\displaystyle\\frac{d}{dx}\\Big[\\log_3(x^2 + 4) + 5^{2x}\\Big]$.<br>(b) Hitung $\\displaystyle\\int_0^1 x\\cdot 2^{x^2}\\,dx$.',
        hint: 'Pada (a), ingat Aturan Rantai dan faktor $\\ln 3, \\ln 5$. Pada (b), misal $u = x^2$ dan jangan lupa bagi $\\ln 2$ saat mengintegralkan $2^u$.',
        steps: [
          {
            label: 'Langkah 1 — Bagian (a): Turunkan Tiap Suku',
            detail: '$$\\frac{d}{dx}\\big[\\log_3(x^2+4)\\big] = \\frac{2x}{(x^2 + 4)\\ln 3}, \\qquad \\frac{d}{dx}\\big[5^{2x}\\big] = 5^{2x}(\\ln 5)(2) = 2(\\ln 5)\\,5^{2x}$$'
          },
          {
            label: 'Langkah 2 — Bagian (b): Substitusi $u = x^2$',
            detail: 'Misal $u = x^2 \\implies du = 2x\\,dx \\implies x\\,dx = \\frac{1}{2}\\,du$. Batas: $x=0 \\Rightarrow u=0$, $x=1 \\Rightarrow u=1$. $$\\int_0^1 x\\cdot 2^{x^2}\\,dx = \\frac{1}{2}\\int_0^1 2^u\\,du = \\frac{1}{2}\\left[\\frac{2^u}{\\ln 2}\\right]_0^1 = \\frac{2 - 1}{2\\ln 2} = \\frac{1}{2\\ln 2}$$'
          }
        ],
        finalAnswer: '(a) $\\frac{2x}{(x^2+4)\\ln 3} + 2(\\ln 5)5^{2x}$; (b) $\\frac{1}{2\\ln 2}$.'
      }
    ]
  },

  {
    id: 'ch-6-5',
    number: '6.5',
    chapter: 6,
    chapterTitle: 'Fungsi Transenden & PDB Linear',
    title: 'Pertumbuhan dan Peluruhan Eksponensial',
    examWeight: 'Guaranteed UAS',
    visualizer: 'cooling',
    decisionMatrixId: 'ode',
    intuition: 'Kapan pun laju perubahan suatu besaran sebanding dengan ukurannya saat itu (bakteri, isotop radioaktif, bunga majemuk kontinu), atau laju pendinginan sebanding dengan selisih suhunya terhadap suhu ruangan (Hukum Newton), solusi eksaknya berupa kurva eksponensial yang melesat atau melandai secara asimtotik menuju $T_m$.',
    formulas: [
      {
        id: 'f-6-5-exp',
        title: 'PDB & Solusi Pertumbuhan / Peluruhan Alami',
        latex: '\\frac{dy}{dt} = k\\,y \\iff y(t) = y_0\\,e^{kt}',
        note: '$k > 0$: pertumbuhan eksponensial; $k < 0$: peluruhan eksponensial; $y_0 = y(0)$ jumlah mula-mula.',
        tags: ['pertumbuhan eksponensial', 'peluruhan', 'pdb']
      },
      {
        id: 'f-6-5-halflife',
        title: 'Waktu Paruh & Waktu Penggandaan',
        latex: 'T_{1/2} = \\frac{\\ln 2}{|k|} = -\\frac{\\ln 2}{k} \\; (k < 0), \\qquad T_{\\text{ganda}} = \\frac{\\ln 2}{k} \\; (k > 0)',
        note: 'Setara dengan $y(t) = y_0\\left(\\frac{1}{2}\\right)^{t / T_{1/2}}$. Wajib untuk penanggalan Karbon-14 ($T_{1/2} \\approx 5730\\text{ tahun}$).',
        tags: ['waktu paruh', 'half-life', 'karbon-14']
      },
      {
        id: 'f-6-5-cooling',
        title: 'Hukum Pendinginan / Pemanasan Newton',
        latex: '\\frac{dT}{dt} = k(T - T_m) \\iff T(t) = T_m + (T_0 - T_m)e^{kt} \\quad (k < 0)',
        note: '$T_m$ = suhu ruang/medium konstan, $T_0 = T(0)$ = suhu awal benda. Saat $t \\to \\infty$, $T(t) \\to T_m$ secara asimtotik.',
        tags: ['hukum pendinginan newton', 'suhu', 'asimtot']
      },
      {
        id: 'f-6-5-interest',
        title: 'Bunga Majemuk Diskrit vs. Kontinu',
        latex: 'A_{\\text{diskrit}}(t) = A_0\\left(1 + \\frac{r}{n}\\right)^{nt} \\xrightarrow{n\\to\\infty} A_{\\text{kontinu}}(t) = A_0\\,e^{rt}',
        note: '$r$ = suku bunga tahunan (dalam desimal, mis. $6\\% = 0.06$), $n$ = frekuensi pemajemukan per tahun, $t$ = tahun.',
        tags: ['bunga majemuk', 'kontinu']
      }
    ],
    theorems: [
      {
        name: 'Reduksi Hukum Pendinginan Newton via Pergeseran Peubah',
        statement: 'Dengan memisalkan $u(t) = T(t) - T_m$, persamaan $\\frac{dT}{dt} = k(T - T_m)$ langsung berubah menjadi $\\frac{du}{dt} = k u$, menghasilkan $u(t) = u_0 e^{kt} \\implies T(t) = T_m + (T_0 - T_m)e^{kt}$.',
        conditions: 'Memerlukan suhu lingkungan $T_m$ KONSTAN. Jika $T_m(t)$ berubah terhadap waktu, PDB menjadi PDB Linear Bab 6.6!',
        insight: 'Trik ketelitian ujian: JANGAN membulatkan $k$ ke 2 angka desimal di tengah jalan—pertahankan $k$ dalam bentuk logaritma eksak (atau tulis $e^{kt} = r^{t/t_1}$) hingga langkah kalkulasi terakhir!'
      }
    ],
    traps: [
      {
        title: 'Memakai $T(t) = T_0 e^{kt}$ Alih-Alih $T(t) = T_m + (T_0 - T_m)e^{kt}$',
        mistake: 'Lupa mengurangkan suhu ruang $T_m$ pada Hukum Pendinginan Newton (seolah-olah kopi mendingin hingga $0^\\circ\\text{C}$!).',
        fix: 'Yang meluruh secara eksponensial hanyalah SELISIH SUHU $(T - T_m)$, bukan suhu mentah $T$ itu sendiri.'
      },
      {
        title: 'Tertukar "Sisa Zat" dengan "Zat yang Telah Meluruh" pada Soal C-14',
        mistake: 'Memasukkan $0.80$ padahal soal menyatakan "$80\\%$ telah meluruh" (seharusnya tersisa $20\\% = 0.20$).',
        fix: 'Baca kalimatnya baik-baik: "$80\\%$ meluruh" berarti $20\\%$ TERSISA ($y/y_0 = 0.20$); "$20\\%$ tersisa" juga berarti $y/y_0 = 0.20$.'
      },
      {
        title: 'Membulatkan Konstanta $k$ Terlalu Dini',
        mistake: 'Membulatkan $k = -0.067294\\dots$ menjadi $-0.07$ sehingga menimbulkan galat $4\\%$ pada waktu akhir $t$.',
        fix: 'Pertahankan $k$ dalam bentuk simbolik eksak (mis. $k = \\frac{1}{5}\\ln(5/7)$) lalu hitung rasio logaritmanya di langkah paling akhir!'
      }
    ],
    examples: [
      {
        title: 'Hukum Pendinginan Newton — Prediksi Suhu Dua Tahap',
        difficulty: 'Wajib UAS',
        problem: 'Secangkir kopi bersuhu $95^\\circ\\text{C}$ diletakkan di ruangan bersuhu konstan $25^\\circ\\text{C}$. Setelah $5$ menit, suhu kopi turun menjadi $75^\\circ\\text{C}$. Tentukan (a) fungsi suhu $T(t)$ dan (b) waktu eksak saat kopi mencapai $50^\\circ\\text{C}$.',
        hint: 'Tulis $T(t) = 25 + 70e^{kt}$, masukkan $T(5) = 75$ untuk mendapat $e^{5k} = 5/7$ (biarkan eksak!), lalu selesaikan $T(t) = 50$.',
        steps: [
          {
            label: 'Langkah 1 — Susun Model Pendinginan Newton',
            detail: 'Diketahui $T_m = 25$ dan $T_0 = 95$, sehingga $T_0 - T_m = 70$: $$T(t) = 25 + 70e^{kt}$$'
          },
          {
            label: 'Langkah 2 — Gunakan $T(5) = 75$ untuk Menentukan $k$ Eksak',
            detail: '$$75 = 25 + 70e^{5k} \\implies 50 = 70e^{5k} \\implies e^{5k} = \\frac{5}{7} \\implies k = \\frac{1}{5}\\ln\\!\\left(\\frac{5}{7}\\right) \\approx -0.06729\\text{ mnt}^{-1}$$ Setara dengan $T(t) = 25 + 70\\left(\\frac{5}{7}\\right)^{t/5}$.'
          },
          {
            label: 'Langkah 3 — Selesaikan $T(t) = 50$',
            detail: '$$50 = 25 + 70e^{kt} \\implies e^{kt} = \\frac{25}{70} = \\frac{5}{14} \\implies t = \\frac{\\ln(5/14)}{k} = 5\\,\\frac{\\ln(5/14)}{\\ln(5/7)} \\approx 15.30\\text{ menit}$$'
          }
        ],
        finalAnswer: '(a) $T(t) = 25 + 70(5/7)^{t/5}$; (b) $t = 5\\frac{\\ln(5/14)}{\\ln(5/7)} \\approx 15.30\\text{ menit}$.'
      },
      {
        title: 'Penanggalan Karbon-14 & Perbandingan Bunga Majemuk',
        difficulty: 'Standar UAS',
        problem: '(a) Karbon-14 memiliki waktu paruh $5730$ tahun. Sebuah fosil tulang masih mengandung $20\\%$ C-14 awalnya. Taksir umur fosil tersebut.<br>(b) Bandingkan nilai investasi $\\$1000$ selama $10$ tahun dengan bunga tahunan $6\\%$ yang dimajemukkan kuartalan ($n=4$) vs. kontinu.',
        hint: 'Pada (a), $k = -\\frac{\\ln 2}{5730}$ dan $e^{kt} = 0.20 = 1/5$. Pada (b), pakai $A_0(1+r/n)^{nt}$ vs. $A_0 e^{rt}$ dengan $r = 0.06$.',
        steps: [
          {
            label: 'Langkah 1 — Bagian (a): Umur Radiokarbon',
            detail: 'Dengan $k = -\\frac{\\ln 2}{5730}$, substitusikan $0.20\\,y_0 = y_0 e^{kt} \\implies kt = \\ln(1/5) = -\\ln 5$: $$t = \\frac{-\\ln 5}{-\\ln 2 / 5730} = 5730\\,\\frac{\\ln 5}{\\ln 2} \\approx 5730(2.32193) \\approx 13{,}305\\text{ tahun}$$'
          },
          {
            label: 'Langkah 2 — Bagian (b): Kuartalan vs. Kontinu',
            detail: '• Kuartalan ($n = 4$): $A = 1000\\left(1 + \\frac{0.06}{4}\\right)^{4(10)} = 1000(1.015)^{40} \\approx \\$1814.02$.<br>• Kontinu: $A = 1000\\,e^{0.06(10)} = 1000\\,e^{0.6} \\approx \\$1822.12$.<br>Pemajemukan kontinu menghasilkan $\\$8.10$ lebih besar dalam 10 tahun.'
          }
        ],
        finalAnswer: '(a) $\\approx 13{,}305\\text{ tahun}$; (b) Kuartalan $\\$1814.02$ vs. Kontinu $\\$1822.12$.'
      }
    ]
  },

  {
    id: 'ch-6-6',
    number: '6.6',
    chapter: 6,
    chapterTitle: 'Fungsi Transenden & PDB Linear',
    title: 'Persamaan Diferensial Linear Orde Satu',
    examWeight: 'Guaranteed UAS',
    decisionMatrixId: 'ode',
    intuition: 'PDB linear $y\' + P(x)y = Q(x)$ tampak tidak bisa dipisahkan, SAMPAI Anda mengalikannya dengan faktor pengintegral ajaib $\\mu(x) = e^{\\int P(x)\\,dx}$—yang secara sengaja mengubah ruas kiri menjadi turunan Aturan Perkalian eksak $\\frac{d}{dx}[\\mu(x)y]$ sehingga kedua ruas bisa langsung diintegralkan!',
    formulas: [
      {
        id: 'f-6-6-std',
        title: 'Bentuk Baku (WAJIB Normalkan Koefisien $y\'$ Menjadi $1$!)',
        latex: '\\frac{dy}{dx} + P(x)\\,y = Q(x)',
        note: 'Bila diberi $a(x)y\' + b(x)y = c(x)$, BAGI SEMUA SUKU dengan $a(x)$ DULU sebelum membaca $P(x)$ dan $Q(x)$!',
        tags: ['pdb linear', 'bentuk baku']
      },
      {
        id: 'f-6-6-if',
        title: 'Faktor Pengintegral & Solusi Umum',
        latex: '\\mu(x) = e^{\\int P(x)\\,dx} \\implies \\frac{d}{dx}\\big[\\mu(x)\\,y\\big] = \\mu(x)\\,Q(x) \\implies y(x) = \\frac{1}{\\mu(x)}\\left(\\int \\mu(x)\\,Q(x)\\,dx + C\\right)',
        note: 'Abaikan $+C$ saat mencari $\\int P(x)\\,dx$ untuk $\\mu(x)$, TETAPI JANGAN PERNAH lupa $+C$ saat mengintegralkan $\\int \\mu Q\\,dx$—dan ingat $C$ juga wajib dibagi $\\mu(x)$!',
        tags: ['faktor pengintegral', 'integrating factor', 'pdb linear', 'wajib uas']
      },
      {
        id: 'f-6-6-tank',
        title: 'Model Tangki Pencampuran (Termasuk Volume Berubah $V(t)$)',
        latex: '\\frac{dy}{dt} = (\\text{laju masuk}) - (\\text{laju keluar}) = c_{\\text{in}} r_{\\text{in}} - \\frac{y(t)}{V(t)} r_{\\text{out}}, \\qquad V(t) = V_0 + (r_{\\text{in}} - r_{\\text{out}})t',
        note: '$y(t)$ = JUMLAH TOTAL garam terlarut (kg atau lb), BUKAN konsentrasi! Pindahkan $\\frac{r_{\\text{out}}}{V(t)}y$ ke ruas kiri sebagai $P(t)y$.',
        tags: ['tangki pencampuran', 'larutan garam', 'volume berubah']
      },
      {
        id: 'f-6-6-rl',
        title: 'Model Rangkaian Listrik RL',
        latex: 'L\\frac{dI}{dt} + R\\,I = E(t) \\iff \\frac{dI}{dt} + \\frac{R}{L}I = \\frac{E(t)}{L}',
        note: 'Induktansi $L$ (henry), hambatan $R$ (ohm), tegangan $E(t)$ (volt). Faktor pengintegral $\\mu(t) = e^{(R/L)t}$. Untuk $E_0$ konstan & $I(0)=0$: $I(t) = \\frac{E_0}{R}\\left(1 - e^{-(R/L)t}\\right)$.',
        tags: ['rangkaian rl', 'arus listrik', 'sirkuit']
      }
    ],
    theorems: [
      {
        name: 'Eksistensi & Ketunggalan MNA Linear Orde Satu',
        statement: 'Jika $P(x)$ dan $Q(x)$ kontinu pada selang buka $I$ yang memuat $x_0$, maka MNA $y\' + P(x)y = Q(x), \\; y(x_0) = y_0$ mempunyai solusi TUNGGAL pada seluruh selang $I$.',
        conditions: 'Selalu cek ulang kolaps Aturan Perkalian: pastikan $\\frac{d}{dx}[\\mu(x)y]$ benar-benar menjabar kembali menjadi $\\mu(x)y\' + \\mu(x)P(x)y$!',
        insight: 'Ingat $e^{\\ln(g(x))} = g(x)$ (untuk $g(x) > 0$) dan $e^{-\\ln(g(x))} = \\frac{1}{g(x)}$—SELALU sederhanakan $\\mu(x)$ tuntas sebelum mengalikan persamaan!'
      }
    ],
    traps: [
      {
        title: 'Lupa Membagi oleh Koefisien Depan $y\'$',
        mistake: 'Mengambil $P(x) = 2$ alih-alih $P(x) = \\frac{2}{x}$ pada persamaan $x y\' + 2y = 4x^2$.',
        fix: 'Langkah 0 setiap PDB linear: pastikan koefisien di depan $y\'$ benar-benar bernilai $1$!'
      },
      {
        title: 'Lupa Membagi Konstanta $+C$ dengan $\\mu(x)$',
        mistake: 'Menulis $x^2 y = x^4 + C \\implies y = x^2 + C$ alih-alih $y = x^2 + \\frac{C}{x^2}$.',
        fix: 'Bagi SELURUH ruas kanan—termasuk $C$—oleh $\\mu(x)$!'
      },
      {
        title: 'Mengabaikan Perubahan Volume Tangki $V(t)$ Saat $r_{\\text{in}} \\neq r_{\\text{out}}$',
        mistake: 'Menulis $\\text{laju keluar} = \\frac{y}{100}\\cdot 2$ padahal aliran masuk $4\\text{ L/mnt}$ dan aliran keluar $2\\text{ L/mnt}$.',
        fix: 'Volume tangki bertambah $2\\text{ L}$ setiap menit, jadi $V(t) = 100 + 2t$ dan $\\text{laju keluar} = \\frac{y}{100 + 2t}\\cdot 2 = \\frac{y}{50 + t}$!'
      },
      {
        title: 'Salah Tanda Saat Menyederhanakan $e^{-\\ln x}$',
        mistake: 'Menyederhanakan $e^{-\\ln x}$ menjadi $-x$ alih-alih $e^{\\ln(x^{-1})} = \\frac{1}{x}$.',
        fix: 'Masukkan tanda negatif ke dalam logaritma sebagai pangkat DULU: $e^{-k\\ln x} = e^{\\ln(x^{-k})} = x^{-k}$.'
      }
    ],
    examples: [
      {
        title: 'MNA PDB Linear dengan Normalisasi Koefisien Depan',
        difficulty: 'Wajib UAS',
        problem: 'Selesaikan masalah nilai awal berikut untuk $x > 0$: $$x\\frac{dy}{dx} + 2y = 4x^2, \\qquad y(1) = 3$$',
        hint: 'Bagi seluruh persamaan dengan $x$ DULU agar berbentuk baku! Lalu hitung $\\mu(x) = e^{\\int (2/x)\\,dx}$, integralkan, dan jangan lupa $+C$ ikut dibagi $\\mu(x)$.',
        steps: [
          {
            label: 'Langkah 1 — Normalkan ke Bentuk Baku ($y\' + P(x)y = Q(x)$)',
            detail: 'Bagi oleh $x > 0$: $$y\' + \\frac{2}{x}y = 4x \\implies P(x) = \\frac{2}{x}, \\quad Q(x) = 4x$$'
          },
          {
            label: 'Langkah 2 — Hitung & Sederhanakan Faktor Pengintegral $\\mu(x)$',
            detail: '$$\\mu(x) = e^{\\int \\frac{2}{x}\\,dx} = e^{2\\ln x} = e^{\\ln(x^2)} = x^2 \\qquad (x > 0)$$'
          },
          {
            label: 'Langkah 3 — Kalikan, Kolaps Aturan Perkalian & Integralkan',
            detail: '$$x^2 y\' + 2xy = 4x^3 \\iff \\frac{d}{dx}\\big(x^2 y\\big) = 4x^3 \\implies x^2 y = \\int 4x^3\\,dx = x^4 + C$$ Bagi SEMUA suku dengan $x^2$: $$y(x) = x^2 + \\frac{C}{x^2}$$'
          },
          {
            label: 'Langkah 4 — Terapkan Syarat Awal $y(1) = 3$',
            detail: '$$3 = 1^2 + \\frac{C}{1^2} \\implies C = 2 \\implies y(x) = x^2 + \\frac{2}{x^2}$$ Cek cepat: $x(2x - 4x^{-3}) + 2(x^2 + 2x^{-2}) = 4x^2$ ✓.'
          }
        ],
        finalAnswer: '$$y(x) = x^2 + \\frac{2}{x^2}$$'
      },
      {
        title: 'Masalah Tangki Pencampuran dengan Volume Berubah $V(t)$',
        difficulty: 'Wajib UAS',
        problem: 'Sebuah tangki mula-mula berisi $100\\text{ L}$ air murni. Larutan garam berkonsentrasi $0.5\\text{ kg/L}$ masuk dengan laju $4\\text{ L/mnt}$, sementara campuran yang teraduk sempurna keluar dengan laju $2\\text{ L/mnt}$. Tentukan jumlah garam $y(t)$ (dalam kg) pada saat $t$ (sebelum meluap).',
        hint: 'Hitung perubahan volume $V(t) = 100 + (4-2)t = 100 + 2t$. Tulis $\\frac{dy}{dt} = \\text{laju masuk} - \\text{laju keluar}$, pindahkan suku $y$ ke kiri, lalu gunakan $\\mu(t) = 50 + t$.',
        steps: [
          {
            label: 'Langkah 1 — Modelkan Volume & Neraca Laju',
            detail: 'Volume saat $t$: $V(t) = 100 + (4 - 2)t = 100 + 2t\\text{ L}$.<br>• Laju masuk $= (0.5\\text{ kg/L})(4\\text{ L/mnt}) = 2\\text{ kg/mnt}$.<br>• Laju keluar $= \\left(\\frac{y}{100 + 2t}\\right)(2\\text{ L/mnt}) = \\frac{y}{50 + t}\\text{ kg/mnt}$.<br>PDB linear baku dengan $y(0) = 0$: $$\\frac{dy}{dt} + \\frac{1}{50 + t}\\,y = 2$$'
          },
          {
            label: 'Langkah 2 — Faktor Pengintegral $\\mu(t)$',
            detail: '$$\\mu(t) = e^{\\int \\frac{1}{50 + t}\\,dt} = e^{\\ln(50 + t)} = 50 + t \\qquad (t \\ge 0)$$'
          },
          {
            label: 'Langkah 3 — Kalikan, Integralkan & Terapkan $y(0) = 0$',
            detail: '$$\\frac{d}{dt}\\big[(50 + t)y\\big] = 2(50 + t) = 100 + 2t \\implies (50 + t)y = 100t + t^2 + C$$ Syarat $y(0) = 0$ memberi $0 = 0 + C \\implies C = 0$. Maka: $$y(t) = \\frac{100t + t^2}{50 + t} = (50 + t) - \\frac{2500}{50 + t}\\text{ kg}$$'
          }
        ],
        finalAnswer: '$$y(t) = \\frac{t(100 + t)}{50 + t}\\text{ kg}$$'
      }
    ]
  }
];
