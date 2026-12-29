import { QuestionItem, StimulusGroup } from '../../types/exam';

export const SCIENCE_GROUP: StimulusGroup = {
  id: 'science',
  slideIndex: 2,
  slideTitle: 'Slide 3 · Academic Science Passage',
  rangeLabel: 'Soal 15–20',
  headerMotivation: 'Jangan asal pilih jawaban—ini SNBT, bukan memilih menu makan siang pas lapar!',
  footerMotivation: 'Enam soal terakhir! Fokus membaca, tajam menganalisis, dan jangan biarkan distraktor memperdaya!',
  questionIds: [15, 16, 17, 18, 19, 20],
  stimulus: {
    type: 'single-passage',
    label: 'STIMULUS 3 · TEKS AKADEMIK SAINS & KESEHATAN (SOAL 15–20)',
    title: 'Minimally Processed Cacao and Cardiometabolic Resilience',
    sourceNote: 'Science & public health synthesis · Read all four paragraphs carefully to answer Questions 15–20.',
    passage: {
      heading: 'Health Effects of Flavanol-Rich Cocoa',
      paragraphs: [
        'Beyond its culinary appeal and mild mood-lifting properties, minimally processed cacao has drawn sustained scientific attention for its potential physiological benefits—provided habitual intake remains moderate and avoids excessive refined sugar.',
        'European nutritional digests highlight a comprehensive meta-analysis pooling 34 observational and clinical investigations covering 14,820 adults. Analysts determined that consistent consumption of polyphenol-rich, non-alkalized cocoa corresponded with a 19% decline in oxidative stress biomarkers linked to premature cellular aging. According to Dr. Helena Ward of the Cardiovascular Nutrition Consortium, this protective profile stems largely from concentrated flavan-3-ols—especially epicatechin and procyanidins—compounds recognized for dampening low-grade inflammatory signaling and neutralizing reactive oxygen species.',
        'Complementing these pooled datasets, a randomized crossover trial led by Dr. Martin Alvarez assessed vascular endothelial reactivity among 28 healthy volunteers who ingested standardized cocoa infusions twice daily for ten consecutive days. Notably, flow-mediated dilation improved markedly only when the cacao remained unheated and un-alkalized (non-Dutched); preparations exposed to aggressive alkaline processing and boiling temperatures produced negligible vascular change because thermal degradation stripped away bioavailable flavanols.',
        'Meanwhile, longitudinal tracking reported by biomedical teams in Japan indicated that adults consuming more than 18 grams of high-cacao (at least 75%) dark chocolate or raw cacao nibs daily experienced a 23% lower incidence of age-related arterial stiffening. Independent cohort evaluations from the Boston Center for Preventive Medicine likewise suggest that disciplined daily flavanol intake can help stabilize insulin sensitivity, temper modest systolic blood pressure, and lower ischemic stroke vulnerability—while stressing that heavily sweetened commercial confectionery delivers none of these measurable advantages.',
      ],
    },
  },
};

export const SCIENCE_QUESTIONS: QuestionItem[] = [
  {
    id: 15,
    number: 15,
    groupId: 'science',
    competency: "Author's Attitude · Scientific Tone",
    difficultyLabel: 'Sulit',
    questionType: 'Pilihan Ganda',
    prompt:
      "Which adjective best captures the author's overarching attitude toward minimally processed cocoa consumption?",
    options: [
      { letter: 'A', text: 'Dogmatic' },
      { letter: 'B', text: 'Dismissive' },
      { letter: 'C', text: 'Measuredly favorable' },
      { letter: 'D', text: 'Indifferent' },
      { letter: 'E', text: 'Alarmist' },
    ],
    correctOption: 'C',
    irt: { a: 1.42, b: 0.92 },
    formalExplanation: {
      stimulusAnalysis:
        'Penulis memaparkan sejumlah bukti positif dari meta-analisis dan uji acak, tetapi secara disiplin menyertakan syarat batas: moderasi, rendah gula rafinasi, tidak diproses alkali/panas tinggi, dan peringatan soal permen manis komersial.',
      keyInformation:
        'P1: "potential physiological benefits—provided habitual intake remains moderate and avoids excessive refined sugar." | P4: "while stressing that heavily sweetened commercial confectionery delivers none of these measurable advantages."',
      questionIntent:
        'Membedakan dukungan ilmiah yang terukur/berbasis syarat ("measuredly favorable") dari sikap fanatik tanpa syarat atau penolakan.',
      logicalConnection:
        'Adanya dukungan data yang konsisten disertai catatan kehati-hatian ("provided", "potential", "may/can help", "none of these advantages" untuk cokelat manis) tepat disebut "measuredly favorable" (positif secara terukur/proporsional).',
      optionEvaluations: [
        { letter: 'A', verdict: 'incorrect', analysis: '"Dogmatic" berarti memaksa keyakinan tanpa kompromi atau bukti, bertolak belakang dengan nada hati-hati berbasis studi.' },
        { letter: 'B', verdict: 'incorrect', analysis: '"Dismissive" berarti meremehkan, padahal penulis menyajikan empat sumber riset kredibel yang mendukung manfaat kakao.' },
        { letter: 'C', verdict: 'correct', analysis: '"Measuredly favorable" tepat memotret sikap mendukung namun tetap terukur, objektif, dan bersyarat.' },
        { letter: 'D', verdict: 'incorrect', analysis: 'Penulis jelas menekankan implikasi penting pemrosesan dan kadar gula, sehingga tidak bersikap acuh.' },
        { letter: 'E', verdict: 'incorrect', analysis: 'Tidak ada nada menakut-nakuti atau peringatan bencana kesehatan dalam teks.' },
      ],
      conclusion: 'Sikap penulis paling tepat digambarkan sebagai C (Measuredly favorable).',
    },
    fastExplanation: {
      scanningStrategy: 'Periksa dua hal: arah dukungan teks (positif) + ada tidaknya syarat pembatas ("provided", "only when", "while stressing").',
      keywords: ['potential physiological benefits', 'provided', 'only when', 'while stressing'],
      relevantSection: 'Kalimat P1, P3, dan penutup P4.',
      eliminationTrick: 'Opsi bernada ekstrem/negatif (Dogmatic, Dismissive, Alarmist) serta acuh (Indifferent) langsung gugur untuk artikel sains populer berimbang.',
      snbtTip: 'Dalam teks sains SNBT, sikap penulis yang merujuk jurnal dan memberi syarat dosis hampir selalu bernuansa "cautiously/measuredly favorable" atau "analytical".',
    },
  },
  {
    id: 16,
    number: 16,
    groupId: 'science',
    competency: 'Quantitative Detail & Precision',
    difficultyLabel: 'Menengah',
    questionType: 'Pilihan Ganda',
    prompt:
      'What specific physiological outcome is associated with adults who consume more than 18 grams of high-cacao (≥75%) dark chocolate or raw cacao nibs daily?',
    options: [
      {
        letter: 'A',
        text: 'A complete reversal of all existing premature cellular aging across every organ system.',
      },
      {
        letter: 'B',
        text: 'A 23% lower risk of experiencing age-related stiffening of the arteries.',
      },
      {
        letter: 'C',
        text: 'A 19% rise in vascular dilation even when brewed in boiling water.',
      },
      {
        letter: 'D',
        text: 'A guaranteed immunity from ischemic stroke regardless of refined sugar intake.',
      },
      {
        letter: 'E',
        text: 'A noticeable increase in low-grade inflammatory signaling within ten consecutive days.',
      },
    ],
    correctOption: 'B',
    irt: { a: 1.18, b: 0.2 },
    formalExplanation: {
      stimulusAnalysis:
        'Pertanyaan ini menguji ketelitian membaca fakta kuantitatif spesifik (ambang >18 gram per hari kakao ≥75%) dan mencegah tercampurnya angka 19% dan 23% dari paragraf berbeda.',
      keyInformation:
        'P4: "adults consuming more than 18 grams of high-cacao (at least 75%) dark chocolate or raw cacao nibs daily experienced a 23% lower incidence of age-related arterial stiffening."',
      questionIntent:
        'Memverifikasi ketepatan pemasangan angka statistik, subjek penelitian, dan efek medis.',
      logicalConnection:
        'Ambang "more than 18 grams" berhubungan langsung dengan temuan tim Jepang yaitu "23% lower incidence of age-related arterial stiffening".',
      optionEvaluations: [
        { letter: 'A', verdict: 'incorrect', analysis: 'Klaim "complete reversal" dan "every organ system" dilebih-lebihkan; angka 19% di P2 pun hanya penurunan biomarker stres oksidatif.' },
        { letter: 'B', verdict: 'correct', analysis: 'Akurat sepenuhnya sesuai data kuantitatif Paragraf 4.' },
        { letter: 'C', verdict: 'incorrect', analysis: 'Mencampur angka 19% (P2) dengan studi air mendidih (P3) yang justru menghasilkan perubahan vaskular tak berarti ("negligible").' },
        { letter: 'D', verdict: 'incorrect', analysis: '"Guaranteed immunity" dan pengabaian gula rafinasi berlawanan langsung dengan isi teks.' },
        { letter: 'E', verdict: 'incorrect', analysis: 'Justru kebalikannya: flavan-3-ols meredam ("dampening") sinyal peradangan tingkat rendah, bukan meningkatkannya.' },
      ],
      conclusion: 'Hasil spesifik yang didukung teks adalah pilihan B.',
    },
    fastExplanation: {
      scanningStrategy: 'Cari langsung angka "18 grams" di Paragraf 4 lalu baca hingga titik.',
      keywords: ['more than 18 grams', 'at least 75%', '23% lower incidence', 'arterial stiffening'],
      relevantSection: 'Paragraf 4, kalimat pertama.',
      eliminationTrick: 'Waspadai teknik "cross-number blending" di opsi C (19% dari P2 ditempel ke studi panas P3). Coret kata absolut "complete", "guaranteed".',
      snbtTip: 'Jika ada beberapa persentase di satu teks, selalu tandai pemilik masing-masing angka: 19% = oxidative stress, 23% = arterial stiffening.',
    },
  },
  {
    id: 17,
    number: 17,
    groupId: 'science',
    competency: 'Conditional Relationship · Reading Carefully',
    difficultyLabel: 'Sulit',
    questionType: 'Pilihan Ganda',
    prompt:
      'Based on the randomized crossover trial described in Paragraph 3, cocoa infusion meaningfully elevates vascular endothelial dilation specifically when...',
    options: [
      {
        letter: 'A',
        text: 'it undergoes aggressive alkaline treatment to enhance chocolate aroma.',
      },
      {
        letter: 'B',
        text: 'it is mixed generously with refined commercial sugar before consumption.',
      },
      {
        letter: 'C',
        text: 'it is brewed briskly at boiling temperature twice a day for ten days.',
      },
      {
        letter: 'D',
        text: 'it is kept unheated and un-alkalized so that bioavailable flavanols remain intact.',
      },
      {
        letter: 'E',
        text: 'it is paired exclusively with raw cacao nibs from European suppliers.',
      },
    ],
    correctOption: 'D',
    irt: { a: 1.25, b: 0.42 },
    formalExplanation: {
      stimulusAnalysis:
        'Paragraf 3 menetapkan syarat ketat ("only when") agar fungsi dilatasi pembuluh darah (flow-mediated dilation) membaik secara nyata.',
      keyInformation:
        '"Notably, flow-mediated dilation improved markedly only when the cacao remained unheated and un-alkalized (non-Dutched); preparations exposed to aggressive alkaline processing and boiling temperatures produced negligible vascular change..."',
      questionIntent:
        'Menguji pemahaman syarat sebab-akibat eksklusif ("only when") serta alasan mekanistik di baliknya.',
      logicalConnection:
        'Panas tinggi dan alkalinisasi merusak flavanol bioaktif; oleh sebab itu, peningkatan dilatasi pembuluh darah hanya terjadi saat kakao tidak dipanaskan dan tidak mengalami proses alkali.',
      optionEvaluations: [
        { letter: 'A', verdict: 'incorrect', analysis: 'Proses alkali agresif justru disebut menghasilkan perubahan vaskular yang dapat diabaikan ("negligible").' },
        { letter: 'B', verdict: 'incorrect', analysis: 'Gula rafinasi secara konsisten diberi catatan negatif di P1 dan P4.' },
        { letter: 'C', verdict: 'incorrect', analysis: 'Suhu mendidih merusak flavanol akibat degradasi termal.' },
        { letter: 'D', verdict: 'correct', analysis: 'Merangkum secara presisi syarat "unheated and un-alkalized" beserta alasan ketersediaan hayati flavanol.' },
        { letter: 'E', verdict: 'incorrect', analysis: 'Teks tidak mensyaratkan pemasok asal Eropa maupun kombinasi khusus dengan raw nibs.' },
      ],
      conclusion: 'Syarat yang benar sesuai uji coba Paragraf 3 adalah pilihan D.',
    },
    fastExplanation: {
      scanningStrategy: 'Cari kata penanda syarat ketat "only when" di Paragraf 3.',
      keywords: ['only when', 'unheated and un-alkalized', 'non-Dutched', 'negligible'],
      relevantSection: 'Paragraf 3, kalimat kedua.',
      eliminationTrick: 'Buang lawan kata langsung dari "unheated" (boiling — C) dan "un-alkalized" (alkaline treatment — A).',
      snbtTip: 'Kata "only when" adalah tambang emas soal SNBT; hampir selalu diuji karena siswa terburu-buru melewati kata negasi "un-".',
    },
  },
  {
    id: 18,
    number: 18,
    groupId: 'science',
    competency: 'Causal Reasoning · Mechanism',
    difficultyLabel: 'Sulit',
    questionType: 'Pilihan Ganda',
    prompt:
      'Why does the author credit minimally processed cocoa with helping reduce long-term cardiometabolic and cellular damage?',
    options: [
      {
        letter: 'A',
        text: 'Because its alkaline additives permanently dissolve arterial plaque buildup.',
      },
      {
        letter: 'B',
        text: 'Because bioavailable flavan-3-ols such as epicatechin and procyanidins counteract oxidative stress and inflammation.',
      },
      {
        letter: 'C',
        text: 'Because boiling cacao releases refined sugars that stabilize systolic blood pressure.',
      },
      {
        letter: 'D',
        text: 'Because observational studies deliberately concealed negative cardiovascular outcomes.',
      },
      {
        letter: 'E',
        text: 'Because commercial confectionery boosts reactive oxygen species beneficial to healthy arteries.',
      },
    ],
    correctOption: 'B',
    irt: { a: 1.33, b: 0.58 },
    formalExplanation: {
      stimulusAnalysis:
        'Pertanyaan menuntut identifikasi mekanisme biokimia yang dikutip penulis sebagai penjelasan sebab-akibat di balik efek protektif kakao.',
      keyInformation:
        'P2: "this protective profile stems largely from concentrated flavan-3-ols—especially epicatechin and procyanidins—compounds recognized for dampening low-grade inflammatory signaling and neutralizing reactive oxygen species."',
      questionIntent:
        'Menguji kemampuan melacak penanda kausal ("stems largely from", "recognized for") dan membedakan senyawa pelindung dari zat perusak.',
      logicalConnection:
        'Mekanisme inti: flavan-3-ols (epicatechin & procyanidins) menetralkan spesies oksigen reaktif (stres oksidatif) dan meredam peradangan derajat rendah.',
      optionEvaluations: [
        { letter: 'A', verdict: 'incorrect', analysis: 'Zat alkali justru merusak flavanol, bukan melarutkan plak arteri.' },
        { letter: 'B', verdict: 'correct', analysis: 'Mengutip secara tepat mekanisme flavan-3-ols, epicatechin, dan procyanidins terhadap stres oksidatif dan inflamasi.' },
        { letter: 'C', verdict: 'incorrect', analysis: 'Gula rafinasi tidak dihasilkan dari merebus kakao dan justru meniadakan manfaat kesehatan.' },
        { letter: 'D', verdict: 'incorrect', analysis: 'Tidak ada indikasi manipulasi atau penyembunyian data negatif.' },
        { letter: 'E', verdict: 'incorrect', analysis: 'Reactive oxygen species justru harus dinetralkan, bukan ditingkatkan; dan permen manis tidak memberi manfaat.' },
      ],
      conclusion: 'Penjelasan kausal yang akurat adalah pilihan B.',
    },
    fastExplanation: {
      scanningStrategy: 'Untuk pertanyaan "Why...?", cari kata penghubung penyebab seperti "stems from", "due to", "attributed to".',
      keywords: ['stems largely from', 'flavan-3-ols', 'epicatechin', 'neutralizing reactive oxygen species'],
      relevantSection: 'Paragraf 2, kalimat ketiga.',
      eliminationTrick: 'Uji konsistensi biologis: inflamasi dan reactive oxygen species itu bersifat merusak—jadi jawaban benar pasti menyatakan mekanisme yang menurunkannya/menetralkannya.',
      snbtTip: 'Jika soal memakai nama senyawa asing, periksa apakah fungsi kata kerjanya ("dampening", "neutralizing" vs "boosting") selaras dengan teks.',
    },
  },
  {
    id: 19,
    number: 19,
    groupId: 'science',
    competency: 'Inference & Logical Conclusion',
    difficultyLabel: 'HOTS Tinggi',
    questionType: 'Pilihan Ganda',
    prompt:
      'What cautious conclusion can legitimately be drawn regarding individuals who maintain a moderate, long-term habit of consuming minimally processed cacao?',
    options: [
      {
        letter: 'A',
        text: 'They are assured of living entirely free from strokes and metabolic illness throughout life.',
      },
      {
        letter: 'B',
        text: 'They experience no physiological distinction whatsoever from people eating sugary candy bars.',
      },
      {
        letter: 'C',
        text: 'They are far more vulnerable to sudden arterial stiffening than non-consumers.',
      },
      {
        letter: 'D',
        text: 'They tend to cultivate modest protective defenses against several age-related vascular and metabolic risks.',
      },
      {
        letter: 'E',
        text: 'They should routinely substitute prescription cardiovascular medication with daily dark chocolate.',
      },
    ],
    correctOption: 'D',
    irt: { a: 1.48, b: 1.08 },
    formalExplanation: {
      stimulusAnalysis:
        'Pertanyaan ini meminta penarikan kesimpulan inferensial yang hati-hati ("cautious conclusion") berdasarkan keseluruhan paragraf.',
      keyInformation:
        'P2: 19% penurunan biomarker stres oksidatif; P3: perbaikan dilatasi pembuluh; P4: 23% penurunan kekakuan arteri, stabilisasi sensitivitas insulin, tekanan sistolik lebih moderat, penurunan kerentanan stroke iskemik.',
      questionIntent:
        'Memastikan siswa mampu membedakan kecenderungan probabilistik ilmiah ("tend to", "lower risk", "help stabilize") dari janji medis absolut.',
      logicalConnection:
        'Rangkaian bukti menunjukkan penguatan pertahanan protektif moderat terhadap sejumlah risiko vaskular dan metabolik, bukan kekebalan mutlak atau pengganti obat.',
      optionEvaluations: [
        { letter: 'A', verdict: 'incorrect', analysis: 'Kata "assured" dan "entirely free" melampaui bukti statistik (risiko turun 23%, bukan menjadi 0%).' },
        { letter: 'B', verdict: 'incorrect', analysis: 'Paragraf 4 justru membedakan tegas kakao murni dari permen komersial manis.' },
        { letter: 'C', verdict: 'incorrect', analysis: 'Membalik fakta: risiko kekakuan arteri justru 23% lebih rendah.' },
        { letter: 'D', verdict: 'correct', analysis: 'Mempertahankan bahasa probabilistik ilmiah ("tend to", "modest protective defenses", "several risks") yang selaras dengan keseluruhan teks.' },
        { letter: 'E', verdict: 'incorrect', analysis: 'Teks tidak pernah menganjurkan penggantian obat resep medis.' },
      ],
      conclusion: 'Kesimpulan inferensial yang sahih adalah pilihan D.',
    },
    fastExplanation: {
      scanningStrategy: 'Gunakan filter kata kunci kehati-hatian ("cautious conclusion" = cari hedging verbs seperti "tend to", "may", "modest").',
      keywords: ['tend to', 'modest protective defenses', 'several age-related vascular and metabolic risks'],
      relevantSection: 'Sintesis Paragraf 2, 3, dan 4.',
      eliminationTrick: 'Eliminasi kata mutlak: "assured/entirely" (A), "no distinction whatsoever" (B), kebalikan fakta (C), saran medis tanpa dasar (E).',
      snbtTip: 'Di soal inferensi SNBT, 80% distraktor gugur karena terlalu ekstrem atau membuat rekomendasi di luar teks.',
    },
  },
  {
    id: 20,
    number: 20,
    groupId: 'science',
    competency: 'Intended Audience · Practical Application',
    difficultyLabel: 'HOTS Tinggi',
    questionType: 'Pilihan Ganda',
    prompt:
      'Which group of readers is best positioned to derive practical benefit from the findings presented in this passage?',
    options: [
      {
        letter: 'A',
        text: 'Health-conscious adults who regularly consume cocoa and want evidence-based guidance on preparation and cacao content.',
      },
      {
        letter: 'B',
        text: 'Confectionery advertisers seeking scientific backing to promote heavily sweetened milk-chocolate bars.',
      },
      {
        letter: 'C',
        text: 'Pediatric trauma surgeons specializing exclusively in acute emergency interventions.',
      },
      {
        letter: 'D',
        text: 'Agricultural engineers researching cold-resistant wheat varieties in northern climates.',
      },
      {
        letter: 'E',
        text: 'Patients hoping to discontinue all prescribed blood-pressure medication immediately.',
      },
    ],
    correctOption: 'A',
    irt: { a: 1.36, b: 0.78 },
    formalExplanation: {
      stimulusAnalysis:
        'Artikel menyajikan panduan praktis yang langsung dapat diterapkan dalam konsumsi harian: pilih kakao ≥75%, tidak diproses alkali/tidak direbus mendidih, dan hindari gula rafinasi berlebih.',
      keyInformation:
        'P1 (moderasi & hindari gula berlebih), P3 (unheated & un-alkalized), P4 (>18g dark chocolate ≥75% / raw nibs; bukan permen manis komersial).',
      questionIntent:
        'Menentukan target pembaca yang paling relevan secara fungsional untuk mengambil sisi positif dan panduan terapan dari isi teks.',
      logicalConnection:
        'Orang dewasa yang peduli kesehatan serta rutin mengonsumsi kakao dapat langsung memakai kriteria kadar kakao, suhu penyajian, dan batasan gula dalam rutinitas dietnya.',
      optionEvaluations: [
        { letter: 'A', verdict: 'correct', analysis: 'Menjawab tepat siapa penerima manfaat praktis utama dari rincian kadar kakao, metode olah, dan batasan gula.' },
        { letter: 'B', verdict: 'incorrect', analysis: 'Berlawanan dengan peringatan tegas P4 bahwa permen manis komersial tidak memberikan manfaat apa pun.' },
        { letter: 'C', verdict: 'incorrect', analysis: 'Topik teks adalah pencegahan gizi jangka panjang pada orang dewasa, bukan bedah trauma darurat anak.' },
        { letter: 'D', verdict: 'incorrect', analysis: 'Sama sekali tidak terkait dengan gandum atau rekayasa iklim dingin.' },
        { letter: 'E', verdict: 'incorrect', analysis: 'Berisiko secara medis dan tidak pernah disarankan teks.' },
      ],
      conclusion: 'Kelompok pembaca yang paling tepat memperoleh manfaat positif dari bacaan adalah A.',
    },
    fastExplanation: {
      scanningStrategy: 'Tanyakan: "Siapa yang langsung bisa mengubah kebiasaan hariannya setelah membaca artikel ini?"',
      keywords: ['health-conscious adults', 'preparation', 'cacao content', 'evidence-based guidance'],
      relevantSection: 'Pesan terapan lintas P1, P3, dan P4.',
      eliminationTrick: 'Eliminasi profesi tak nyambung (C, D), pihak yang justru dikritik teks (B), dan tindakan berbahaya (E).',
      snbtTip: 'Untuk soal "who can take the positive side / intended readers", pilih kelompok yang selaras dengan topik utama DAN syarat praktik di teks.',
    },
  },
];
