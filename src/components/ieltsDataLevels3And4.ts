import { EnglishLesson } from '../types';

export const LEVEL_THREE_LESSONS: EnglishLesson[] = [
  {
    id: 'l3-1',
    level: 3,
    section: 'Grammar',
    title: 'Present Perfect vs Past Simple',
    arabicTitle: 'المضارع التام مقابل الماضي البسيط (Present Perfect vs Past Simple)',
    objectives: [
      'Master Present Perfect tense structure (have/has + past participle)',
      'Distinguish between finished past time (Past Simple) and past actions with current relevance (Present Perfect)',
      'Use time markers correctly (since, for, already, just, yet, yesterday, last year)'
    ],
    explanationAr: 'يُعد التمييز بين الماضي البسيط (Past Simple) والمضارع التام (Present Perfect) من أهم ركائز اللغة الإنجليزية واختبار IELTS. الماضي البسيط يُستخدم لأحداث وقعت في وقت محدد ومنتهٍ في الماضي (مثل yesterday). أما المضارع التام فيُستخدم لأحداث بدأت في الماضي ولها أثر أو صلة بالحاضر، أو تجارب حياة دون تحديد الوقت.',
    examples: [
      { english: 'I visited London in 2020. (Past Simple - وقت محدد ومنتهٍ)', arabic: 'زرت لندن في عام 2020 (وقت محدد).' },
      { english: 'I have visited London three times. (Present Perfect - تجربة حياة)', arabic: 'زرت لندن ثلاث مرات (تجارب حياة حتى الحاضر).' },
      { english: 'She has lived here for 5 years. (ما زالت تعيش هنا)', arabic: 'هي تعيش هنا منذ 5 سنوات (مستمر للحاضر).' }
    ],
    visualContent: {
      type: 'table',
      title: 'مقارنة بين الماضي البسيط والمضارع التام',
      content: 'Past Simple -> Specific past time (yesterday, in 2015, last week)\nPresent Perfect -> Unspecified time, life experience, ongoing relevance (since, for, already, yet)'
    },
    exercises: [
      {
        id: 'ex-l3-1-1',
        lessonId: 'l3-1',
        type: 'multiple-choice',
        prompt: 'Choose the correct verb form: "I ___ my homework yet."',
        options: ['didn\'t finish', 'haven\'t finished', 'has not finish', 'finished'],
        expectedAnswer: 'haven\'t finished',
        explanation: 'الكلمة الدالة "yet" تستخدم مع المضارع التام المنفي (haven\'t finished).',
        arabicPrompt: 'اختر الصيغة الصحيحة للجملة المنفية مع yet.'
      }
    ],
    quiz: [
      {
        id: 'q-l3-1-1',
        question: 'Which time marker is typically used with Past Simple rather than Present Perfect?',
        options: ['Since', 'Yesterday', 'Already', 'Yet'],
        correctAnswerIndex: 1,
        explanation: 'كلمة yesterday تدل على وقت ماضٍ محدد ومنتهٍ (Past Simple).'
      }
    ],
    completionCriteria: 'Master Present Perfect vs Past Simple distinction.'
  },
  {
    id: 'l3-2',
    level: 3,
    section: 'Grammar',
    title: 'First and Second Conditionals',
    arabicTitle: 'الجمل الشرطية الأولى والثانية (First & Second Conditionals)',
    objectives: [
      'Master First Conditional for realistic future possibilities (If + present simple, will + base verb)',
      'Master Second Conditional for hypothetical present/future situations (If + past simple, would + base verb)',
      'Apply conditional clauses in academic writing and speaking'
    ],
    explanationAr: 'الجمل الشرطية تعبر عن سبب ونتيجة. الشرط الأول (First Conditional) يعبر عن احتمال واقعي وممكن الحدوث في المستقبل. الشرط الثاني (Second Conditional) يعبر عن افتراض غير واقعي أو خيالي في الحاضر أو المستقبل (للنصيحة أو التمني).',
    examples: [
      { english: 'If you study hard, you will pass the exam. (محتمل واقعي)', arabic: 'إذا درست بجد، ستنجح في الاختبار.' },
      { english: 'If I won the lottery, I would travel the world. (افتراضي خيالي)', arabic: 'لو ربحت اليانصيب، لسافرت حول العالم.' },
      { english: 'If I were you, I would take that job. (نصيحة افتراضية)', arabic: 'لو كنت مكانك، لققبلت تلك الوظيفة.' }
    ],
    visualContent: {
      type: 'table',
      title: 'هيكل الشرط الأول والثاني',
      content: 'First Conditional: If + Present Simple -> will + base verb\nSecond Conditional: If + Past Simple -> would + base verb (Note: use "were" for all pronouns)'
    },
    exercises: [
      {
        id: 'ex-l3-2-1',
        lessonId: 'l3-2',
        type: 'multiple-choice',
        prompt: 'Choose the correct form: "If I ___ rich, I would buy a large library."',
        options: ['am', 'were', 'will be', 'have been'],
        expectedAnswer: 'were',
        explanation: 'في الشرط الثاني (Second Conditional)، نستخدم were مع جميع الضمائر في جملة if.',
        arabicPrompt: 'اختر الفعل الصحيح للشرط الافتراضي الثاني.'
      }
    ],
    quiz: [
      {
        id: 'q-l3-2-1',
        question: 'What is the main clause verb structure in Second Conditional?',
        options: ['will + verb', 'would + base verb', 'had + past participle', 'present simple'],
        correctAnswerIndex: 1,
        explanation: 'جملة جواب الشرط في الشرط الثاني تتكون من would + الفعل المجرد.'
      }
    ],
    completionCriteria: 'Master First and Second Conditionals.'
  },
  {
    id: 'l3-3',
    level: 3,
    section: 'Grammar',
    title: 'Passive Voice (Present & Past)',
    arabicTitle: 'المبني للمجهول في المضارع والماضي (Passive Voice)',
    objectives: [
      'Understand when to use Passive Voice (when the action is more important than who did it)',
      'Convert active sentences to passive in Present Simple and Past Simple',
      'Use "by" to specify the agent when necessary'
    ],
    explanationAr: 'المبني للمجهول (Passive Voice) يُستخدم عندما يكون التركيز على الحدث أو المفعول به وليس على الفاعل (إما لأن الفاعل غير معروف أو غير مهم). يتكون من مفعول به + فعل الككون المناسب + التصريف الثالث للفعل (Past Participle).',
    examples: [
      { english: 'Active: Shakespeare wrote Hamlet. -> Passive: Hamlet was written by Shakespeare.', arabic: 'المعلومات تركز على مسرحية هاملت.' },
      { english: 'Active: People speak English worldwide. -> Passive: English is spoken worldwide.', arabic: 'اللغة الإنجليزية تُتحدث في جميع أنحاء العالم.' }
    ],
    visualContent: {
      type: 'table',
      title: 'تحويل المبني للمعلوم إلى مجهول',
      content: 'Present Simple: am/is/are + V3 (e.g. English is spoken)\nPast Simple: was/were + V3 (e.g. The book was written)'
    },
    exercises: [
      {
        id: 'ex-l3-3-1',
        lessonId: 'l3-3',
        type: 'multiple-choice',
        prompt: 'Convert to passive: "They build houses."',
        options: ['Houses are built', 'Houses were built', 'Houses built', 'Houses are building'],
        expectedAnswer: 'Houses are built',
        explanation: 'في المضارع البسيط، المبني للمجهول لجمع houses يكون are built.',
        arabicPrompt: 'حول الجملة إلى المبني للمجهول في المضارع البسيط.'
      }
    ],
    quiz: [
      {
        id: 'q-l3-3-1',
        question: 'What form of the main verb is always used in Passive Voice sentences?',
        options: ['Base verb', 'Past Participle (V3)', 'Present participle (-ing)', 'Infinitive with to'],
        correctAnswerIndex: 1,
        explanation: 'يستخدم التصريف الثالث (Past Participle / V3) دائماً في المبني للمجهول.'
      }
    ],
    completionCriteria: 'Master passive voice transformation in present and past.'
  },
  {
    id: 'l3-4',
    level: 3,
    section: 'Grammar',
    title: 'Relative Clauses (defining & non-defining)',
    arabicTitle: 'جمل الوصل (Relative Clauses: who, which, that, where, whose)',
    objectives: [
      'Use relative pronouns correctly (who for people, which/that for things, where for places, whose for possession)',
      'Distinguish between defining and non-defining relative clauses',
      'Combine two sentences smoothly using relative clauses'
    ],
    explanationAr: 'جمل الوصل تُستخدم لربط جملتين وإعطاء معلومات إضافية عن اسم ما دون الحاجة لتكراره. ضمائر الوصل تشمل who للأشخاص، which للأشياء، that لكليهما، where للأماكن، وwhose للملكية.',
    examples: [
      { english: 'The scientist who discovered penicillin won a Nobel prize.', arabic: 'العالم الذي اكتشف البنسلين فاز بجائزة نوبل.' },
      { english: 'The book which I bought yesterday is fascinating.', arabic: 'الكتاب الذي اشتريته أمس رائع.' },
      { english: 'This is the laboratory where we conduct experiments.', arabic: 'هذا هو المختبر حيث نجري التجارب.' }
    ],
    visualContent: {
      type: 'table',
      title: 'ضمائر الوصل الاستخدامية',
      content: 'Who (للشخص العاقل) | Which (للشيء غير العاقل) | That (لكليهما) | Where (للمكان) | Whose (للملكية)'
    },
    exercises: [
      {
        id: 'ex-l3-4-1',
        lessonId: 'l3-4',
        type: 'multiple-choice',
        prompt: 'Choose the correct relative pronoun: "The architect ___ designed this building is famous."',
        options: ['which', 'who', 'where', 'whose'],
        expectedAnswer: 'who',
        explanation: 'المهندس المعماري شخص عاقل، لذا نستخدم ضمير الوصل who.',
        arabicPrompt: 'اختر ضمير الوصل المناسب للشخص العاقل.'
      }
    ],
    quiz: [
      {
        id: 'q-l3-4-1',
        question: 'Which relative pronoun indicates possession?',
        options: ['Who', 'Which', 'Whose', 'Where'],
        correctAnswerIndex: 2,
        explanation: 'whose تشير إلى الملكية.'
      }
    ],
    completionCriteria: 'Master defining and non-defining relative clauses.'
  },
  {
    id: 'l3-5',
    level: 3,
    section: 'Vocabulary',
    title: 'B1 Academic & Professional Vocabulary',
    arabicTitle: 'مفردات المستوى B1 الأكاديمية والمهنية',
    objectives: [
      'Master essential academic verbs and nouns (analyze, evaluate, significant, methodology)',
      'Learn professional career and workplace terminology',
      'Incorporate academic transitions into paragraph writing'
    ],
    explanationAr: 'في مستوى B1، تنتقل المفردات من الاستخدام اليومي البسيط إلى المفردات الأكاديمية والمهنية المطلوبة في الدراسات الجامعية واختبارات الكفاءة كـ IELTS.',
    examples: [
      { english: 'Researchers analyzed the experimental data carefully.', arabic: 'حلل الباحثون بيانات التجربة بعناية.' },
      { english: 'There is a significant improvement in student performance.', arabic: 'هناك تحسن ملحوظ في أداء الطلاب.' }
    ],
    visualContent: {
      type: 'table',
      title: 'مفردات أكاديمية أساسية',
      content: 'Analyze (يحلل) | Evaluate (يقيم) | Significant (هام/ملحوظ) | Methodology (منهجية)'
    },
    exercises: [
      {
        id: 'ex-l3-5-1',
        lessonId: 'l3-5',
        type: 'multiple-choice',
        prompt: 'What does the academic word "analyze" mean?',
        options: ['To destroy', 'To examine in detail', 'To ignore', 'To copy'],
        expectedAnswer: 'To examine in detail',
        explanation: 'analyze تعني الفحص والتحليل التفصيلي.',
        arabicPrompt: 'ما معنى كلمة analyze الأكاديمية؟'
      }
    ],
    quiz: [
      {
        id: 'q-l3-5-1',
        question: 'Which word is a synonym for "important" or "considerable" in academic contexts?',
        options: ['Trivial', 'Significant', 'Accidental', 'Minor'],
        correctAnswerIndex: 1,
        explanation: 'significant تعني هام أو ملحوظ.'
      }
    ],
    completionCriteria: 'Master B1 academic and professional vocabulary.'
  },
  {
    id: 'l3-6',
    level: 3,
    section: 'Writing',
    title: 'B1 Structured Essays: Opinion & Advantage/Disadvantage',
    arabicTitle: 'كتابة المقالات المهيكلة في B1: الرأي والمميزات والعيوب',
    objectives: [
      'Structure a 4-paragraph essay (Introduction, Body 1, Body 2, Conclusion)',
      'Write clear opinion essays expressing agreement or disagreement',
      'Write discussion essays analyzing advantages and disadvantages'
    ],
    explanationAr: 'في مستوى B1، نبدأ بكتابة مقالات متكاملة من أربعة فقرات: مقدمة واضحة تحتوي على جملة الأطروحة (Thesis statement)، فقرتان لعرض الحجج والأدلة، وخاتمة تلخص النقاط وتؤكد الرأي.',
    examples: [
      { english: 'Thesis: Although online education offers flexibility, traditional classrooms foster vital social skills.', arabic: 'الأطروحة: على الرغم من أن التعليم عبر الإنترنت يوفر المرونة، إلا أن الفصول التقليدية تطور مهارات اجتماعية حيوية.' }
    ],
    visualContent: {
      type: 'diagram',
      title: 'هيكل المقال الأكاديمي (4 فقرات)',
      content: 'Paragraph 1: Introduction + Thesis Statement\nParagraph 2: First Argument / Advantage\nParagraph 3: Second Argument / Disadvantage\nParagraph 4: Conclusion & Summary'
    },
    exercises: [
      {
        id: 'ex-l3-6-1',
        lessonId: 'l3-6',
        type: 'multiple-choice',
        prompt: 'What should be included at the end of the introduction paragraph in an IELTS essay?',
        options: ['A joke', 'A thesis statement', 'A bibliography', 'A question for the examiner'],
        expectedAnswer: 'A thesis statement',
        explanation: 'يجب أن تحتوي نهاية المقدمة على جملة الأطروحة (Thesis statement) الواضحة.',
        arabicPrompt: 'ماذا يجب تضمينه في نهاية فقرة المقدمة للمقال؟'
      }
    ],
    quiz: [
      {
        id: 'q-l3-6-1',
        question: 'How many body paragraphs are standard in a balanced B1-B2 short essay?',
        options: ['One', 'Two or three', 'Ten', 'Zero'],
        correctAnswerIndex: 1,
        explanation: 'فقرتان إلى ثلاث فقرات للمحتوى هي المعيار القياسي للمقال القصير.'
      }
    ],
    completionCriteria: 'Master structured essay framing and thesis statements.'
  }
];

export const LEVEL_FOUR_LESSONS: EnglishLesson[] = [
  {
    id: 'l4-1',
    level: 4,
    section: 'Grammar',
    title: 'Advanced Tense Contrasts & Third/Mixed Conditionals',
    arabicTitle: 'التناقضات الزمنية المتقدمة والشرط الثالث والمختلط',
    objectives: [
      'Master Third Conditional for hypothetical past situations (If + past perfect, would have + V3)',
      'Master Mixed Conditionals linking past actions to present consequences',
      'Apply advanced modal perfects in academic argumentation'
    ],
    explanationAr: 'في المستوى B2 المتقدم، نتقن الشرط الثالث (Third Conditional) للحديث عن افتراضات ماضية لم تحدث وما ترتب عليها في الماضي. كما نتقن الشرط المختلط (Mixed Conditional) الذي يربط حدثاً ماضياً بأثر مستمر في الحاضر.',
    examples: [
      { english: 'If I had studied harder, I would have passed the exam. (شرط ثالث)', arabic: 'لو كنت درست بجد أكبر، لكنت نجحت في الاختبار (في الماضي).' },
      { english: 'If I had studied computer science, I would be working as an AI engineer now. (شرط مختلط)', arabic: 'لو كنت درست علوم الكمبيوتر (ماضي)، لكنت أعمل مهندس ذكاء اصطناعي الآن (حاضر).' }
    ],
    visualContent: {
      type: 'table',
      title: 'الشرط الثالث والمختلط',
      content: 'Third Conditional: If + Past Perfect -> would have + V3\nMixed Conditional: If + Past Perfect (Past) -> would + base verb (Present)'
    },
    exercises: [
      {
        id: 'ex-l4-1-1',
        lessonId: 'l4-1',
        type: 'multiple-choice',
        prompt: 'Choose the correct form: "If she ___ earlier, she would have caught the train."',
        options: ['leaves', 'left', 'had left', 'would leave'],
        expectedAnswer: 'had left',
        explanation: 'في الشرط الثالث، جملة if تستخدم الماضي التام had left.',
        arabicPrompt: 'اختر الفعل الصحيح للشرط الثالث في الماضي التام.'
      }
    ],
    quiz: [
      {
        id: 'q-l4-1-1',
        question: 'What is the structure of the main clause in Third Conditional?',
        options: ['will + verb', 'would + verb', 'would have + past participle', 'had + past participle'],
        correctAnswerIndex: 2,
        explanation: 'جواب الشرط في الشرط الثالث يتكون من would have + التصريف الثالث.'
      }
    ],
    completionCriteria: 'Master third and mixed conditionals.'
  },
  {
    id: 'l4-2',
    level: 4,
    section: 'Grammar',
    title: 'Inversion for Emphasis in Academic Writing',
    arabicTitle: 'القلب النحوي (Inversion) للتوكيد في الكتابة الأكاديمية',
    objectives: [
      'Understand inversion structure (negative adverb + auxiliary verb + subject + main verb)',
      'Use phrases like "Never have I...", "Not only did she...", "Rarely do we..."',
      'Elevate stylistic register in IELTS Writing Task 2'
    ],
    explanationAr: 'القلب النحوي (Inversion) هو أسلوب متقدم في الكتابة الأكاديمية حيث نبدأ الجملة بظرف أو تعبير منفي (مثل Never أو Rarely أو Not only) مما يتطلب تقديم الفعل المساعد على الفاعل لزيادة التوكيد والبلاغة.',
    examples: [
      { english: 'Never have I encountered such a sophisticated algorithm.', arabic: 'قط لم أواجه مثل هذه الخوارزمية المتطورة.' },
      { english: 'Not only is the theory elegant, but it is also highly efficient.', arabic: 'ليست النظرية أنيقة فحسب، بل هي فائقة الكفاءة أيضاً.' }
    ],
    visualContent: {
      type: 'table',
      title: 'أمثلة على القلب النحوي',
      content: 'Never have I... | Rarely do we... | Not only did they... | Seldom has science...'
    },
    exercises: [
      {
        id: 'ex-l4-2-1',
        lessonId: 'l4-2',
        type: 'multiple-choice',
        prompt: 'Choose the correct inverted form: "Rarely ___ such dedication to research."',
        options: ['we have seen', 'have we seen', 'we saw', 'did we saw'],
        expectedAnswer: 'have we seen',
        explanation: 'بعد كلمة Rarely نبدأ بالفعل المساعد have ثم الفاعل we ثم الفعل seen.',
        arabicPrompt: 'اختر الصيغة المقلوبة الصحيحة بعد كلمة Rarely.'
      }
    ],
    quiz: [
      {
        id: 'q-l4-2-1',
        question: 'Why do advanced writers use inversion in academic essays?',
        options: ['To make sentences shorter', 'To add rhetorical emphasis and elevate stylistic register', 'To confuse the reader', 'To avoid using verbs'],
        correctAnswerIndex: 1,
        explanation: 'يستخدم القلب النحوي لإضافة توكيد بلاغي رفع مستوى الأسلوب الأكاديمي.'
      }
    ],
    completionCriteria: 'Master inversion structures for academic writing.'
  },
  {
    id: 'l4-3',
    level: 4,
    section: 'Vocabulary',
    title: 'B2 Academic Collocations & Phrasal Verbs',
    arabicTitle: 'المتلازمات اللفظية والأفعال المركبة الأكاديمية (B2 Collocations & Phrasal Verbs)',
    objectives: [
      'Master high-frequency academic collocations (e.g., play a crucial role, conduct research, raise awareness)',
      'Learn sophisticated phrasal verbs for IELTS essays (bring about, carry out, account for, give rise to)',
      'Avoid unnatural word pairings'
    ],
    explanationAr: 'المتلازمات اللفظية (Collocations) هي كلمات تأتي معاً بشكل طبيعي في الإنجليزية (مثل conduct research وليس do research). إتقان المتلازمات والأفعال المركبة الأكاديمية هو مفتاح الحصول على درجات عالية في معيار Lexical Resource في اختبار IELTS.',
    examples: [
      { english: 'Scientists carry out experiments to test their hypothesis.', arabic: 'ينفذ العلماء تجارب لاختبار فرضيتهم.' },
      { english: 'Technological advancements bring about profound societal changes.', arabic: 'التطورات التكنولوجية تحدث تغييرات مجتمعية عميقة.' }
    ],
    visualContent: {
      type: 'table',
      title: 'متلازمات أكاديمية شائعة',
      content: 'Conduct research (يجري بحثاً) | Play a crucial role (يلعب دوراً حاسماً) | Raise awareness (يرفع الوعي)'
    },
    exercises: [
      {
        id: 'ex-l4-3-1',
        lessonId: 'l4-3',
        type: 'multiple-choice',
        prompt: 'Which verb collocates naturally with "research"?',
        options: ['Make research', 'Conduct research', 'Build research', 'Take research'],
        expectedAnswer: 'Conduct research',
        explanation: 'المتلازم اللفظي الصحيح مع research هو conduct.',
        arabicPrompt: 'اختر الفعل المتلازم طبيعياً مع كلمة research.'
      }
    ],
    quiz: [
      {
        id: 'q-l4-3-1',
        question: 'What does the phrasal verb "bring about" mean?',
        options: ['To destroy', 'To cause something to happen', 'To carry heavy bags', 'To postpone'],
        correctAnswerIndex: 1,
        explanation: 'bring about تعني يتسبب في حدوث شيء.'
      }
    ],
    completionCriteria: 'Master B2 academic collocations and phrasal verbs.'
  },
  {
    id: 'l4-4',
    level: 4,
    section: 'Writing',
    title: 'B2 Argumentative & Problem/Solution Essays',
    arabicTitle: 'مكاتبة المقالات الجدلية ومقالات المشكلة والحل (B2 Essays)',
    objectives: [
      'Master Argumentative essay structure (defending a strong stance with evidence)',
      'Master Problem and Solution essay structure (identifying causes, effects, and viable solutions)',
      'Incorporate hedging, concession, and advanced transitions'
    ],
    explanationAr: 'في المستوى B2، نتقن نوعين أساسيين من مقالات IELTS: المقالات الجدلية (Argumentative essays) حيث تدافع عن موقفك بحجج دامغة، ومقالات المشكلة والحل (Problem & Solution) حيث تحلل أسباب المشكلة وتطرح حلولاً عملية مدعومة بأمثلة.',
    examples: [
      { english: 'Problem: Urban congestion. Cause: Exponential vehicle growth. Solution: Investing in public transit.', arabic: 'الممشكلة: الازدحام الحضري. السبب: النمو الهائل للسيارات. الحل: الاستثمار في النقل العام.' }
    ],
    visualContent: {
      type: 'diagram',
      title: 'هيكل مقال المشكلة والحل',
      content: 'Paragraph 1: Introduction + Thesis\nParagraph 2: Causes of the Problem\nParagraph 3: Viable Solutions & Implementation\nParagraph 4: Conclusion'
    },
    exercises: [
      {
        id: 'ex-l4-4-1',
        lessonId: 'l4-4',
        type: 'multiple-choice',
        prompt: 'In a problem and solution essay, what should be addressed in the body paragraphs?',
        options: ['Only personal opinions without evidence', 'Causes of the problem and actionable solutions', 'A fictional story', 'Poetry verses'],
        expectedAnswer: 'Causes of the problem and actionable solutions',
        explanation: 'في مقالات المشكلة والحل، يجب تحليل الأسباب وتقديم حلول قابلة للتنفيذ.',
        arabicPrompt: 'ما الذي يجب مناقشته في فقرات جسم مقال المشكلة والحل؟'
      }
    ],
    quiz: [
      {
        id: 'q-l4-4-1',
        question: 'What is "hedging" in academic writing?',
        options: ['Using aggressive insults', 'Softening claims with cautious language like "tend to" or "suggests"', 'Writing very long sentences without verbs', 'Repeating the same word 10 times'],
        correctAnswerIndex: 1,
        explanation: 'Hedging هو استخدام لغة حذرة ومدروسة لتلطيف التعميمات.'
      }
    ],
    completionCriteria: 'Master argumentative and problem/solution essay architectures.'
  }
];
