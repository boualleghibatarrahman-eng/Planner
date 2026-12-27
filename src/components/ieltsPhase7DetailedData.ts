export const VISUAL_DIAGRAMS = [
  {
    id: 'vd-1',
    title: 'English Verb Tense Timeline',
    arabicTitle: 'الخط الزمني לאزمنة الفعل الإنجليزي',
    category: 'Grammar',
    description: 'A chronological timeline mapping past, present, and future tenses with aspect markers (Simple, Continuous, Perfect, Perfect Continuous).',
    svgContent: 'Past <--- [Simple | Continuous | Perfect] --- Present --- [Future] ---> Future Perfect'
  },
  {
    id: 'vd-2',
    title: 'IELTS Academic Task 2 Essay Structure',
    arabicTitle: 'هيكل مقال الإيلتس الأكاديمي (Task 2)',
    category: 'Writing',
    description: 'Standard 4-paragraph structure: Introduction (Hook, Paraphrase, Thesis), Body Paragraph 1 (Topic sentence, Explanation, Evidence, Example), Body Paragraph 2 (Counterargument / Further point), Conclusion (Summary, Restated Thesis).',
    svgContent: '[Introduction] -> [Body 1: Argument A] -> [Body 2: Argument B / Counter] -> [Conclusion]'
  },
  {
    id: 'vd-3',
    title: 'Mouth-Position & Articulation Diagram',
    arabicTitle: 'مخطط مخارج الحروف وموضع الفم للصوتيات',
    category: 'Pronunciation',
    description: 'Cross-section illustration showing tongue height, tongue backness, lip rounding, and airflow obstruction for vowel and consonant production.',
    svgContent: '[Lips] <-> [Alveolar Ridge] <-> [Soft Palate] <-> [Glottis]'
  }
];

export const BAND_SCORE_EXPLANATIONS = {
  scale: [
    { band: 9, label: 'Expert User', description: 'Has fully operational command of the language: appropriate, accurate and fluent with complete understanding.' },
    { band: 8, label: 'Very Good User', description: 'Has fully operational command with only occasional unsystematic inaccuracies and inappropriacies.' },
    { band: 7, label: 'Good User', description: 'Has operational command of the language, though with occasional inaccuracies, inappropriacies and misunderstandings.' },
    { band: 6, label: 'Competent User', description: 'Generally has effective command of the language despite some inaccuracies, inappropriacies and misunderstandings.' }
  ],
  writingCriteria: [
    { name: 'Task Achievement / Task Response', desc: 'How accurately, completely and relevantly you answer the prompt.' },
    { name: 'Coherence and Cohesion', desc: 'Logical sequencing, paragraphing, and cohesive device usage.' },
    { name: 'Lexical Resource', desc: 'Range of vocabulary, precision, and collocation mastery.' },
    { name: 'Grammatical Range and Accuracy', desc: 'Variety of complex sentence structures and grammatical accuracy.' }
  ],
  speakingCriteria: [
    { name: 'Fluency and Coherence', desc: 'Speaking at length without excessive hesitation or loss of coherence.' },
    { name: 'Lexical Resource', desc: 'Using flexible vocabulary and idiomatic phrasing.' },
    { name: 'Grammatical Range and Accuracy', desc: 'Range of grammatical structures used accurately.' },
    { name: 'Pronunciation', desc: 'Phonetic features, intonation, stress, and intelligibility.' }
  ]
};
