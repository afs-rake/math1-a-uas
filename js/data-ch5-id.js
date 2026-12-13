// Bab 5.1 – 5.7: Aplikasi Integral Tentu (Bahasa Indonesia)
// Varberg, Purcell, Rigdon — Kalkulus, Edisi ke-9 (MA1101)

export const DATA_CH5_ID = [
  {
    id: 'ch-5-1',
    number: '5.1',
    chapter: 5,
    chapterTitle: 'Aplikasi Integral',
    title: 'Luas Daerah Bidang Rata',
    examWeight: 'Guaranteed UAS',
    intuition: 'Setiap aplikasi Bab 5 mengikuti mantra tiga langkah Purcell: "Iris, Aproksimasi, Integralkan." Untuk luas bidang 2D, pilih arah irisan (vertikal $dx$ atau horizontal $dy$) yang menjaga batas atas/bawah atau kanan/kiri tetap tunggal agar tidak perlu memecah daerah tanpa perlu.',
    formulas: [
      {
        id: 'f-5-1-vert',
        title: 'Irisan Vertikal ($dx$ — Atas kurangi Bawah)',
        latex: 'A = \\int_a^b \\Big[f_{\\text{atas}}(x) - f_{\\text{bawah}}(x)\\Big]\\,dx',
        note: 'Gunakan bila kurva mudah ditulis sebagai $y = f(x)$ dan kurva yang berada di atas selalu sama sepanjang $[a,b]$.',
        tags: ['luas', 'irisan vertikal', 'dx']
      },
      {
        id: 'f-5-1-horiz',
        title: 'Irisan Horizontal ($dy$ — Kanan kurangi Kiri)',
        latex: 'A = \\int_c^d \\Big[g_{\\text{kanan}}(y) - g_{\\text{kiri}}(y)\\Big]\\,dy',
        note: 'Gunakan bila kurva berbentuk $x = g(y)$ (misalnya parabola mendatar $x = y^2 - 2$) untuk menghindari akar kuadrat dan pemecahan daerah.',
        tags: ['luas', 'irisan horizontal', 'dy']
      },
      {
        id: 'f-5-1-cross',
        title: 'Rumus Kurva Berpotongan',
        latex: 'A = \\int_a^b |f(x) - g(x)|\\,dx = \\int_a^c (f - g)\\,dx + \\int_c^b (g - f)\\,dx',
        note: 'Selesaikan $f(x) = g(x)$ dulu untuk mencari SEMUA titik potong $c$ di dalam $[a,b]$, lalu cek kurva mana yang di atas pada tiap subselang.',
        tags: ['kurva berpotongan', 'titik potong', 'nilai mutlak']
      }
    ],
    theorems: [
      {
        name: 'Heuristik Pemilihan Peubah Integrasi',
        statement: 'Luas suatu daerah bidang $R$ tidak bergantung pada arah irisan; namun irisan horizontal ($dy$) langsung menghilangkan pemecahan integral ganda setiap kali garis vertikal memotong kurva yang sama dua kali.',
        conditions: 'Selalu buat sketsa daerah, beri label koordinat titik potong $(x_k, y_k)$, dan gambar SATU pita representatif lengkap dengan panjang serta tebalnya ($dx$ atau $dy$).',
        insight: 'Pemeriksa UAS memberikan poin parsial besar untuk sketsa berlabel rapi + elemen luas $\\Delta A \\approx (\\text{panjang})\\Delta x$ yang tepat sebelum dihitung.'
      }
    ],
    traps: [
      {
        title: 'Mengintegralkan $(f - g)$ Menembus Titik Potong',
        mistake: 'Menulis $A = \\int_{-2}^2 [(x^3 - 3x) - x]\\,dx = 0$ untuk luas daerah yang dibatasi $y = x^3 - 3x$ dan $y = x$.',
        fix: 'Luas geometris SELALU bernilai positif! Saat kurva saling bersilangan, dua lup akan saling meniadakan bila tidak dipecah di $x = 0$.'
      },
      {
        title: 'Memasukkan Batas-$x$ ke dalam Integral $dy$',
        mistake: 'Menyusun pita horizontal $\\int (y - (y^2 - 2))\\,dy$ tetapi keliru membaca absis $x$ sebagai batas integralnya.',
        fix: 'Tulis titik potong sebagai pasangan lengkap $(x, y)$ pada sketsa, lalu baca HANYA nilai $x$ untuk $dx$ atau HANYA nilai $y$ untuk $dy$.'
      },
      {
        title: 'Mengurangkan Bawah dikurangi Atas (Luas Negatif)',
        mistake: 'Menebak kurva mana yang lebih tinggi tanpa menguji satu titik dalam.',
        fix: 'Selalu uji satu titik interior (seperti $x = 1$ atau $y = 0$) ke kedua persamaan guna menjamin $\\text{Atas} \\ge \\text{Bawah}$ atau $\\text{Kanan} \\ge \\text{Kiri}$.'
      }
    ],
    examples: [
      {
        title: 'Irisan Horizontal ($dy$) Mengungguli Pemecahan Vertikal',
        difficulty: 'Wajib UAS',
        problem: 'Tentukan luas eksak daerah yang dibatasi oleh parabola mendatar $x = y^2 - 2$ dan garis $y = x$.',
        hint: 'Tulis kedua batas sebagai $x = g(y)$, samakan untuk mencari titik potong $y$, lalu integralkan $(\\text{kanan} - \\text{kiri})\\,dy$ dalam satu integral saja.',
        steps: [
          {
            label: 'Langkah 1 — Cari Titik Potong',
            detail: 'Samakan $x = y^2 - 2$ dengan $x = y$: $$y^2 - y - 2 = 0 \\implies (y - 2)(y + 1) = 0 \\implies y = -1, \\; y = 2$$ Titik potongnya adalah $(-1, -1)$ dan $(2, 2)$.'
          },
          {
            label: 'Langkah 2 — Tentukan Kurva Kanan vs. Kiri pada $[-1, 2]$',
            detail: 'Uji $y = 0$: garis memberi $x = 0$, parabola memberi $x = -2$. Karena $0 > -2$, garis $x = y$ di KANAN dan $x = y^2 - 2$ di KIRI.'
          },
          {
            label: 'Langkah 3 — Integralkan terhadap $y$',
            detail: '$$A = \\int_{-1}^{2} [y - (y^2 - 2)]\\,dy = \\left[-\\frac{y^3}{3} + \\frac{y^2}{2} + 2y\\right]_{-1}^{2} = \\left(-\\frac{8}{3} + 2 + 4\\right) - \\left(\\frac{1}{3} + \\frac{1}{2} - 2\\right) = \\frac{10}{3} + \\frac{7}{6} = \\frac{9}{2}$$'
          }
        ],
        finalAnswer: '$$A = \\frac{9}{2}$$'
      },
      {
        title: 'Memecah Daerah Saat Kedua Kurva Bersilangan',
        difficulty: 'Standar UAS',
        problem: 'Tentukan luas total daerah yang dibatasi kurva $y = x^3 - 3x$ dan garis $y = x$.',
        hint: 'Cari ketiga titik potongnya, cek kurva mana yang di atas pada $[-2,0]$ vs. $[0,2]$, lalu manfaatkan kesimetrian untuk mempercepat hitungan.',
        steps: [
          {
            label: 'Langkah 1 — Selesaikan Titik Potong',
            detail: '$$x^3 - 3x = x \\implies x^3 - 4x = 0 \\implies x(x - 2)(x + 2) = 0 \\implies x = -2, \\; 0, \\; 2$$'
          },
          {
            label: 'Langkah 2 — Cek Kurva Atas pada Setiap Subselang',
            detail: '• Pada $[-2, 0]$ (uji $x = -1$): $y_{\\text{kubik}} = 2 > -1 = y_{\\text{garis}}$, jadi atas $-$ bawah $= x^3 - 4x$.<br>• Pada $[0, 2]$ (uji $x = 1$): $y_{\\text{garis}} = 1 > -2 = y_{\\text{kubik}}$, jadi atas $-$ bawah $= 4x - x^3$.'
          },
          {
            label: 'Langkah 3 — Pecah & Hitung',
            detail: '$$A = \\int_{-2}^{0} (x^3 - 4x)\\,dx + \\int_{0}^{2} (4x - x^3)\\,dx = 2\\int_{0}^{2} (4x - x^3)\\,dx = 2\\left[2x^2 - \\frac{x^4}{4}\\right]_0^2 = 2(8 - 4) = 8$$'
          }
        ],
        finalAnswer: '$$A = 8$$'
      }
    ]
  },

  {
    id: 'ch-5-2',
    number: '5.2',
    chapter: 5,
    chapterTitle: 'Aplikasi Integral',
    title: 'Volume Benda Pejal (Irisan, Cakram, Cincin)',
    examWeight: 'Guaranteed UAS',
    visualizer: 'volume',
    decisionMatrixId: 'volume',
    intuition: 'Bila Anda mengetahui luas penampang melintang 2D $A(x)$ dari setiap irisan roti tipis sepanjang suatu sumbu, menumpuk semua irisan itu menghasilkan $V = \\int A(x)\\,dx$. Saat daerah diputar mengelilingi sumbu yang TEGAK LURUS irisan, tiap irisan menyapu cakram pejal ($\\pi R^2$) atau cincin berlubang ($\\pi(R^2 - r^2)$).',
    formulas: [
      {
        id: 'f-5-2-slab',
        title: 'Volume Penampang Melintang Diketahui (Metode Irisan/Lempeng)',
        latex: 'V = \\int_a^b A(x)\\,dx',
        note: 'Bentuk umum dengan alas $s$: Persegi $A = s^2$; Segitiga sama sisi $A = \\frac{\\sqrt{3}}{4}s^2$; Setengah lingkaran (diameter $d$) $A = \\frac{\\pi}{8}d^2$; Segitiga siku-siku sama kaki (kaki $s$) $A = \\frac{1}{2}s^2$.',
        tags: ['penampang melintang', 'irisan', 'volume']
      },
      {
        id: 'f-5-2-disk',
        title: 'Metode Cakram (Menempel pada Sumbu Putar)',
        latex: 'V = \\pi\\int_a^b [R(x)]^2\\,dx \\quad \\text{atau} \\quad V = \\pi\\int_c^d [R(y)]^2\\,dy',
        note: 'Irisan TEGAK LURUS sumbu putar. $R$ adalah jarak tegak lurus dari batas luar ke sumbu putar.',
        tags: ['metode cakram', 'volume benda putar']
      },
      {
        id: 'f-5-2-washer',
        title: 'Metode Cincin (Ada Celah Antara Daerah & Sumbu)',
        latex: 'V = \\pi\\int_a^b \\Big([R(x)]^2 - [r(x)]^2\\Big)\\,dx',
        note: '$R$ = jari-jari LUAR (lebih jauh dari sumbu), $r$ = jari-jari DALAM (lebih dekat ke sumbu). KRITIS: $R^2 - r^2$, JANGAN PERNAH $(R - r)^2$!',
        tags: ['metode cincin', 'washer', 'volume benda putar']
      },
      {
        id: 'f-5-2-shift',
        title: 'Sumbu Putar Tergeser ($y = k$ atau $x = k$)',
        latex: 'R = |f_{\\text{jauh}} - k|, \\qquad r = |f_{\\text{dekat}} - k|',
        note: 'Jika sumbu $y = k$ berada di ATAS daerah, kurva BAWAH justru memiliki jari-jari luar terbesar $R = k - f_{\\text{bawah}}$!',
        tags: ['sumbu geser', 'cincin']
      }
    ],
    theorems: [
      {
        name: 'Prinsip Cavalieri & Volume Penampang Melintang',
        statement: 'Jika suatu benda pejal terletak di antara bidang $x = a$ dan $x = b$ dengan luas penampang tegak lurus sumbu-$x$ sebesar $A(x)$ yang terintegralkan, maka $V = \\int_a^b A(x)\\,dx$.',
        conditions: 'Selalu baca dengan teliti apakah segmen alas menyatakan panjang sisi, diameter, atau sisi miring (hipotenusa) penampang.',
        insight: 'Untuk Cakram/Cincin: Sumbu horizontal ($y = k$) $\\implies$ irisan vertikal ($dx$). Sumbu vertikal ($x = k$) $\\implies$ irisan horizontal ($dy$).'
      }
    ],
    traps: [
      {
        title: 'Kesalahan Fatal Menulis $(R - r)^2$ pada Metode Cincin',
        mistake: 'Menulis $V = \\pi\\int_a^b [R(x) - r(x)]^2\\,dx$ alih-alih $\\pi\\int_a^b ([R(x)]^2 - [r(x)]^2)\\,dx$.',
        fix: 'Cincin adalah Cakram Besar DIKURANGI Lubang Kecil: $\\pi R^2 - \\pi r^2 = \\pi(R^2 - r^2)$.'
      },
      {
        title: 'Terbalik $R$ dan $r$ Saat Sumbu Putar di Atas/Kanan Daerah',
        mistake: 'Mengira kurva atas $y_{\\text{atas}}$ selalu menjadi jari-jari luar $R$ saat diputar terhadap $y = 5$.',
        fix: 'Tarik panah dari sumbu $y = 5$ ke kedua kurva: kurva BAWAH lebih jauh dari $y = 5$, jadi $R = 5 - y_{\\text{bawah}}$ dan $r = 5 - y_{\\text{atas}}$!'
      },
      {
        title: 'Menganggap Diameter sebagai Jari-Jari pada Setengah Lingkaran',
        mistake: 'Menulis $A = \\frac{1}{2}\\pi s^2$ padahal $s$ adalah DIAMETER setengah lingkaran.',
        fix: 'Bila $d = s$, maka jari-jari $= s/2$, sehingga $A = \\frac{1}{2}\\pi(s/2)^2 = \\frac{\\pi}{8}s^2$.'
      }
    ],
    examples: [
      {
        title: 'Metode Cincin Mengelilingi Sumbu Horizontal Tergeser',
        difficulty: 'Wajib UAS',
        problem: 'Tentukan volume benda putar yang terjadi bila daerah yang dibatasi $y = x^2$ dan $y = 2x$ diputar mengelilingi garis $y = -1$.',
        hint: 'Sumbu $y = -1$ horizontal dan berada di bawah daerah, sehingga irisan vertikal ($dx$) membentuk cincin dengan $R(x) = 2x - (-1)$ dan $r(x) = x^2 - (-1)$.',
        steps: [
          {
            label: 'Langkah 1 — Titik Potong & Orientasi Irisan',
            detail: '$x^2 = 2x \\implies x(x - 2) = 0 \\implies x = 0, \\; 2$. Pada $[0, 2]$, $2x \\ge x^2 \\ge 0 > -1$. Irisan vertikal ($dx$) tegak lurus $y = -1$ (Metode Cincin).'
          },
          {
            label: 'Langkah 2 — Tulis Jari-Jari Luar & Dalam dari $y = -1$',
            detail: '$$R(x) = 2x - (-1) = 2x + 1, \\qquad r(x) = x^2 - (-1) = x^2 + 1$$ Hitung $R^2 - r^2$: $$(2x+1)^2 - (x^2+1)^2 = (4x^2 + 4x + 1) - (x^4 + 2x^2 + 1) = -x^4 + 2x^2 + 4x$$'
          },
          {
            label: 'Langkah 3 — Integralkan $V = \\pi\\int_0^2 (R^2 - r^2)\\,dx$',
            detail: '$$V = \\pi\\int_0^2 (-x^4 + 2x^2 + 4x)\\,dx = \\pi\\left[-\\frac{x^5}{5} + \\frac{2x^3}{3} + 2x^2\\right]_0^2 = \\pi\\left(-\\frac{32}{5} + \\frac{16}{3} + 8\\right) = \\frac{104\\pi}{15}$$'
          }
        ],
        finalAnswer: '$$V = \\frac{104\\pi}{15}$$'
      },
      {
        title: 'Volume Benda dengan Penampang Segitiga Sama Sisi',
        difficulty: 'Standar UAS',
        problem: 'Alas suatu benda pejal adalah daerah yang dibatasi $y = \\sqrt{x}$, sumbu-$x$ ($y = 0$), dan $x = 4$. Setiap penampang tegak lurus sumbu-$x$ berbentuk segitiga sama sisi. Tentukan volume benda tersebut.',
        hint: 'Pada absis $x \\in [0,4]$, panjang sisi alas segitiga adalah $s(x) = \\sqrt{x}$. Substitusi ke $A = \\frac{\\sqrt{3}}{4}s^2$ lalu integralkan.',
        steps: [
          {
            label: 'Langkah 1 — Nyatakan Panjang Sisi $s(x)$',
            detail: 'Irisan tegak lurus sumbu-$x$ di $x \\in [0,4]$ membentang vertikal dari $y = 0$ sampai $y = \\sqrt{x}$, jadi $s(x) = \\sqrt{x}$.'
          },
          {
            label: 'Langkah 2 — Rumus Luas Penampang Segitiga Sama Sisi',
            detail: 'Untuk segitiga sama sisi bersisi $s$: $$A(x) = \\frac{\\sqrt{3}}{4}[s(x)]^2 = \\frac{\\sqrt{3}}{4}(\\sqrt{x})^2 = \\frac{\\sqrt{3}}{4}x$$'
          },
          {
            label: 'Langkah 3 — Integralkan dari $x = 0$ sampai $x = 4$',
            detail: '$$V = \\int_0^4 \\frac{\\sqrt{3}}{4}x\\,dx = \\frac{\\sqrt{3}}{4}\\left[\\frac{x^2}{2}\\right]_0^4 = \\frac{\\sqrt{3}}{4}(8) = 2\\sqrt{3}$$'
          }
        ],
        finalAnswer: '$$V = 2\\sqrt{3}$$'
      }
    ]
  },

  {
    id: 'ch-5-3',
    number: '5.3',
    chapter: 5,
    chapterTitle: 'Aplikasi Integral',
    title: 'Volume Benda Putar: Metode Kulit Tabung',
    examWeight: 'Guaranteed UAS',
    visualizer: 'volume',
    decisionMatrixId: 'volume',
    intuition: 'Alih-alih mengiris tegak lurus sumbu seperti koin (Cincin), iris SEJAJAR sumbu seperti lapisan bawang atau tabung bersarang! Bila kulit tabung tipis dibentangkan, volumenya adalah $2\\pi(\\text{jari-jari})(\\text{tinggi})(\\text{tebal})$—menyelamatkan Anda kapan pun $y = f(x)$ sulit dibalik menjadi $x = g(y)$.',
    formulas: [
      {
        id: 'f-5-3-shell-x',
        title: 'Kulit Tabung Mengelilingi Sumbu Vertikal ($dx$)',
        latex: 'V = 2\\pi\\int_a^b (\\text{jari-jari})(\\text{tinggi})\\,dx = 2\\pi\\int_a^b |x - k|\\,\\big(f_{\\text{atas}}(x) - f_{\\text{bawah}}(x)\\big)\\,dx',
        note: 'Irisan SEJAJAR sumbu vertikal $x = k$. Jika $k \\le a$, jari-jari $= x - k$; jika $k \\ge b$, jari-jari $= k - x$.',
        tags: ['kulit tabung', 'cylindrical shells', 'sumbu vertikal']
      },
      {
        id: 'f-5-3-shell-y',
        title: 'Kulit Tabung Mengelilingi Sumbu Horizontal ($dy$)',
        latex: 'V = 2\\pi\\int_c^d |y - k|\\,\\big(g_{\\text{kanan}}(y) - g_{\\text{kiri}}(y)\\big)\\,dy',
        note: 'Irisan SEJAJAR sumbu horizontal $y = k$. Sangat praktis bila kurva diberikan dalam bentuk $x = g(y)$.',
        tags: ['kulit tabung', 'sumbu horizontal']
      }
    ],
    theorems: [
      {
        name: 'Kesetaraan & Strategi Kulit Tabung vs. Cincin',
        statement: 'Metode Cincin maupun Metode Kulit Tabung selalu memberi volume benda putar yang identik; bedanya hanya pada apakah pita irisan tegak lurus (Cincin) atau sejajar (Kulit Tabung) terhadap sumbu putar.',
        conditions: 'Sumbu putar tidak boleh memotong bagian dalam (interior) daerah agar benda putar tidak saling tumpang tindih.',
        insight: 'Aturan Emas UAS: Pilih dulu variabel irisan ($dx$ atau $dy$) yang membuat bentuk daerah paling sederhana, baru lihat sumbu putarnya—Tegak lurus $\\implies$ Cakram/Cincin, Sejajar $\\implies$ Kulit Tabung!'
      }
    ],
    traps: [
      {
        title: 'Menulis $r = x - k$ Saat Sumbu $x = k$ Berada di KANAN Daerah',
        mistake: 'Memakai jari-jari $x - 2$ untuk $x \\in [0, 1]$ dengan sumbu $x = 2$, sehingga volumenya negatif.',
        fix: 'Jari-jari SELALU jarak tak-negatif: $\\text{kanan} - \\text{kiri}$. Di sini $2 > x$, jadi $r = 2 - x$.'
      },
      {
        title: 'Lupa Faktor $2$ pada $2\\pi r h$',
        mistake: 'Menulis $\\pi\\int r h\\,dx$ (tertukar $\\pi$ milik Cakram dengan $2\\pi$ milik Kulit Tabung).',
        fix: 'Keliling tabung adalah $2\\pi r$, bukan $\\pi r$. Ingat: Cincin memakai $\\pi$ dan kuadrat jari-jari; Kulit Tabung memakai $2\\pi$ dan hasil kali linear jari-jari $\\times$ tinggi.'
      },
      {
        title: 'Memaksakan Metode Cincin Saat Kurva Sulit Dibalik ($y = x - x^2$ atau $\\sin(x^2)$)',
        mistake: 'Menghabiskan 15 menit mencoba menyatakan $x$ dalam $y$ untuk memutar $y = x - x^3$ terhadap sumbu-$y$.',
        fix: 'Sumbu vertikal + persamaan $y = f(x)$ $\\implies$ LANGSUNG gunakan Metode Kulit Tabung ($dx$)!'
      }
    ],
    examples: [
      {
        title: 'Sumbu Vertikal Tergeser di Mana Kulit Tabung Jauh Lebih Cepat',
        difficulty: 'Wajib UAS',
        problem: 'Tentukan volume benda putar yang dibentuk jika daerah antara $y = x - x^2$ dan $y = 0$ diputar mengelilingi garis vertikal $x = 2$.',
        hint: 'Membalik $y = x - x^2$ ke $x$ menghasilkan akar rumit. Pakai pita vertikal ($dx$) sejajar $x = 2$ dengan jari-jari $r = 2 - x$ dan tinggi $h = x - x^2$.',
        steps: [
          {
            label: 'Langkah 1 — Tentukan Batas & Dimensi Kulit Tabung',
            detail: 'Akar dari $x - x^2 = x(1-x) = 0$ memberi $x \\in [0, 1]$. Untuk pita vertikal di $x \\in [0, 1]$:<br>• Jari-jari tabung (jarak ke $x = 2$): $r(x) = 2 - x > 0$.<br>• Tinggi tabung: $h(x) = x - x^2$.'
          },
          {
            label: 'Langkah 2 — Susun & Jabarkan Integral Kulit Tabung',
            detail: '$$V = 2\\pi\\int_0^1 (2 - x)(x - x^2)\\,dx = 2\\pi\\int_0^1 (2x - 3x^2 + x^3)\\,dx$$'
          },
          {
            label: 'Langkah 3 — Hitung dengan TDK II',
            detail: '$$V = 2\\pi\\left[x^2 - x^3 + \\frac{x^4}{4}\\right]_0^1 = 2\\pi\\left(1 - 1 + \\frac{1}{4}\\right) = \\frac{\\pi}{2}$$'
          }
        ],
        finalAnswer: '$$V = \\frac{\\pi}{2}$$'
      },
      {
        title: 'Kulit Tabung dengan Pita Horizontal ($dy$) + Cek Silang Cincin',
        difficulty: 'Standar UAS',
        problem: 'Putar daerah yang dibatasi $x = y^2$, $x = 0$, dan $y = 2$ mengelilingi sumbu-$x$ memakai Metode Kulit Tabung, lalu verifikasi hasilnya dengan Metode Cincin.',
        hint: 'Pita horizontal ($dy$) membentang dari $x = 0$ sampai $x = y^2$, sejajar sumbu-$x$, dengan jari-jari $y$ dan panjang tabung $y^2$.',
        steps: [
          {
            label: 'Langkah 1 — Susunan Kulit Tabung ($dy$, Sejajar Sumbu-$x$)',
            detail: 'Untuk $y \\in [0, 2]$: jari-jari $= y$, panjang tabung $= y^2 - 0 = y^2$, tebal $= dy$. $$V = 2\\pi\\int_0^2 y(y^2)\\,dy = 2\\pi\\int_0^2 y^3\\,dy = 2\\pi\\left[\\frac{y^4}{4}\\right]_0^2 = 8\\pi$$'
          },
          {
            label: 'Langkah 2 — Verifikasi Independen via Metode Cincin ($dx$)',
            detail: 'Pada $x \\in [0, 4]$: atas $y = 2$ ($R=2$), bawah $y = \\sqrt{x}$ ($r = \\sqrt{x}$). $$V = \\pi\\int_0^4 (2^2 - (\\sqrt{x})^2)\\,dx = \\pi\\left[4x - \\frac{x^2}{2}\\right]_0^4 = \\pi(16 - 8) = 8\\pi \\; \\checkmark$$'
          }
        ],
        finalAnswer: '$$V = 8\\pi$$'
      }
    ]
  },

  {
    id: 'ch-5-4',
    number: '5.4',
    chapter: 5,
    chapterTitle: 'Aplikasi Integral',
    title: 'Panjang Kurva Bidang & Luas Permukaan Putar',
    examWeight: 'High Yield',
    intuition: 'Berdasarkan Teorema Pythagoras pada ruas kurva tak hingga kecil, diferensial panjang busur adalah $ds = \\sqrt{(dx)^2 + (dy)^2}$. Memutar ruas miring kecil ini mengelilingi sumbu menghasilkan pita kerucut terpancung berluas $2\\pi(\\text{jari-jari})\\,ds$—BUKAN $2\\pi r\\,dx$!',
    formulas: [
      {
        id: 'f-5-4-ds',
        title: 'Diferensial Panjang Busur $ds$ (3 Bentuk Lengkap)',
        latex: 'ds = \\sqrt{1 + \\left(\\frac{dy}{dx}\\right)^2}\\,dx = \\sqrt{1 + \\left(\\frac{dx}{dy}\\right)^2}\\,dy = \\sqrt{\\big(x\'(t)\\big)^2 + \\big(y\'(t)\\big)^2}\\,dt',
        note: 'Integralkan $L = \\int ds$ pada $[a,b]$, $[c,d]$, atau $[t_1, t_2]$. Waspadai bentuk kuadrat sempurna tersembunyi di dalam akar!',
        tags: ['panjang busur', 'panjang kurva', 'ds', 'parametrik']
      },
      {
        id: 'f-5-4-surf-x',
        title: 'Luas Permukaan Benda Putar Mengelilingi Sumbu-$x$',
        latex: 'S = 2\\pi\\int y\\,ds = 2\\pi\\int_a^b f(x)\\sqrt{1 + [f\'(x)]^2}\\,dx',
        note: '$y$ adalah jari-jari tegak lurus kurva terhadap sumbu-$x$ (syarat $y \\ge 0$). Dapat juga ditulis dalam $dy$ atau $dt$!',
        tags: ['luas permukaan', 'benda putar']
      },
      {
        id: 'f-5-4-surf-y',
        title: 'Luas Permukaan Benda Putar Mengelilingi Sumbu-$y$',
        latex: 'S = 2\\pi\\int x\\,ds = 2\\pi\\int_c^d g(y)\\sqrt{1 + [g\'(y)]^2}\\,dy = 2\\pi\\int_a^b x\\sqrt{1 + [f\'(x)]^2}\\,dx',
        note: 'Jari-jarinya adalah $x$ (untuk $x \\ge 0$). Anda BEBAS memilih $dx$ atau $dy$ untuk $ds$, asalkan jari-jari $x$ dinyatakan dalam variabel yang sama!',
        tags: ['luas permukaan', 'sumbu-y']
      }
    ],
    theorems: [
      {
        name: 'Syarat Kemulusan Kurva untuk Panjang Busur',
        statement: 'Kurva parametrik $x = f(t), y = g(t)$ pada $[a,b]$ disebut mulus bila $f\'$ dan $g\'$ kontinu pada $[a,b]$ serta tidak serentak nol pada $(a,b)$. Panjang busurnya adalah $L = \\int_a^b \\sqrt{[f\'(t)]^2 + [g\'(t)]^2}\\,dt$.',
        conditions: 'Kurva parametrik hanya boleh dilalui SATU KALI pada $[a,b]$; jika berbalik menelusuri lintasan sama, panjangnya terhitung ganda.',
        insight: 'Rahasia aljabar UAS: soal panjang busur buku Purcell seperti $y = \\frac{x^3}{6} + \\frac{1}{2x}$ atau $y = \\frac{x^4}{8} + \\frac{1}{4x^2}$ dirancang khusus agar penambahan $+1$ mengubah suku tengah $-\\frac{1}{2}$ menjadi $+\\frac{1}{2}$, membentuk KUADRAT SEMPURNA!'
      }
    ],
    traps: [
      {
        title: 'Memakai $dx$ Alih-Alih $ds$ untuk Luas Permukaan',
        mistake: 'Menulis $S = 2\\pi\\int_a^b y\\,dx$ (menghilangkan faktor $\\sqrt{1 + (y\')^2}$).',
        fix: 'Silinder datar mengabaikan kemiringan kurva! Bahkan untuk kerucut lurus, sisi miring $ds > dx$. Selalu kalikan $2\\pi(\\text{jari-jari})$ dengan $ds$ lengkap.'
      },
      {
        title: 'Memecah Akar Secara Keliru: $\\sqrt{1 + (y\')^2} \\neq 1 + y\'$',
        mistake: 'Menyederhanakan $\\sqrt{1 + 9x^4}$ menjadi $1 + 3x^2$.',
        fix: 'Akar TIDAK PERNAH terdistribusi terhadap penjumlahan! Cari bentuk kuadrat sempurna $(A + B)^2$ atau substitusi-$u$.'
      },
      {
        title: 'Lupa Menyederhanakan $y \\cdot ds$ Sebelum Mengintegralkan',
        mistake: 'Panik melihat $ds = \\frac{2}{\\sqrt{4-x^2}}\\,dx$ yang tampak sukar.',
        fix: 'Kalikan $y \\cdot ds$ TERLEBIH DAHULU—dalam soal luas permukaan UAS, faktor $y$ sering langsung mencoret akar penyebut pada $ds$!'
      }
    ],
    examples: [
      {
        title: 'Panjang Kurva dengan Trik Kuadrat Sempurna di Dalam Akar',
        difficulty: 'Wajib UAS',
        problem: 'Tentukan panjang busur eksak dari kurva $$y = \\frac{x^3}{6} + \\frac{1}{2x}, \\qquad 1 \\le x \\le 3$$',
        hint: 'Hitung $y\'$, jabarkan $(y\')^2$, lalu tambahkan $1$ sehingga suku tengah berubah dari $-\\frac{1}{2}$ menjadi $+\\frac{1}{2}$ dan faktorkan kembali sebagai kuadrat sempurna.',
        steps: [
          {
            label: 'Langkah 1 — Turunkan $y$',
            detail: '$$y\' = \\frac{3x^2}{6} - \\frac{1}{2x^2} = \\frac{x^2}{2} - \\frac{1}{2x^2}$$'
          },
          {
            label: 'Langkah 2 — Bentuk $1 + (y\')^2$ Menjadi Kuadrat Sempurna',
            detail: '$$1 + (y\')^2 = 1 + \\left(\\frac{x^4}{4} - \\frac{1}{2} + \\frac{1}{4x^4}\\right) = \\frac{x^4}{4} + \\frac{1}{2} + \\frac{1}{4x^4} = \\left(\\frac{x^2}{2} + \\frac{1}{2x^2}\\right)^2$$ Karena $x > 0$, $\\sqrt{1 + (y\')^2} = \\frac{x^2}{2} + \\frac{1}{2x^2}$.'
          },
          {
            label: 'Langkah 3 — Integralkan pada $[1, 3]$',
            detail: '$$L = \\int_1^3 \\left(\\frac{x^2}{2} + \\frac{1}{2}x^{-2}\\right)\\,dx = \\left[\\frac{x^3}{6} - \\frac{1}{2x}\\right]_1^3 = \\left(\\frac{27}{6} - \\frac{1}{6}\\right) - \\left(\\frac{1}{6} - \\frac{3}{6}\\right) = \\frac{26}{6} + \\frac{2}{6} = \\frac{14}{3}$$'
          }
        ],
        finalAnswer: '$$L = \\frac{14}{3}$$'
      },
      {
        title: 'Panjang Kurva Parametrik & Luas Permukaan Zona Bola',
        difficulty: 'Klasik UAS',
        problem: '(a) Tentukan panjang busur kurva parametrik $x(t) = t^2, \\; y(t) = \\frac{2}{3}t^3$ untuk $0 \\le t \\le \\sqrt{3}$.<br>(b) Tentukan luas permukaan benda putar yang terjadi bila $y = \\sqrt{4 - x^2}$ pada $[-1, 1]$ diputar mengelilingi sumbu-$x$.',
        hint: 'Untuk (a), keluarkan $4t^2$ dari akar lalu gunakan $u = 1 + t^2$. Untuk (b), sederhanakan $y\\sqrt{1+(y\')^2}$ hingga akarnya saling mencoret.',
        steps: [
          {
            label: 'Langkah 1 — Bagian (a): $ds$ Parametrik & Substitusi-$u$',
            detail: '$x\'(t) = 2t, \\; y\'(t) = 2t^2$. Pada $t \\ge 0$: $$ds = \\sqrt{4t^2 + 4t^4}\\,dt = 2t\\sqrt{1 + t^2}\\,dt$$ Misal $u = 1 + t^2, \\; du = 2t\\,dt$ ($t=0 \\Rightarrow u=1; \\; t=\\sqrt{3} \\Rightarrow u=4$): $$L = \\int_1^4 u^{1/2}\\,du = \\left[\\frac{2}{3}u^{3/2}\\right]_1^4 = \\frac{2}{3}(8 - 1) = \\frac{14}{3}$$'
          },
          {
            label: 'Langkah 2 — Bagian (b): Hitung $ds$ untuk $y = \\sqrt{4 - x^2}$',
            detail: '$y\' = \\frac{-x}{\\sqrt{4 - x^2}}$, sehingga $1 + (y\')^2 = 1 + \\frac{x^2}{4 - x^2} = \\frac{4}{4 - x^2}$, maka $ds = \\frac{2}{\\sqrt{4 - x^2}}\\,dx$.'
          },
          {
            label: 'Langkah 3 — Bagian (b): Kalikan $2\\pi y\\,ds$ & Integralkan',
            detail: '$$S = 2\\pi\\int_{-1}^{1} \\sqrt{4 - x^2}\\cdot\\frac{2}{\\sqrt{4 - x^2}}\\,dx = 2\\pi\\int_{-1}^{1} 2\\,dx = 8\\pi$$'
          }
        ],
        finalAnswer: '(a) $L = \\frac{14}{3}$; (b) $S = 8\\pi$.'
      }
    ]
  },

  {
    id: 'ch-5-5',
    number: '5.5',
    chapter: 5,
    chapterTitle: 'Aplikasi Integral',
    title: 'Usaha dan Gaya Fluida',
    examWeight: 'Guaranteed UAS',
    intuition: 'Gaya konstan memberi $W = F \\cdot d$. Saat gaya berubah (pegas), tiap lapisan air diangkat pada jarak berbeda (pemompaan tangki), atau kedalaman air bervariasi (pintu bendungan vertikal), iris sistem menjadi kepingan tipis yang gayanya hampir konstan, tulis $\\Delta W$ atau $\\Delta F$, lalu integralkan.',
    formulas: [
      {
        id: 'f-5-5-work',
        title: 'Usaha oleh Gaya Berubah',
        latex: 'W = \\int_a^b F(x)\\,dx',
        note: 'Satuan SI: Newton $\\times$ meter $=$ Joule ($\\text{J}$). Satuan British/US: pon $\\times$ kaki $= \\text{ft-lb}$.',
        tags: ['usaha', 'gaya berubah', 'work']
      },
      {
        id: 'f-5-5-hooke',
        title: 'Hukum Hooke (Pegas)',
        latex: 'F(x) = k\\,x \\implies W = \\int_{a}^{b} k\\,x\\,dx = \\frac{1}{2}k(b^2 - a^2)',
        note: '$x$ SELALU berupa pertambahan panjang DARI PANJANG ALAMI (tanpa tarikan), BUKAN panjang total pegas!',
        tags: ['hukum hooke', 'pegas', 'usaha']
      },
      {
        id: 'f-5-5-pump',
        title: 'Usaha Pemompaan Cairan dari Tangki',
        latex: 'W = \\int_a^b \\delta \\cdot A(y) \\cdot d_{\\text{angkat}}(y)\\,dy',
        note: '$\\delta = \\rho g$ = berat jenis (air: $9800\\text{ N/m}^3$ atau $62.4\\text{ lb/ft}^3$); $A(y)$ = luas irisan horizontal; $[a,b]$ = batas CAIRAN SAJA (bukan ruang kosong!).',
        tags: ['pemompaan', 'tangki', 'kerucut', 'setengah bola']
      },
      {
        id: 'f-5-5-fluid',
        title: 'Gaya Hidrostatis pada Pelat Vertikal Terendam',
        latex: 'F = \\int_a^b \\delta \\cdot h(y) \\cdot w(y)\\,dy',
        note: '$h(y)$ = kedalaman vertikal di bawah permukaan cairan; $w(y)$ = lebar horizontal pelat pada ketinggian $y$. Cek cepat: $F = \\delta \\cdot \\bar{h} \\cdot A_{\\text{pelat}}$.',
        tags: ['gaya fluida', 'tekanan hidrostatis', 'bendungan']
      }
    ],
    theorems: [
      {
        name: 'Hukum Pascal & Tekanan Hidrostatis',
        statement: 'Tekanan fluida pada kedalaman $h$ di bawah permukaan bebas adalah $P = \\delta h = \\rho g h$, bekerja sama besar ke segala arah dan tegak lurus pada permukaan yang terendam.',
        conditions: 'Pelat vertikal wajib diintegralkan karena kedalaman $h(y)$ berubah dari atas ke bawah; pelat horizontal pada kedalaman konstan $h$ cukup $F = \\delta h A$.',
        insight: 'Untuk tangki kerucut, pakai kesebangunan segitiga ($r/y = R/H$). Untuk tangki setengah bola berjari-jari $R$, pakai Pythagoras ($r^2 = R^2 - y^2$).'
      }
    ],
    traps: [
      {
        title: 'Mengintegralkan Seluruh Tinggi Tangki Padahal Hanya Terisi Sebagian',
        mistake: 'Memakai batas $y = 0$ sampai $y = 10$ saat tangki setinggi $10\\text{ m}$ hanya berisi air hingga $8\\text{ m}$.',
        fix: 'Batas $[a,b]$ mengikuti POSISI AIR ($0$ sampai $8$); sedangkan jarak angkat $d(y) = 10 - y$ mengikuti TUJUAN PEMOMPAAN (bibir atas atau cerat)!'
      },
      {
        title: 'Memasukkan Panjang Total Pegas ke Hukum Hooke',
        mistake: 'Mengintegralkan $\\int_{10}^{14} kx\\,dx$ ketika pegas sepanjang $10\\text{ cm}$ diregangkan dari $10\\text{ cm}$ ke $14\\text{ cm}$.',
        fix: 'Ubah ke simpangan dari panjang alami dulu: $x$ berjalan dari $0$ sampai $0.04\\text{ m}$ (dan perhatikan konversi cm $\\to$ m!).'
      },
      {
        title: 'Memakai Massa Jenis $\\rho = 1000\\text{ kg/m}^3$ Tanpa Mengalikan $g = 9.8$',
        mistake: 'Lupa mengalikan $g$ pada soal SI (kurang faktor $9.8$), ATAU mengalikan $62.4\\text{ lb/ft}^3$ dengan $32$ (menggandakan gravitasi!).',
        fix: 'SI: $\\delta = \\rho g = 1000(9.8) = 9800\\text{ N/m}^3$. Satuan US: $\\delta = 62.4\\text{ lb/ft}^3$ sudah mencakup gravitasi!'
      }
    ],
    examples: [
      {
        title: 'Memompa Air dari Tangki Kerucut Terbalik yang Terisi Sebagian',
        difficulty: 'Wajib UAS',
        problem: 'Sebuah tangki kerucut tegak terbalik setinggi $10\\text{ m}$ dengan jari-jari atas $4\\text{ m}$ diisi air ($\\delta = 9800\\text{ N/m}^3$) hingga kedalaman $8\\text{ m}$. Tentukan usaha eksak untuk memompa seluruh air melewati bibir atas tangki.',
        hint: 'Tetapkan $y = 0$ di titik puncak bawah dan $y = 10$ di bibir atas. Gunakan kesebangunan segitiga $r(y) = \\frac{2}{5}y$, jarak angkat $10 - y$, dan batas air $[0, 8]$.',
        steps: [
          {
            label: 'Langkah 1 — Sumbu Koordinat & Jari-Jari Irisan',
            detail: 'Ambil $y = 0$ di puncak bawah, arah ke atas sehingga bibir atas $y = 10$ dan air mengisi $y \\in [0, 8]$. Dari kesebangunan segitiga: $$\\frac{r}{y} = \\frac{4}{10} \\implies r(y) = \\frac{2}{5}y, \\qquad A(y) = \\pi r^2 = \\frac{4\\pi}{25}y^2$$'
          },
          {
            label: 'Langkah 2 — Berat Lapisan Air & Jarak Angkat',
            detail: 'Berat lapisan: $\\Delta F = 9800\\cdot\\frac{4\\pi}{25}y^2\\Delta y = 1568\\pi y^2\\Delta y$. Jarak angkat ke bibir atas: $d(y) = 10 - y$.'
          },
          {
            label: 'Langkah 3 — Integralkan pada Kedalaman Air $[0, 8]$',
            detail: '$$W = \\int_0^8 1568\\pi y^2(10 - y)\\,dy = 1568\\pi\\left[\\frac{10}{3}y^3 - \\frac{y^4}{4}\\right]_0^8 = 1568\\pi\\left(\\frac{5120}{3} - 1024\\right) = \\frac{3{,}211{,}264\\pi}{3}\\text{ J} \\approx 3.36 \\times 10^6\\text{ J}$$'
          }
        ],
        finalAnswer: '$$W = \\frac{3{,}211{,}264\\pi}{3}\\text{ J} \\approx 3.363 \\times 10^6\\text{ J}$$'
      },
      {
        title: 'Gaya Hidrostatis pada Pintu Air Segitiga Vertikal',
        difficulty: 'Klasik UAS',
        problem: 'Sebuah pintu air segitiga vertikal memiliki sisi atas horizontal sepanjang $6\\text{ ft}$ tepat sejajar permukaan air dan titik puncak $4\\text{ ft}$ di bawah permukaan ($\\delta = 62.4\\text{ lb/ft}^3$). Hitung gaya fluida total pada satu sisi pintu tersebut.',
        hint: 'Ukur $y$ ke bawah dari permukaan air ($y=0$ ke $y=4$). Maka kedalaman $h(y) = y$, dan lebarnya menyusut linear dari $6$ ke $0$: $w(y) = \\frac{3}{2}(4-y)$.',
        steps: [
          {
            label: 'Langkah 1 — Nyatakan Kedalaman $h(y)$ dan Lebar $w(y)$',
            detail: 'Ambil $y = 0$ di permukaan air mengarah ke bawah sampai $y = 4$. Pada kedalaman $y$: $h(y) = y$. Dengan kesebangunan segitiga, $\\frac{w(y)}{6} = \\frac{4 - y}{4} \\implies w(y) = \\frac{3}{2}(4 - y)$.'
          },
          {
            label: 'Langkah 2 — Susun & Hitung Integral Gaya',
            detail: '$$F = \\int_0^4 62.4 \\cdot y \\cdot \\frac{3}{2}(4 - y)\\,dy = 93.6\\int_0^4 (4y - y^2)\\,dy = 93.6\\left[2y^2 - \\frac{y^3}{3}\\right]_0^4 = 93.6\\left(32 - \\frac{64}{3}\\right) = 93.6\\cdot\\frac{32}{3} = 998.4\\text{ lb}$$'
          },
          {
            label: 'Langkah 3 — Cek Cepat via Rumus Pusat Massa',
            detail: 'Luas $A = \\frac{1}{2}(6)(4) = 12\\text{ ft}^2$, kedalaman sentroid segitiga $\\bar{h} = \\frac{1}{3}(4) = \\frac{4}{3}\\text{ ft}$. Cek: $\\delta\\bar{h}A = 62.4\\cdot\\frac{4}{3}\\cdot 12 = 998.4\\text{ lb}$ ✓.'
          }
        ],
        finalAnswer: '$$F = 998.4\\text{ lb}$$'
      }
    ]
  },

  {
    id: 'ch-5-6',
    number: '5.6',
    chapter: 5,
    chapterTitle: 'Aplikasi Integral',
    title: 'Momen, Pusat Massa & Teorema Pappus',
    examWeight: 'High Yield',
    intuition: 'Pusat massa adalah titik keseimbangan tepat di mana kawat atau pelat logam datar dapat berdiri setimbang di ujung jarum. Bila rapat massa seragam, faktor $\\delta$ saling mencoret menyisakan geometri murni (sentroid), dan Teorema Pappus mengubah sentroid menjadi volume benda putar 3D secara instan!',
    formulas: [
      {
        id: 'f-5-6-discrete',
        title: 'Pusat Massa Sistem Partikel Diskrit',
        latex: '\\bar{x} = \\frac{M_y}{m} = \\frac{\\sum_{i=1}^n m_i x_i}{\\sum_{i=1}^n m_i}, \\qquad \\bar{y} = \\frac{M_x}{m} = \\frac{\\sum_{i=1}^n m_i y_i}{\\sum_{i=1}^n m_i}',
        note: 'Hati-hati indeks: $M_y$ (momen TERHADAP sumbu-$y$) memakai lengan jarak $x$, sehingga $\\bar{x} = M_y / m$!',
        tags: ['diskrit', 'pusat massa', 'momen']
      },
      {
        id: 'f-5-6-rod',
        title: 'Batang 1D dengan Rapat Massa Berubah $\\delta(x)$',
        latex: 'm = \\int_a^b \\delta(x)\\,dx, \\qquad \\bar{x} = \\frac{1}{m}\\int_a^b x\\,\\delta(x)\\,dx',
        note: 'Rata-rata berbobot posisi $x$ dengan rapat massa $\\delta(x)$ sebagai bobotnya.',
        tags: ['batang', 'rapat massa', 'pusat massa']
      },
      {
        id: 'f-5-6-lamina',
        title: 'Sentroid Lamina Homogen 2D ($f(x) \\ge g(x)$)',
        latex: '\\bar{x} = \\frac{1}{A}\\int_a^b x\\,[f(x) - g(x)]\\,dx, \\qquad \\bar{y} = \\frac{1}{A}\\int_a^b \\frac{1}{2}\\Big([f(x)]^2 - [g(x)]^2\\Big)\\,dx',
        note: 'Mengapa $\\frac{1}{2}(f^2 - g^2)$? Titik tengah vertikal pita adalah $\\frac{f+g}{2}$ dikalikan tinggi pita $(f-g)$: $\\frac{f+g}{2}(f-g) = \\frac{1}{2}(f^2 - g^2)$!',
        tags: ['sentroid', 'lamina', 'pusat massa']
      },
      {
        id: 'f-5-6-pappus',
        title: 'Teorema Pappus (Jalan Pintas Volume)',
        latex: 'V = 2\\pi\\,\\bar{r}\\,A',
        note: 'Volume sama dengan (keliling lintasan sentroid $2\\pi\\bar{r}$) $\\times$ (luas daerah $A$). Berlaku dua arah—mencari $V$ dari sentroid, ATAU mencari sentroid dari $V$ yang diketahui!',
        tags: ['pappus', 'volume', 'torus', 'sentroid']
      }
    ],
    theorems: [
      {
        name: 'Teorema Pappus (Purcell Teorema A)',
        statement: 'Jika daerah bidang $R$ berluas $A$ terletak seluruhnya di satu sisi garis $L$ sebidang dan diputar mengelilingi $L$, maka volume benda putarnya adalah $V = 2\\pi\\bar{r}A$, dengan $\\bar{r}$ jarak tegak lurus sentroid $R$ ke garis $L$.',
        conditions: 'Garis $L$ TIDAK boleh memotong bagian dalam daerah $R$.',
        insight: 'Gunakan Pappus juga sebagai cek silang 10 detik untuk soal Cincin/Kulit Tabung setiap kali sentroid mudah diketahui lewat simetri!'
      },
      {
        name: 'Prinsip Kesimetrian Sentroid',
        statement: 'Jika suatu lamina homogen simetris terhadap garis $L$, maka sentroid $(\\bar{x}, \\bar{y})$ PASTI terletak pada garis $L$.',
        conditions: 'Memerlukan rapat massa homogen (konstan) $\\delta$.',
        insight: 'Selalu cari sumbu simetri SEBELUM menyusun integral—sering kali langsung memberi $\\bar{x}$ atau $\\bar{y}$ gratis.'
      }
    ],
    traps: [
      {
        title: 'Tertukar $M_x$ dan $M_y$',
        mistake: 'Menghitung $\\bar{x} = M_x / m$ alih-alih $M_y / m$.',
        fix: 'Momen TERHADAP sumbu-$y$ memakai jarak $x$ ke sumbu-$y$ $\\implies M_y$ menentukan $\\bar{x}$, sedangkan $M_x$ menentukan $\\bar{y}$.'
      },
      {
        title: 'Menulis $(f - g)^2$ Alih-Alih $(f^2 - g^2)$ pada $M_x$',
        mistake: 'Menggunakan $\\frac{1}{2}\\int (f(x) - g(x))^2\\,dx$ untuk momen terhadap sumbu-$x$.',
        fix: 'Titik tengah pita adalah $\\frac{f + g}{2}$ dan luasnya $(f - g)\\,dx$; hasil kalinya adalah $\\frac{1}{2}(f^2 - g^2)\\,dx$!'
      },
      {
        title: 'Tidak Mengecek Kelogisan Geometris $(\\bar{x}, \\bar{y})$',
        mistake: 'Menerima hasil $\\bar{y} = 12$ padahal seluruh daerah berada dalam rentang $y \\in [0, 4]$.',
        fix: 'Untuk daerah konveks, sentroid WAJIB berada di dalam kotak batas daerah—jadikan ini uji kewajaran wajib di setiap soal.'
      }
    ],
    examples: [
      {
        title: 'Sentroid Lamina Homogen Antara Parabola dan Garis',
        difficulty: 'Wajib UAS',
        problem: 'Tentukan sentroid $(\\bar{x}, \\bar{y})$ daerah homogen yang dibatasi oleh $y = 4 - x^2$ dan $y = x + 2$.',
        hint: 'Cari titik potong ($x = -2, 1$), hitung $A$, lalu $M_y = \\int x(f-g)\\,dx$ dan $M_x = \\frac{1}{2}\\int (f^2 - g^2)\\,dx$.',
        steps: [
          {
            label: 'Langkah 1 — Titik Potong & Luas $A$',
            detail: '$4 - x^2 = x + 2 \\implies (x+2)(x-1) = 0 \\implies x \\in [-2, 1]$, dengan $f(x) = 4 - x^2 \\ge g(x) = x + 2$. $$A = \\int_{-2}^{1} (2 - x - x^2)\\,dx = \\left[2x - \\frac{x^2}{2} - \\frac{x^3}{3}\\right]_{-2}^{1} = \\frac{7}{6} - \\left(-\\frac{20}{6}\\right) = \\frac{9}{2}$$'
          },
          {
            label: 'Langkah 2 — Momen $M_y$ dan $\\bar{x}$',
            detail: '$$M_y = \\int_{-2}^{1} x(2 - x - x^2)\\,dx = \\left[x^2 - \\frac{x^3}{3} - \\frac{x^4}{4}\\right]_{-2}^{1} = \\frac{5}{12} - \\frac{32}{12} = -\\frac{9}{4}$$ $$\\bar{x} = \\frac{M_y}{A} = \\frac{-9/4}{9/2} = -\\frac{1}{2}$$'
          },
          {
            label: 'Langkah 3 — Momen $M_x$ dan $\\bar{y}$',
            detail: '$$M_x = \\frac{1}{2}\\int_{-2}^{1} [(4 - x^2)^2 - (x + 2)^2]\\,dx = \\frac{1}{2}\\int_{-2}^{1} (x^4 - 9x^2 - 4x + 12)\\,dx$$ $$= \\frac{1}{2}\\left[\\frac{x^5}{5} - 3x^3 - 2x^2 + 12x\\right]_{-2}^{1} = \\frac{1}{2}\\left(\\frac{36}{5} - \\left(-\\frac{72}{5}\\right)\\right) = \\frac{54}{5}$$ $$\\bar{y} = \\frac{M_x}{A} = \\frac{54/5}{9/2} = \\frac{12}{5}$$'
          }
        ],
        finalAnswer: '$$(\\bar{x}, \\bar{y}) = \\left(-\\frac{1}{2}, \\; \\frac{12}{5}\\right)$$'
      },
      {
        title: 'Teorema Pappus — Volume Torus & Sentroid Setengah Lingkaran',
        difficulty: 'Klasik UAS',
        problem: '(a) Gunakan Teorema Pappus untuk mencari volume torus yang dibentuk dengan memutar cakram $(x - 5)^2 + y^2 \\le 4$ mengelilingi sumbu-$y$.<br>(b) Gunakan Pappus secara terbalik untuk membuktikan sentroid cakram setengah lingkaran atas $x^2 + y^2 \\le R^2, \\; y \\ge 0$ terletak di $\\bar{y} = \\frac{4R}{3\\pi}$.',
        hint: 'Untuk (a), langsung baca pusat $(5,0)$ dan jari-jari $r=2$. Untuk (b), memutar setengah lingkaran terhadap sumbu-$x$ membentuk bola bervolume $\\frac{4}{3}\\pi R^3$.',
        steps: [
          {
            label: 'Langkah 1 — Bagian (a): Volume Torus',
            detail: 'Cakram berjari-jari $r = 2$, luas $A = \\pi(2)^2 = 4\\pi$, dan sentroid di $(5, 0)$, sehingga jarak ke sumbu-$y$ adalah $\\bar{r} = 5$. Dengan Pappus: $$V = 2\\pi\\bar{r}A = 2\\pi(5)(4\\pi) = 40\\pi^2$$'
          },
          {
            label: 'Langkah 2 — Bagian (b): Pappus Terbalik untuk Setengah Lingkaran',
            detail: 'Karena simetri terhadap sumbu-$y$, $\\bar{x} = 0$. Memutar setengah lingkaran ($A = \\frac{1}{2}\\pi R^2$) mengelilingi sumbu-$x$ menghasilkan bola pejal bervolume $V = \\frac{4}{3}\\pi R^3$: $$\\frac{4}{3}\\pi R^3 = 2\\pi \\bar{y}\\left(\\frac{1}{2}\\pi R^2\\right) = \\pi^2 R^2 \\bar{y} \\implies \\bar{y} = \\frac{4R}{3\\pi}$$'
          }
        ],
        finalAnswer: '(a) $V = 40\\pi^2$; (b) $(\\bar{x}, \\bar{y}) = \\left(0, \\frac{4R}{3\\pi}\\right)$.'
      }
    ]
  },

  {
    id: 'ch-5-7',
    number: '5.7',
    chapter: 5,
    chapterTitle: 'Aplikasi Integral',
    title: 'Peluang & Peubah Acak Kontinu',
    examWeight: 'High Yield',
    intuition: 'Fungsi Kepadatan Peluang (PDF) kontinu $f(x)$ pada hakikatnya adalah kurva rapat massa 1D dengan massa total dinormalisasi menjadi $1$: peluang adalah luas di bawah $f(x)$, rataan $\\mu$ persis sama dengan pusat massa $\\bar{x}$, dan variansi $\\sigma^2$ mengukur sebaran massa di sekitar $\\mu$.',
    formulas: [
      {
        id: 'f-5-7-pdf',
        title: 'Syarat Sah Fungsi Kepadatan Peluang (PDF)',
        latex: 'f(x) \\ge 0 \\;\\; (\\forall x \\in \\mathbb{R}) \\qquad \\text{dan} \\qquad \\int_{-\\infty}^{\\infty} f(x)\\,dx = 1',
        note: 'Catatan: nilai $f(x)$ BOLEH melebihi $1$ pada suatu titik (mis. seragam pada $[0, 0.5]$ punya $f(x) = 2$); yang wajib sama dengan $1$ adalah INTEGRAL totalnya!',
        tags: ['pdf', 'peluang', 'normalisasi']
      },
      {
        id: 'f-5-7-prob',
        title: 'Peluang Selang & Aturan Titik Kontinu',
        latex: 'P(a \\le X \\le b) = \\int_a^b f(x)\\,dx = F(b) - F(a), \\qquad P(X = c) = 0',
        note: 'Karena $P(X = c) = 0$ pada peubah acak kontinu, tanda $<$ dan $\\le$ memberikan peluang yang SAMA PERSIS.',
        tags: ['peluang', 'cdf']
      },
      {
        id: 'f-5-7-cdf',
        title: 'Fungsi Distribusi Kumulatif (CDF)',
        latex: 'F(x) = P(X \\le x) = \\int_{-\\infty}^{x} f(t)\\,dt \\iff F\'(x) = f(x)',
        note: 'Selalu tulis $F(x)$ lengkap dalam 3 cabang ($0$ di bawah support, rumus integral di dalam support, $1$ di atas support)!',
        tags: ['cdf', 'tdk1', 'distribusi']
      },
      {
        id: 'f-5-7-mean-var',
        title: 'Rataan (Ekspektasi) & Rumus Cepat Variansi',
        latex: '\\mu = E(X) = \\int_{-\\infty}^{\\infty} x\\,f(x)\\,dx, \\qquad \\sigma^2 = \\text{Var}(X) = E(X^2) - \\mu^2 = \\int_{-\\infty}^{\\infty} x^2 f(x)\\,dx - \\mu^2',
        note: 'Rumus komputasi $E(X^2) - \\mu^2$ jauh lebih cepat dan minim salah hitung dibanding mengintegralkan $(x - \\mu)^2 f(x)$. Simpangan baku $\\sigma = \\sqrt{\\sigma^2}$.',
        tags: ['rataan', 'ekspektasi', 'variansi', 'simpangan baku']
      }
    ],
    theorems: [
      {
        name: 'Sifat Fungsi Distribusi Kumulatif Kontinu $F(x)$',
        statement: '$F(x)$ kontinu, tak-turun, $\\lim_{x\\to -\\infty} F(x) = 0$, $\\lim_{x\\to \\infty} F(x) = 1$, dan $F\'(x) = f(x)$ di setiap titik kekontinuan $f$ (melalui TDK I).',
        conditions: 'Median $m$ memenuhi $F(m) = \\frac{1}{2}$, yakni $\\int_{-\\infty}^{m} f(x)\\,dx = 0.5$.',
        insight: 'Jika soal memberi $F(x)$ alih-alih $f(x)$, cukup turunkan $f(x) = F\'(x)$ pada selang support untuk memperoleh PDF-nya!'
      }
    ],
    traps: [
      {
        title: 'Lupa Menulis Cabang Ekor Saat Mendefinisikan $F(x)$',
        mistake: 'Hanya menulis $F(x) = \\frac{3}{4}x^2 - \\frac{1}{4}x^3$ tanpa menyertakan $F(x)=0$ untuk $x < 0$ dan $F(x)=1$ untuk $x > 2$.',
        fix: 'CDF terdefinisi di SELURUH $\\mathbb{R}$! Selalu tulis ketiga cabangnya secara eksplisit dan cek kekontinuan di ujung selang ($F(a)=0, F(b)=1$).'
      },
      {
        title: 'Lupa Mengurangkan $\\mu^2$ Saat Menghitung Variansi',
        mistake: 'Menjawab $E(X^2)$ langsung sebagai variansi $\\sigma^2$.',
        fix: 'Hitung $\\mu = \\int x f(x)\\,dx$ dan $E(X^2) = \\int x^2 f(x)\\,dx$ terpisah, lalu kurangkan: $\\sigma^2 = E(X^2) - \\mu^2$ (hasilnya wajib $\\ge 0$!).'
      },
      {
        title: 'Lupa Memverifikasi Syarat $f(x) \\ge 0$',
        mistake: 'Mencari $k$ dari $\\int f = 1$ tanpa menegaskan bahwa $f(x) \\ge 0$ di seluruh support.',
        fix: 'Tulis satu kalimat singkat bahwa $f(x) \\ge 0$ pada $[a,b]$ (misal $k = 3/4 > 0$ dan $x(2-x) \\ge 0$ pada $[0,2]$) demi nilai ketelitian penuh.'
      }
    ],
    examples: [
      {
        title: 'Normalisasi PDF, Menyusun CDF Lengkap & Menghitung Peluang',
        difficulty: 'Wajib UAS',
        problem: 'Suatu peubah acak kontinu $X$ memiliki fungsi kepadatan peluang $$f(x) = \\begin{cases} k\\,x(2 - x), & 0 \\le x \\le 2 \\\\ 0, & \\text{lainnya} \\end{cases}$$ Tentukan (a) konstanta $k$, (b) CDF lengkap $F(x)$, dan (c) $P(0.5 \\le X \\le 1.5)$.',
        hint: 'Normalisasi $\\int_0^2 kx(2-x)\\,dx = 1$, integralkan dari $0$ sampai $x$ untuk cabang tengah $F(x)$, lalu hitung $F(1.5) - F(0.5)$.',
        steps: [
          {
            label: 'Langkah 1 — Cari $k$ melalui $\\int_0^2 f(x)\\,dx = 1$',
            detail: '$$\\int_0^2 k(2x - x^2)\\,dx = k\\left[x^2 - \\frac{x^3}{3}\\right]_0^2 = k\\left(4 - \\frac{8}{3}\\right) = \\frac{4}{3}k = 1 \\implies k = \\frac{3}{4}$$ Karena $k > 0$ dan $x(2-x) \\ge 0$ pada $[0,2]$, maka $f(x) \\ge 0$ di mana-mana ✓.'
          },
          {
            label: 'Langkah 2 — Susun CDF Lengkap $F(x)$',
            detail: 'Untuk $0 \\le x \\le 2$: $$F(x) = \\int_0^x \\frac{3}{4}(2t - t^2)\\,dt = \\frac{3}{4}\\left[t^2 - \\frac{t^3}{3}\\right]_0^x = \\frac{3}{4}x^2 - \\frac{1}{4}x^3$$ Cek batas: $F(0) = 0$ dan $F(2) = 3 - 2 = 1$ ✓. Jadi: $$F(x) = \\begin{cases} 0, & x < 0 \\\\ \\frac{3}{4}x^2 - \\frac{1}{4}x^3, & 0 \\le x \\le 2 \\\\ 1, & x > 2 \\end{cases}$$'
          },
          {
            label: 'Langkah 3 — Evaluasi $P(0.5 \\le X \\le 1.5) = F(1.5) - F(0.5)$',
            detail: '$$F\\!\\left(\\frac{3}{2}\\right) = \\frac{27}{16} - \\frac{27}{32} = \\frac{27}{32}, \\qquad F\\!\\left(\\frac{1}{2}\\right) = \\frac{3}{16} - \\frac{1}{32} = \\frac{5}{32}$$ $$P(0.5 \\le X \\le 1.5) = \\frac{27}{32} - \\frac{5}{32} = \\frac{22}{32} = \\frac{11}{16}$$'
          }
        ],
        finalAnswer: '(a) $k = \\frac{3}{4}$; (b) $F(x) = \\frac{3}{4}x^2 - \\frac{1}{4}x^3$ pada $[0,2]$ ($0$ di kiri, $1$ di kanan); (c) $\\frac{11}{16} = 0.6875$.'
      },
      {
        title: 'Menghitung Rataan $\\mu$, Variansi $\\sigma^2$, dan Simpangan Baku $\\sigma$',
        difficulty: 'Standar UAS',
        problem: 'Untuk peubah acak $X$ dengan PDF $f(x) = \\frac{3}{4}x(2 - x)$ pada $[0, 2]$ ($0$ lainnya), tentukan rataan $\\mu = E(X)$, variansi $\\sigma^2$, dan simpangan baku $\\sigma$.',
        hint: 'Gunakan $E(X) = \\int_0^2 x f(x)\\,dx$, $E(X^2) = \\int_0^2 x^2 f(x)\\,dx$, dan $\\sigma^2 = E(X^2) - \\mu^2$.',
        steps: [
          {
            label: 'Langkah 1 — Hitung Rataan $\\mu = E(X)$',
            detail: '$$\\mu = \\frac{3}{4}\\int_0^2 (2x^2 - x^3)\\,dx = \\frac{3}{4}\\left[\\frac{2x^3}{3} - \\frac{x^4}{4}\\right]_0^2 = \\frac{3}{4}\\left(\\frac{16}{3} - 4\\right) = \\frac{3}{4}\\cdot\\frac{4}{3} = 1$$ (Juga terkonfirmasi langsung lewat kesimetrian $f$ terhadap $x = 1$!)'
          },
          {
            label: 'Langkah 2 — Hitung Momen Kedua $E(X^2)$',
            detail: '$$E(X^2) = \\frac{3}{4}\\int_0^2 (2x^3 - x^4)\\,dx = \\frac{3}{4}\\left[\\frac{x^4}{2} - \\frac{x^5}{5}\\right]_0^2 = \\frac{3}{4}\\left(8 - \\frac{32}{5}\\right) = \\frac{3}{4}\\cdot\\frac{8}{5} = \\frac{6}{5}$$'
          },
          {
            label: 'Langkah 3 — Hitung Variansi $\\sigma^2$ & Simpangan Baku $\\sigma$',
            detail: '$$\\sigma^2 = E(X^2) - \\mu^2 = \\frac{6}{5} - 1^2 = \\frac{1}{5} = 0.2, \\qquad \\sigma = \\sqrt{\\frac{1}{5}} = \\frac{\\sqrt{5}}{5} \\approx 0.4472$$'
          }
        ],
        finalAnswer: '$$\\mu = 1, \\qquad \\sigma^2 = \\frac{1}{5}, \\qquad \\sigma = \\frac{\\sqrt{5}}{5}$$'
      }
    ]
  }
];
