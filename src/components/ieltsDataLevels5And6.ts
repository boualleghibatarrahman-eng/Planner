import { EnglishLesson } from '../types';

export const LEVEL_FIVE_LESSONS: EnglishLesson[] = [
  {
    id: 'l5-1',
    level: 5,
    section: 'Grammar',
    title: 'Advanced C1 Discourse Markers & Hedging',
    arabicTitle: 'أدوات الخطاب المتقدمة والتحفظ الأكاديمي (C1 Discourse Markers & Hedging)',
    objectives: [
      'Master sophisticated discourse markers for logical cohesion (consequently, notwithstanding, furthermore, conversely)',
      'Apply hedging techniques for nuanced academic claims (tend to, arguably, it is widely hypothesized)',
      'Avoid overly absolute statements in C1/C2 writing'
    ],
    explanationAr: 'في مستوى C1 المتقدم، يتطلب الأسلوب الأكاديمي استخدام أدوات خطاب دقيقة (Discourse markers) لربط الحجج المعقدة، وتقنيات التحفظ (Hedging) لتجنب التعميم المطلق وتقديم الادعاءات بثقة علمية رصينة.',
    examples: [
      { english: 'Notwithstanding these economic challenges, innovation rates surged.', arabic: 'بغض النظر عن هذه التحديات الاقتصادية، قفزت معدلات الابتكار.' },
      { english: 'It can be argued that automation tends to redefine labor markets.', arabic: 'يمكن الجزم بأن الأتمتة تميل إلى إعادة تعريف أسواق العمل.' }
    ],
    visualContent: {
      type: 'table',
      title: 'أدوات الخطاب الأكاديمي المتقدم',
      content: 'Contrast: Notwithstanding, Conversely, Albeit\nAddition: Furthermore, Moreover, In addition\nResult: Consequently, As a result, Hence'
    },
    exercises: [
      {
        id: 'ex-l5-1-1',
        lessonId: 'l5-1',
        type: 'multiple-choice',
        prompt: 'Which phrase is an example of academic hedging?',
        options: ['Everyone knows that...', 'It tends to suggest that...', 'This is 100% false', 'Always do this'],
        expectedAnswer: 'It tends to suggest that...',
        explanation: 'عبارة It tends to suggest that... تمثل أسلوب التحفظ والاحتراز الأكاديمي (Hedging).',
        arabicPrompt: 'أي العبارات تمثل أسلوب التحفظ الأكاديمي (Hedging)؟'
      }
    ],
    quiz: [
      {
        id: 'q-l5-1-1',
        question: 'What is the primary purpose of hedging in C1/C2 academic writing?',
        options: ['To confuse the reader', 'To soften absolute claims and maintain academic caution', 'To lengthen the essay', 'To avoid grammar rules'],
        correctAnswerIndex: 1,
        explanation: 'الهدف من التحفظ هو تخفيف حدة التعميمات وتقديم استنتاجات بحذر علمي.'
      }
    ],
    completionCriteria: 'Master C1 discourse markers and hedging techniques.'
  },
  {
    id: 'l5-2',
    level: 5,
    section: 'Vocabulary',
    title: 'C1/C2 Nuanced Academic Synonyms & Precision',
    arabicTitle: 'المفردات الدقيقة والمرادفات الأكاديمية المتقدمة (C1/C2 Precision)',
    objectives: [
      'Replace common words with precise C1/C2 academic alternatives (e.g. show -> demonstrate/manifest, big -> substantial/profound)',
      'Understand register and stylistic nuances',
      'Maximize lexical resource scoring in IELTS'
    ],
    explanationAr: 'مستوى C1/C2 يتطلب دقة لفظية عالية واستبدال المفردات العادية بمرادفات أكاديمية متخصصة تعكس عمق التفكير والتحليل.',
    examples: [
      { english: 'Show -> Demonstrate, Manifest, Illustrate', arabic: 'يظهر / يوضح' },
      { english: 'Important -> Paramount, Pivotal, Crucial', arabic: 'هام / حاسم' }
    ],
    visualContent: {
      type: 'table',
      title: 'ترقية المفردات العادية إلى أكاديمية',
      content: 'Bad -> Detrimental, Pernicious\nGood -> Beneficial, Advantageous\nShow -> Demonstrate, Manifest'
    },
    exercises: [
      {
        id: 'ex-l5-2-1',
        lessonId: 'l5-2',
        type: 'multiple-choice',
        prompt: 'Which academic adjective best replaces "very harmful"?',
        options: ['Beneficial', 'Pernicious', 'Trivial', 'Superficial'],
        expectedAnswer: 'Pernicious',
        explanation: 'كلمة pernicious تعني ضار جداً أو هدام في السياق الأكاديمي.',
        arabicPrompt: 'أي صفة أكاديمية تستبدل بكفاءة عبارة ضار جداً؟'
      }
    ],
    quiz: [
      {
        id: 'q-l5-2-1',
        question: 'What does "pivotal" mean in academic discourse?',
        options: ['Irrelevant', 'Of vital or critical importance', 'Completely wrong', 'Slowly moving'],
        correctAnswerIndex: 1,
        explanation: 'pivotal تعني ذو أهمية حاسمة أو محورية.'
      }
    ],
    completionCriteria: 'Master C1 vocabulary upgrades and precision.'
  }
];

export const LEVEL_SIX_LESSONS: EnglishLesson[] = [
  {
    id: 'l6-1',
    level: 6,
    section: 'Grammar',
    title: 'C2 Near-Native Rhetorical Mastery & Subtlety',
    arabicTitle: 'إتقان البلاغة النحوية المتقدمة بمستوى C2 (Near-Native Rhetoric)',
    objectives: [
      'Master cleft sentences for emphatic focus (It was X that Y)',
      'Use advanced participle clauses for concise cohesion',
      'Achieve near-native structural flexibility and rhythm'
    ],
    explanationAr: 'في المستوى C2 النهائي، يصل المتعلم إلى تحكم شبه أصلي باللغة، مستخدماً الجمل المشقوقة (Cleft sentences) وعبارات اسم الفاعل المتقدمة لتكثيف المعنى ورفع مستوى البلاغة والتأثير.',
    examples: [
      { english: 'It was rigorous persistence that secured his success.', arabic: 'كان المثابرة الصارمة هي التي ضمنت نجاحه (جملة مشقوقة للتوكيد).' },
      { english: 'Having completed the experiment, the team published the findings.', arabic: 'بعد إتمام التجربة، نشر الفريق النتائج (عبارة مشاركة متقدمة).' }
    ],
    visualContent: {
      type: 'table',
      title: 'البلاغة النحوية C2',
      content: 'Cleft: It is innovation that drives growth.\nParticiple Clause: Having analyzed the data,...'
    },
    exercises: [
      {
        id: 'ex-l6-1-1',
        lessonId: 'l6-1',
        type: 'multiple-choice',
        prompt: 'Identify the cleft sentence for emphasis:',
        options: ['He ran fast.', 'It was his dedication that made the difference.', 'Running is good.', 'They won the match.'],
        expectedAnswer: 'It was his dedication that made the difference.',
        explanation: 'هذه جملة مشقوقة (Cleft sentence) مصممة للتوكيد البلاغي.',
        arabicPrompt: 'حدد الجملة المشقوقة المخصصة للتوكيد البلاغي.'
      }
    ],
    quiz: [
      {
        id: 'q-l6-1-1',
        question: 'What is the stylistic benefit of C2 rhetorical structures?',
        options: ['They shorten sentences indefinitely', 'They maximize stylistic elegance, focus, and rhetorical impact', 'They eliminate verbs', 'They prevent punctuation'],
        correctAnswerIndex: 1,
        explanation: 'التراكيب البلاغية تزيد من الأناقة الأسلوبية والتأثير الإقناعي.'
      }
    ],
    completionCriteria: 'Master C2 near-native rhetorical structures.'
  }
];
