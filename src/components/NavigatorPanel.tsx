import { Flag, Check } from 'lucide-react';
import { STIMULUS_GROUPS } from '../data/examData';
import { OptionLetter } from '../types/exam';

interface NavigatorPanelProps {
  answers: Record<number, OptionLetter>;
  flagged: number[];
  activeSlideIndex: number;
  activeQuestionId: number;
  onJumpToQuestion: (slideIndex: number, questionId: number) => void;
}

export function NavigatorPanel({
  answers,
  flagged,
  activeSlideIndex,
  activeQuestionId,
  onJumpToQuestion,
}: NavigatorPanelProps) {
  const answeredCount = Object.keys(answers).length;
  const unansweredCount = 20 - answeredCount;
  const flaggedCount = flagged.length;

  return (
    <aside
      aria-label="Navigasi Nomor Soal"
      className="rounded-2xl border border-slate-700/65 bg-[#081226]/95 px-4 py-3 space-y-2.5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-800/80">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <h2 className="text-[11px] font-bold uppercase tracking-wider text-slate-200">
            Navigasi Soal (1–20)
          </h2>
          <div className="flex items-center gap-3 text-[11px] tabular-nums">
            <span className="text-cyan-300 font-medium">Terjawab: {answeredCount}</span>
            <span className="text-slate-400">Kosong: {unansweredCount}</span>
            <span className="text-amber-300">Ditandai: {flaggedCount}</span>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-400">
          <span className="inline-flex items-center gap-1">
            <Check className="w-3 h-3 text-cyan-300" />
            Sudah dijawab
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-sm border border-slate-600 inline-block" />
            Belum dijawab
          </span>
          <span className="inline-flex items-center gap-1">
            <Flag className="w-3 h-3 text-amber-300" />
            Ditandai
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        {STIMULUS_GROUPS.map((group) => {
          const isActiveSlide = group.slideIndex === activeSlideIndex;
          return (
            <div key={group.id} className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onJumpToQuestion(group.slideIndex, group.questionIds[0])}
                className={`text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  isActiveSlide ? 'text-cyan-300' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                S{group.slideIndex + 1} ({group.rangeLabel.replace('Soal ', '')}):
              </button>

              <div className="flex flex-wrap gap-1.5">
                {group.questionIds.map((qId) => {
                  const isAnswered = Boolean(answers[qId]);
                  const isFlagged = flagged.includes(qId);
                  const isCurrent = qId === activeQuestionId;

                  let styleClass =
                    'bg-slate-900/80 border-slate-700/80 text-slate-300 hover:border-slate-500';
                  if (isFlagged) {
                    styleClass =
                      'bg-amber-500/20 border-amber-400/80 text-amber-200 hover:bg-amber-500/30';
                  } else if (isAnswered) {
                    styleClass =
                      'bg-cyan-500/20 border-cyan-400/80 text-cyan-200 hover:bg-cyan-500/30';
                  }

                  return (
                    <button
                      key={qId}
                      type="button"
                      onClick={() => onJumpToQuestion(group.slideIndex, qId)}
                      aria-label={`Nomor ${qId}: ${
                        isAnswered ? `terjawab ${answers[qId]}` : 'belum dijawab'
                      }${isFlagged ? ', ditandai untuk ditinjau' : ''}`}
                      className={`relative w-9 h-9 rounded-lg border font-mono text-xs font-bold tabular-nums flex items-center justify-center transition-all cursor-pointer ${styleClass} ${
                        isCurrent ? 'ring-2 ring-white/80 ring-offset-1 ring-offset-[#081226]' : ''
                      }`}
                    >
                      {qId}
                      {isFlagged ? (
                        <Flag className="w-2.5 h-2.5 text-amber-300 absolute top-0.5 right-0.5" />
                      ) : isAnswered ? (
                        <Check className="w-2.5 h-2.5 text-cyan-300 absolute top-0.5 right-0.5" />
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
