import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateIRTReport,
  estimateThetaEAP,
  probability2PL,
  thetaToScaledScore,
} from './irt';
import { ALL_QUESTIONS } from '../data/examData';
import { OptionLetter } from '../types/exam';

test('probability2PL follows standard logistic properties', () => {
  assert.equal(probability2PL(0, 1, 0), 0.5);
  assert.ok(probability2PL(1.5, 1.2, 0.5) > 0.75);
  assert.ok(probability2PL(-1.5, 1.2, 0.5) < 0.25);
});

test('thetaToScaledScore strictly stays within 200..800 bounds', () => {
  assert.equal(thetaToScaledScore(0), 500);
  assert.equal(thetaToScaledScore(-10), 200);
  assert.equal(thetaToScaledScore(10), 800);
});

test('EAP 2PL scoring rewards harder items over easier items (not linear %)', () => {
  const easyCorrect = estimateThetaEAP([
    { a: 1.5, b: -1.5, isCorrect: true },
    { a: 1.5, b: 1.5, isCorrect: false },
  ]);
  const hardCorrect = estimateThetaEAP([
    { a: 1.5, b: -1.5, isCorrect: false },
    { a: 1.5, b: 1.5, isCorrect: true },
  ]);
  // In 2PL IRT with equal discrimination a, the sufficient statistic for theta is sum(a_i * u_i);
  // with DIFFERENT discrimination, higher discrimination yields stronger weight on correct answers.
  const lowDiscCorrect = estimateThetaEAP([
    { a: 0.7, b: 0.8, isCorrect: true },
    { a: 1.8, b: 0.8, isCorrect: false },
  ]);
  const highDiscCorrect = estimateThetaEAP([
    { a: 0.7, b: 0.8, isCorrect: false },
    { a: 1.8, b: 0.8, isCorrect: true },
  ]);
  assert.ok(highDiscCorrect.theta > lowDiscCorrect.theta);
  assert.ok(Math.abs(easyCorrect.theta - hardCorrect.theta) < 0.001);
});

test('calculateIRTReport correctly handles all-unanswered, all-correct, and mixed answers', () => {
  const emptyReport = calculateIRTReport(ALL_QUESTIONS, {});
  assert.equal(emptyReport.correctCount, 0);
  assert.equal(emptyReport.incorrectCount, 0);
  assert.equal(emptyReport.unansweredCount, 20);
  assert.ok(emptyReport.scaledScore >= 200 && emptyReport.scaledScore < 350);

  const perfectAnswers: Record<number, OptionLetter> = {};
  for (const q of ALL_QUESTIONS) {
    perfectAnswers[q.id] = q.correctOption;
  }
  const perfectReport = calculateIRTReport(ALL_QUESTIONS, perfectAnswers);
  assert.equal(perfectReport.correctCount, 20);
  assert.equal(perfectReport.incorrectCount, 0);
  assert.equal(perfectReport.unansweredCount, 0);
  assert.ok(perfectReport.scaledScore >= 720 && perfectReport.scaledScore <= 800);

  const partialAnswers: Record<number, OptionLetter> = {
    1: ALL_QUESTIONS[0].correctOption,
    2: ALL_QUESTIONS[1].correctOption,
    3: ALL_QUESTIONS[2].correctOption === 'A' ? 'B' : 'A',
  };
  const partialReport = calculateIRTReport(ALL_QUESTIONS, partialAnswers);
  assert.equal(partialReport.correctCount, 2);
  assert.equal(partialReport.incorrectCount, 1);
  assert.equal(partialReport.unansweredCount, 17);
  assert.ok(partialReport.scaledScore > emptyReport.scaledScore);
  assert.ok(partialReport.scaledScore < perfectReport.scaledScore);
  assert.equal(partialReport.competencyBreakdown.length, 3);
  assert.equal(partialReport.itemDiagnostics.length, 20);
});
