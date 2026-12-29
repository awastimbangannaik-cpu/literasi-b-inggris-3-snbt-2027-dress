import { QuestionItem, StimulusGroup } from '../../types/exam';

export const PAIRED_GROUP: StimulusGroup = {
  id: 'paired',
  slideIndex: 1,
  slideTitle: 'Slide 2 · Paired Passages (Text 1 & Text 2)',
  rangeLabel: 'Soal 9–14',
  headerMotivation: 'Grammar boleh bikin pusing, tapi masa depan dan skor SNBT-mu jangan ikut pusing!',
  footerMotivation: 'Dua teks sekaligus? Santai! Anggap saja kamu sedang jadi hakim yang membandingkan dua saksi.',
  questionIds: [9, 10, 11, 12, 13, 14],
  stimulus: {
    type: 'paired-texts',
    label: 'STIMULUS 2 · DUA TEKS AKADEMIK BERPASANGAN (SOAL 9–14)',
    title: 'Algorithmic Advertising & The Modern Attention Economy',
    sourceNote: 'Read both Text 1 and Text 2 carefully to answer Questions 9–14.',
    passages: [
      {
        heading: 'Text 1',
        subtitle: 'Precision Targeting in Retail Media Ecosystems',
        paragraphs: [
          'Algorithmic digital advertising denotes a marketing framework that deploys automated networks—spanning short-form video feeds, microblogging streams, and retail media portals—to connect commercial messages with prospective buyers swiftly while compressing the path from discovery to checkout.',
          'By aggregating multi-channel behavioral telemetry and predictive audience clusters, marketers can hyper-target micro-segments based on demographics, dwell time, and historical browsing intent. Consequently, campaigns cultivate richer two-way engagement and remain notably cost-efficient, frequently unlocking stronger returns per impression than untargeted broadcasts.',
          'For emerging firms seeking rapid traction in unfamiliar markets, algorithmic advertising has shifted from an optional experiment to a strategic necessity. Even established global leaders now allocate expanding shares of their budgets to dynamic social feeds so they can capture shifting consumer demand ahead of slower rivals.',
          'Because distribution algorithms and content formats evolve relentlessly, effective execution resists a single rigid formula. Campaigns perform best when marketers align creative formats closely with the distinct consumption norms of each platform rather than duplicating identical assets indiscriminately.',
          'Ultimately, when evaluating where to invest promotional capital, advertisers must recognize that each platform convenes a unique audience mindset. Auditing high-performing channels and structuring posts for genuine two-way dialogue allows brands to sustain attention among their most receptive cohorts.',
        ],
      },
      {
        heading: 'Text 2',
        subtitle: 'The Paradox of Saturation and Earned Attention',
        paragraphs: [
          'Just how dependable is algorithmic social advertising in practice? Today, paid social placements represent merely one lever within a deeply fragmented media landscape alongside audio podcasts, connected television, out-of-home displays, and organic community advocacy. In an era of unprecedented fragmentation, recent consumer polling reveals that 31% of active users report deliberate brand avoidance triggered by repetitive promotional prompts, even as budget-conscious shoppers remain responsive to transparently priced offers.',
          'Undeniably, paid impressions are rarely the sole catalyst prompting buyers to discover a new brand; most consumers cross-check peer reviews or independent forums before converting. Nevertheless, with hyper-optimized promotions flooding every scrollable inch of digital space, earning genuine cognitive attention—rather than merely purchasing impressions—has become the decisive differentiator.',
          'How, then, can organizations optimize their social presence to inspire rather than alienate audiences? Cross-market media analyses indicate that 29% of global respondents deliberately consult social platforms to investigate product specifications before buying, with Gen Z and millennials accounting for 64% of that investigative cohort. Notably, whereas older demographics maintain steadier, longer sessions across legacy networks, Gen Z users average fewer than 2.8 hours daily browsing multiple fragmented apps. Three strategic imperatives therefore emerge: elevate contextual relevance over sheer frequency, remove checkout friction, and embed verifiable educational utility into brand messaging.',
        ],
        highlightedSentence:
          'Nevertheless, with hyper-optimized promotions flooding every scrollable inch of digital space, earning genuine cognitive attention—rather than merely purchasing impressions—has become the decisive differentiator.',
      },
    ],
  },
};

export const PAIRED_QUESTIONS: QuestionItem[] = [
  {
    id: 9,
    number: 9,
    groupId: 'paired',
    competency: 'Supporting Details · Text 1 Analysis',
    difficultyLabel: 'Sulit',
    questionType: 'Pilihan Ganda',
    prompt:
      'According to Text 1, what is the primary operational objective of aggregating multi-channel behavioral telemetry and predictive clusters?',
    options: [
      {
        letter: 'A',
        text: 'To pin down narrow audience segments and serve tailored messaging aligned with user intent.',
      },
      {
        letter: 'B',
        text: 'To manufacture identical creative campaigns across every competing social platform simultaneously.',
      },
      {
        letter: 'C',
        text: 'To override consumer demographics and compel reluctant audiences to abandon organic forums.',
      },
      {
        letter: 'D',
        text: 'To minimize two-way interaction so that brands rely solely on passive broadcast impressions.',
      },
      {
        letter: 'E',
        text: 'To inflate customer acquisition spending while limiting promotional visibility to legacy networks.',
      },
    ],
    correctOption: 'A',
    irt: { a: 1.3, b: 0.4 },
    formalExplanation: {
      stimulusAnalysis:
        'Pertanyaan ini secara eksplisit merujuk pada informasi spesifik di Text 1 mengenai fungsi pengumpulan telemetri perilaku dan klaster prediktif.',
      keyInformation:
        'Text 1, Paragraf 2: "By aggregating multi-channel behavioral telemetry and predictive audience clusters, marketers can hyper-target micro-segments based on demographics, dwell time, and historical browsing intent."',
      questionIntent:
        'Menguji ketepatan parafrase detail kausal dalam teks akademik tanpa terjebak pada kata-kata serupa yang membalikkan makna.',
      logicalConnection:
        '"Hyper-target micro-segments" setara dengan "pin down narrow audience segments", dan menyesuaikan berdasarkan "demographics, dwell time, and historical browsing intent" setara dengan "serve tailored messaging aligned with user intent".',
      optionEvaluations: [
        { letter: 'A', verdict: 'correct', analysis: 'Menyajikan padanan akurat untuk tujuan penargetan mikro dan penyajian pesan personal berdasarkan minat pengguna.' },
        { letter: 'B', verdict: 'incorrect', analysis: 'Bertentangan dengan Paragraf 4 yang justru melarang duplikasi aset identik ("rather than duplicating identical assets indiscriminately").' },
        { letter: 'C', verdict: 'incorrect', analysis: 'Isu forum organik berasal dari Text 2 dan tidak ada klaim "override consumer demographics".' },
        { letter: 'D', verdict: 'incorrect', analysis: 'Justru kebalikannya: Paragraf 2 menegaskan kampanye membangun interaksi dua arah yang lebih kaya ("richer two-way engagement").' },
        { letter: 'E', verdict: 'incorrect', analysis: 'Teks menekankan efisiensi biaya ("notably cost-efficient"), bukan pembengkakan biaya akuisisi.' },
      ],
      conclusion: 'Tujuan utama pengumpulan data pada Text 1 adalah pilihan A.',
    },
    fastExplanation: {
      scanningStrategy: 'Temukan frasa persis "behavioral telemetry" di Text 1 (Paragraf 2), lalu baca 1 kalimat penuh setelah koma.',
      keywords: ['hyper-target micro-segments', 'historical browsing intent', 'richer two-way engagement'],
      relevantSection: 'Text 1, Paragraf 2, kalimat pertama.',
      eliminationTrick: 'Coret opsi bernada ekstrem atau kontradiktif: "identical" (B), "override/compel" (C), "minimize" (D), "inflate" (E).',
      snbtTip: 'Jika soal menyebut "According to Text 1", waspadai distraktor yang diam-diam menyelipkan istilah dari Text 2 (seperti "organic forums").',
    },
  },
  {
    id: 10,
    number: 10,
    groupId: 'paired',
    competency: 'Paraphrasing & Restatement',
    difficultyLabel: 'HOTS Tinggi',
    questionType: 'Pilihan Ganda',
    prompt:
      'Which of the following best restates the sentence "Nevertheless, with hyper-optimized promotions flooding every scrollable inch of digital space, earning genuine cognitive attention—rather than merely purchasing impressions—has become the decisive differentiator" in Text 2, Paragraph 2?',
    options: [
      {
        letter: 'A',
        text: 'Even though digital spaces remain empty, paying for extra ad impressions guarantees stronger consumer memory.',
      },
      {
        letter: 'B',
        text: 'Because advertisements now saturate virtually every online feed, advertisers should abandon paid media entirely.',
      },
      {
        letter: 'C',
        text: 'Although online feeds are crowded with finely tuned ads, securing authentic mental engagement matters more than simply buying exposure.',
      },
      {
        letter: 'D',
        text: 'While purchasing impressions used to require genuine cognitive effort, modern promotions now eliminate competition automatically.',
      },
      {
        letter: 'E',
        text: 'Because consumers prefer repetitive promotions, marketers differentiate themselves mainly by maximizing ad volume per scroll.',
      },
    ],
    correctOption: 'C',
    irt: { a: 1.55, b: 1.25 },
    formalExplanation: {
      stimulusAnalysis:
        'Kalimat target memuat kontras konseptual tajam antara realitas saturasi iklan ("hyper-optimized promotions flooding every scrollable inch") dan kunci keunggulan baru ("earning genuine cognitive attention" vs "merely purchasing impressions").',
      keyInformation:
        '"Nevertheless" (kontras) · "hyper-optimized promotions flooding" (iklan teroptimasi membanjiri feed) · "earning genuine cognitive attention" (meraih perhatian kognitif autentik) > "merely purchasing impressions" (sekadar membeli tayangan).',
      questionIntent:
        'Menguji kemampuan menguraikan kalimat majemuk bertingkat dan memilih parafrase yang mempertahankan hubungan kontras sekaligus hierarki makna secara utuh.',
      logicalConnection:
        'Restatement wajib memuat tiga elemen tanpa distorsi: (1) kondisi penuh/padat iklan teroptimasi, (2) penekanan pada keterlibatan perhatian nyata, dan (3) perbandingannya yang lebih unggul dibanding sekadar membeli tayangan/exposure.',
      optionEvaluations: [
        { letter: 'A', verdict: 'incorrect', analysis: 'Membalikkan fakta teks ("digital spaces remain empty") dan membalikkan hierarki nilai (impressions lebih penting).' },
        { letter: 'B', verdict: 'incorrect', analysis: 'Melakukan lompatan kesimpulan ekstrem ("abandon paid media entirely") yang tidak pernah dinyatakan kalimat asal.' },
        { letter: 'C', verdict: 'correct', analysis: 'Mempertahankan konsesi ("Although"), kondisi padat ("crowded with finely tuned ads"), dan perbandingan inti ("securing authentic mental engagement matters more than simply buying exposure").' },
        { letter: 'D', verdict: 'incorrect', analysis: 'Mengubah hubungan logika secara kacau dan menambahkan klaim "eliminate competition automatically".' },
        { letter: 'E', verdict: 'incorrect', analysis: 'Bertolak belakang dengan Text 2 (31% menghindari merek karena iklan repetitif) serta kalimat target.' },
      ],
      conclusion: 'Parafrase paling setia dan akurat adalah pilihan C.',
    },
    fastExplanation: {
      scanningStrategy: 'Pecah kalimat asli menjadi rumus: [KONDISI: feed penuh iklan canggih] → [INTI: A lebih menentukan daripada B].',
      keywords: ['Nevertheless', 'flooding', 'genuine cognitive attention', 'rather than merely purchasing impressions'],
      relevantSection: 'Text 2, Paragraf 2, kalimat kedua (disorot di teks).',
      eliminationTrick: 'Uji rumus A > B! Hanya C yang menyatakan perhatian/engagement > pembelian exposure.',
      snbtTip: 'Di soal restatement SNBT, kata "rather than" wajib terjemah menjadi perbandingan ("more than", "instead of", "rather than"), bukan klaim absolut.',
    },
  },
  {
    id: 11,
    number: 11,
    groupId: 'paired',
    competency: "Author's Purpose · Text 2",
    difficultyLabel: 'Sulit',
    questionType: 'Pilihan Ganda',
    prompt:
      "The author's overriding purpose in writing Text 2 is to...",
    options: [
      {
        letter: 'A',
        text: 'urge businesses to reallocate their entire marketing budget away from digital platforms toward podcasts.',
      },
      {
        letter: 'B',
        text: 'chronicle the historical invention of short-form video platforms and legacy social networks.',
      },
      {
        letter: 'C',
        text: 'demonstrate why Gen Z consumers refuse to investigate product details prior to purchase.',
      },
      {
        letter: 'D',
        text: 'persuade consumers that paid digital promotions are ethically harmful and legally deceptive.',
      },
      {
        letter: 'E',
        text: 'critically assess the limits of social ad saturation and outline principles for making campaigns genuinely effective.',
      },
    ],
    correctOption: 'E',
    irt: { a: 1.4, b: 0.8 },
    formalExplanation: {
      stimulusAnalysis:
        'Struktur Text 2 mengikuti pola masalah–evaluasi–solusi: (P1) mempertanyakan efektivitas dan menyebut kejenuhan 31%; (P2) menyoroti pentingnya meraih perhatian kognitif di tengah banjir iklan; (P3) menjawab "How, then, can organizations optimize..." lewat tiga prinsip strategis.',
      keyInformation:
        'Pertanyaan pembuka "Just how dependable..." dan penutup "Three strategic imperatives therefore emerge: elevate contextual relevance... remove checkout friction, and embed verifiable educational utility..."',
      questionIntent:
        'Membedakan tujuan makro keseluruhan teks dari detail kecil di salah satu paragraf.',
      logicalConnection:
        'Seluruh teks bertujuan mengevaluasi secara kritis keterbatasan iklan akibat saturasi lalu menawarkan pedoman praktis agar iklan kembali efektif.',
      optionEvaluations: [
        { letter: 'A', verdict: 'incorrect', analysis: 'Podcast hanya disebut sebagai contoh lanskap media yang terfragmentasi, bukan tujuan pengalihan seluruh anggaran.' },
        { letter: 'B', verdict: 'incorrect', analysis: 'Teks tidak membahas sejarah penemuan platform video pendek sama sekali.' },
        { letter: 'C', verdict: 'incorrect', analysis: 'Kebalikannya: Gen Z dan milenial mencakup 64% pengguna yang justru aktif meriset spesifikasi produk.' },
        { letter: 'D', verdict: 'incorrect', analysis: 'Teks tidak menyinggung etika atau penipuan hukum (legally deceptive).' },
        { letter: 'E', verdict: 'correct', analysis: 'Menangkap secara presisi alur evaluasi kritis saturasi iklan (P1–P2) plus rekomendasi tiga prinsip efektivitas (P3).' },
      ],
      conclusion: 'Tujuan utama penulisan Text 2 adalah E.',
    },
    fastExplanation: {
      scanningStrategy: 'Baca kalimat pertama Paragraf 1 (pertanyaan inti) dan kalimat terakhir Paragraf 3 (kesimpulan solusi).',
      keywords: ['Just how dependable', 'How, then, can organizations optimize', 'Three strategic imperatives'],
      relevantSection: 'Kalimat pembuka P1 dan penutup P3 pada Text 2.',
      eliminationTrick: 'Eliminasi kata tak berdasar: "entire budget" (A), "historical invention" (B), "refuse" (C), "legally deceptive" (D).',
      snbtTip: 'Untuk "author\'s purpose", jawaban benar harus mencakup KESELURUHAN paragraf, bukan cuma 1 kalimat sampingan.',
    },
  },
  {
    id: 12,
    number: 12,
    groupId: 'paired',
    competency: 'Main Idea · Text 1',
    difficultyLabel: 'Menengah',
    questionType: 'Pilihan Ganda',
    prompt:
      'Which statement most accurately conveys the central thesis of Text 1?',
    options: [
      {
        letter: 'A',
        text: 'Algorithmic advertising delivers optimal commercial value when targeting strategies and content formats are tailored to each platform and its distinct audience.',
      },
      {
        letter: 'B',
        text: 'Interactive dialogue is the least consequential metric when evaluating the performance of emerging retail media portals.',
      },
      {
        letter: 'C',
        text: 'Established global brands have begun withdrawing from social feeds due to excessive creative production costs.',
      },
      {
        letter: 'D',
        text: 'Duplicating identical promotional messages across every digital network guarantees maximum conversion rates.',
      },
      {
        letter: 'E',
        text: 'Algorithmic social media marketing has completely eliminated the usefulness of all other advertising channels.',
      },
    ],
    correctOption: 'A',
    irt: { a: 1.28, b: 0.35 },
    formalExplanation: {
      stimulusAnalysis:
        'Text 1 menguraikan keunggulan efisiensi penargetan algoritmik (P1–P3), lalu menegaskan syarat keberhasilannya yaitu keselarasan format kreatif dan norma audiens tiap platform (P4–P5).',
      keyInformation:
        'P4: "Campaigns perform best when marketers align creative formats closely with the distinct consumption norms of each platform..." | P5: "each platform convenes a unique audience mindset."',
      questionIntent:
        'Mengidentifikasi tesis sentral yang menyeimbangkan manfaat dan prasyarat pelaksanaan tanpa jatuh ke klaim absolut.',
      logicalConnection:
        'Opsi A merangkum dua pilar utama Text 1: nilai komersial optimal melalui penargetan plus keharusan menyesuaikan format konten dengan karakteristik masing-masing platform dan audiens.',
      optionEvaluations: [
        { letter: 'A', verdict: 'correct', analysis: 'Merangkum secara menyeluruh gagasan efisiensi (P1–P3) sekaligus penyesuaian platform-audiens (P4–P5).' },
        { letter: 'B', verdict: 'incorrect', analysis: 'Bertentangan dengan P2 & P5 yang menempatkan dialog dua arah sebagai kunci keberlanjutan perhatian.' },
        { letter: 'C', verdict: 'incorrect', analysis: 'Kebalikannya: P3 menyatakan pemimpin global justru meningkatkan porsi anggaran ke feed sosial.' },
        { letter: 'D', verdict: 'incorrect', analysis: 'Ditolak tegas oleh P4 ("rather than duplicating identical assets indiscriminately").' },
        { letter: 'E', verdict: 'incorrect', analysis: 'Klaim "completely eliminated" tidak ada di Text 1 dan bahkan bertentangan dengan fakta fragmentasi media.' },
      ],
      conclusion: 'Tesis utama Text 1 dinyatakan secara paling tepat oleh pilihan A.',
    },
    fastExplanation: {
      scanningStrategy: 'Gabungkan klaim awal (nilai/keunggulan) + klaim akhir (syarat utama agar efektif).',
      keywords: ['align creative formats', 'distinct consumption norms', 'unique audience mindset'],
      relevantSection: 'Text 1, Paragraf 2, 4, dan 5.',
      eliminationTrick: 'Waspadai kata pengubah ekstrem: "least" (B), "withdrawing" (C), "identical" (D), "completely eliminated" (E).',
      snbtTip: 'Main idea yang baik selalu bernada moderat dan mencakup paragraf awal sampai akhir.',
    },
  },
  {
    id: 13,
    number: 13,
    groupId: 'paired',
    competency: 'Evaluating Stance · Supportive Evidence',
    difficultyLabel: 'Sulit',
    questionType: 'Pilihan Ganda',
    prompt:
      'Which excerpt from the paired passages most explicitly signals an affirmative, pro-adoption stance toward algorithmic digital advertising?',
    options: [
      {
        letter: 'A',
        text: '"Today, paid social placements represent merely one lever within a deeply fragmented media landscape."',
      },
      {
        letter: 'B',
        text: '"Recent consumer polling reveals that 31% of active users report deliberate brand avoidance triggered by repetitive promotional prompts."',
      },
      {
        letter: 'C',
        text: '"Paid impressions are rarely the sole catalyst prompting buyers to discover a new brand."',
      },
      {
        letter: 'D',
        text: '"For emerging firms seeking rapid traction in unfamiliar markets, algorithmic advertising has shifted from an optional experiment to a strategic necessity."',
      },
      {
        letter: 'E',
        text: '"Gen Z users average fewer than 2.8 hours daily browsing multiple fragmented apps."',
      },
    ],
    correctOption: 'D',
    irt: { a: 1.35, b: 0.65 },
    formalExplanation: {
      stimulusAnalysis:
        'Pertanyaan menguji kemampuan membedakan kalimat yang mendukung adopsi iklan algoritmik secara aktif dari kalimat yang bersifat membatasi, mengkritik, atau netral-deskriptif.',
      keyInformation:
        'Text 1, Paragraf 3: "For emerging firms seeking rapid traction in unfamiliar markets, algorithmic advertising has shifted from an optional experiment to a strategic necessity."',
      questionIntent:
        'Menilai sensitivitas siswa terhadap diksi evaluatif positif ("strategic necessity") dibandingkan diksi pembatas ("merely", "rarely") atau fakta netral.',
      logicalConnection:
        'Menyebut suatu instrumen sebagai "strategic necessity" (kebutuhan strategis yang wajib ditempuh) merupakan sinyal sikap paling eksplisit pro-adopsi.',
      optionEvaluations: [
        { letter: 'A', verdict: 'incorrect', analysis: 'Kata "merely one lever" justru mengecilkan/membatasi dominasi iklan sosial.' },
        { letter: 'B', verdict: 'incorrect', analysis: 'Mengangkat masalah kejenuhan dan penghindaran merek (indikasi kritik/risiko).' },
        { letter: 'C', verdict: 'incorrect', analysis: 'Menyatakan keterbatasan iklan berbayar sebagai pemicu tunggal.' },
        { letter: 'D', verdict: 'correct', analysis: 'Secara tegas membingkai iklan algoritmik sebagai kebutuhan strategis demi pertumbuhan cepat di pasar baru.' },
        { letter: 'E', verdict: 'incorrect', analysis: 'Merupakan statistik perilaku audiens yang bersifat deskriptif-netral.' },
      ],
      conclusion: 'Kutipan yang paling jelas menunjukkan sikap suportif adalah D.',
    },
    fastExplanation: {
      scanningStrategy: 'Cek konotasi tiap kutipan: mana yang bermakna (+), (-), atau netral (=)?',
      keywords: ['rapid traction', 'shifted from an optional experiment', 'strategic necessity'],
      relevantSection: 'Text 1, Paragraf 3, kalimat pertama.',
      eliminationTrick: 'Kata pembatas "merely" (A), "avoidance" (B), "rarely" (C) jelas bukan suportif. E hanya data jam layar netral.',
      snbtTip: 'Soal sikap penulis dapat diselesaikan cepat dengan menandai penanda sikap (attitudinal markers): "necessity", "indispensable", "vital" vs "merely", "rarely".',
    },
  },
  {
    id: 14,
    number: 14,
    groupId: 'paired',
    competency: 'Cross-Text Synthesis · Logical Conclusion',
    difficultyLabel: 'HOTS Tinggi',
    questionType: 'Pilihan Ganda',
    prompt:
      'Synthesizing insights across both Text 1 and Text 2, which conclusion is most logically defensible?',
    options: [
      {
        letter: 'A',
        text: 'Algorithmic advertising offers potent reach and targeting efficiency, yet its commercial payoff depends on overcoming feed saturation through platform-fit relevance and user value.',
      },
      {
        letter: 'B',
        text: 'Younger cohorts reject social media entirely during product research, forcing marketers to return exclusively to connected television.',
      },
      {
        letter: 'C',
        text: 'Because algorithmic targeting already guarantees high returns automatically, brands need not worry about ad fatigue or checkout friction.',
      },
      {
        letter: 'D',
        text: 'Legacy network users spend significantly less time on social platforms than Gen Z, rendering digital outreach obsolete for older audiences.',
      },
      {
        letter: 'E',
        text: 'Both authors firmly advise small companies to suspend online advertising until consumer polling shows zero brand avoidance.',
      },
    ],
    correctOption: 'A',
    irt: { a: 1.62, b: 1.48 },
    formalExplanation: {
      stimulusAnalysis:
        'Pertanyaan ini menuntut integrasi logis antara tesis optimistik bersyarat di Text 1 dan kritik kejenuhan berbasis data di Text 2.',
      keyInformation:
        'Text 1: efisien, hyper-targeting, butuh penyesuaian platform-audiens. | Text 2: saturasi tinggi & 31% ad fatigue, solusinya relevansi kontekstual, minim friksi checkout, dan nilai edukasi.',
      questionIntent:
        'Menguji kemampuan sintesis dua perspektif berbeda (potensi vs keterbatasan) ke dalam satu kesimpulan proporsional yang adil terhadap kedua teks.',
      logicalConnection:
        'Sintesis yang valid harus mempertahankan dua sisi: mengakui kekuatan jangkauan/efisiensi (Text 1) sekaligus menegaskan bahwa hasil nyata menuntut pengelolaan kejenuhan lewat relevansi dan nilai bagi pengguna (Text 2).',
      optionEvaluations: [
        { letter: 'A', verdict: 'correct', analysis: 'Menggabungkan secara akurat kontribusi Text 1 ("potent reach and targeting efficiency") dan Text 2 ("overcoming feed saturation through platform-fit relevance and user value").' },
        { letter: 'B', verdict: 'incorrect', analysis: 'Bertentangan dengan fakta bahwa Gen Z & milenial mencakup 64% pengguna yang meriset produk lewat media sosial.' },
        { letter: 'C', verdict: 'incorrect', analysis: 'Mengabaikan peringatan inti Text 2 tentang kejenuhan iklan dan friksi checkout.' },
        { letter: 'D', verdict: 'incorrect', analysis: 'Membalik fakta Text 2: pengguna lebih tua justru memiliki sesi lebih panjang dan stabil ("steadier, longer sessions").' },
        { letter: 'E', verdict: 'incorrect', analysis: 'Klaim "suspend online advertising" hingga 0% penghindaran tidak didukung oleh kedua penulis.' },
      ],
      conclusion: 'Kesimpulan lintas teks yang paling sah secara logis adalah A.',
    },
    fastExplanation: {
      scanningStrategy: 'Gunakan rumus sintesis: [Tesis Text 1] + [BUT / YET] + [Syarat/Catatan Text 2].',
      keywords: ['potent reach', 'yet', 'feed saturation', 'platform-fit relevance and user value'],
      relevantSection: 'Integrasi Text 1 (P2–P4) dan Text 2 (P1–P3).',
      eliminationTrick: 'Eliminasi opsi yang menyangkal salah satu teks atau menggunakan kata ekstrem ("entirely", "automatically", "exclusively", "obsolete", "zero").',
      snbtTip: 'Jawaban benar soal sintesis 2 teks di SNBT hampir selalu memuat konjungsi keseimbangan seperti "yet", "although", atau "while".',
    },
  },
];
