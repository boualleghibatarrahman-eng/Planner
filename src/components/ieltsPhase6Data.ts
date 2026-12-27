import { SpeakingPrompt, IeltsPrompt, MistakeEntry } from '../types';

export const PHASE6_SPEAKING_PROMPTS: SpeakingPrompt[] = [
  {
    id: 'sp-1',
    part: 1,
    topic: 'Work, Studies & Daily Routine',
    promptText: 'Do you work or are you a student? What do you find most challenging about your daily schedule?',
    modelAnswer: 'Currently, I am engaged in advanced professional development and academic research. The most challenging aspect of my daily routine is maintaining strict cognitive focus amidst information overload, which I manage through disciplined time-blocking.',
    arabicGuide: 'في الجزء الأول، أجب بوضوح وثقة دون إطالة مفرطة، مستخدماً مفردات دقيقة مثل "professional development" و "cognitive focus".',
    usefulExpressions: ['Currently, I am engaged in...', 'The most challenging aspect is...', 'I manage this through...']
  },
  {
    id: 'sp-2',
    part: 2,
    topic: 'Describe a complex challenge you successfully resolved',
    promptText: 'Describe a significant challenge you faced in your studies or career. You should say: what the challenge was, how you approached it, and explain why resolving it was transformative.',
    cueCardPoints: [
      'What the challenge was',
      'How you approached it strategically',
      'What obstacles you encountered',
      'Why resolving it was transformative'
    ],
    modelAnswer: 'A notable challenge I encountered involved restructuring a complex data analysis workflow under tight deadlines. Rather than panicking, I systematically deconstructed the problem into modular components, allocated dedicated focus blocks, and consulted domain literature. This experience fundamentally transformed my approach to problem-solving under pressure.',
    arabicGuide: 'في الجزء الثاني (Cue Card)، لديك دقيقة واحدة للتحضير ودقيقتان للتحدث المستمر. استخدم أدوات الربط المتقدمة (Rather than, systematically, fundamental transformation).',
    usefulExpressions: ['A notable challenge I encountered...', 'Rather than panicking...', 'This experience fundamentally transformed...']
  },
  {
    id: 'sp-3',
    part: 3,
    topic: 'Technological Automation & Human Labor',
    promptText: 'How is artificial intelligence altering the fundamental nature of professional employment in modern society?',
    modelAnswer: 'From my perspective, AI is initiating a paradigm shift from routine execution to high-level critical synthesis. While repetitive administrative tasks are increasingly automated, human cognitive faculties are redirected toward strategic decision-making and ethical oversight.',
    arabicGuide: 'في الجزء الثالث، ناقش المواضيع المجردة بعمق وتحليل رصين. استخدم عبارات مثل "From my perspective" و "paradigm shift".',
    usefulExpressions: ['From my perspective...', 'initiating a paradigm shift...', 'strategic decision-making...']
  }
];

export const PHASE6_WRITING_PROMPTS: IeltsPrompt[] = [
  {
    id: 'wp-1',
    track: 'Academic',
    taskType: 'Task 2 (Academic)',
    title: 'The Impact of Algorithmic Curation on Critical Thinking',
    promptText: 'Some people argue that algorithmic curation of information on digital platforms enhances productivity, while others contend it impairs critical thinking and cognitive autonomy. Discuss both views and give your opinion.',
    modelAnswer: 'In contemporary digital ecosystems, the proliferation of algorithmic curation has ignited intense debate regarding its cognitive consequences. While proponents maintain that personalized information filtering optimizes efficiency, critics argue that it fosters echo chambers and erodes independent analytical faculties. In my estimation, while algorithms offer valuable data synthesis, over-reliance without metacognitive vigilance poses a genuine threat to intellectual autonomy.\n\nOn one hand, advocates of algorithmic curation highlight its undeniable utility in information management. In an era characterized by data saturation, automated recommendation engines enable researchers and professionals to rapidly distill relevant literature. Consequently, routine cognitive friction is minimized, allowing individuals to dedicate mental bandwidth to higher-order problem-solving.\n\nOn the other hand, opponents emphasize the insidious risk of cognitive atrophy. When algorithms pre-select news and educational content based on historical preferences, users are shielded from serendipitous intellectual friction and diverse viewpoints. Longitudinal observations indicate that individuals who consistently bypass rigorous inquiry exhibit reduced capacity for independent hypothesis generation.\n\nIn conclusion, while algorithmic curation serves as a powerful productivity catalyst, it must be balanced with deliberate metacognitive inquiry to preserve human intellectual sovereignty.',
    structureGuide: [
      'Introduction: Paraphrase prompt and state clear thesis stance',
      'Body Paragraph 1: Analyze arguments supporting algorithmic efficiency',
      'Body Paragraph 2: Evaluate risks to critical thinking and cognitive autonomy',
      'Conclusion: Summarize key arguments and reaffirm thesis'
    ],
    suggestedVocabulary: ['algorithmic curation', 'cognitive atrophy', 'epistemological', 'metacognitive vigilance', 'intellectual sovereignty'],
    timeLimitMinutes: 40,
    wordCountTarget: 320
  }
];

export const INITIAL_MISTAKES: MistakeEntry[] = [
  {
    id: 'mistake-1',
    originalAnswer: 'He go to university everyday.',
    correctAnswer: 'He goes to university every day.',
    explanation: 'With third-person singular subjects (He, She, It) in the Present Simple tense, the verb must take an "s" or "es" suffix ("goes"). Also, "everyday" as one word is an adjective (e.g., everyday clothing), whereas "every day" as two words is an adverb of frequency.',
    relatedGrammarRule: 'Present Simple Third Person Singular -s & Every day vs Everyday',
    date: '2027-03-26',
    repeatCount: 2,
    reviewStatus: 'Pending'
  },
  {
    id: 'mistake-2',
    originalAnswer: 'The informations provided in the report was inconclusive.',
    correctAnswer: 'The information provided in the report was inconclusive.',
    explanation: '"Information" is an uncountable noun in English; it never takes a plural "s" suffix ("informations" is incorrect). Uncountable nouns take singular verb agreement ("was").',
    relatedGrammarRule: 'Countable vs Uncountable Nouns (Information)',
    date: '2027-03-26',
    repeatCount: 3,
    reviewStatus: 'Pending'
  }
];
