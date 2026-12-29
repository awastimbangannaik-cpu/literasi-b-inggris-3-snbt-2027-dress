import { GroupStimulus, QuestionItem, SpeechSegment } from '../types/exam';

export function buildStimulusSpeechSegments(stimulus: GroupStimulus): SpeechSegment[] {
  const segments: SpeechSegment[] = [
    { lang: 'en-US', text: stimulus.title },
  ];

  if (stimulus.type === 'table') {
    for (const row of stimulus.rows) {
      segments.push({ lang: 'en-US', text: `${row.author}, ${row.roleLabel}.` });
      segments.push({ lang: 'en-US', text: row.message });
    }
  } else if (stimulus.type === 'paired-texts') {
    for (const passage of stimulus.passages) {
      segments.push({ lang: 'en-US', text: `${passage.heading}. ${passage.subtitle ?? ''}` });
      for (const p of passage.paragraphs) {
        segments.push({ lang: 'en-US', text: p });
      }
    }
  } else {
    segments.push({ lang: 'en-US', text: stimulus.passage.heading });
    for (const p of stimulus.passage.paragraphs) {
      segments.push({ lang: 'en-US', text: p });
    }
  }

  return segments;
}

export function buildQuestionSpeechSegments(question: QuestionItem): SpeechSegment[] {
  const segments: SpeechSegment[] = [
    { lang: 'id-ID', text: `Soal nomor ${question.number}.` },
    { lang: 'en-US', text: question.prompt },
  ];

  for (const option of question.options) {
    segments.push({ lang: 'en-US', text: `Option ${option.letter}. ${option.text}` });
  }

  return segments;
}

export function buildFormalExplanationSegments(question: QuestionItem): SpeechSegment[] {
  const f = question.formalExplanation;
  const segments: SpeechSegment[] = [
    { lang: 'id-ID', text: `Pembahasan formal untuk soal nomor ${question.number}. Kunci jawaban adalah ${question.correctOption}.` },
    { lang: 'id-ID', text: `Analisis stimulus. ${f.stimulusAnalysis}` },
    { lang: 'id-ID', text: `Informasi penting.` },
    { lang: 'en-US', text: f.keyInformation },
    { lang: 'id-ID', text: `Maksud pertanyaan. ${f.questionIntent}` },
    { lang: 'id-ID', text: `Hubungan logis. ${f.logicalConnection}` },
    { lang: 'id-ID', text: 'Evaluasi setiap pilihan jawaban.' },
  ];

  for (const ev of f.optionEvaluations) {
    segments.push({
      lang: 'id-ID',
      text: `Pilihan ${ev.letter}, ${ev.verdict === 'correct' ? 'benar' : 'salah'}. ${ev.analysis}`,
    });
  }

  segments.push({ lang: 'id-ID', text: `Kesimpulan logis. ${f.conclusion}` });
  return segments;
}

export function buildFastExplanationSegments(question: QuestionItem): SpeechSegment[] {
  const f = question.fastExplanation;
  return [
    { lang: 'id-ID', text: `Pembahasan cara cepat soal nomor ${question.number}. Kunci jawaban adalah ${question.correctOption}.` },
    { lang: 'id-ID', text: `Strategi membaca cepat. ${f.scanningStrategy}` },
    { lang: 'id-ID', text: 'Kata kunci utama.' },
    { lang: 'en-US', text: f.keywords.join(', ') },
    { lang: 'id-ID', text: `Bagian stimulus paling relevan. ${f.relevantSection}` },
    { lang: 'id-ID', text: `Teknik eliminasi. ${f.eliminationTrick}` },
    { lang: 'id-ID', text: `Tips SNBT. ${f.snbtTip}` },
  ];
}
