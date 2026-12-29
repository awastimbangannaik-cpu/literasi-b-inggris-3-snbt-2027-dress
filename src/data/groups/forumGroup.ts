import { QuestionItem, StimulusGroup } from '../../types/exam';

export const FORUM_GROUP: StimulusGroup = {
  id: 'forum',
  slideIndex: 0,
  slideTitle: 'Slide 1 · Online Health Forum Thread',
  rangeLabel: 'Soal 1–8',
  headerMotivation: 'Jangan takut teks panjang. Yang pendek itu waktu ujian, bukan masa depanmu!',
  footerMotivation: 'Kalau jawaban belum ketemu, jangan panik—Sherlock Holmes juga baca petunjuk sampai titik terakhir.',
  questionIds: [1, 2, 3, 4, 5, 6, 7, 8],
  stimulus: {
    type: 'table',
    label: 'STIMULUS 1 · TABEL DISKUSI FORUM (SOAL 1–8)',
    title: 'Pediatric Symptom Inquiry — Parent Community Thread',
    sourceNote: 'Adapted online discussion board · Read all entries carefully before answering Questions 1–8.',
    columnHeaders: ['Participant', 'Forum Post'],
    rows: [
      {
        author: 'Raka',
        roleLabel: 'Original Poster',
        message:
          "Hi everyone, I'm hoping to hear from parents who have navigated something comparable. For the past four months, my 6-year-old son has experienced intermittent bouts of post-meal dizziness, mild upper-abdominal cramps, and sudden pallor—episodes that now seem to be intensifying. We consulted two different clinic physicians, yet both performed cursory abdominal checks and casually dismissed the pattern as 'just a growth spurt.' Honestly, it feels unsettling. If trained doctors routinely brush off persistent signs like this, what realistic options are left for an ordinary parent?",
      },
      {
        author: 'Nadia',
        roleLabel: 'Responder',
        message:
          "I would insist on a follow-up consultation and specifically request screening for occult iron deficiency, celiac markers, or vestibular migraine. Given how recurrent this is, clinicians have no business choosing to gloss over symptoms that clearly disrupt your son's daily routine.",
        highlightTerm: 'gloss over',
      },
      {
        author: 'Dimas',
        roleLabel: 'Responder',
        message:
          'Maintain a structured written ledger noting meal contents, symptom onset intervals, daily water intake, and physical exertion levels. Above all, steer clear of unverified herbal tonics or anecdotal elimination diets—they rarely resolve the cause and can obscure diagnostic results.',
      },
      {
        author: 'Tari',
        roleLabel: 'Responder',
        message:
          'My 5-year-old niece exhibited nearly identical vague complaints and was sent home twice with reassuring platitudes. Three weeks later, she was admitted to pediatric emergency care with acute dehydration, relentless vomiting, and an orthostatic fainting episode requiring intravenous fluids.',
      },
      {
        author: 'Arif',
        roleLabel: 'Responder',
        message:
          "Consider installing the 'CarePulse Symptom Log' app. Start by capturing timestamped photos of every meal, rate dizziness intensity on a 1–5 severity slider, input fluid volume in milliliters, and export the seven-day trend summary as a PDF to hand directly to the specialist.",
      },
      {
        author: 'Clara',
        roleLabel: 'Responder',
        message:
          'It might also be worth weighing a psychosocial angle—did these flare-ups coincide with his transition into a demanding new primary school schedule? Anticipatory performance stress and morning social anxiety frequently surface as genuine physical discomfort in young children.',
      },
    ],
  },
};

export const FORUM_QUESTIONS: QuestionItem[] = [
  {
    id: 1,
    number: 1,
    groupId: 'forum',
    competency: 'Critical Reading · Problem Identification',
    difficultyLabel: 'Sulit',
    questionType: 'Pilihan Ganda',
    prompt:
      'Which of the following best encapsulates the central dilemma articulated by Raka at the outset of the thread?',
    options: [
      {
        letter: 'A',
        text: 'Deciding whether to transfer his son to a less academically demanding primary school.',
      },
      {
        letter: 'B',
        text: 'Feeling dismayed by superficial clinical evaluations while uncertain how to proceed when doctors downplay escalating symptoms.',
      },
      {
        letter: 'C',
        text: 'Receiving conflicting specialist diagnoses for confirmed celiac disease and vestibular migraine.',
      },
      {
        letter: 'D',
        text: 'Struggling to afford emergency intravenous treatment after repeated clinic referrals.',
      },
      {
        letter: 'E',
        text: 'Evaluating the comparative efficacy of unverified herbal remedies against prescribed medication.',
      },
    ],
    correctOption: 'B',
    irt: { a: 1.25, b: 0.45 },
    formalExplanation: {
      stimulusAnalysis:
        'Baris pertama tabel menampilkan unggahan Raka sebagai Original Poster yang menjelaskan gejala berulang pada putranya (pusing pascamakan, kram perut atas, pucat) serta pengalamannya ke dua dokter klinik.',
      keyInformation:
        'Kalimat kunci: "both performed cursory abdominal checks and casually dismissed the pattern as \'just a growth spurt.\' Honestly, it feels unsettling. If trained doctors routinely brush off persistent signs like this, what realistic options are left for an ordinary parent?"',
      questionIntent:
        'Pertanyaan menuntut identifikasi inti dilema (central dilemma) yang mencakup aspek emosional sekaligus kebingungan praktis di awal utas, bukan sekadar gejala fisik atau topik dari penanggap lain.',
      logicalConnection:
        'Raka memadukan dua keluhan utama: ketidakpuasan terhadap pemeriksaan dokter yang dangkal ("cursory") dan rasa terjebak/tidak pasti mengenai langkah lanjutan saat tenaga medis meremehkan gejala yang makin berat.',
      optionEvaluations: [
        {
          letter: 'A',
          verdict: 'incorrect',
          analysis: 'Isu sekolah baru hanya dimunculkan belakangan oleh Clara sebagai dugaan pemicu psikologis, bukan masalah yang disampaikan Raka.',
        },
        {
          letter: 'B',
          verdict: 'correct',
          analysis: 'Tepat merangkum dua pilar dilema Raka: kekecewaan terhadap evaluasi klinis yang dangkal ("superficial") dan kebingungan mengambil langkah lanjutan saat gejala terus memburuk.',
        },
        {
          letter: 'C',
          verdict: 'incorrect',
          analysis: 'Celiac dan vestibular migraine hanyalah kemungkinan pemeriksaan yang disarankan Nadia, belum pernah menjadi diagnosis yang diterima Raka.',
        },
        {
          letter: 'D',
          verdict: 'incorrect',
          analysis: 'Perawatan infus darurat berasal dari pengalaman keponakan Tari, bukan situasi keuangan maupun medis yang dialami Raka.',
        },
        {
          letter: 'E',
          verdict: 'incorrect',
          analysis: 'Larangan ramuan herbal berasal dari saran Dimas, tidak ada dalam unggahan pembuka Raka.',
        },
      ],
      conclusion: 'Pilihan B paling akurat dan utuh menangkap inti dilema dalam unggahan pembuka Raka.',
    },
    fastExplanation: {
      scanningStrategy: 'Karena soal menanyakan "at the outset of the thread", batasi fokus hanya pada baris pertama (Raka).',
      keywords: ['cursory checks', 'dismissed', 'unsettling', 'what realistic options are left'],
      relevantSection: 'Baris Raka, kalimat 3–5.',
      eliminationTrick: 'Eliminasi instan opsi yang mencuri kata dari penanggap lain: sekolah (Clara), celiac (Nadia), IV fluid (Tari), herbal (Dimas).',
      snbtTip: 'Di soal forum SNBT, distraktor paling sering meminjam fakta benar dari penanggap yang salah!',
    },
  },
  {
    id: 2,
    number: 2,
    groupId: 'forum',
    competency: 'Vocabulary in Context · Nuanced Meaning',
    difficultyLabel: 'Menengah',
    questionType: 'Pilihan Ganda',
    prompt:
      "In the context of Nadia's post, the phrasal verb \"gloss over\" is closest in meaning to...",
    options: [
      { letter: 'A', text: 'Document thoroughly' },
      { letter: 'B', text: 'Deliberately exaggerate' },
      { letter: 'C', text: 'Superficially dismiss' },
      { letter: 'D', text: 'Systematically prioritize' },
      { letter: 'E', text: 'Temporarily postpone' },
    ],
    correctOption: 'C',
    irt: { a: 1.15, b: 0.15 },
    formalExplanation: {
      stimulusAnalysis:
        'Dalam baris Nadia, terdapat kritik terhadap tenaga medis yang mengabaikan keluhan berulang yang mengganggu aktivitas harian anak.',
      keyInformation:
        '"clinicians have no business choosing to gloss over symptoms that clearly disrupt your son\'s daily routine."',
      questionIntent:
        'Menguji pemahaman makna idiomatis frasa verba dalam konteks klinis (mengabaikan secara dangkal atau menyepelekan persoalan serius).',
      logicalConnection:
        'Frasa "gloss over" bermakna membahas atau melewati sesuatu secara sepintas tanpa perhatian serius, sejalan dengan konteks "casually dismissed" pada unggahan Raka.',
      optionEvaluations: [
        { letter: 'A', verdict: 'incorrect', analysis: 'Berlawanan makna; mendokumentasikan secara menyeluruh adalah lawan dari mengabaikan.' },
        { letter: 'B', verdict: 'incorrect', analysis: 'Membesar-besarkan tidak sesuai karena dokter justru mengecilkan arti gejala.' },
        { letter: 'C', verdict: 'correct', analysis: '"Superficially dismiss" (mengabaikan/menyepelekan secara dangkal) merupakan padanan paling presisi dengan konteks kritik Nadia.' },
        { letter: 'D', verdict: 'incorrect', analysis: 'Memprioritaskan secara sistematis justru tindakan ideal yang diinginkan Nadia, bukan yang ia kritik.' },
        { letter: 'E', verdict: 'incorrect', analysis: 'Menunda sementara memberi kesan akan ditindaklanjuti nanti, sedangkan "gloss over" menekankan pengabaian tanpa pemeriksaan memadai.' },
      ],
      conclusion: 'Makna terdekat "gloss over" adalah C (Superficially dismiss).',
    },
    fastExplanation: {
      scanningStrategy: 'Gunakan teknik substitusi cepat: masukkan tiap opsi ke kalimat Nadia dan cek apakah nada protesnya tetap masuk akal.',
      keywords: ['no business choosing to', 'gloss over', 'clearly disrupt'],
      relevantSection: 'Baris Nadia, kalimat kedua.',
      eliminationTrick: 'Buang opsi bernada positif (A, D). Bandingkan C vs E: dokter sudah bilang "just a growth spurt", bukan menjadwalkan ulang—jadi C jauh lebih tajam.',
      snbtTip: 'Untuk vocab-in-context, selalu sejajarkan dengan kata senada di paragraf terdekat ("casually dismissed" = "superficially dismiss").',
    },
  },
  {
    id: 3,
    number: 3,
    groupId: 'forum',
    competency: 'Detail & Comparison · Experiential Parallel',
    difficultyLabel: 'Menengah',
    questionType: 'Pilihan Ganda',
    prompt:
      'Which participant recounts an analogous firsthand case involving a young child whose non-specific symptoms were similarly brushed aside?',
    options: [
      { letter: 'A', text: 'Nadia' },
      { letter: 'B', text: 'Dimas' },
      { letter: 'C', text: 'Tari' },
      { letter: 'D', text: 'Arif' },
      { letter: 'E', text: 'Clara' },
    ],
    correctOption: 'C',
    irt: { a: 1.05, b: -0.35 },
    formalExplanation: {
      stimulusAnalysis:
        'Pertanyaan meminta identifikasi partisipan yang membagikan kasus serupa dari pengalaman pribadi terkait anak kecil yang keluhan samar-samarnya diremehkan dokter.',
      keyInformation:
        'Unggahan Tari: "My 5-year-old niece exhibited nearly identical vague complaints and was sent home twice with reassuring platitudes."',
      questionIntent:
        'Membedakan antara penanggap yang memberi saran umum/hipotesis/aplikasi dengan penanggap yang memaparkan kasus paralel nyata.',
      logicalConnection:
        'Kesamaan pola: anak usia dini (6 tahun vs 5 tahun), keluhan samar ("vague complaints"), dan dua kali dipulangkan dokter dengan ucapan menenangkan yang meremehkan.',
      optionEvaluations: [
        { letter: 'A', verdict: 'incorrect', analysis: 'Nadia hanya memberi saran tindak lanjut pemeriksaan medis tanpa menceritakan kasus kerabatnya.' },
        { letter: 'B', verdict: 'incorrect', analysis: 'Dimas memberikan nasihat pencatatan manual dan larangan herbal, bukan cerita paralel.' },
        { letter: 'C', verdict: 'correct', analysis: 'Tari secara eksplisit membandingkan pengalaman keponakannya (5 tahun) yang memiliki keluhan hampir identik dan sama-sama dipulangkan dua kali.' },
        { letter: 'D', verdict: 'incorrect', analysis: 'Arif fokus merekomendasikan aplikasi digital untuk mencatat gejala.' },
        { letter: 'E', verdict: 'incorrect', analysis: 'Clara menawarkan sudut pandang psikososial terkait jadwal sekolah baru.' },
      ],
      conclusion: 'Partisipan yang dimaksud adalah Tari (C).',
    },
    fastExplanation: {
      scanningStrategy: 'Pindai kolom kanan untuk mencari subjek keluarga dan angka usia anak lain.',
      keywords: ['5-year-old niece', 'nearly identical vague complaints', 'sent home twice'],
      relevantSection: 'Baris Tari, kalimat pertama.',
      eliminationTrick: 'Hanya satu penanggap yang bercerita dalam bentuk lampau (past tense) tentang pengalaman nyata anak di keluarganya.',
      snbtTip: 'Kata "analogous firsthand case" hampir selalu berpasangan dengan pronoun "my" + cerita pengalaman pribadi.',
    },
  },
  {
    id: 4,
    number: 4,
    groupId: 'forum',
    competency: 'Evaluating Relevance · Argument Alignment',
    difficultyLabel: 'Sulit',
    questionType: 'Pilihan Ganda',
    prompt:
      "Whose contribution most directly addresses Raka's frustration with the doctors' superficial reassurance and lack of diagnostic action?",
    options: [
      { letter: 'A', text: 'Nadia' },
      { letter: 'B', text: 'Dimas' },
      { letter: 'C', text: 'Tari' },
      { letter: 'D', text: 'Arif' },
      { letter: 'E', text: 'Clara' },
    ],
    correctOption: 'A',
    irt: { a: 1.45, b: 0.95 },
    formalExplanation: {
      stimulusAnalysis:
        'Pertanyaan menuntut evaluasi relevansi tertinggi antara keluhan spesifik Raka mengenai sikap dokter yang pasif/dangkal dan respons para peserta.',
      keyInformation:
        'Raka: "both performed cursory abdominal checks and casually dismissed the pattern... If trained doctors routinely brush off persistent signs..." | Nadia: "I would insist on a follow-up consultation and specifically request screening... clinicians have no business choosing to gloss over symptoms..."',
      questionIntent:
        'Menguji kemampuan membedakan respons yang langsung menjawab inti masalah (tindak lanjut & penolakan sikap abai dokter) versus respons yang hanya mendukung secara tidak langsung.',
      logicalConnection:
        'Nadia secara langsung menanggapi dua elemen kekesalan Raka: ia menolak legitimasi pengabaian klinis dan menawarkan daftar uji diagnostik konkret untuk dituntut saat kunjungan ulang.',
      optionEvaluations: [
        { letter: 'A', verdict: 'correct', analysis: 'Nadia langsung menantang pengabaian dokter sekaligus menyebutkan langkah permintaan pemeriksaan spesifik (zat besi tersembunyi, celiac, migrain vestibular).' },
        { letter: 'B', verdict: 'incorrect', analysis: 'Dimas menyarankan pencatatan mandiri oleh orang tua dan menghindari herbal, belum menjawab langsung kegelisahan tentang rekomendasi medis.' },
        { letter: 'C', verdict: 'incorrect', analysis: 'Tari memperkuat urgensi kewaspadaan melalui kisah peringatan, tetapi tidak merumuskan tindakan terhadap sikap dokter sebagaimana Nadia.' },
        { letter: 'D', verdict: 'incorrect', analysis: 'Arif memberi alat bantu dokumentasi (aplikasi), bukan respons langsung terhadap kepasifan evaluasi klinis.' },
        { letter: 'E', verdict: 'incorrect', analysis: 'Clara mengusulkan faktor psikologis non-medis sehingga menjauh dari isu utama kualitas pemeriksaan dokter.' },
      ],
      conclusion: 'Respons paling relevan terhadap kekhawatiran Raka soal sikap dokter adalah Nadia (A).',
    },
    fastExplanation: {
      scanningStrategy: 'Cari penanggap yang menyebut kata "clinicians" atau "doctors" dan merespons langsung ke tindakan medis selanjutnya.',
      keywords: ['insist on a follow-up', 'specifically request screening', 'clinicians have no business'],
      relevantSection: 'Baris Nadia secara keseluruhan.',
      eliminationTrick: 'Hati-hati distraktor Tari (C): Tari berbagi kasus mirip (untuk Q3 & Q8), bukan memberi solusi langsung menghadapi rekomendasi dokter.',
      snbtTip: 'Untuk soal "most relevant response to X\'s concern", pilih jawaban yang langsung menyebutkan subjek X ("clinicians") plus solusi langsungnya.',
    },
  },
  {
    id: 5,
    number: 5,
    groupId: 'forum',
    competency: 'Locating Procedural Information',
    difficultyLabel: 'Menengah',
    questionType: 'Pilihan Ganda',
    prompt:
      'Which responder advocates using a digital platform while laying out sequential operational instructions?',
    options: [
      { letter: 'A', text: 'Nadia' },
      { letter: 'B', text: 'Dimas' },
      { letter: 'C', text: 'Tari' },
      { letter: 'D', text: 'Arif' },
      { letter: 'E', text: 'Clara' },
    ],
    correctOption: 'D',
    irt: { a: 1.0, b: -0.45 },
    formalExplanation: {
      stimulusAnalysis:
        'Pertanyaan mencari satu-satunya penanggap yang menggabungkan rekomendasi platform digital dengan instruksi operasional bertahap.',
      keyInformation:
        'Arif: "Consider installing the \'CarePulse Symptom Log\' app. Start by capturing timestamped photos... rate dizziness... input fluid volume... and export the seven-day trend summary as a PDF..."',
      questionIntent:
        'Membedakan saran pencatatan manual (Dimas) dari panduan aplikasi digital yang terperinci (Arif).',
      logicalConnection:
        'Frasa "Start by..." diikuti urutan kata kerja prosedural (capturing, rate, input, export) secara tepat mencerminkan "sequential operational instructions".',
      optionEvaluations: [
        { letter: 'A', verdict: 'incorrect', analysis: 'Nadia menyarankan tes skrining laboratorium, bukan aplikasi digital.' },
        { letter: 'B', verdict: 'incorrect', analysis: 'Dimas menyarankan buku catatan tertulis ("written ledger"), bukan platform digital.' },
        { letter: 'C', verdict: 'incorrect', analysis: 'Tari menyampaikan cerita darurat medis tanpa instruksi aplikasi.' },
        { letter: 'D', verdict: 'correct', analysis: 'Arif secara gamblang menamai aplikasi dan menjabarkan langkah penggunaan dari foto makanan hingga ekspor PDF.' },
        { letter: 'E', verdict: 'incorrect', analysis: 'Clara membahas kemungkinan stres sekolah, tanpa teknologi atau instruksi.' },
      ],
      conclusion: 'Penanggap yang dimaksud adalah Arif (D).',
    },
    fastExplanation: {
      scanningStrategy: 'Cari kata kunci teknologi seperti "app", "PDF", atau urutan langkah kerja.',
      keywords: ['CarePulse Symptom Log', 'app', 'Start by', 'export', 'PDF'],
      relevantSection: 'Baris Arif.',
      eliminationTrick: 'Jangan tertukar dengan Dimas (B) yang menyebut "written ledger" (buku catatan kertas, bukan digital).',
      snbtTip: 'Perhatikan pembeda halus "written ledger" vs "digital platform"—soal HOTS gemar menjebak dengan kategori yang mirip.',
    },
  },
  {
    id: 6,
    number: 6,
    groupId: 'forum',
    competency: "Author's Purpose · Rhetorical Function",
    difficultyLabel: 'Sulit',
    questionType: 'Pilihan Ganda',
    prompt:
      "What is Clara's primary rhetorical purpose in contributing to Raka's discussion thread?",
    options: [
      {
        letter: 'A',
        text: 'To challenge Raka for placing excessive academic expectations on a six-year-old.',
      },
      {
        letter: 'B',
        text: 'To definitively diagnose the boy with pediatric anxiety disorder based on school transitions.',
      },
      {
        letter: 'C',
        text: 'To propose a plausible non-pathological hypothesis explaining why the physical distress may occur.',
      },
      {
        letter: 'D',
        text: 'To advise Raka to ignore physical symptoms until the new school semester concludes.',
      },
      {
        letter: 'E',
        text: 'To prove that gastrointestinal issues among children are invariably triggered by social stress.',
      },
    ],
    correctOption: 'C',
    irt: { a: 1.38, b: 0.72 },
    formalExplanation: {
      stimulusAnalysis:
        'Clara menulis dengan modalitas hati-hati ("It might also be worth weighing", "frequently surface as") ketika mengaitkan gejala fisik dengan stres transisi sekolah.',
      keyInformation:
        '"It might also be worth weighing a psychosocial angle—did these flare-ups coincide with his transition into a demanding new primary school schedule? Anticipatory performance stress and morning social anxiety frequently surface as genuine physical discomfort..."',
      questionIntent:
        'Menilai ketepatan pemahaman derajat klaim (hedging language) dan fungsi retoris pesan Clara.',
      logicalConnection:
        'Karena menggunakan kata "might", "also be worth weighing", dan "frequently" (bukan "definitely" atau "invariably"), tujuan Clara adalah mengajukan hipotesis alternatif psikososial yang masuk akal, bukan mendiagnosis pasti atau menyalahkan.',
      optionEvaluations: [
        { letter: 'A', verdict: 'incorrect', analysis: 'Clara tidak menyalahkan atau menuduh Raka; nada tulisannya empatik dan konstruktif.' },
        { letter: 'B', verdict: 'incorrect', analysis: 'Kata "definitively diagnose" terlalu ekstrem dan bertentangan dengan kalimat tanya serta kata "might".' },
        { letter: 'C', verdict: 'correct', analysis: 'Tepat menangkap nada tentatif ("plausible hypothesis") dan sifat faktor psikososial sebagai alternatif non-patologis penyebab gejala fisik.' },
        { letter: 'D', verdict: 'incorrect', analysis: 'Clara tidak pernah menyarankan pengabaian gejala fisik.' },
        { letter: 'E', verdict: 'incorrect', analysis: 'Kata mutlak "invariably" bertentangan dengan kata "frequently" yang dipakai Clara.' },
      ],
      conclusion: 'Tujuan retoris Clara adalah C.',
    },
    fastExplanation: {
      scanningStrategy: 'Amati modal verb di awal kalimat Clara: "It might also be worth weighing...".',
      keywords: ['might', 'worth weighing', 'psychosocial angle', 'frequently surface'],
      relevantSection: 'Baris Clara.',
      eliminationTrick: 'Coret opsi dengan kata absolut ("definitively", "invariably", "excessive", "ignore"). Tersisa C!',
      snbtTip: 'Dalam SNBT Bahasa Inggris, bahasa tentatif (might, could, may, frequently) hampir tidak pernah cocok dengan opsi absolut (always, definitely, invariably).',
    },
  },
  {
    id: 7,
    number: 7,
    groupId: 'forum',
    competency: 'Tone & Attitude Analysis',
    difficultyLabel: 'HOTS Tinggi',
    questionType: 'Pilihan Ganda',
    prompt:
      "Which pair of adjectives most accurately characterizes the collective tone of the forum responses toward the child's recurring symptoms?",
    options: [
      { letter: 'A', text: 'Fatalistic and resigned' },
      { letter: 'B', text: 'Alarmist and accusatory' },
      { letter: 'C', text: 'Skeptical and dismissive' },
      { letter: 'D', text: 'Pragmatic and vigilant' },
      { letter: 'E', text: 'Detached and indifferent' },
    ],
    correctOption: 'D',
    irt: { a: 1.5, b: 1.15 },
    formalExplanation: {
      stimulusAnalysis:
        'Pertanyaan ini meminta sintesis nada dari KELIMA penanggap secara kolektif (Nadia, Dimas, Tari, Arif, Clara), bukan satu baris saja.',
      keyInformation:
        'Nadia mendorong pemeriksaan ulang; Dimas menyarankan pencatatan rapi & menghindari herbal; Tari mengingatkan lewat risiko nyata; Arif menawarkan alat pelacak; Clara mempertimbangkan pemicu stres secara tenang.',
      questionIntent:
        'Mengukur kemampuan menangkap nuansa sikap kolektif melalui diksi akademis berpasangan.',
      logicalConnection:
        'Seluruh respons bersikap solutif dan berbasis tindakan nyata ("pragmatic": log, app, follow-up screening) sekaligus berhati-hati serta waspada ("vigilant": jangan mengabaikan gejala, hindari ramuan tak teruji, perhatikan tanda bahaya).',
      optionEvaluations: [
        { letter: 'A', verdict: 'incorrect', analysis: 'Tidak ada yang pasrah ("fatalistic and resigned"); semua mendorong langkah proaktif.' },
        { letter: 'B', verdict: 'incorrect', analysis: 'Meskipun kisah Tari serius, nada keseluruhan tetap terukur, tidak panik berlebihan atau menuduh secara emosional.' },
        { letter: 'C', verdict: 'incorrect', analysis: 'Justru dokter di cerita Raka yang bersikap dismissive, bukan para anggota forum.' },
        { letter: 'D', verdict: 'correct', analysis: 'Tepat: "pragmatic" (memberi saran praktis & terukur) dan "vigilant" (waspada terhadap risiko dan pemicu tersembunyi).' },
        { letter: 'E', verdict: 'incorrect', analysis: 'Anggota forum menunjukkan kepedulian tinggi, bukan acuh tak acuh.' },
      ],
      conclusion: 'Pasangan kata sifat yang paling presisi menggambarkan nada kolektif forum adalah D (Pragmatic and vigilant).',
    },
    fastExplanation: {
      scanningStrategy: 'Kelompokkan sifat tiap penanggap dalam 1 kata: Nadia (tegas-solutif), Dimas (hati-hati), Tari (waspada), Arif (praktis), Clara (reflektif).',
      keywords: ['insist on follow-up', 'structured written ledger', 'export PDF', 'worth weighing'],
      relevantSection: 'Keseluruhan baris penanggap (Nadia s.d. Clara).',
      eliminationTrick: 'Uji nuansa positif vs negatif: keempat opsi lain (A, B, C, E) bernuansa negatif/destruktif, sedangkan semua penanggap membantu secara dewasa.',
      snbtTip: 'Jika soal meminta "collective tone", satu kata sifat yang hanya cocok untuk 1 penanggap (mis. "alarmist" untuk Tari) tidak boleh mengalahkan nuansa mayoritas.',
    },
  },
  {
    id: 8,
    number: 8,
    groupId: 'forum',
    competency: 'Evaluating Evidence · Argument Support',
    difficultyLabel: 'Sulit',
    questionType: 'Pilihan Ganda',
    prompt:
      'Who substantiates the urgency of taking vague pediatric symptoms seriously by presenting concrete, outcome-based evidence?',
    options: [
      { letter: 'A', text: 'Nadia' },
      { letter: 'B', text: 'Dimas' },
      { letter: 'C', text: 'Tari' },
      { letter: 'D', text: 'Arif' },
      { letter: 'E', text: 'Clara' },
    ],
    correctOption: 'C',
    irt: { a: 1.32, b: 0.6 },
    formalExplanation: {
      stimulusAnalysis:
        'Pertanyaan membedakan argumen yang murni berupa anjuran/opini dari argumen yang ditopang bukti konsekuensi nyata ("outcome-based evidence").',
      keyInformation:
        'Tari: "Three weeks later, she was admitted to pediatric emergency care with acute dehydration, relentless vomiting, and an orthostatic fainting episode requiring intravenous fluids."',
      questionIntent:
        'Menilai pemahaman siswa mengenai apa yang dimaksud bukti berbasis dampak/hasil nyata (empirical outcome evidence) dalam penalaran argumen.',
      logicalConnection:
        'Tari tidak sekadar berpendapat bahwa gejala harus diperhatikan; ia membuktikan risiko pengabaian melalui rangkaian kejadian terukur: rentang waktu 3 minggu → rawat IGD → dehidrasi akut, muntah, pingsan → terapi cairan IV.',
      optionEvaluations: [
        { letter: 'A', verdict: 'incorrect', analysis: 'Nadia menyebutkan opsi pemeriksaan medis, tetapi tidak menyertakan hasil kasus nyata sebagai bukti.' },
        { letter: 'B', verdict: 'incorrect', analysis: 'Dimas memberi peringatan umum tanpa memaparkan kejadian konkret.' },
        { letter: 'C', verdict: 'correct', analysis: 'Tari menyajikan bukti kasus nyata dengan urutan waktu dan dampak klinis terukur (IGD dan infus IV).' },
        { letter: 'D', verdict: 'incorrect', analysis: 'Arif memberikan langkah teknis penggunaan aplikasi, bukan bukti konsekuensi medis.' },
        { letter: 'E', verdict: 'incorrect', analysis: 'Clara mengemukakan hipotesis asosiasi umum antara stres dan keluhan fisik tanpa data kasus spesifik.' },
      ],
      conclusion: 'Penanggap yang menyertakan bukti berbasis hasil nyata adalah Tari (C).',
    },
    fastExplanation: {
      scanningStrategy: 'Cari indikator bukti nyata: durasi spesifik, lokasi perawatan, gejala klinis terukur, atau intervensi medis.',
      keywords: ['Three weeks later', 'admitted to pediatric emergency care', 'intravenous fluids'],
      relevantSection: 'Baris Tari, kalimat kedua.',
      eliminationTrick: 'Eliminasi kalimat berbentuk perintah (imperative) atau dugaan ("might", "consider", "I would"). Bukti selalu menyatakan fakta kejadian.',
      snbtTip: 'Pertanyaan "giving evidence" di SNBT mencari klaim yang sudah terjadi dan dapat diverifikasi—bukan sekadar saran masuk akal.',
    },
  },
];
