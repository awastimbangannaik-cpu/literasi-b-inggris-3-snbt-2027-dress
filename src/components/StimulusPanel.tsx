import { Volume2 } from 'lucide-react';
import { GroupStimulus } from '../types/exam';

interface StimulusPanelProps {
  stimulus: GroupStimulus;
  onReadStimulus: () => void;
  isReadingThis: boolean;
}

function renderMessageWithHighlight(text: string, term?: string) {
  if (!term) return text;
  const idx = text.toLowerCase().indexOf(term.toLowerCase());
  if (idx === -1) return text;
  const before = text.slice(0, idx);
  const match = text.slice(idx, idx + term.length);
  const after = text.slice(idx + term.length);
  return (
    <>
      {before}
      <mark className="bg-cyan-400/20 text-cyan-200 px-1.5 py-0.5 rounded font-semibold underline decoration-cyan-400/60 underline-offset-4">
        {match}
      </mark>
      {after}
    </>
  );
}

export function StimulusPanel({ stimulus, onReadStimulus, isReadingThis }: StimulusPanelProps) {
  return (
    <section
      aria-label="Area Stimulus Bacaan"
      className="rounded-2xl border border-slate-700/65 bg-[#081226]/95 overflow-hidden flex flex-col lg:max-h-[calc(100vh-14.5rem)] lg:sticky lg:top-[5.25rem]"
    >
      {/* Stimulus Header */}
      <div className="px-5 py-4 border-b border-slate-700/60 bg-[#0b1831]/90 flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1 space-y-1">
          <p className="text-[11px] font-mono tracking-[0.12em] text-cyan-300/95 uppercase">
            {stimulus.label.replace(/\s*\((SOAL[^)]+)\)/, '')}{' '}
            {/\((SOAL[^)]+)\)/.test(stimulus.label) && (
              <span className="whitespace-nowrap">
                {stimulus.label.match(/\((SOAL[^)]+)\)/)?.[0]}
              </span>
            )}
          </p>
          <h2 className="text-lg sm:text-xl font-bold text-white leading-snug">
            {stimulus.title}
          </h2>
          <p className="text-xs text-slate-400">{stimulus.sourceNote}</p>
        </div>
        <button
          type="button"
          onClick={onReadStimulus}
          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            isReadingThis
              ? 'bg-cyan-500/20 border-cyan-400/70 text-cyan-200'
              : 'bg-slate-900/75 border-slate-700/80 text-slate-200 hover:border-cyan-400/60 hover:text-cyan-200'
          }`}
          aria-label="Bacakan seluruh stimulus dalam bahasa Inggris"
        >
          <Volume2 className="w-3.5 h-3.5" />
          <span>{isReadingThis ? 'Membacakan...' : 'Bacakan Stimulus'}</span>
        </button>
      </div>

      {/* Scrollable Stimulus Body */}
      <div className="reading-scroll overflow-y-auto p-5 sm:p-6 space-y-6 flex-1">
        {stimulus.type === 'table' && (
          <div className="overflow-x-auto rounded-xl border border-slate-700/70">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-[#0e1f3e] border-b border-slate-700/80">
                  <th className="py-3 px-4 text-xs font-semibold uppercase tracking-wider text-amber-300 w-[135px] sm:w-[155px] border-r border-slate-700/60">
                    {stimulus.columnHeaders[0]}
                  </th>
                  <th className="py-3 px-4 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                    {stimulus.columnHeaders[1]}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/60">
                {stimulus.rows.map((row, idx) => (
                  <tr
                    key={row.author}
                    className={idx === 0 ? 'bg-blue-950/35' : idx % 2 === 1 ? 'bg-[#09152b]/70' : 'bg-[#071122]/70'}
                  >
                    <td className="py-4 px-4 align-top border-r border-slate-700/50">
                      <div className="font-bold text-white text-sm sm:text-[15px]">{row.author}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5">{row.roleLabel}</div>
                    </td>
                    <td className="py-4 px-4 align-top reading-prose text-[15px] sm:text-[15.5px] text-slate-200 leading-[1.72]">
                      {renderMessageWithHighlight(row.message, row.highlightTerm)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {stimulus.type === 'paired-texts' && (
          <div className="space-y-8">
            {stimulus.passages.map((passage, pIdx) => (
              <article key={passage.heading} className="space-y-4">
                <div className="pb-2.5 border-b border-slate-700/60 flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className={`text-lg font-bold ${pIdx === 0 ? 'text-cyan-300' : 'text-amber-300'}`}>
                    {passage.heading}
                  </h3>
                  {passage.subtitle && (
                    <span className="text-xs text-slate-400">{passage.subtitle}</span>
                  )}
                </div>
                <div className="space-y-4 reading-prose text-[15.5px] sm:text-[16px] text-slate-200">
                  {passage.paragraphs.map((para, i) => (
                    <p key={i} className="flex gap-3">
                      <span className="font-mono text-[11px] text-slate-500 pt-1.5 select-none shrink-0 tabular-nums">
                        P{i + 1}
                      </span>
                      <span>
                        {renderMessageWithHighlight(para, passage.highlightedSentence)}
                      </span>
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}

        {stimulus.type === 'single-passage' && (
          <article className="space-y-4">
            <div className="pb-2.5 border-b border-slate-700/60">
              <h3 className="text-lg font-bold text-amber-300">{stimulus.passage.heading}</h3>
            </div>
            <div className="space-y-4 reading-prose text-[15.5px] sm:text-[16px] text-slate-200">
              {stimulus.passage.paragraphs.map((para, i) => (
                <p key={i} className="flex gap-3">
                  <span className="font-mono text-[11px] text-slate-500 pt-1.5 select-none shrink-0 tabular-nums">
                    P{i + 1}
                  </span>
                  <span>{para}</span>
                </p>
              ))}
            </div>
          </article>
        )}
      </div>
    </section>
  );
}
