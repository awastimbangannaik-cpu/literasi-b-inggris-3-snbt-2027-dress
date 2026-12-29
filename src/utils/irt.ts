import { OptionLetter, QuestionItem } from '../types/exam';

export interface CompetencyBreakdown {
  groupId: 'forum' | 'paired' | 'science';
  label: string;
  total: number;
  correct: number;
  incorrect: number;
  unanswered: number;
  accuracyPercent: number;
  avgDifficulty: number;
}

export interface IRTItemDiagnostic {
  questionId: number;
  number: number;
  competency: string;
  selectedOption: OptionLetter | null;
  correctOption: OptionLetter;
  isCorrect: boolean;
  isUnanswered: boolean;
  a: number;
  b: number;
  /** Expected probability of answering correctly given estimated theta */
  expectedProb: number;
}

export interface IRTReport {
  scaledScore: number;
  theta: number;
  standardError: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  totalQuestions: number;
  accuracyPercent: number;
  answeredAccuracyPercent: number;
  abilityLevel: string;
  abilitySummary: string;
  recommendations: string[];
  competencyBreakdown: CompetencyBreakdown[];
  itemDiagnostics: IRTItemDiagnostic[];
  simulationNote: string;
}

/**
 * 2-Parameter Logistic (2PL) probability of a correct response:
 * P(u_i = 1 | theta) = 1 / (1 + exp(-a_i * (theta - b_i)))
 * Unanswered items are scored as 0 (incorrect) under standard SNBT exam scoring.
 */
export function probability2PL(theta: number, a: number, b: number): number {
  const z = a * (theta - b);
  // Numerically stable logistic sigmoid
  if (z >= 0) {
    const expNeg = Math.exp(-z);
    return 1 / (1 + expNeg);
  }
  const expPos = Math.exp(z);
  return expPos / (1 + expPos);
}

/**
 * Standard normal density for EAP prior N(0, 1)
 */
function normalPrior(theta: number): number {
  return Math.exp(-0.5 * theta * theta) / Math.sqrt(2 * Math.PI);
}

/**
 * Maps latent ability theta (typically -3.2 .. +3.2) onto the 200..800 SNBT-style scale.
 * Calibrated so theta = 0 -> 500, SD = 100, clamped strictly to [200, 800].
 * Specifically, with a standard normal prior N(0,1), EAP theta typically spans [-2.2, +2.2],
 * so we use a 125-point multiplier per theta unit to utilize the 200..800 diagnostic range fairly.
 */
export function thetaToScaledScore(theta: number): number {
  const raw = Math.round(500 + theta * 125);
  return Math.max(200, Math.min(800, raw));
}

/**
 * Computes Expected A Posteriori (EAP) ability estimate under the 2PL IRT model
 * using Gauss-like uniform quadrature over [-4.0, +4.0] with 161 grid points.
 * EAP is strictly monotone with item difficulty weighting, avoids infinite MLE on
 * all-correct/all-wrong response vectors, and yields a posterior standard error.
 */
export function estimateThetaEAP(
  responses: Array<{ a: number; b: number; isCorrect: boolean }>
): { theta: number; standardError: number } {
  const minTheta = -4.0;
  const maxTheta = 4.0;
  const steps = 160;
  const stepSize = (maxTheta - minTheta) / steps;

  const logUnnorm: number[] = [];
  const grid: number[] = [];
  let maxLog = -Infinity;

  for (let i = 0; i <= steps; i++) {
    const t = minTheta + i * stepSize;
    grid.push(t);
    let logLik = Math.log(normalPrior(t));

    for (const item of responses) {
      const p = probability2PL(t, item.a, item.b);
      const clamped = Math.max(1e-12, Math.min(1 - 1e-12, p));
      logLik += item.isCorrect ? Math.log(clamped) : Math.log(1 - clamped);
    }

    logUnnorm.push(logLik);
    if (logLik > maxLog) {
      maxLog = logLik;
    }
  }

  let denom = 0;
  let num = 0;
  for (let i = 0; i <= steps; i++) {
    const w = Math.exp(logUnnorm[i] - maxLog);
    denom += w;
    num += grid[i] * w;
  }

  const theta = num / denom;

  let varNum = 0;
  for (let i = 0; i <= steps; i++) {
    const w = Math.exp(logUnnorm[i] - maxLog) / denom;
    const diff = grid[i] - theta;
    varNum += w * diff * diff;
  }

  const standardError = Math.sqrt(Math.max(0.01, varNum));
  return { theta, standardError };
}

function classifyAbility(scaledScore: number): { level: string; summary: string } {
  if (scaledScore >= 710) {
    return {
      level: 'Istimewa · Penalaran Kritis Tajam',
      summary:
        'Pola jawaban menunjukkan penguasaan kuat pada butir berdaya pembeda tinggi dan tingkat kesulitan HOTS. Anda konsisten membedakan bukti eksplisit dari distraktor halus.',
    };
  }
  if (scaledScore >= 620) {
    return {
      level: 'Sangat Baik · Siap Bersaing PTN Favorit',
      summary:
        'Kemampuan sintesis lintas teks dan inferensi sudah solid. Peningkatan pada soal berkesulitan tertinggi (b > 1.0) akan mendorong skor menuju zona aman atas.',
    };
  }
  if (scaledScore >= 520) {
    return {
      level: 'Baik · Fondasi Literasi Stabil',
      summary:
        'Pemahaman ide pokok dan pencarian informasi terarah berjalan baik, tetapi beberapa distraktor berbasis nuansa sikap penulis dan parafrase kompleks masih perlu diwaspadai.',
    };
  }
  if (scaledScore >= 420) {
    return {
      level: 'Cukup · Perlu Penguatan Analisis',
      summary:
        'Anda sudah menangkap sebagian konteks umum, namun ketelitian dalam menghubungkan syarat kausal dan nada penulis belum konsisten pada teks akademik panjang.',
    };
  }
  return {
    level: 'Perlu Penguatan Dasar',
    summary:
      'Gunakan pembahasan formal dan strategi cara cepat untuk melatih pemetaan ide utama, kata kunci kalimat bersyarat, dan eliminasi opsi ekstrem secara sistematis.',
  };
}

const GROUP_LABELS: Record<'forum' | 'paired' | 'science', string> = {
  forum: 'Forum Thread (Tabel · No. 1–8)',
  paired: 'Paired Passages (Text 1 & 2 · No. 9–14)',
  science: 'Teks Akademik Sains (No. 15–20)',
};

export function calculateIRTReport(
  questions: QuestionItem[],
  answers: Record<number, OptionLetter>
): IRTReport {
  let correctCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;

  const irtInputs = questions.map((q) => {
    const selected = answers[q.id] ?? null;
    const isUnanswered = selected === null;
    const isCorrect = !isUnanswered && selected === q.correctOption;

    if (isUnanswered) {
      unansweredCount += 1;
    } else if (isCorrect) {
      correctCount += 1;
    } else {
      incorrectCount += 1;
    }

    return { a: q.irt.a, b: q.irt.b, isCorrect };
  });

  const { theta, standardError } = estimateThetaEAP(irtInputs);
  const scaledScore = thetaToScaledScore(theta);
  const totalQuestions = questions.length;
  const answeredCount = correctCount + incorrectCount;
  const accuracyPercent = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const answeredAccuracyPercent =
    answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;

  const { level: abilityLevel, summary: abilitySummary } = classifyAbility(scaledScore);

  const itemDiagnostics: IRTItemDiagnostic[] = questions.map((q) => {
    const selectedOption = answers[q.id] ?? null;
    const isUnanswered = selectedOption === null;
    const isCorrect = !isUnanswered && selectedOption === q.correctOption;
    return {
      questionId: q.id,
      number: q.number,
      competency: q.competency,
      selectedOption,
      correctOption: q.correctOption,
      isCorrect,
      isUnanswered,
      a: q.irt.a,
      b: q.irt.b,
      expectedProb: Number(probability2PL(theta, q.irt.a, q.irt.b).toFixed(3)),
    };
  });

  const groupIds: Array<'forum' | 'paired' | 'science'> = ['forum', 'paired', 'science'];
  const competencyBreakdown: CompetencyBreakdown[] = groupIds.map((groupId) => {
    const groupQs = questions.filter((q) => q.groupId === groupId);
    const total = groupQs.length;
    let gCorrect = 0;
    let gIncorrect = 0;
    let gUnanswered = 0;
    let sumB = 0;

    for (const q of groupQs) {
      sumB += q.irt.b;
      const sel = answers[q.id];
      if (!sel) gUnanswered += 1;
      else if (sel === q.correctOption) gCorrect += 1;
      else gIncorrect += 1;
    }

    return {
      groupId,
      label: GROUP_LABELS[groupId],
      total,
      correct: gCorrect,
      incorrect: gIncorrect,
      unanswered: gUnanswered,
      accuracyPercent: total > 0 ? Math.round((gCorrect / total) * 100) : 0,
      avgDifficulty: total > 0 ? Number((sumB / total).toFixed(2)) : 0,
    };
  });

  const recommendations: string[] = [];
  const weakestGroup = [...competencyBreakdown].sort((a, b) => a.accuracyPercent - b.accuracyPercent)[0];
  if (weakestGroup && weakestGroup.accuracyPercent < 75) {
    recommendations.push(
      `Prioritaskan latihan ulang pada bagian ${weakestGroup.label} (akurasi ${weakestGroup.accuracyPercent}%). Fokus pada kata penghubung, nada penulis, dan syarat kausal di stimulus.`
    );
  }
  if (unansweredCount > 0) {
    recommendations.push(
      `Masih terdapat ${unansweredCount} soal kosong. Dalam simulasi SNBT tanpa pengurangan nilai, selalu lakukan eliminasi cepat dan jangan biarkan nomor terlewat.`
    );
  }
  const missedHighDiff = itemDiagnostics.filter((d) => !d.isCorrect && d.b >= 1.0);
  if (missedHighDiff.length > 0) {
    const nums = missedHighDiff.slice(0, 5).map((d) => d.number).join(', ');
    recommendations.push(
      `Tinjau pembahasan formal dan cara cepat pada nomor HOTS tinggi (${nums}${missedHighDiff.length > 5 ? ', ...' : ''}) untuk menaikkan bobot estimasi IRT secara signifikan.`
    );
  }
  if ((competencyBreakdown.find((g) => g.groupId === 'paired')?.accuracyPercent ?? 100) < 70) {
    recommendations.push(
      'Untuk soal dua teks (paired passages), petakan sikap masing-masing penulis dalam satu kalimat ringkas sebelum membaca pertanyaan sintesis.'
    );
  }
  if (recommendations.length === 0) {
    recommendations.push(
      'Pertahankan ritme membaca kritis dengan latihan berkala berbatas waktu 20 menit per 20 soal untuk menjaga stabilitas skor di atas 700.'
    );
  }

  return {
    scaledScore,
    theta: Number(theta.toFixed(3)),
    standardError: Number(standardError.toFixed(3)),
    correctCount,
    incorrectCount,
    unansweredCount,
    totalQuestions,
    accuracyPercent,
    answeredAccuracyPercent,
    abilityLevel,
    abilitySummary,
    recommendations,
    competencyBreakdown,
    itemDiagnostics,
    simulationNote:
      'Catatan Psikometri: Nilai ini adalah estimasi simulasi IRT model 2PL (EAP dengan prior N(0,1)) pada rentang 200–800 dari 20 butir soal latihan, bukan skor resmi UTBK/SNBT. Jumlah butir 20 menghasilkan error pengukuran standar (SE) yang moderat sehingga paling tepat digunakan sebagai peta diagnostik kemampuan.',
  };
}
