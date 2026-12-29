import { useEffect, useState } from 'react';
import { CheckCircle2, Volume2, X, XCircle, Zap, BookOpenText } from 'lucide-react';
import { OptionLetter, QuestionItem } from '../types/exam';

interface ExplanationModalProps {
  question: QuestionItem | null;
  selectedOption: OptionLetter | undefined;
  isReadingThis: boolean;
  onReadFormal: (question: QuestionItem) => void;
  onReadFast: (question: QuestionItem) => void;
  onClose: () => void;
}

export function ExplanationModal({
  question,
  selectedOption,
  isReadingThis,
  onReadFormal,
  onReadFast,
  onClose,
}: ExplanationModalProps) {
  const [tab, setTab] = useState<'formal' | 'fast'>('formal');

  useEffect(() => {
    setTab('formal');
  }, [question?.id]);

  useEffect(() => {
    if (!question) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [question, onClose]);

  if (!question) return null;

  const isCorrect = selectedOption === question.correctOption;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="explanation-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-3xl max-h-[88vh] flex flex-col rounded-2xl border border-cyan-400/40 bg-[#081326] shadow-[0_24px_80px_rgba(0,0,0,0.75)] overflow-hidden">
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-slate-700/70 bg-[#0b1933] flex items-start justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-400">
              <span className="font-mono font-bold text-cyan-300 tabular-nums">
                Pembahasan Soal {question.number}
              </span>
              <span aria-hidden="true">·</span>
              <span>{question.competency}</span>
            </div>
            <h2
              id="explanation-modal-title"
              className="text-base sm:text-lg font-bold text-white leading-snug flex flex-wrap items-baseline gap-x-3 gap-y-1"
            >
              <span>
                Kunci Jawaban: <span className="text-amber-300 font-mono">{question.correctOption}</span>
              </span>
              {selectedOption && (
                <span className={`text-xs font-semibold ${isCorrect ? 'text-emerald-300' : 'text-rose-300'}`}>
                  (Jawabanmu: {selectedOption} · {isCorrect ? 'Benar' : 'Kurang Tepat'})
                </span>
              )}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal pembahasan"
            className="p-2 rounded-lg border border-slate-700/80 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode Switcher Tabs + Audio Action */}
        <div className="px-5 sm:px-6 py-3 border-b border-slate-800 bg-[#071122] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-900 border border-slate-700/70" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'formal'}
              onClick={() => setTab('formal')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold tracking-wide transition-colors cursor-pointer whitespace-nowrap ${
                tab === 'formal'
                  ? 'bg-cyan-500 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <BookOpenText className="w-3.5 h-3.5" />
              <span>PEMBAHASAN FORMAL</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'fast'}
              onClick={() => setTab('fast')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold tracking-wide transition-colors cursor-pointer whitespace-nowrap ${
                tab === 'fast'
                  ? 'bg-amber-400 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>PEMBAHASAN CARA CEPAT</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => (tab === 'formal' ? onReadFormal(question) : onReadFast(question))}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isReadingThis
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                : 'bg-slate-900 border-slate-700 text-slate-200 hover:border-cyan-400/60'
            }`}
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>{tab === 'formal' ? 'Putar Formal' : 'Putar Cara Cepat'}</span>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="reading-scroll overflow-y-auto p-5 sm:p-6 space-y-5 text-sm sm:text-[15px] leading-relaxed text-slate-200">
          {tab === 'formal' ? (
            <div className="space-y-5">
              <div className="space-y-1.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                  1. Analisis Stimulus
                </h3>
                <p>{question.formalExplanation.stimulusAnalysis}</p>
              </div>

              <div className="space-y-1.5 p-4 rounded-xl bg-slate-900/75 border border-slate-700/70">
                <h3 className="text-xs font-bold uppercase tracking-wider text-amber-300">
                  2. Informasi Penting dalam Teks
                </h3>
                <p className="reading-prose text-slate-100 italic">
                  {question.formalExplanation.keyInformation}
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                  3. Maksud Pertanyaan
                </h3>
                <p>{question.formalExplanation.questionIntent}</p>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                  4. Analisis Hubungan Logis
                </h3>
                <p>{question.formalExplanation.logicalConnection}</p>
              </div>

              <div className="space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                  5. Evaluasi Pilihan Jawaban (A–E)
                </h3>
                <ul className="space-y-2">
                  {question.formalExplanation.optionEvaluations.map((ev) => (
                    <li
                      key={ev.letter}
                      className={`flex items-start gap-3 p-3 rounded-xl border ${
                        ev.verdict === 'correct'
                          ? 'bg-emerald-950/35 border-emerald-500/45 text-emerald-100'
                          : 'bg-slate-900/60 border-slate-700/60 text-slate-300'
                      }`}
                    >
                      {ev.verdict === 'correct' ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                      ) : (
                        <XCircle className="w-4 h-4 text-slate-500 shrink-0 mt-1" />
                      )}
                      <div className="text-sm leading-relaxed">
                        <span className="font-mono font-bold mr-1.5">
                          Opsi {ev.letter} ({ev.verdict === 'correct' ? 'Benar' : 'Salah'}):
                        </span>
                        {ev.analysis}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-cyan-950/35 border border-cyan-500/40 space-y-1">
                <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                  6. Kesimpulan Logis
                </h3>
                <p className="text-white font-medium">{question.formalExplanation.conclusion}</p>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="space-y-1.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-amber-300">
                  Strategi Membaca Cepat
                </h3>
                <p>{question.fastExplanation.scanningStrategy}</p>
              </div>

              <div className="space-y-2 p-4 rounded-xl bg-slate-900/75 border border-slate-700/70">
                <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                  Kata Kunci yang Harus Diperhatikan
                </h3>
                <div className="text-sm text-slate-100 font-mono">
                  {question.fastExplanation.keywords.join('  ·  ')}
                </div>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-amber-300">
                  Bagian Stimulus Paling Relevan
                </h3>
                <p className="text-white font-medium">{question.fastExplanation.relevantSection}</p>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-amber-300">
                  Teknik Eliminasi Pilihan Jawaban
                </h3>
                <p>{question.fastExplanation.eliminationTrick}</p>
              </div>

              <div className="p-4 rounded-xl bg-amber-950/30 border border-amber-400/45 space-y-1">
                <h3 className="text-xs font-bold uppercase tracking-wider text-amber-300">
                  Tips & Trik SNBT 2027
                </h3>
                <p className="text-amber-50 font-medium">{question.fastExplanation.snbtTip}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
