import { QuestionItem, StimulusGroup } from '../types/exam';
import { FORUM_GROUP, FORUM_QUESTIONS } from './groups/forumGroup';
import { PAIRED_GROUP, PAIRED_QUESTIONS } from './groups/pairedGroup';
import { SCIENCE_GROUP, SCIENCE_QUESTIONS } from './groups/scienceGroup';

export const APP_TITLE = 'LITERASI DALAM BAHASA INGGRIS GACOR MISTER JONAS 3';
export const APP_SUBTITLE = 'TRY OUT & INTENSIVE PRACTICE SNBT 2027';
export const APP_AUTHOR = 'MISTER JONAS';
export const EXAM_DURATION_MINUTES = 20;

export const COVER_MOTIVATION =
  'Teks panjang bukan ancaman—ia peta harta karun bagi pembaca yang tenang dan teliti.';

export const RESULTS_HEADER_MOTIVATION =
  'Skor hari ini bukan batas akhirmu; ia kompas presisi menuju kampus impian SNBT 2027!';

export const RESULTS_FOOTER_MOTIVATION =
  'Evaluasi yang jujur jauh lebih berharga daripada seratus tebakan beruntung. Gas terus bersama Mister Jonas!';

export const STIMULUS_GROUPS: StimulusGroup[] = [
  FORUM_GROUP,
  PAIRED_GROUP,
  SCIENCE_GROUP,
];

export const ALL_QUESTIONS: QuestionItem[] = [
  ...FORUM_QUESTIONS,
  ...PAIRED_QUESTIONS,
  ...SCIENCE_QUESTIONS,
];

export function getQuestionsByGroup(groupId: StimulusGroup['id']): QuestionItem[] {
  return ALL_QUESTIONS.filter((q) => q.groupId === groupId);
}

export function getQuestionById(id: number): QuestionItem | undefined {
  return ALL_QUESTIONS.find((q) => q.id === id);
}

export function getGroupByQuestionId(id: number): StimulusGroup | undefined {
  const q = getQuestionById(id);
  if (!q) return undefined;
  return STIMULUS_GROUPS.find((g) => g.id === q.groupId);
}
