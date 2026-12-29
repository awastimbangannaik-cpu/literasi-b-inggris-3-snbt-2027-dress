import { BookOpen, Flag, Volume2 } from 'lucide-react';
import { OptionLetter, QuestionItem } from '../types/exam';

interface QuestionCardProps {
  question: QuestionItem;
  selectedOption: OptionLetter | undefined;
  isFlagged: boolean;
  isReadingThis: boolean;
  animationIndex: number;
  onSelectOption: (questionId: number, letter: OptionLetter) => void;
  onToggleFlag: (questionId: number) => void;
  onOpenExplanation: (question: QuestionItem) => void;
  onReadQuestion: (question: QuestionItem) => void;
}

export function QuestionCard({
  question,
  selectedOption,
  isFlagged,
  isReadingThis,
  animationIndex,
  onSelectOption,
  onToggleFlag,
  onOpenExplanation,
  onReadQuestion,
}: QuestionCardProps) {
  const waveDelayClass =
    animationIndex % 4 === 1
      ? 'neon-wave-delay-1'
      : animationIndex % 4 === 2
        ? 'neon-wave-delay-2'
        : animationIndex % 4 === 3
          ? 'neon-wave-delay-3'
          : '';

  const isGoldWave = question.difficultyLabel === 'HOTS Tinggi';

  return (
    <article
      id={`question-${question.id}`}
      data-testid={`question-card-${question.id}`}
      className={`neon-wave-card ${isGoldWave ? 'neon-wave-card-gold' : ''} ${waveDelayClass} p-5 sm:p-6 scroll-mt-24`}
    >
      <div className="relative z-10 space-y-5">
        {/* Clean unboxed top metadata line */}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1 min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-400">
              <span className="font-mono font-bold text-cyan-300 text-sm tabular-nums">
                Soal {question.number}
              </span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>{question.competency}</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className={question.difficultyLabel === 'HOTS Tinggi' ? 'text-amber-300 font-medium' : 'text-slate-300'}>
                {question.difficultyLabel}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onReadQuestion(question)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isReadingThis
                  ? 'bg-cyan-500/20 border-cyan-400/70 text-cyan-200'
                  : 'bg-slate-900/70 border-slate-700/75 text-slate-300 hover:border-cyan-400/60 hover:text-cyan-200'
              }`}
              aria-label={`Bacakan soal nomor ${question.number}`}
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isReadingThis ? 'Aktif' : 'Audio'}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleFlag(question.id)}
              aria-pressed={isFlagged}
              aria-label={
                isFlagged
                  ? `Hapus tanda tinjau soal nomor ${question.number}`
                  : `Tandai soal nomor ${question.number} untuk ditinjau kembali`
              }
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isFlagged
                  ? 'bg-amber-500/20 border-amber-400/70 text-amber-200'
                  : 'bg-slate-900/70 border-slate-700/75 text-slate-300 hover:border-amber-400/60 hover:text-amber-200'
              }`}
            >
              <Flag className="w-3.5 h-3.5" />
              <span>{isFlagged ? 'Ditandai' : 'Tandai'}</span>
            </button>
          </div>
        </div>

        {/* Prompt */}
        <h3 className="text-[16px] sm:text-[17px] font-semibold text-white leading-[1.6]">
          {question.prompt}
        </h3>

        {/* Options A-E */}
        <div className="space-y-2.5" role="radiogroup" aria-label={`Pilihan jawaban soal nomor ${question.number}`}>
          {question.options.map((option) => {
            const isSelected = selectedOption === option.letter;
            return (
              <button
                key={option.letter}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelectOption(question.id, option.letter)}
                className={`w-full text-left flex items-start gap-3.5 p-3.5 sm:p-4 rounded-xl border transition-all duration-150 cursor-pointer min-h-[48px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 ${
                  isSelected
                    ? 'bg-gradient-to-r from-blue-600/25 via-cyan-500/18 to-blue-600/15 border-cyan-400/85 text-white shadow-[0_0_20px_rgba(34,211,238,0.12)]'
                    : 'bg-[#071022]/80 border-slate-700/65 text-slate-200 hover:bg-[#0d1d3a]/90 hover:border-slate-500/80'
                }`}
              >
                <span
                  className={`w-7 h-7 rounded-lg font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 border transition-colors ${
                    isSelected
                      ? 'bg-cyan-400 text-slate-950 border-cyan-300'
                      : 'bg-slate-900 text-slate-300 border-slate-600/80'
                  }`}
                >
                  {option.letter}
                </span>
                <span className="text-[14.5px] sm:text-[15.5px] leading-[1.58] flex-1">
                  {option.text}
                </span>
              </button>
            );
          })}
        </div>

        {/* Footer actions on each question card */}
        <div className="pt-2 border-t border-slate-700/45 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-slate-400">
            {selectedOption ? (
              <span className="text-cyan-300 font-medium">
                Jawaban dipilih: {selectedOption}
              </span>
            ) : (
              <span>Belum dijawab</span>
            )}
            {isFlagged && (
              <>
                <span aria-hidden="true" className="mx-2 text-slate-600">·</span>
                <span className="text-amber-300 font-medium">Ditandai untuk ditinjau</span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => onOpenExplanation(question)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-[13px] font-bold tracking-wide bg-slate-900/90 border border-amber-400/55 text-amber-200 hover:bg-amber-400/15 hover:border-amber-300 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <BookOpen className="w-4 h-4 text-amber-300" />
            <span>BUKA PEMBAHASAN</span>
          </button>
        </div>
      </div>
    </article>
  );
}
