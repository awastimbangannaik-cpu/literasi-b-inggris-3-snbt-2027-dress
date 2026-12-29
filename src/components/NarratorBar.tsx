import { Pause, Play, Square, Volume2 } from 'lucide-react';
import { NarratorStatus } from '../hooks/useSpeechNarrator';

interface NarratorBarProps {
  status: NarratorStatus;
  activeLabel: string;
  activeLang: 'en-US' | 'id-ID' | null;
  rate: number;
  onRateChange: (rate: number) => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
}

const SPEED_OPTIONS = [0.75, 0.9, 1.0, 1.15, 1.3];

export function NarratorBar({
  status,
  activeLabel,
  activeLang,
  rate,
  onRateChange,
  onPause,
  onResume,
  onStop,
}: NarratorBarProps) {
  if (status === 'idle') return null;

  return (
    <div
      role="region"
      aria-label="Kontrol Narator Audio"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-2xl rounded-2xl border border-cyan-400/50 bg-[#071329]/96 backdrop-blur-md shadow-[0_14px_45px_rgba(0,0,0,0.6)] px-4 py-3 flex flex-wrap items-center justify-between gap-3"
    >
      <div className="flex items-center gap-3 min-w-0 flex-1">
        <Volume2 className="w-4 h-4 text-cyan-300 shrink-0" />
        <div className="min-w-0 flex-1">
          <div className="text-xs font-semibold text-white truncate">
            {activeLabel || 'Narator Aktif'}
          </div>
          <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
            <span>{status === 'playing' ? 'Sedang membacakan' : 'Dijeda'}</span>
            {activeLang && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-cyan-300">
                  {activeLang === 'en-US' ? 'Suara EN' : 'Suara ID'}
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <label className="sr-only" htmlFor="narrator-speed">
          Kecepatan suara narator
        </label>
        <select
          id="narrator-speed"
          value={rate}
          onChange={(e) => onRateChange(Number(e.target.value))}
          className="px-2 py-1.5 text-xs font-mono rounded-lg bg-slate-900 border border-slate-700 text-slate-200 focus:outline-none focus:border-cyan-400 cursor-pointer"
        >
          {SPEED_OPTIONS.map((spd) => (
            <option key={spd} value={spd}>
              {spd.toFixed(spd === 1 ? 1 : 2).replace(/0$/, '')}x
            </option>
          ))}
        </select>

        {status === 'playing' ? (
          <button
            type="button"
            onClick={onPause}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-500/20 border border-amber-400/60 text-amber-200 hover:bg-amber-500/30 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Pause className="w-3.5 h-3.5" />
            <span>Pause</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={onResume}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-cyan-500/20 border border-cyan-400/60 text-cyan-200 hover:bg-cyan-500/30 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Play className="w-3.5 h-3.5" />
            <span>Lanjutkan</span>
          </button>
        )}

        <button
          type="button"
          onClick={onStop}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-500/20 border border-rose-400/55 text-rose-200 hover:bg-rose-500/30 transition-colors cursor-pointer whitespace-nowrap"
          aria-label="Hentikan narator"
        >
          <Square className="w-3.5 h-3.5 fill-current" />
          <span>Stop</span>
        </button>
      </div>
    </div>
  );
}
