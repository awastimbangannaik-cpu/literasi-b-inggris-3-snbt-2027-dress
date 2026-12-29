import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_QUESTIONS,
  STIMULUS_GROUPS,
  COVER_MOTIVATION,
  RESULTS_HEADER_MOTIVATION,
  RESULTS_FOOTER_MOTIVATION,
} from './examData';
import { OptionLetter } from '../types/exam';

test('exact question count and sequence match source PDF (20 questions, 1..20)', () => {
  assert.equal(ALL_QUESTIONS.length, 20);
  ALL_QUESTIONS.forEach((q, idx) => {
    assert.equal(q.id, idx + 1);
    assert.equal(q.number, idx + 1);
  });
});

test('exact stimulus groupings and types match source PDF', () => {
  assert.equal(STIMULUS_GROUPS.length, 3);

  assert.equal(STIMULUS_GROUPS[0].stimulus.type, 'table');
  assert.deepEqual(STIMULUS_GROUPS[0].questionIds, [1, 2, 3, 4, 5, 6, 7, 8]);
  if (STIMULUS_GROUPS[0].stimulus.type === 'table') {
    assert.equal(STIMULUS_GROUPS[0].stimulus.rows.length, 6);
  }

  assert.equal(STIMULUS_GROUPS[1].stimulus.type, 'paired-texts');
  assert.deepEqual(STIMULUS_GROUPS[1].questionIds, [9, 10, 11, 12, 13, 14]);
  if (STIMULUS_GROUPS[1].stimulus.type === 'paired-texts') {
    assert.equal(STIMULUS_GROUPS[1].stimulus.passages[0].paragraphs.length, 5);
    assert.equal(STIMULUS_GROUPS[1].stimulus.passages[1].paragraphs.length, 3);
  }

  assert.equal(STIMULUS_GROUPS[2].stimulus.type, 'single-passage');
  assert.deepEqual(STIMULUS_GROUPS[2].questionIds, [15, 16, 17, 18, 19, 20]);
  if (STIMULUS_GROUPS[2].stimulus.type === 'single-passage') {
    assert.equal(STIMULUS_GROUPS[2].stimulus.passage.paragraphs.length, 4);
  }
});

test('every question has 5 options A-E, single matching key, complete explanations, and valid 2PL IRT params', () => {
  const letters: OptionLetter[] = ['A', 'B', 'C', 'D', 'E'];

  for (const q of ALL_QUESTIONS) {
    assert.equal(q.options.length, 5, `Q${q.id} should have 5 options`);
    assert.deepEqual(
      q.options.map((o) => o.letter),
      letters,
      `Q${q.id} options should be A-E`
    );
    assert.ok(letters.includes(q.correctOption), `Q${q.id} correctOption invalid`);
    assert.ok(q.prompt.trim().length > 20, `Q${q.id} prompt too short`);

    // Explanations must evaluate every option and agree with correctOption
    assert.equal(q.formalExplanation.optionEvaluations.length, 5);
    const correctEvals = q.formalExplanation.optionEvaluations.filter((e) => e.verdict === 'correct');
    assert.equal(correctEvals.length, 1, `Q${q.id} should have exactly 1 correct evaluation`);
    assert.equal(correctEvals[0].letter, q.correctOption, `Q${q.id} explanation disagrees with key`);

    assert.ok(q.fastExplanation.keywords.length >= 2, `Q${q.id} fast keywords missing`);
    assert.ok(q.fastExplanation.eliminationTrick.length > 15, `Q${q.id} elimination trick missing`);

    // Valid 2PL IRT parameters
    assert.ok(q.irt.a > 0.5 && q.irt.a < 2.5, `Q${q.id} IRT discrimination out of range`);
    assert.ok(q.irt.b >= -2.5 && q.irt.b <= 2.5, `Q${q.id} IRT difficulty out of range`);
  }
});

test('header and footer motivation sentences are unique across all slides', () => {
  const allMotivations = [
    COVER_MOTIVATION,
    RESULTS_HEADER_MOTIVATION,
    RESULTS_FOOTER_MOTIVATION,
    ...STIMULUS_GROUPS.map((g) => g.headerMotivation),
    ...STIMULUS_GROUPS.map((g) => g.footerMotivation),
  ];
  const uniqueSet = new Set(allMotivations);
  assert.equal(uniqueSet.size, allMotivations.length, 'Motivation quotes must not repeat');
});
