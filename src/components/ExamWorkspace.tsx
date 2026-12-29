import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Grid2x2,
  Maximize2,
  Minimize2,
  RotateCcw,
  Send,
} from 'lucide-react';
import { APP_AUTHOR, APP_TITLE, STIMULUS_GROUPS } from '../data/examData';
import { OptionLetter, QuestionItem, StimulusGroup } from '../types/exam';
import { NavigatorPanel } from './NavigatorPanel';
import { QuestionCard } from './QuestionCard';
import { StimulusPanel } from './StimulusPanel';

interface ExamWorkspaceProps {
  activeGroup: StimulusGroup;
  groupQuestions: QuestionItem[];
  answers: Record<number, OptionLetter>;
  flagged: number[];
  activeQuestionId: number;
  elapsedSeconds: number;
  isFullscreen: boolean;
  activeSpeechLabel: string;
  onToggleFullscreen: () => void;
  onSelectOption: (questionId: number, letter: OptionLetter) => void;
  onToggleFlag: (questionId: number) => void;
  onOpenExplanation: (question: QuestionItem) => void;
  onReadStimulus: (group: StimulusGroup) => void;
  onReadQuestion: (question: QuestionItem) => void;
  onPrevSlide: () => void;
  onNextSlide: () => void;
  onJumpToQuestion: (slideIndex: number, questionId: number) => void;
  onRequestFinish: () => void;
  onRequestReset: () => void;
  onGoCover: () => void;
}

function formatTimer(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function ExamWorkspace({
  activeGroup,
  groupQuestions,
  answers,
  flagged,
  activeQuestionId,
  elapsedSeconds,
  isFullscreen,
  activeSpeechLabel,
  onToggleFullscreen,
  onSelectOption,
  onToggleFlag,
  onOpenExplanation,
  onReadStimulus,
  onReadQuestion,
  onPrevSlide,
  onNextSlide,
  onJumpToQuestion,
  onRequestFinish,
  onRequestReset,
  onGoCover,
}: ExamWorkspaceProps) {
  const [showNavPanel, setShowNavPanel] = useState(true);
  const answeredCount = Object.keys(answers).length;
  const progressPercent = Math.round((answeredCount / 20) * 100);
  const isFirstSlide = activeGroup.slideIndex === 0;
  const isLastSlide = activeGroup.slideIndex === STIMULUS_GROUPS.length - 1;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Sticky Exam Header */}
      <header className="sticky top-0 z-30 border-b border-slate-800/90 bg-[#050c1b]/95 backdrop-blur-md">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          {/* Brand + Unique Slide Header Motivation */}
          <div className="min-w-0 flex-1 space-y-0.5">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={onGoCover}
                className="text-xs sm:text-sm font-extrabold text-white tracking-tight hover:text-cyan-300 transition-colors cursor-pointer truncate text-left"
                title="Kembali ke halaman Cover"
              >
                {APP_TITLE}
              </button>
            </div>
            <p
              data-testid="header-motivation"
              className="text-[11px] sm:text-xs text-cyan-300/90 italic truncate"
            >
              “{activeGroup.headerMotivation}”
            </p>
          </div>

          {/* Action Controls */}
          <div className="flex items-center gap-2 shrink-0 flex-wrap justify-end">
            <div
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/90 border border-slate-700/70 text-xs font-mono text-slate-200 tabular-nums"
              aria-label="Waktu berjalan"
            >
              <Clock className="w-3.5 h-3.5 text-cyan-300" />
              <span>{formatTimer(elapsedSeconds)}</span>
            </div>

            <button
              type="button"
              onClick={() => setShowNavPanel((prev) => !prev)}
              aria-expanded={showNavPanel}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                showNavPanel
                  ? 'bg-slate-800 border-cyan-400/50 text-cyan-200'
                  : 'bg-slate-900/80 border-slate-700 text-slate-200 hover:border-slate-500'
              }`}
            >
              <Grid2x2 className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Nomor ({answeredCount}/20)</span>
              <span className="md:hidden">{answeredCount}/20</span>
            </button>

            <button
              type="button"
              onClick={onToggleFullscreen}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-700/80 bg-slate-900/80 text-slate-200 hover:border-cyan-400/60 transition-colors cursor-pointer whitespace-nowrap"
              aria-label={isFullscreen ? 'Keluar dari layar penuh' : 'Masuk ke layar penuh'}
            >
              {isFullscreen ? (
                <Minimize2 className="w-3.5 h-3.5 text-cyan-300" />
              ) : (
                <Maximize2 className="w-3.5 h-3.5 text-cyan-300" />
              )}
              <span className="hidden xl:inline">{isFullscreen ? 'Keluar' : 'Fullscreen'}</span>
            </button>

            <button
              type="button"
              onClick={onRequestReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-rose-500/45 bg-rose-950/35 text-rose-200 hover:bg-rose-500/20 transition-colors cursor-pointer whitespace-nowrap"
              aria-label="Reset progres pengerjaan"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">Reset Progres</span>
            </button>

            <button
              type="button"
              onClick={onRequestFinish}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-gradient-to-r from-cyan-400 to-blue-400 hover:from-cyan-300 hover:to-blue-300 text-slate-950 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Selesaikan Try Out</span>
            </button>
          </div>
        </div>

        {/* Subtle full-width progress bar */}
        <div className="h-[3px] w-full bg-slate-900">
          <div
            className="h-full bg-gradient-to-r from-blue-500 via-cyan-400 to-amber-300 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
            role="progressbar"
            aria-valuenow={answeredCount}
            aria-valuemin={0}
            aria-valuemax={20}
            aria-label="Progres pengerjaan try out"
          />
        </div>
      </header>

      {/* Main Content Stage */}
      <main className="flex-1 w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 py-5 space-y-5">
        {/* Slide Switcher Strip + Compact Progress Metadata */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-900/90 border border-slate-700/70 overflow-x-auto max-w-full">
            {STIMULUS_GROUPS.map((group) => {
              const active = group.slideIndex === activeGroup.slideIndex;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => onJumpToQuestion(group.slideIndex, group.questionIds[0])}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-cyan-500 text-slate-950 shadow-sm'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  Slide {group.slideIndex + 1} · {group.rangeLabel}
                </button>
              );
            })}
          </div>

          <div className="text-xs text-slate-400 tabular-nums">
            Progres: <span className="text-cyan-300 font-semibold">{answeredCount}/20 soal</span> ({progressPercent}%)
            <span aria-hidden="true" className="mx-2 text-slate-600">·</span>
            <span>{activeGroup.slideTitle}</span>
          </div>
        </div>

        {/* Collapsible Question Navigator Panel */}
        {showNavPanel && (
          <NavigatorPanel
            answers={answers}
            flagged={flagged}
            activeSlideIndex={activeGroup.slideIndex}
            activeQuestionId={activeQuestionId}
            onJumpToQuestion={onJumpToQuestion}
          />
        )}

        {/* Balanced Split Stage: Shared Stimulus (Left) + All Grouped Questions (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 xl:col-span-5">
            <StimulusPanel
              stimulus={activeGroup.stimulus}
              onReadStimulus={() => onReadStimulus(activeGroup)}
              isReadingThis={activeSpeechLabel === `Stimulus ${activeGroup.rangeLabel}`}
            />
          </div>

          <div className="lg:col-span-7 xl:col-span-7 space-y-6">
            {groupQuestions.map((question, idx) => (
              <QuestionCard
                key={question.id}
                question={question}
                selectedOption={answers[question.id]}
                isFlagged={flagged.includes(question.id)}
                isReadingThis={activeSpeechLabel === `Soal Nomor ${question.number}`}
                animationIndex={idx}
                onSelectOption={onSelectOption}
                onToggleFlag={onToggleFlag}
                onOpenExplanation={onOpenExplanation}
                onReadQuestion={onReadQuestion}
              />
            ))}

            {/* Slide Navigation Footer Bar */}
            <div className="pt-4 pb-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800">
              <button
                type="button"
                onClick={onPrevSlide}
                disabled={isFirstSlide}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold border border-slate-700 bg-slate-900/90 text-slate-100 hover:border-cyan-400/60 hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>SEBELUMNYA</span>
              </button>

              {!isLastSlide ? (
                <button
                  type="button"
                  onClick={onNextSlide}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-400 hover:to-cyan-300 text-slate-950 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>BERIKUTNYA</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onRequestFinish}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-r from-amber-400 to-cyan-400 hover:from-amber-300 hover:to-cyan-300 text-slate-950 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Send className="w-4 h-4" />
                  <span>SELESAIKAN TRY OUT</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Unique Per-Slide Motivational Footer */}
      <footer className="mt-6 border-t border-slate-800/80 bg-[#050c1b] px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-[1520px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <p data-testid="footer-motivation" className="italic text-slate-300 text-center sm:text-left">
            “{activeGroup.footerMotivation}”
          </p>
          <span className="whitespace-nowrap shrink-0 text-slate-500">
            SNBT 2027 · {APP_AUTHOR}
          </span>
        </div>
      </footer>
    </div>
  );
}
