import { ArrowLeft, BookOpen, CheckCircle2, HelpCircle, Maximize2, Minimize2, RotateCcw, XCircle } from 'lucide-react';
import {
  APP_AUTHOR,
  APP_TITLE,
  RESULTS_FOOTER_MOTIVATION,
  RESULTS_HEADER_MOTIVATION,
} from '../data/examData';
import { QuestionItem } from '../types/exam';
import { IRTReport } from '../utils/irt';

interface ResultsReportProps {
  report: IRTReport;
  questions: QuestionItem[];
  elapsedSeconds: number;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onOpenExplanation: (question: QuestionItem) => void;
  onBackToExam: () => void;
  onBackToCover: () => void;
  onRequestReset: () => void;
}

function formatDuration(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function ResultsReport({
  report,
  questions,
  elapsedSeconds,
  isFullscreen,
  onToggleFullscreen,
  onOpenExplanation,
  onBackToExam,
  onBackToCover,
  onRequestReset,
}: ResultsReportProps) {
  const scorePercent = Math.max(0, Math.min(100, ((report.scaledScore - 200) / 600) * 100));

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-slate-800/90 bg-[#050c1b]/95 backdrop-blur-md">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <h1 className="text-sm sm:text-base font-extrabold text-white tracking-tight truncate">
              {APP_TITLE}
            </h1>
            <p className="text-xs text-cyan-300/90 italic truncate">
              “{RESULTS_HEADER_MOTIVATION}”
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleFullscreen}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-slate-700 bg-slate-900/80 text-slate-200 hover:border-cyan-400/60 transition-colors cursor-pointer whitespace-nowrap"
              aria-label={isFullscreen ? 'Keluar fullscreen' : 'Masuk fullscreen'}
            >
              {isFullscreen ? <Minimize2 className="w-3.5 h-3.5 text-cyan-300" /> : <Maximize2 className="w-3.5 h-3.5 text-cyan-300" />}
              <span className="hidden sm:inline">{isFullscreen ? 'Keluar' : 'Fullscreen'}</span>
            </button>
            <button
              type="button"
              onClick={onBackToExam}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Kembali ke Soal</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1380px] w-full mx-auto px-4 sm:px-8 py-8 space-y-8">
        {/* Executive Score Summary Card */}
        <section className="neon-wave-card neon-wave-card-gold p-6 sm:p-8">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3 text-center lg:text-left">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-amber-300">
                Laporan Estimasi Skor Simulasi IRT 2PL
              </p>
              <div className="flex items-baseline justify-center lg:justify-start gap-3">
                <span className="text-6xl sm:text-7xl font-extrabold text-white tracking-tight tabular-nums">
                  {report.scaledScore}
                </span>
                <span className="text-lg text-slate-400 font-mono">/ 800</span>
              </div>
              <p className="text-sm sm:text-base font-semibold text-cyan-300">
                {report.abilityLevel}
              </p>
              <p className="text-xs text-slate-400 font-mono tabular-nums">
                θ (theta): {report.theta >= 0 ? `+${report.theta}` : report.theta} · SE: ±{report.standardError} · Waktu: {formatDuration(elapsedSeconds)}
              </p>
            </div>

            <div className="lg:col-span-7 space-y-6">
              {/* Scale Bar */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono text-slate-400 tabular-nums">
                  <span>200</span>
                  <span>400</span>
                  <span>500 (Rata-rata)</span>
                  <span>650</span>
                  <span>800</span>
                </div>
                <div className="h-3.5 rounded-full bg-slate-900 border border-slate-700/80 overflow-hidden p-0.5">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-amber-300 transition-all duration-700"
                    style={{ width: `${Math.max(3, scorePercent)}%` }}
                  />
                </div>
              </div>

              {/* Clean 4-column summary figures */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 border-t border-slate-700/50">
                <div>
                  <div className="text-xs text-slate-400">Benar</div>
                  <div className="text-2xl font-extrabold text-emerald-300 tabular-nums mt-0.5">
                    {report.correctCount}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Salah</div>
                  <div className="text-2xl font-extrabold text-rose-300 tabular-nums mt-0.5">
                    {report.incorrectCount}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Belum Dijawab</div>
                  <div className="text-2xl font-extrabold text-slate-300 tabular-nums mt-0.5">
                    {report.unansweredCount}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Ketepatan Total</div>
                  <div className="text-2xl font-extrabold text-cyan-300 tabular-nums mt-0.5">
                    {report.accuracyPercent}%
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Ability Analysis & Competency Breakdown */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 rounded-2xl border border-slate-700/65 bg-[#081226]/95 p-6 space-y-4">
            <h2 className="text-base font-bold text-white">Analisis Kemampuan & Rekomendasi</h2>
            <p className="text-sm text-slate-300 leading-relaxed">{report.abilitySummary}</p>
            <div className="space-y-2.5 pt-2 border-t border-slate-800">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-300">
                Rekomendasi Peningkatan
              </h3>
              <ul className="space-y-2 text-sm text-slate-200 list-disc pl-5 leading-relaxed">
                {report.recommendations.map((rec, i) => (
                  <li key={i}>{rec}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl border border-slate-700/65 bg-[#081226]/95 p-6 space-y-5">
            <h2 className="text-base font-bold text-white">Penguasaan per Kelompok Stimulus</h2>
            <div className="space-y-4">
              {report.competencyBreakdown.map((group) => (
                <div key={group.groupId} className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                    <span className="font-semibold text-slate-100">{group.label}</span>
                    <span className="font-mono text-cyan-300 tabular-nums">
                      {group.correct}/{group.total} benar · {group.accuracyPercent}%
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-900 border border-slate-700/70 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
                      style={{ width: `${group.accuracyPercent}%` }}
                    />
                  </div>
                  <p className="text-[11px] text-slate-400 font-mono tabular-nums">
                    Rata-rata kesulitan (b): {group.avgDifficulty >= 0 ? `+${group.avgDifficulty}` : group.avgDifficulty} · Salah: {group.incorrect} · Kosong: {group.unanswered}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Item Diagnostic Table */}
        <section className="rounded-2xl border border-slate-700/65 bg-[#081226]/95 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-700/65 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-bold text-white">
              Diagnostik Butir & Tinjauan Pembahasan (20 Soal)
            </h2>
            <span className="text-xs text-slate-400 font-mono">
              Model 2PL: a = daya pembeda, b = kesulitan
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#0b1933] border-b border-slate-700/70 text-[11px] font-mono uppercase tracking-wider text-slate-300">
                  <th className="py-3 px-4">No</th>
                  <th className="py-3 px-4">Kompetensi</th>
                  <th className="py-3 px-4 text-center">Jawaban</th>
                  <th className="py-3 px-4 text-center">Kunci</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">a</th>
                  <th className="py-3 px-4 text-right">b</th>
                  <th className="py-3 px-4 text-right">Pembahasan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 text-xs sm:text-sm">
                {report.itemDiagnostics.map((item) => {
                  const fullQ = questions.find((q) => q.id === item.questionId);
                  return (
                    <tr key={item.questionId} className="hover:bg-slate-900/60 transition-colors">
                      <td className="py-3 px-4 font-mono font-bold text-cyan-300 tabular-nums">
                        {item.number}
                      </td>
                      <td className="py-3 px-4 text-slate-200 max-w-[260px]">
                        {item.competency}
                      </td>
                      <td className="py-3 px-4 text-center font-mono font-bold text-slate-100">
                        {item.selectedOption ?? '—'}
                      </td>
                      <td className="py-3 px-4 text-center font-mono font-bold text-amber-300">
                        {item.correctOption}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        {item.isCorrect ? (
                          <span className="inline-flex items-center gap-1.5 text-emerald-300 font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Benar
                          </span>
                        ) : item.isUnanswered ? (
                          <span className="inline-flex items-center gap-1.5 text-slate-400">
                            <HelpCircle className="w-3.5 h-3.5" />
                            Kosong
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-rose-300 font-medium">
                            <XCircle className="w-3.5 h-3.5" />
                            Salah
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-slate-300 tabular-nums">
                        {item.a.toFixed(2)}
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-slate-300 tabular-nums">
                        {item.b >= 0 ? `+${item.b.toFixed(2)}` : item.b.toFixed(2)}
                      </td>
                      <td className="py-3 px-4 text-right">
                        {fullQ && (
                          <button
                            type="button"
                            onClick={() => onOpenExplanation(fullQ)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-amber-400/50 text-amber-200 hover:bg-amber-400/15 transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <BookOpen className="w-3.5 h-3.5" />
                            <span>Buka</span>
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Honest Psychometric Simulation Disclaimer */}
        <section className="rounded-xl border border-slate-700/60 bg-slate-900/55 px-5 py-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
          {report.simulationNote}
        </section>

        {/* Action Footer Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2 pb-4">
          <button
            type="button"
            onClick={onBackToExam}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-sm transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Tinjau Kembali Soal</span>
          </button>

          <button
            type="button"
            onClick={onRequestReset}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-rose-400/55 bg-rose-500/10 hover:bg-rose-500/20 text-rose-200 font-semibold text-sm transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset & Ulangi Try Out</span>
          </button>

          <button
            type="button"
            onClick={onBackToCover}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 font-semibold text-sm transition-colors cursor-pointer"
          >
            <span>Kembali ke Cover</span>
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-[#050c1b] px-4 sm:px-8 py-5">
        <div className="max-w-[1380px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <p className="italic text-slate-300 text-center sm:text-left">
            “{RESULTS_FOOTER_MOTIVATION}”
          </p>
          <span className="whitespace-nowrap text-slate-500">{APP_AUTHOR}</span>
        </div>
      </footer>
    </div>
  );
}
