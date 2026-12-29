export type OptionLetter = 'A' | 'B' | 'C' | 'D' | 'E';

export type StimulusType = 'table' | 'paired-texts' | 'single-passage';

export interface ForumEntry {
  author: string;
  roleLabel: string;
  message: string;
  highlightTerm?: string;
}

export interface TableStimulus {
  type: 'table';
  label: string;
  title: string;
  sourceNote: string;
  columnHeaders: [string, string];
  rows: ForumEntry[];
}

export interface PassageBlock {
  heading: string;
  subtitle?: string;
  paragraphs: string[];
  highlightedSentence?: string;
}

export interface PairedTextsStimulus {
  type: 'paired-texts';
  label: string;
  title: string;
  sourceNote: string;
  passages: [PassageBlock, PassageBlock];
}

export interface SinglePassageStimulus {
  type: 'single-passage';
  label: string;
  title: string;
  sourceNote: string;
  passage: PassageBlock;
}

export type GroupStimulus =
  | TableStimulus
  | PairedTextsStimulus
  | SinglePassageStimulus;

export interface QuestionOption {
  letter: OptionLetter;
  text: string;
}

export interface IRTParams {
  /** Discrimination parameter (a) in 2PL IRT model */
  a: number;
  /** Difficulty parameter (b) in 2PL IRT model, typically [-3, +3] */
  b: number;
}

export interface OptionEvaluation {
  letter: OptionLetter;
  verdict: 'correct' | 'incorrect';
  analysis: string;
}

export interface SpeechSegment {
  lang: 'en-US' | 'id-ID';
  text: string;
}

export interface QuestionItem {
  id: number;
  number: number;
  groupId: 'forum' | 'paired' | 'science';
  competency: string;
  difficultyLabel: 'Menengah' | 'Sulit' | 'HOTS Tinggi';
  questionType: 'Pilihan Ganda';
  prompt: string;
  options: QuestionOption[];
  correctOption: OptionLetter;
  irt: IRTParams;
  formalExplanation: {
    stimulusAnalysis: string;
    keyInformation: string;
    questionIntent: string;
    logicalConnection: string;
    optionEvaluations: OptionEvaluation[];
    conclusion: string;
  };
  fastExplanation: {
    scanningStrategy: string;
    keywords: string[];
    relevantSection: string;
    eliminationTrick: string;
    snbtTip: string;
  };
}

export interface StimulusGroup {
  id: 'forum' | 'paired' | 'science';
  slideIndex: number;
  slideTitle: string;
  rangeLabel: string;
  headerMotivation: string;
  footerMotivation: string;
  stimulus: GroupStimulus;
  questionIds: number[];
}

export type AppView = 'cover' | 'exam' | 'results';

export interface ExamProgressState {
  answers: Record<number, OptionLetter>;
  flagged: number[];
  activeSlideIndex: number;
  activeQuestionId: number;
  elapsedSeconds: number;
  submittedAt: string | null;
}
