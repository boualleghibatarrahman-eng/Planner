import { VocabularyItem, ReadingText, ListeningItem } from '../types';

export const PHASE5_VOCABULARY_ITEMS: VocabularyItem[] = [
  {
    id: 'v-c1-1',
    word: 'Mitigate',
    pronunciation: '/ˈmɪtɪɡeɪt/',
    ipa: 'ˈmɪtɪɡeɪt',
    partOfSpeech: 'Verb',
    arabicMeaning: 'يخفف / يقلل من حدة (خطر أو أثر)',
    englishDefinition: 'To make something bad less severe, serious, or painful.',
    exampleSentence: 'Strategic urban planning can mitigate the adverse effects of climate change.',
    arabicTranslation: 'يمكن للتخطيط العمراني الاستراتيجي أن يخفف الآثار السلبية لتغير المناخ.',
    collocations: ['mitigate risk', 'mitigate impact', 'mitigate damages', 'mitigate consequences'],
    synonyms: ['alleviate', 'reduce', 'lessen', 'ameliorate'],
    antonyms: ['aggravate', 'intensify', 'worsen'],
    wordFamily: ['mitigation', 'mitigating', 'mitigated'],
    commonMistakes: 'Confusing mitigate (to lessen) with militate (to work against).',
    level: 5,
    topic: 'Environment & Science',
    mastered: false,
    nextReviewDate: '2027-04-10'
  },
  {
    id: 'v-c1-2',
    word: 'Pragmatic',
    pronunciation: '/præɡˈmætɪk/',
    ipa: 'præɡˈmætɪk',
    partOfSpeech: 'Adjective',
    arabicMeaning: 'براغماتي / عملي واقعي',
    englishDefinition: 'Dealing with things sensibly and realistically in a way that is based on practical rather than theoretical considerations.',
    exampleSentence: 'The committee adopted a pragmatic approach to resolve the budget deficit.',
    arabicTranslation: 'تبنت اللجنة نهجاً عملياً واقعياً لحل العجز في الميزانية.',
    collocations: ['pragmatic approach', 'pragmatic solution', 'pragmatic decision'],
    synonyms: ['practical', 'realistic', 'sensible', 'down-to-earth'],
    antonyms: ['idealistic', 'unrealistic', 'impractical'],
    wordFamily: ['pragmatism', 'pragmatically'],
    commonMistakes: 'Assuming pragmatic means cynical; it actually means practical and results-oriented.',
    level: 5,
    topic: 'Business & Decision Making',
    mastered: true,
    nextReviewDate: '2027-04-15'
  },
  {
    id: 'v-c2-1',
    word: 'Ubiquitous',
    pronunciation: '/juːˈbɪkwɪtəs/',
    ipa: 'juːˈbɪkwɪtəs',
    partOfSpeech: 'Adjective',
    arabicMeaning: 'منتشر في كل مكان / واسع الانتشار',
    englishDefinition: 'Present, appearing, or found everywhere.',
    exampleSentence: 'Smartphones have become ubiquitous in modern daily life.',
    arabicTranslation: 'أصبحت الهواتف الذكية منتشرة في كل مكان في الحياة اليومية الحديثة.',
    collocations: ['ubiquitous presence', 'ubiquitous technology', 'become ubiquitous'],
    synonyms: ['omnipresent', 'pervasive', 'universal', 'widespread'],
    antonyms: ['rare', 'scarce', 'infrequent'],
    wordFamily: ['ubiquity', 'ubiquitously'],
    commonMistakes: 'Mispronouncing the middle syllable as /bɪk/ instead of /bɪkwɪtəs/.',
    level: 6,
    topic: 'Technology & Society',
    mastered: false,
    nextReviewDate: '2027-04-12'
  },
  {
    id: 'v-c2-2',
    word: 'Dichotomy',
    pronunciation: '/daɪˈkɒtəmi/',
    ipa: 'daɪˈkɒtəmi',
    partOfSpeech: 'Noun',
    arabicMeaning: 'ثنائية / انقسام إلى قسمين متقابلين',
    englishDefinition: 'A division or contrast between two things that are or are represented as being opposed or entirely different.',
    exampleSentence: 'There is a stark dichotomy between urban wealth and rural poverty.',
    arabicTranslation: 'هناك انقسام وثنائية صارخة بين الثروة الحضرية والفقر الريفي.',
    collocations: ['stark dichotomy', 'false dichotomy', 'dichotomy between'],
    synonyms: ['division', 'separation', 'binary', 'split'],
    antonyms: ['unity', 'fusion', 'sameness'],
    wordFamily: ['dichotomous', 'dichotomously'],
    commonMistakes: 'Using dichotomy for any difference instead of specifically a two-part contrast.',
    level: 6,
    topic: 'Sociology & Philosophy',
    mastered: false,
    nextReviewDate: '2027-04-18'
  }
];

export const PHASE5_READING_TEXTS: ReadingText[] = [
  {
    id: 'rt-c1-1',
    level: 5,
    title: 'The Psychological Impact of Artificial Intelligence on Human Cognition',
    topic: 'Cognitive Science & AI',
    text: `As artificial intelligence systems become increasingly integrated into professional and educational workflows, cognitive psychologists are examining the profound implications of algorithmic reliance on human memory and critical thinking. Historically, human intellectual evolution has been propelled by tool-making, from the printing press to the internet. However, generative AI introduces a novel paradigm: cognitive offloading on an unprecedented scale.\n\nProponents argue that delegating routine calculations and data synthesis frees human intellect for higher-order abstract reasoning and creative synthesis. Conversely, critics contend that excessive reliance on automated problem-solving risks atrophy of fundamental analytical faculties. Longitudinal studies suggest that while productivity surges in the short term, individuals who consistently bypass rigorous mental friction in problem-solving exhibit diminished retention rates and reduced capacity for independent hypothesis generation.\n\nFurthermore, the epistemological implications of algorithmic curation cannot be overstated. When information is pre-filtered and synthesized by neural networks, the user's exposure to serendipitous discovery is curtailed. Educational frameworks must therefore adapt by fostering metacognitive awareness—teaching students not merely how to prompt algorithms, but how to interrogate underlying assumptions, evaluate source veracity, and maintain intellectual autonomy.`,
    vocabularyPrep: [
      { word: 'Cognition', meaning: 'The mental action or process of acquiring knowledge and understanding through thought.' },
      { word: 'Cognitive offloading', meaning: 'Using external tools to reduce the information processing load on working memory.' },
      { word: 'Epistemological', meaning: 'Relating to the theory of knowledge, especially with regard to its methods and validity.' }
    ],
    questions: [
      {
        id: 'q-rt-1',
        prompt: 'According to the passage, what is the primary novel characteristic of generative AI compared to historical tools?',
        options: [
          'It is much faster than the printing press',
          'It introduces cognitive offloading on an unprecedented scale',
          'It eliminates the need for human education entirely',
          'It guarantees absolute factual accuracy'
        ],
        answer: 'It introduces cognitive offloading on an unprecedented scale',
        explanation: 'The text explicitly states that generative AI introduces a novel paradigm: cognitive offloading on an unprecedented scale.'
      },
      {
        id: 'q-rt-2',
        prompt: 'What do critics contend is a risk of excessive reliance on automated problem-solving?',
        options: [
          'Increased physical fatigue',
          'Atrophy of fundamental analytical faculties',
          'Higher financial costs',
          'Loss of internet connectivity'
        ],
        answer: 'Atrophy of fundamental analytical faculties',
        explanation: 'Critics contend that excessive reliance risks atrophy of fundamental analytical faculties.'
      }
    ],
    analysis: 'This academic passage uses high-level C1 vocabulary, formal hedging ("suggest", "contend"), and structured comparative argumentation suitable for IELTS Reading Section 3.'
  }
];

export const PHASE5_LISTENING_ITEMS: ListeningItem[] = [
  {
    id: 'lt-c1-1',
    part: 4,
    title: 'University Lecture on Renewable Energy Transition and Grid Stability',
    audioContext: 'Academic Lecture (Monologue by Professor of Electrical Engineering)',
    transcript: `Professor: Good morning, everyone. Today we are examining the engineering challenges associated with integrating intermittent renewable sources—specifically solar and wind—into legacy national power grids. \n\nAs you know, traditional fossil-fuel and nuclear plants provide consistent baseload power. By contrast, photovoltaic and wind turbine outputs fluctuate in direct accordance with meteorological conditions. This volatility creates a pressing need for advanced grid-scale energy storage systems, such as pumped hydro and lithium-iron-phosphate battery arrays.\n\nMoreover, grid operators must deploy sophisticated predictive analytics using machine learning to anticipate generation spikes and demand surges. Without these measures, localized blackouts and frequency instability become increasingly probable during peak consumption windows.`,
    questions: [
      {
        id: 'q-lt-1',
        prompt: 'What is the main engineering challenge discussed in the lecture?',
        options: [
          'Building wind turbines in remote locations',
          'Integrating intermittent renewable sources into legacy national power grids',
          'Lowering the financial cost of solar panels',
          'Training engineers in machine learning'
        ],
        answer: 'Integrating intermittent renewable sources into legacy national power grids',
        explanation: 'The lecturer introduces the topic as examining challenges associated with integrating intermittent renewable sources into legacy power grids.'
      },
      {
        id: 'q-lt-2',
        prompt: 'Which energy storage systems are specifically mentioned in the lecture?',
        options: [
          'Hydrogen fuel cells and lead-acid batteries',
          'Pumped hydro and lithium-iron-phosphate battery arrays',
          'Flywheels and thermal salt storage',
          'Capacitors and superconducting magnets'
        ],
        answer: 'Pumped hydro and lithium-iron-phosphate battery arrays',
        explanation: 'The professor explicitly mentions pumped hydro and lithium-iron-phosphate battery arrays.'
      }
    ]
  }
];

export const ENGLISH_IN_CONTEXT_TOPICS = [
  {
    id: 'ctx-1',
    title: 'Academic Register & Formal Correspondence',
    arabicTitle: 'الأسلوب الأكاديمي والمراسلات الرسمية',
    description: 'Learn how to transition from conversational English to formal academic register in essays and professional emails.',
    examples: [
      { casual: 'I think this is wrong.', formal: 'This hypothesis appears subject to critical revision.' },
      { casual: 'Showed that...', formal: 'Demonstrated empirically that...' }
    ]
  },
  {
    id: 'ctx-2',
    title: 'Workplace & Professional Meetings',
    arabicTitle: 'بيئة العمل والاجتماعات المهنية',
    description: 'Master polite interruptions, diplomatic disagreements, and professional consensus-building expressions.',
    examples: [
      { casual: 'I disagree with you.', formal: 'While I appreciate that perspective, I would argue from another angle...' },
      { casual: 'Let\'s do this.', formal: 'May I propose the following course of action?' }
    ]
  }
];
