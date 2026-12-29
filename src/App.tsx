import { useCallback, useEffect, useMemo, useState } from 'react';
import { ConfirmModal } from './components/ConfirmModal';
import { CoverScreen } from './components/CoverScreen';
import { ExamWorkspace } from './components/ExamWorkspace';
import { ExplanationModal } from './components/ExplanationModal';
import { NarratorBar } from './components/NarratorBar';
import { ResultsReport } from './components/ResultsReport';
import { ALL_QUESTIONS, STIMULUS_GROUPS, getQuestionsByGroup } from './data/examData';
import { useFullscreen } from './hooks/useFullscreen';
import { useSpeechNarrator } from './hooks/useSpeechNarrator';
import { AppView, ExamProgressState, OptionLetter, QuestionItem, StimulusGroup } from './types/exam';
import { calculateIRTReport } from './utils/irt';
import {
  buildFastExplanationSegments,
  buildFormalExplanationSegments,
  buildQuestionSpeechSegments,
  buildStimulusSpeechSegments,
} from './utils/speechBuilders';
import {
  DEFAULT_EXAM_STATE,
  clearExamProgress,
  loadExamProgress,
  saveExamProgress,
} from './utils/storage';

export default function App() {
  const [progress, setProgress] = useState<ExamProgressState>(() => loadExamProgress());
  const [view, setView] = useState<AppView>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') return 'exam';
    }
    return 'cover';
  });
  const [explanationQuestion, setExplanationQuestion] = useState<QuestionItem | null>(null);
  const [confirmModal, setConfirmModal] = useState<'finish' | 'reset' | null>(null);

  const { isFullscreen, toggleFullscreen } = useFullscreen();
  const narrator = useSpeechNarrator();

  // Persist exam progress continuously
  useEffect(() => {
    saveExamProgress(progress);
  }, [progress]);

  // Increment elapsed timer while actively inside exam view
  useEffect(() => {
    if (view !== 'exam') return;
    const id = window.setInterval(() => {
      setProgress((prev) => ({
        ...prev,
        elapsedSeconds: prev.elapsedSeconds + 1,
      }));
    }, 1000);
    return () => window.clearInterval(id);
  }, [view]);

  const activeGroup =
    STIMULUS_GROUPS[progress.activeSlideIndex] ?? STIMULUS_GROUPS[0];
  const groupQuestions = useMemo(
    () => getQuestionsByGroup(activeGroup.id),
    [activeGroup.id]
  );

  const answeredCount = Object.keys(progress.answers).length;
  const unansweredCount = ALL_QUESTIONS.length - answeredCount;
  const hasSavedProgress = answeredCount > 0 || progress.flagged.length > 0 || progress.elapsedSeconds > 10;

  const irtReport = useMemo(
    () => calculateIRTReport(ALL_QUESTIONS, progress.answers),
    [progress.answers]
  );

  const handleSelectOption = useCallback((questionId: number, letter: OptionLetter) => {
    setProgress((prev) => ({
      ...prev,
      activeQuestionId: questionId,
      answers: {
        ...prev.answers,
        [questionId]: letter,
      },
    }));
  }, []);

  const handleToggleFlag = useCallback((questionId: number) => {
    setProgress((prev) => {
      const exists = prev.flagged.includes(questionId);
      return {
        ...prev,
        activeQuestionId: questionId,
        flagged: exists
          ? prev.flagged.filter((id) => id !== questionId)
          : [...prev.flagged, questionId],
      };
    });
  }, []);

  const handleJumpToQuestion = useCallback(
    (slideIndex: number, questionId: number) => {
      narrator.stop();
      setProgress((prev) => ({
        ...prev,
        activeSlideIndex: slideIndex,
        activeQuestionId: questionId,
      }));
      window.requestAnimationFrame(() => {
        const el = document.getElementById(`question-${questionId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    },
    [narrator]
  );

  const handlePrevSlide = useCallback(() => {
    if (progress.activeSlideIndex <= 0) return;
    const prevIndex = progress.activeSlideIndex - 1;
    const prevGroup = STIMULUS_GROUPS[prevIndex];
    narrator.stop();
    setProgress((prev) => ({
      ...prev,
      activeSlideIndex: prevIndex,
      activeQuestionId: prevGroup.questionIds[0],
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [progress.activeSlideIndex, narrator]);

  const handleNextSlide = useCallback(() => {
    if (progress.activeSlideIndex >= STIMULUS_GROUPS.length - 1) return;
    const nextIndex = progress.activeSlideIndex + 1;
    const nextGroup = STIMULUS_GROUPS[nextIndex];
    narrator.stop();
    setProgress((prev) => ({
      ...prev,
      activeSlideIndex: nextIndex,
      activeQuestionId: nextGroup.questionIds[0],
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [progress.activeSlideIndex, narrator]);

  const handleConfirmFinish = useCallback(() => {
    narrator.stop();
    setConfirmModal(null);
    setProgress((prev) => ({
      ...prev,
      submittedAt: new Date().toISOString(),
    }));
    setView('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [narrator]);

  const handleConfirmReset = useCallback(() => {
    narrator.stop();
    clearExamProgress();
    setExplanationQuestion(null);
    setConfirmModal(null);
    setProgress({ ...DEFAULT_EXAM_STATE });
    setView('exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [narrator]);

  const handleReadStimulus = useCallback(
    (group: StimulusGroup) => {
      const label = `Stimulus ${group.rangeLabel}`;
      if (narrator.status === 'playing' && narrator.activeLabel === label) {
        narrator.stop();
        return;
      }
      narrator.playSegments(buildStimulusSpeechSegments(group.stimulus), label);
    },
    [narrator]
  );

  const handleReadQuestion = useCallback(
    (question: QuestionItem) => {
      const label = `Soal Nomor ${question.number}`;
      if (narrator.status === 'playing' && narrator.activeLabel === label) {
        narrator.stop();
        return;
      }
      narrator.playSegments(buildQuestionSpeechSegments(question), label);
    },
    [narrator]
  );

  const handleReadFormal = useCallback(
    (question: QuestionItem) => {
      const label = `Pembahasan Formal No. ${question.number}`;
      if (narrator.status === 'playing' && narrator.activeLabel === label) {
        narrator.stop();
        return;
      }
      narrator.playSegments(buildFormalExplanationSegments(question), label);
    },
    [narrator]
  );

  const handleReadFast = useCallback(
    (question: QuestionItem) => {
      const label = `Pembahasan Cara Cepat No. ${question.number}`;
      if (narrator.status === 'playing' && narrator.activeLabel === label) {
        narrator.stop();
        return;
      }
      narrator.playSegments(buildFastExplanationSegments(question), label);
    },
    [narrator]
  );

  const handleCloseExplanation = useCallback(() => {
    setExplanationQuestion(null);
    if (narrator.activeLabel.startsWith('Pembahasan')) {
      narrator.stop();
    }
  }, [narrator]);

  return (
    <div data-view={view}>
      {view === 'cover' && (
        <CoverScreen
          answeredCount={answeredCount}
          totalQuestions={ALL_QUESTIONS.length}
          hasSavedProgress={hasSavedProgress}
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
          onStart={() => {
            setView('exam');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onRequestReset={() => setConfirmModal('reset')}
        />
      )}

      {view === 'exam' && (
        <ExamWorkspace
          activeGroup={activeGroup}
          groupQuestions={groupQuestions}
          answers={progress.answers}
          flagged={progress.flagged}
          activeQuestionId={progress.activeQuestionId}
          elapsedSeconds={progress.elapsedSeconds}
          isFullscreen={isFullscreen}
          activeSpeechLabel={narrator.status !== 'idle' ? narrator.activeLabel : ''}
          onToggleFullscreen={toggleFullscreen}
          onSelectOption={handleSelectOption}
          onToggleFlag={handleToggleFlag}
          onOpenExplanation={setExplanationQuestion}
          onReadStimulus={handleReadStimulus}
          onReadQuestion={handleReadQuestion}
          onPrevSlide={handlePrevSlide}
          onNextSlide={handleNextSlide}
          onJumpToQuestion={handleJumpToQuestion}
          onRequestFinish={() => setConfirmModal('finish')}
          onRequestReset={() => setConfirmModal('reset')}
          onGoCover={() => {
            narrator.stop();
            setView('cover');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {view === 'results' && (
        <ResultsReport
          report={irtReport}
          questions={ALL_QUESTIONS}
          elapsedSeconds={progress.elapsedSeconds}
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
          onOpenExplanation={setExplanationQuestion}
          onBackToExam={() => {
            setView('exam');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onBackToCover={() => {
            narrator.stop();
            setView('cover');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onRequestReset={() => setConfirmModal('reset')}
        />
      )}

      {/* Explanation Modal */}
      <ExplanationModal
        question={explanationQuestion}
        selectedOption={
          explanationQuestion ? progress.answers[explanationQuestion.id] : undefined
        }
        isReadingThis={
          Boolean(explanationQuestion) &&
          narrator.status !== 'idle' &&
          narrator.activeLabel.includes(`No. ${explanationQuestion?.number}`)
        }
        onReadFormal={handleReadFormal}
        onReadFast={handleReadFast}
        onClose={handleCloseExplanation}
      />

      {/* Confirm Finish Try Out Modal */}
      <ConfirmModal
        isOpen={confirmModal === 'finish'}
        variant="finish"
        title="Selesaikan Try Out?"
        description={
          unansweredCount > 0
            ? `Anda telah menjawab ${answeredCount} dari 20 soal. Masih terdapat ${unansweredCount} soal yang belum dijawab. Lanjutkan untuk melihat laporan estimasi skor IRT 200–800?`
            : `Seluruh 20 soal telah dijawab! Yakin ingin mengakhiri try out dan menampilkan laporan hasil estimasi skor IRT 200–800?`
        }
        confirmLabel="Ya, Lihat Hasil IRT"
        onConfirm={handleConfirmFinish}
        onCancel={() => setConfirmModal(null)}
      />

      {/* Confirm Reset Progress Modal */}
      <ConfirmModal
        isOpen={confirmModal === 'reset'}
        variant="reset"
        title="Reset Seluruh Progres?"
        description="Tindakan ini akan menghapus seluruh jawaban yang telah dipilih, tanda tinjauan soal, catatan waktu, serta mengembalikan navigasi ke soal nomor 1 secara permanen."
        confirmLabel="Ya, Reset Progres"
        onConfirm={handleConfirmReset}
        onCancel={() => setConfirmModal(null)}
      />

      {/* Floating Bilingual TTS Control Bar */}
      <NarratorBar
        status={narrator.status}
        activeLabel={narrator.activeLabel}
        activeLang={narrator.activeLang}
        rate={narrator.rate}
        onRateChange={narrator.setRate}
        onPause={narrator.pause}
        onResume={narrator.resume}
        onStop={narrator.stop}
      />
    </div>
  );
}
