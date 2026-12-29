import { ArrowRight, Maximize2, Minimize2, RotateCcw } from 'lucide-react';
import {
  APP_AUTHOR,
  APP_SUBTITLE,
  APP_TITLE,
  COVER_MOTIVATION,
  EXAM_DURATION_MINUTES,
} from '../data/examData';
import { HeroIllustration } from './HeroIllustration';

interface CoverScreenProps {
  answeredCount: number;
  totalQuestions: number;
  hasSavedProgress: boolean;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onStart: () => void;
  onRequestReset: () => void;
}

export function CoverScreen({
  answeredCount,
  totalQuestions,
  hasSavedProgress,
  isFullscreen,
  onToggleFullscreen,
  onStart,
  onRequestReset,
}: CoverScreenProps) {
  return (
    <div className="min-h-screen flex flex-col justify-between relative overflow-hidden">
      {/* Subtle architectural background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Minimal Top Bar */}
      <header className="relative z-10 w-full max-w-[1380px] mx-auto px-6 md:px-10 py-6 flex items-center justify-between gap-6">
        <div className="text-sm font-semibold tracking-[0.16em] text-amber-300/90 uppercase whitespace-nowrap shrink-0">
          {APP_AUTHOR}
        </div>
        <button
          type="button"
          onClick={onToggleFullscreen}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-slate-200 border border-slate-700/70 bg-slate-900/60 hover:bg-slate-800/80 hover:border-cyan-400/50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          aria-label={isFullscreen ? 'Keluar dari layar penuh' : 'Masuk ke layar penuh'}
        >
          {isFullscreen ? <Minimize2 className="w-3.5 h-3.5 text-cyan-300" /> : <Maximize2 className="w-3.5 h-3.5 text-cyan-300" />}
          <span>{isFullscreen ? 'Keluar Fullscreen' : 'Fullscreen'}</span>
        </button>
      </header>

      {/* Hero Split */}
      <main className="relative z-10 flex-1 flex items-center w-full max-w-[1380px] mx-auto px-6 md:px-10 py-8 lg:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full">
          {/* Left Copy Column */}
          <div className="lg:col-span-7 animate-fade-in-up space-y-6">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.22em] text-cyan-300 uppercase">
              {APP_SUBTITLE}
            </p>

            <h1
              className="text-3xl sm:text-4xl lg:text-[3.35rem] font-extrabold leading-[1.09] tracking-[-0.025em] text-white text-balance"
            >
              {APP_TITLE}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              Simulasi penalaran literasi Bahasa Inggris tingkat tinggi (HOTS) dengan struktur stimulus autentik, pembahasan formal dan cara cepat, narator bilingual otomatis, serta estimasi skor Item Response Theory (2PL) rentang 200–800.
            </p>

            {/* Clean unboxed metadata specs */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-300 pt-1 tabular-nums">
              <span>{totalQuestions} Soal HOTS</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>3 Kelompok Stimulus</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>Standar Waktu {EXAM_DURATION_MINUTES} Menit</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-amber-300 font-semibold">Oleh {APP_AUTHOR}</span>
            </div>

            {/* Primary CTA */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <button
                type="button"
                onClick={onStart}
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-500 hover:from-blue-500 hover:via-cyan-400 hover:to-blue-400 text-slate-950 font-extrabold text-sm sm:text-base tracking-wide shadow-[0_12px_36px_rgba(34,211,238,0.28)] transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
              >
                <span>{hasSavedProgress ? 'LANJUTKAN LATIHAN' : 'MULAI LATIHAN'}</span>
                <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              {hasSavedProgress && (
                <button
                  type="button"
                  onClick={onRequestReset}
                  className="inline-flex items-center gap-2 px-5 py-4 rounded-xl border border-slate-700/80 bg-slate-900/60 hover:bg-slate-800/80 hover:border-slate-500 text-slate-200 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-4 h-4 text-amber-300" />
                  <span>Reset Progres ({answeredCount}/{totalQuestions})</span>
                </button>
              )}
            </div>
          </div>

          {/* Right Illustration Column */}
          <div className="lg:col-span-5 animate-fade-in-up" style={{ animationDelay: '120ms' }}>
            <HeroIllustration />
          </div>
        </div>
      </main>

      {/* Quiet Motivational Footer */}
      <footer className="relative z-10 w-full max-w-[1380px] mx-auto px-6 md:px-10 py-6 border-t border-slate-800/70 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-slate-400">
        <p className="italic text-slate-300/90 text-center sm:text-left">
          “{COVER_MOTIVATION}”
        </p>
        <p className="whitespace-nowrap shrink-0 text-slate-500">
          {APP_SUBTITLE} · {APP_AUTHOR}
        </p>
      </footer>
    </div>
  );
}
