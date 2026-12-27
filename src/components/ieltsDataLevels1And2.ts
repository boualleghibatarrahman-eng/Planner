import { EnglishLesson } from '../types';

export const LEVEL_ONE_LESSONS: EnglishLesson[] = [
  {
    id: 'l1-1',
    level: 1,
    section: 'Grammar',
    title: 'Subject Pronouns & Verb to Be',
    arabicTitle: 'الضمائر الشخصية وفعل الككون (Verb to Be)',
    objectives: [
      'Master English subject pronouns (I, you, he, she, it, we, they)',
      'Conjugate the verb "to be" (am, is, are) in affirmative, negative, and interrogative forms',
      'Apply pronoun-verb agreement correctly in simple sentences'
    ],
    explanationAr: 'الضمائر الشخصية تحل محل الفاعل في الجملة. فعل الككون (Verb to Be) يُعد أهم أفعال اللغة الإنجليزية ويُستخدم للتعريف بالنفس، الوصف، والحالة. تصريفه في المضارع البسيط يتوزع بين am (مع I)، is (مع المفرد الغائب he, she, it)، و are (مع الجمع وال مخاطب you, we, they).',
    examples: [
      { english: 'I am a student.', arabic: 'أنا طالب.' },
      { english: 'She is intelligent and diligent.', arabic: 'هي ذكية ومجتهدة.' },
      { english: 'They are studying English grammar.', arabic: 'هم يدرسون قواعد اللغة الإنجليزية.' },
      { english: 'Are you ready? - Yes, I am.', arabic: 'هل أنت مستعد؟ - نعم، أنا كذلك.' }
    ],
    visualContent: {
      type: 'table',
      title: 'جدول تصريف Verb to Be',
      content: 'I -> am | He / She / It -> is | You / We / They -> are\nNegative: am not, isn\'t, aren\'t\nQuestion: Am I...?, Is he...?, Are you...?'
    },
    exercises: [
      {
        id: 'ex-l1-1-1',
        lessonId: 'l1-1',
        type: 'multiple-choice',
        prompt: 'Choose the correct form: "She ___ a teacher."',
        options: ['am', 'is', 'are', 'be'],
        expectedAnswer: 'is',
        explanation: 'الضمير المفرد الغائب (She) يأخذ الفعل (is).',
        arabicPrompt: 'اختر الفعل الصحيح للفراغ: "هي تكون معلمة."'
      }
    ],
    quiz: [
      {
        id: 'q-l1-1-1',
        question: 'Which pronoun goes with the verb "are"?',
        options: ['He', 'She', 'I', 'They'],
        correctAnswerIndex: 3,
        explanation: 'الضمير They يأخذ الفعل are.'
      }
    ],
    completionCriteria: 'Study subject pronouns and verb to be conjugation, complete exercise and quiz.'
  },
  {
    id: 'l1-2',
    level: 1,
    section: 'Grammar',
    title: 'Articles (a, an, the)',
    arabicTitle: 'أدوات النكرة والمعرفة (a, an, the)',
    objectives: [
      'Understand when to use indefinite articles "a" and "an"',
      'Master the definite article "the" for specific nouns',
      'Recognize when no article is required (zero article)'
    ],
    explanationAr: 'أدوات التنكير (a, an) تُستخدم قبل الأسماء المفردة المعدودة وغير المحددة؛ تُستخدم (a) قبل الحروف الصامتة، و(an) قبل الحروف المتحركة. أما أداة التعريف (the) فتُستخدم للإشارة إلى شيء محدد معروف للمتحدث والقارئ.',
    examples: [
      { english: 'I saw a cat and an apple.', arabic: 'رأيت قطة وتفاحة (غير محددة لأول مرة).' },
      { english: 'The sun shines brightly today.', arabic: 'الشمس تشرق ببريق اليوم (شيء فريد ومحدد).' },
      { english: 'Water is essential for life.', arabic: 'الماء ضروري للحياة (بدون أداة لاسم غير معدود عام).' }
    ],
    visualContent: {
      type: 'table',
      title: 'قاعدة استخدام a مقابل an',
      content: 'a + consonant sound (a book, a car)\nan + vowel sound (an apple, an hour)'
    },
    exercises: [
      {
        id: 'ex-l1-2-1',
        lessonId: 'l1-2',
        type: 'multiple-choice',
        prompt: 'Choose the correct article: "She bought ___ umbrella."',
        options: ['a', 'an', 'the', 'zero'],
        expectedAnswer: 'an',
        explanation: 'كلمة umbrella تبدأ بصوت متحرك (ʌ)، لذا نستخدم an.',
        arabicPrompt: 'اختر الأداة الصحيحة: "اشتريت مظلة."'
      }
    ],
    quiz: [
      {
        id: 'q-l1-2-1',
        question: 'When do we use "the"?',
        options: ['For any random singular noun', 'For specific, known nouns', 'Only with plural verbs', 'Before pronouns'],
        correctAnswerIndex: 1,
        explanation: 'نستخدم "the" للحديث عن أشياء محددة ومعروفة مسبقاً.'
      }
    ],
    completionCriteria: 'Learn article rules and pass the quiz.'
  },
  {
    id: 'l1-3',
    level: 1,
    section: 'Grammar',
    title: 'Singular and Plural Nouns',
    arabicTitle: 'الأسماء المفردة والجمع (Regular & Irregular Plurals)',
    objectives: [
      'Form regular plurals by adding -s, -es, or -ies',
      'Master common irregular plural nouns (child/children, man/men)',
      'Apply correct plural agreement in sentences'
    ],
    explanationAr: 'لتحويل الاسم المفرد المعدود إلى جمع في الإنجليزية، نضيف غالباً (s). إذا انتهى الاسم بـ s, sh, ch, x, z نضيف (es). وإذا انتهى بحرف y يسبقه ساكن تحول إلى (ies). وهناك أسماء شاذة يتغير شكلها بالكامل.',
    examples: [
      { english: 'Book -> Books', arabic: 'كتاب -> كتب' },
      { english: 'Box -> Boxes', arabic: 'صندوق -> صناديق' },
      { english: 'Baby -> Babies', arabic: 'رضيع -> أطفال رضع' },
      { english: 'Child -> Children / Man -> Men', arabic: 'طفل -> أطفال / رجل -> رجال (جمع شاذ)' }
    ],
    visualContent: {
      type: 'table',
      title: 'قواعد الجمع الشائعة',
      content: '-s (standard) | -es (ch, sh, s, x) | -ies (consonant + y) | Irregular (child -> children)'
    },
    exercises: [
      {
        id: 'ex-l1-3-1',
        lessonId: 'l1-3',
        type: 'multiple-choice',
        prompt: 'What is the plural form of "city"?',
        options: ['citys', 'cites', 'cities', 'cityes'],
        expectedAnswer: 'cities',
        explanation: 'الاسم المنتهي بحرف y يسبقه حرف ساكن يتحول إلى ies في الجمع.',
        arabicPrompt: 'ما هو جمع كلمة city؟'
      }
    ],
    quiz: [
      {
        id: 'q-l1-3-1',
        question: 'What is the irregular plural of "man"?',
        options: ['mans', 'men', 'manies', 'women'],
        correctAnswerIndex: 1,
        explanation: 'جمع man هو men.'
      }
    ],
    completionCriteria: 'Master regular and irregular plural forms.'
  },
  {
    id: 'l1-4',
    level: 1,
    section: 'Grammar',
    title: 'Present Simple Tense',
    arabicTitle: 'زمن المضارع البسيط (Present Simple)',
    objectives: [
      'Understand when to use Present Simple (habits, facts, routines)',
      'Conjugate verbs with third-person singular (-s / -es)',
      'Form negatives and questions using do / does'
    ],
    explanationAr: 'يُستخدم المضارع البسيط للتعبير عن الحقائق الثابتة، العادات اليومية، والأفعال الروتينية. مع الضمائر (I, you, we, they) يبقى الفعل في شكله الأساسي، بينما مع (he, she, it) نضيف (s) أو (es) للفعل.',
    examples: [
      { english: 'I work as a software engineer.', arabic: 'أعمل مهندس برمجيات (حقيقة وظيفية).' },
      { english: 'She reads books every night.', arabic: 'هي تقرأ الكتب كل ليلة (عادة).' },
      { english: 'Do you speak English? - Yes, I do.', arabic: 'هل تتحدث الإنجليزية؟ - نعم.' },
      { english: 'He does not (doesn\'t) eat meat.', arabic: 'هو لا يأكل اللحم (نفي).' }
    ],
    visualContent: {
      type: 'diagram',
      title: 'هيكل المضارع البسيط',
      content: 'Affirmative: Subject + Verb(s/es) + Object\nNegative: Subject + do/does + not + base verb\nQuestion: Do/Does + Subject + base verb?'
    },
    exercises: [
      {
        id: 'ex-l1-4-1',
        lessonId: 'l1-4',
        type: 'multiple-choice',
        prompt: 'Choose the correct form: "He ___ coffee every morning."',
        options: ['drink', 'drinks', 'drinking', 'drank'],
        expectedAnswer: 'drinks',
        explanation: 'مع الفاعل المفرد الغائب (He) نضيف s للفعل في المضارع البسيط.',
        arabicPrompt: 'اختر الشكل الصحيح للفعل: "هو يشرب القهوة كل صباح."'
      }
    ],
    quiz: [
      {
        id: 'q-l1-4-1',
        question: 'Which auxiliary verb do we use to make questions in Present Simple with "they"?',
        options: ['Does', 'Did', 'Do', 'Are'],
        correctAnswerIndex: 2,
        explanation: 'نستخدم do لتكوين الأسئلة مع ضمائر الجمع وI وyou.'
      }
    ],
    completionCriteria: 'Master Present Simple conjugation, negation, and questioning.'
  },
  {
    id: 'l1-5',
    level: 1,
    section: 'Grammar',
    title: 'Present Continuous Tense',
    arabicTitle: 'زمن المضارع المستمر (Present Continuous)',
    objectives: [
      'Understand usage of Present Continuous (actions happening right now)',
      'Form sentences using Subject + am/is/are + verb-ing',
      'Recognize time markers like "now", "at the moment", "currently"'
    ],
    explanationAr: 'يُستخدم المضارع المستمر للتعبير عن حدث يحدث الآن في لحظة الكلام أو مواقف مؤقتة. يتكون من فعل الككون المناسب (am/is/are) متبوعاً الفعل مضافاً إليه الحرفين (ing).',
    examples: [
      { english: 'I am writing an essay right now.', arabic: 'أنا أكتب مقالاً في هذه اللحظة.' },
      { english: 'Look! The children are playing outside.', arabic: 'انظر! الأطفال يلعبون في الخارج.' },
      { english: 'Is she studying at the moment?', arabic: 'هل هي تدرس في هذه اللحظة؟' }
    ],
    visualContent: {
      type: 'table',
      title: 'تركيبة المضارع المستمر',
      content: 'I am + verb-ing | He/She/It is + verb-ing | We/You/They are + verb-ing'
    },
    exercises: [
      {
        id: 'ex-l1-5-1',
        lessonId: 'l1-5',
        type: 'multiple-choice',
        prompt: 'Complete: "They ___ football right now."',
        options: ['plays', 'play', 'are playing', 'played'],
        expectedAnswer: 'are playing',
        explanation: 'الحدث يحدث الآن، والفاعل They يأخذ are مع الفعل مضافاً إليه ing.',
        arabicPrompt: 'أكمل الجملة: "هم يلعبون كرة القدم الآن."'
      }
    ],
    quiz: [
      {
        id: 'q-l1-5-1',
        question: 'Which time marker signals Present Continuous?',
        options: ['Yesterday', 'Every day', 'Right now', 'Last year'],
        correctAnswerIndex: 2,
        explanation: 'عبارة Right now تشير إلى المضارع المستمر.'
      }
    ],
    completionCriteria: 'Understand Present Continuous structure and usage.'
  },
  {
    id: 'l1-6',
    level: 1,
    section: 'Grammar',
    title: 'Basic Prepositions of Place & Time (in, on, at)',
    arabicTitle: 'حروف الجر الأساسية للمكان والزمان (in, on, at)',
    objectives: [
      'Master "in" for months, years, centuries, and large places (countries, cities)',
      'Master "on" for days of the week and specific dates',
      'Master "at" for precise times and specific locations'
    ],
    explanationAr: 'حروف الجر in, on, at من أكثر الحروف استخداماً. كقاعدة عامة للزمان: in للشهور والسنوات، on للأيام والتواريخ، at للأوقات المحددة بالساعات. وللمكان: in للأماكن المغلقة والواسعة، on للأسطح، at للنقاط المحددة.',
    examples: [
      { english: 'Born in 2000 / in Paris', arabic: 'ولد في عام 2000 / في باريس' },
      { english: 'Meeting on Monday / on May 5th', arabic: 'اجتماع يوم الاثنين / في 5 مايو' },
      { english: 'At 5:00 PM / at home / at the station', arabic: 'الساعة 5 مساءً / في البيت / في المحطة' }
    ],
    visualContent: {
      type: 'diagram',
      title: 'هرم حروف الجر (من الأكبر للأصغر)',
      content: 'Time: In (Years/Months) -> On (Days) -> At (Hours)\nPlace: In (Countries/Rooms) -> On (Streets/Surfaces) -> At (Exact Addresses)'
    },
    exercises: [
      {
        id: 'ex-l1-6-1',
        lessonId: 'l1-6',
        type: 'multiple-choice',
        prompt: 'Choose the correct preposition: "The meeting is ___ Monday."',
        options: ['in', 'on', 'at', 'to'],
        expectedAnswer: 'on',
        explanation: 'نستخدم الحرف on قبل أيام الأسبوع.',
        arabicPrompt: 'اختر حرف الجر الصحيح: "الاجتماع يوم الاثنين."'
      }
    ],
    quiz: [
      {
        id: 'q-l1-6-1',
        question: 'Which preposition do we use with exact clock time like "3:00 PM"?',
        options: ['In', 'On', 'At', 'By'],
        correctAnswerIndex: 2,
        explanation: 'نستخدم at مع الأوقات المحددة بالساعات.'
      }
    ],
    completionCriteria: 'Master in, on, at for time and place.'
  },
  {
    id: 'l1-7',
    level: 1,
    section: 'Grammar',
    title: 'There is & There are',
    arabicTitle: 'صيغ الوجود والتواجد (There is / There are)',
    objectives: [
      'Use "There is" for singular and uncountable nouns',
      'Use "There are" for plural countable nouns',
      'Form questions and negatives (Is there...?, There aren\'t)'
    ],
    explanationAr: 'تُستخدم الصيغتان There is و There are للحديث عن وجود أو تواجد أشياء في مكان ما (وتعادل "يوجد" في العربية). There is تستخدم مع المفرد وغير المعدود، بينما There are تستخدم مع الجمع المعدود.',
    examples: [
      { english: 'There is a book on the desk.', arabic: 'يوجد كتاب على المكتب.' },
      { english: 'There are three students in the room.', arabic: 'يوجد ثلاثة طلاب في الغرفة.' },
      { english: 'Is there any water left? - No, there isn\'t.', arabic: 'هل بقي ماء؟ - لا، لا يوجد.' }
    ],
    visualContent: {
      type: 'table',
      title: 'قاعدة There is مقابل There are',
      content: 'There is + singular / uncountable noun (a cat, some milk)\nThere are + plural countable noun (books, students)'
    },
    exercises: [
      {
        id: 'ex-l1-7-1',
        lessonId: 'l1-7',
        type: 'multiple-choice',
        prompt: 'Choose the correct form: "There ___ many books on the shelf."',
        options: ['is', 'are', 'am', 'be'],
        expectedAnswer: 'are',
        explanation: 'كلمة books اسم جمع معدود، لذا نستخدم There are.',
        arabicPrompt: 'اختر الصيغة الصحيحة: "يوجد كتب كثيرة على الرف."'
      }
    ],
    quiz: [
      {
        id: 'q-l1-7-1',
        question: 'When do we use "There is"?',
        options: ['With plural nouns only', 'With singular or uncountable nouns', 'With past tense questions', 'With pronouns'],
        correctAnswerIndex: 1,
        explanation: 'نستخدم There is مع الأسماء المفردة وغير المعدودة.'
      }
    ],
    completionCriteria: 'Master There is and There are usage.'
  },
  {
    id: 'l1-8',
    level: 1,
    section: 'Grammar',
    title: 'Basic Question Formation & Negatives',
    arabicTitle: 'تكوين الأسئلة البسيطة والنفي (Wh- Questions & Negatives)',
    objectives: [
      'Form Yes/No questions and Wh- questions (Who, What, Where, When, Why, How)',
      'Construct negative sentences accurately across basic tenses',
      'Avoid common beginner word-order mistakes in questions'
    ],
    explanationAr: 'لتكوين سؤال في الإنجليزية، نبدأ غالباً بفعل مساعد (Do, Does, Is, Are, Can) ثم الفاعل ثم الفعل الرئيسي. أما أسئلة Wh- فتبدأ بأداة الاستفهام (مثل Where أو What) ثم الفعل المساعد.',
    examples: [
      { english: 'Where do you live? - I live in Paris.', arabic: 'أين تسكن؟ - أسكن في باريس.' },
      { english: 'What are you doing? - I am studying.', arabic: 'ماذا تفعل؟ - أنا أدرس.' },
      { english: 'She does not like coffee.', arabic: 'هي لا تحب القهوة.' }
    ],
    visualContent: {
      type: 'table',
      title: 'أدوات الاستفهام الأساسية',
      content: 'What (ماذا) | Where (أين) | When (متى) | Who (من) | Why (لماذا) | How (كيف)'
    },
    exercises: [
      {
        id: 'ex-l1-8-1',
        lessonId: 'l1-8',
        type: 'multiple-choice',
        prompt: 'Choose the correct question order: "___ you speak Arabic?"',
        options: ['Are', 'Do', 'Is', 'Does'],
        expectedAnswer: 'Do',
        explanation: 'مع الضمير you والفعل الأساسي speak، نستخدم الفعل المساعد Do لتكوين السؤال.',
        arabicPrompt: 'اختر الفعل المساعد المناسب للسؤال.'
      }
    ],
    quiz: [
      {
        id: 'q-l1-8-1',
        question: 'Which question word asks about location?',
        options: ['When', 'What', 'Where', 'Who'],
        correctAnswerIndex: 2,
        explanation: 'أداة Where تستخدم للسؤال عن المكان.'
      }
    ],
    completionCriteria: 'Master question formation and negation patterns.'
  },
  {
    id: 'l1-9',
    level: 1,
    section: 'Grammar',
    title: 'Can / Cannot for Ability & Permission',
    arabicTitle: 'التعبير عن الاستطاعة والإذن باستخدام Can / Cannot',
    objectives: [
      'Use "can" to express ability, permission, or possibility',
      'Form negative statements with "cannot" (can\'t)',
      'Form interrogative questions (Can you...?)'
    ],
    explanationAr: 'الفعل الناقص (Can) يُستخدم للتعبير عن القدرة أو الاستطاعة على فعل شيء، أو طلب الإذن. يأتي بعده الفعل الرئيسي في شكله المجرد (Base verb) دون إضافة أي إضافات.',
    examples: [
      { english: 'I can speak English fluently.', arabic: 'أستطيع التحدث بالإنجليزية بطلاقة.' },
      { english: 'Can you help me with this problem?', arabic: 'هل يمكنك مساعدتي في هذه المشكلة؟' },
      { english: 'Birds can fly, but humans cannot (can\'t).', arabic: 'الطيور تستطيع الطيران، لكن البشر لا يستطيعون.' }
    ],
    visualContent: {
      type: 'table',
      title: 'صيغ Can',
      content: 'Affirmative: Subject + can + base verb\nNegative: Subject + cannot / can\'t + base verb\nQuestion: Can + Subject + base verb?'
    },
    exercises: [
      {
        id: 'ex-l1-9-1',
        lessonId: 'l1-9',
        type: 'multiple-choice',
        prompt: 'Complete: "She ___ swim very well."',
        options: ['can', 'cans', 'to can', 'is can'],
        expectedAnswer: 'can',
        explanation: 'الفعل can ثابت مع جميع الضمائر ويأتي معه الفعل المجرد.',
        arabicPrompt: 'أكمل الجملة: "هي تستطيع السباحة جيداً."'
      }
    ],
    quiz: [
      {
        id: 'q-l1-9-1',
        question: 'What form of the main verb follows "can"?',
        options: ['Infinitive with to', 'Base verb (infinitive without to)', 'Past participle', 'Verb + ing'],
        correctAnswerIndex: 1,
        explanation: 'يأتي بعد can الفعل المجرد بدون to (Base verb).'
      }
    ],
    completionCriteria: 'Master can and cannot usage for ability.'
  },
  {
    id: 'l1-10',
    level: 1,
    section: 'Vocabulary',
    title: 'A1 Vocabulary: Personal Info, Family & Daily Routines',
    arabicTitle: 'مفردات المستوى A1: المعلومات الشخصية والعائلة والروتين اليومي',
    objectives: [
      'Learn essential personal and family vocabulary',
      'Master daily routine verbs (wake up, eat breakfast, go to work)',
      'Use new vocabulary in basic conversational sentences'
    ],
    explanationAr: 'في مستوى A1، تعتبر المفردات المتعلقة بالعائلة (mother, father, brother, sister)، والروتين اليومي (wake up, brush teeth, have breakfast)، والمعلومات الشخصية (name, age, nationality) هي حجر الأساس للتواصل.',
    examples: [
      { english: 'My father is a teacher and my mother is a doctor.', arabic: 'والدي معلم ووالدتي طبيبة.' },
      { english: 'I wake up at 6:00 AM every morning.', arabic: 'أستيقظ في الساعة السادسة كل صباح.' }
    ],
    visualContent: {
      type: 'table',
      title: 'مفردات الروتين اليومي',
      content: 'Wake up (استيقاظ) | Breakfast (فطور) | Work (عمل) | Sleep (نوم)'
    },
    exercises: [
      {
        id: 'ex-l1-10-1',
        lessonId: 'l1-10',
        type: 'multiple-choice',
        prompt: 'What do you do first in the morning?',
        options: ['Go to sleep', 'Wake up', 'Have dinner', 'Drive home'],
        expectedAnswer: 'Wake up',
        explanation: 'أول ما يفعله الشخص صباحاً هو الاستيقاظ (Wake up).',
        arabicPrompt: 'ما هو الفعل الذي تفعله أولاً في الصباح؟'
      }
    ],
    quiz: [
      {
        id: 'q-l1-10-1',
        question: 'Who is your mother\'s mother?',
        options: ['Aunt', 'Sister', 'Grandmother', 'Cousin'],
        correctAnswerIndex: 2,
        explanation: 'أم والدتك هي جدتك (Grandmother).'
      }
    ],
    completionCriteria: 'Learn essential A1 family and daily routine vocabulary.'
  },
  {
    id: 'l1-11',
    level: 1,
    section: 'Writing',
    title: 'A1 Writing: Simple Paragraphs & Basic Emails',
    arabicTitle: 'الكتابة في مستوى A1: الفقرات البسيطة والرسائل القصيرة',
    objectives: [
      'Write a short self-introduction paragraph',
      'Draft a simple informal email to a friend',
      'Apply correct sentence capitalization and end punctuation'
    ],
    explanationAr: 'الكتابة في مستوى A1 تركز على كتابة جمل قصيرة ومترابطة تعبر عن نفسك، عائلتك، هواياتك، ويومك المعتاد مع الالتزام بالحروف الكبيرة في بداية الجمل والأسماء والنقاط في النهاية.',
    examples: [
      { english: 'Dear Ali, How are you? I am fine. My name is Hibarra...', arabic: 'عزيزي علي، كيف حالب؟ أنا بخير. اسمي هبارة...' }
    ],
    visualContent: {
      type: 'diagram',
      title: 'هيكل رسالة بريد إلكتروني بسيطة',
      content: 'Greeting (Dear Ali,) -> Opening (How are you?) -> Body (My name is...) -> Closing (Best regards,)'
    },
    exercises: [
      {
        id: 'ex-l1-11-1',
        lessonId: 'l1-11',
        type: 'multiple-choice',
        prompt: 'Which phrase is best for starting an informal email to a friend?',
        options: ['Dear Sir or Madam', 'Hi John, how are you?', 'To whom it may concern', 'Sincerely yours'],
        expectedAnswer: 'Hi John, how are you?',
        explanation: 'التحية غير الرسمية المناسبة لصديق هي Hi John, how are you?.',
        arabicPrompt: 'اي العبارات تناسب بداية رسالة بريد غير رسمية لصديق؟'
      }
    ],
    quiz: [
      {
        id: 'q-l1-11-1',
        question: 'What should every sentence in English writing begin with?',
        options: ['A comma', 'A capital letter', 'A lowercase letter', 'A question mark'],
        correctAnswerIndex: 1,
        explanation: 'يجب أن تبدأ كل جملة إنجليزية بحرف كبير (Capital letter).'
      }
    ],
    completionCriteria: 'Practice A1 writing structure and basic email formats.'
  }
];

export const LEVEL_TWO_LESSONS: EnglishLesson[] = [
  {
    id: 'l2-1',
    level: 2,
    section: 'Grammar',
    title: 'Past Simple Tense (Regular & Irregular Verbs)',
    arabicTitle: 'زمن الماضي البسيط للأفعال المنتظمة والشاذة',
    objectives: [
      'Understand when to use Past Simple (completed actions in the past)',
      'Form regular past verbs with -ed / -d',
      'Memorize and apply common irregular past verbs (go/went, eat/ate, see/saw)'
    ],
    explanationAr: 'يُستخدم الماضي البسيط للتعبير عن حدث وقع وانتهى في وقت محدد في الماضي. الأفعال المنتظمة (Regular verbs) يُضاف لها -ed في النهاية، بينما الأفعال الشاذة (Irregular verbs) تتغير كلماتها بالكامل.',
    examples: [
      { english: 'I visited Paris last year.', arabic: 'زرت باريس العام الماضي (فعل منتظم).' },
      { english: 'She went to the library yesterday.', arabic: 'ذهبت إلى المكتبة أمس (فعل شاذ went من go).' },
      { english: 'Did you watch the movie? - Yes, I did.', arabic: 'هل شاهدت الفيلم؟ - نعم.' }
    ],
    visualContent: {
      type: 'table',
      title: 'أمثلة للأفعال الشاذة والمنتظمة',
      content: 'Play -> Played | Visit -> Visited\nGo -> Went | Eat -> Ate | See -> Saw | Have -> Had'
    },
    exercises: [
      {
        id: 'ex-l2-1-1',
        lessonId: 'l2-1',
        type: 'multiple-choice',
        prompt: 'What is the past simple form of the irregular verb "go"?',
        options: ['goed', 'gone', 'went', 'going'],
        expectedAnswer: 'went',
        explanation: 'الماضي البسيط من go هو went.',
        arabicPrompt: 'ما هو الماضي البسيط للفعل الشاذ go؟'
      }
    ],
    quiz: [
      {
        id: 'q-l2-1-1',
        question: 'Which auxiliary verb do we use for questions and negatives in Past Simple?',
        options: ['Do', 'Does', 'Did', 'Have'],
        correctAnswerIndex: 2,
        explanation: 'نستخدم الفعل المساعد did للماضي البسيط.'
      }
    ],
    completionCriteria: 'Master past simple regular and irregular verbs.'
  },
  {
    id: 'l2-2',
    level: 2,
    section: 'Grammar',
    title: 'Future Forms: Will vs Going to',
    arabicTitle: 'صيغ المستقبل: الفرق بين Will و Going to',
    objectives: [
      'Use "going to" for planned intentions and evident predictions',
      'Use "will" for instant decisions, promises, and spontaneous predictions',
      'Form future tense sentences accurately'
    ],
    explanationAr: 'للتعبير عن المستقبل في الإنجليزية، نستخدم صيغتين أساسيتين: (going to) للخطط والنوايا المسبقة أو التنبؤ بناءً على دليل مرئي، و(will) للقرارات السريعة المتخذة في للتو، الوعود، والتنبؤات العامة.',
    examples: [
      { english: 'I am going to study computer science next year.', arabic: 'أنوي دراسة علوم الكمبيوتر العام القادم (خطط مسبقة).' },
      { english: 'Look at those dark clouds! It is going to rain.', arabic: 'انظر إلى الغيوم الداكنة! ستمطر (دليل مرئي).' },
      { english: 'I am thirsty. I will get some water.', arabic: 'أنا عطشان. سأحضر بعض الماء (قرار سريع).' }
    ],
    visualContent: {
      type: 'table',
      title: 'مقارنة Will مقابل Going to',
      content: 'Going to -> Plans, Intentions, Evidence\nWill -> Instant decisions, Promises, Predictions'
    },
    exercises: [
      {
        id: 'ex-l2-2-1',
        lessonId: 'l2-2',
        type: 'multiple-choice',
        prompt: 'Choose the correct form: "Look at the dark clouds, it ___ rain."',
        options: ['will', 'is going to', 'went', 'was'],
        expectedAnswer: 'is going to',
        explanation: 'وجود دليل مرئي (الغيوم الداكنة) يجعلنا نستخدم is going to.',
        arabicPrompt: 'اختر الصيغة الصحيحة بناءً على الدليل المرئي.'
      }
    ],
    quiz: [
      {
        id: 'q-l2-2-1',
        question: 'When do we use "will" for the future?',
        options: ['For long-term career plans', 'For instant decisions and promises', 'For past completed habits', 'For instructions'],
        correctAnswerIndex: 1,
        explanation: 'نستخدم will للقرارات الفورية والوعود.'
      }
    ],
    completionCriteria: 'Understand the difference between will and going to.'
  },
  {
    id: 'l2-3',
    level: 2,
    section: 'Grammar',
    title: 'Countable & Uncountable Nouns with Some / Any / Much / Many',
    arabicTitle: 'الأسماء المعدودة وغير المعدودة مع Some, Any, Much, Many',
    objectives: [
      'Distinguish between countable nouns (apples, books) and uncountable nouns (water, information)',
      'Use "some" in affirmative statements and "any" in negatives/questions',
      'Use "much" with uncountable nouns and "many" with countable plural nouns'
    ],
    explanationAr: 'الأسماء المعدودة لها مفرد وجمع، بينما الأسماء غير المعدودة (مثل water, advice, information, money) ليس لها جمع. نستخدم some في الإثبات، any في النفي والاستفهام. ونستخدم much مع غير المعدود وmany مع المعدود.',
    examples: [
      { english: 'I have some books and some water.', arabic: 'لدي بعض الكتب وبعض الماء.' },
      { english: 'Do you have any questions? - I don\'t have any questions.', arabic: 'هل لديك أي أسئلة؟ - ليس لدي أي أسئلة.' },
      { english: 'How much money do you need? How many books do you have?', arabic: 'كم من المال تحتاج؟ كم عدد الكتب لديك؟' }
    ],
    visualContent: {
      type: 'table',
      title: 'محددات الكمية',
      content: 'Countable Plural -> Many books, A few books\nUncountable -> Much water, A little water\nBoth -> Some / Any / A lot of'
    },
    exercises: [
      {
        id: 'ex-l2-3-1',
        lessonId: 'l2-3',
        type: 'multiple-choice',
        prompt: 'Choose the correct word: "I don\'t have ___ time left."',
        options: ['many', 'much', 'some', 'few'],
        expectedAnswer: 'much',
        explanation: 'كلمة time اسم غير معدود في هذه الجملة المنفية، لذا نستخدم much.',
        arabicPrompt: 'اختر المحدد الصحيح للاسم غير المعدود في النفي.'
      }
    ],
    quiz: [
      {
        id: 'q-l2-3-1',
        question: 'Which quantifier is used with countable plural nouns in questions?',
        options: ['Much', 'Many', 'Little', 'Amount'],
        correctAnswerIndex: 1,
        explanation: 'نستخدم many مع الأسماء المعدودة.'
      }
    ],
    completionCriteria: 'Master countable/uncountable quantifiers.'
  },
  {
    id: 'l2-4',
    level: 2,
    section: 'Grammar',
    title: 'Comparatives and Superlatives',
    arabicTitle: 'درجات المقارنة والتفضيل (Comparatives & Superlatives)',
    objectives: [
      'Form comparative adjectives for short and long words (-er than / more... than)',
      'Form superlative adjectives for short and long words (the ... -est / the most ...)',
      'Master irregular adjectives (good/better/best, bad/worse/worst)'
    ],
    explanationAr: 'لمقارنة شيئين نضيف للصفات القصيرة (er + than) أو نسبق الصفات الطويلة بـ (more ... than). أما للتفضيل المطلق بين ثلاثة أشياء فأكثر فنستخدم (the ... est) أو (the most ...).',
    examples: [
      { english: 'Ali is taller than Omar.', arabic: 'علي أطول من عمر.' },
      { english: 'This book is more interesting than that one.', arabic: 'هذا الكتاب أكثر إمتاعاً من ذاك.' },
      { english: 'She is the smartest student in the class.', arabic: 'هي أذكى طالبة في الفصل.' }
    ],
    visualContent: {
      type: 'table',
      title: 'قواعد المقارنة والتفضيل',
      content: 'Short: tall -> taller than -> the tallest\nLong: beautiful -> more beautiful than -> the most beautiful\nIrregular: good -> better -> best'
    },
    exercises: [
      {
        id: 'ex-l2-4-1',
        lessonId: 'l2-4',
        type: 'multiple-choice',
        prompt: 'Choose the correct form: "Mount Everest is ___ mountain in the world."',
        options: ['higher than', 'the highest', 'more high', 'high'],
        expectedAnswer: 'the highest',
        explanation: 'للتفضيل المطلق في العالم نستخدم صيغة التفضيل the highest.',
        arabicPrompt: 'اختر صيغة التفضيل الصحيحة.'
      }
    ],
    quiz: [
      {
        id: 'q-l2-4-1',
        question: 'What is the comparative form of the adjective "good"?',
        options: ['gooder', 'better', 'best', 'more good'],
        correctAnswerIndex: 1,
        explanation: 'المقارنة الشاذة من good هي better.'
      }
    ],
    completionCriteria: 'Master comparative and superlative adjective rules.'
  },
  {
    id: 'l2-5',
    level: 2,
    section: 'Grammar',
    title: 'A2 Modal Verbs of Obligation & Advice (should, must, have to)',
    arabicTitle: 'أفعال الإلزام والنصيحة (should, must, have to)',
    objectives: [
      'Use "should" for advice and recommendations',
      'Use "must" and "have to" for obligation and rules',
      'Distinguish between internal obligation (must) and external obligation (have to)'
    ],
    explanationAr: 'الأفعال الناقصة تعبر عن الإلزام والنصيحة. (Should) تُستخدم لتقديم نصيحة ودية (ينبغي). (Must) تعبر عن التزام شخصي قوي أو قانون صارم. (Have to) تعبر عن التزام خارجي مفروض من قواعد العمل أو النظام.',
    examples: [
      { english: 'You should study hard for the IELTS exam.', arabic: 'ينبغي أن تدرس بجد لاختبار إيلتس (نصيحة).' },
      { english: 'Drivers must stop at the red light.', arabic: 'يجب على السائقين التوقف عند الإشارة الحمراء (قانون صارم).' },
      { english: 'I have to wear a uniform at work.', arabic: 'يتعين علي ارتداء الزي الرسمي في العمل (التزام خارجي).' }
    ],
    visualContent: {
      type: 'table',
      title: 'مقارنة أفعال الإلزام',
      content: 'Should -> Advice (نصيحة)\nMust -> Strong obligation / Rules (إلزام قوي)\nHave to -> External obligation (إلزام خارجي)'
    },
    exercises: [
      {
        id: 'ex-l2-5-1',
        lessonId: 'l2-5',
        type: 'multiple-choice',
        prompt: 'Choose the correct modal: "You look tired. You ___ take a rest."',
        options: ['should', 'mustn\'t', 'has to', 'did'],
        expectedAnswer: 'should',
        explanation: 'لتقديم نصيحة شخصية ودية، نستخدم should.',
        arabicPrompt: 'اختر الفعل الناقص المناسب للنصيحة.'
      }
    ],
    quiz: [
      {
        id: 'q-l2-5-1',
        question: 'Which modal verb expresses strong internal obligation or strict rules?',
        options: ['Should', 'Must', 'Can', 'Might'],
        correctAnswerIndex: 1,
        explanation: 'نستخدم must للإلزام القوي والقواعد الصارمة.'
      }
    ],
    completionCriteria: 'Master should, must, and have to.'
  },
  {
    id: 'l2-6',
    level: 2,
    section: 'Grammar',
    title: 'Prepositions of Time and Place in Depth',
    arabicTitle: 'تعميق حروف الجر للزمان والمكان (in, on, at, by, under, over)',
    objectives: [
      'Master advanced prepositions of position (above, below, between, among)',
      'Master prepositions of movement (through, across, into, out of)',
      'Use prepositions correctly in descriptive writing'
    ],
    explanationAr: 'في المستوى A2، نوسع استخدام حروف الجر لتشمل الاتجاهات والحركة والموقع النسبي (مثل through للمرور عبر نفق أو غابة، across للعبور من جانب لآخر، between بين شيئين، among بين مجموعة).',
    examples: [
      { english: 'The train went through the tunnel.', arabic: 'مر القطار عبر النفق.' },
      { english: 'She walked across the street.', arabic: 'مشت عبر الشارع.' },
      { english: 'The book is between the laptop and the notebook.', arabic: 'الكتاب بين الحاسوب والدفتر.' }
    ],
    visualContent: {
      type: 'table',
      title: 'حروف الحركة والموقع',
      content: 'Through (عبر مساحة مغلقة) | Across (عبر سطح أو طريق) | Between (بين اثنين) | Among (بين مجموعة)'
    },
    exercises: [
      {
        id: 'ex-l2-6-1',
        lessonId: 'l2-6',
        type: 'multiple-choice',
        prompt: 'Choose the correct preposition: "The river flows ___ the bridge."',
        options: ['under', 'on', 'in', 'between'],
        expectedAnswer: 'under',
        explanation: 'النهر يتدفق تحت الجسر، لذا نستخدم under.',
        arabicPrompt: 'اختر حرف الجر الصحيح للموقع.'
      }
    ],
    quiz: [
      {
        id: 'q-l2-6-1',
        question: 'Which preposition means moving from one side to the other of a flat surface or road?',
        options: ['Through', 'Across', 'Under', 'Behind'],
        correctAnswerIndex: 1,
        explanation: 'across تعني العبور من جانب إلى آخر.'
      }
    ],
    completionCriteria: 'Master advanced prepositions of position and movement.'
  },
  {
    id: 'l2-7',
    level: 2,
    section: 'Grammar',
    title: 'Infinitives and Gerunds Introduction',
    arabicTitle: 'مقدمة في المصادر وأسماء الفاعلة (Infinitives & Gerunds)',
    objectives: [
      'Distinguish between infinitive verbs (to do) and gerunds (doing)',
      'Identify verbs followed by gerunds (enjoy, finish, mind)',
      'Identify verbs followed by infinitives (want, decide, hope)'
    ],
    explanationAr: 'في اللغة الإنجليزية، عندما يأتي فعلان متتاليران، فإن الفعل الثاني إما أن يكون في صيغة المصدر مع to (مثل want to go) أو صيغة اسم الفاعل منتهي بـ -ing ويسمى Gerund (مثل enjoy reading).',
    examples: [
      { english: 'I want to learn English.', arabic: 'أريد أن أتعلم الإنجليزية (want + to infinitive).' },
      { english: 'She enjoys reading historical books.', arabic: 'هي تستمتع بقراءة الكتب التاريخية (enjoy + gerund).' },
      { english: 'He decided to start a new project.', arabic: 'قرر البدء في مشروع جديد.' }
    ],
    visualContent: {
      type: 'table',
      title: 'أفعال تتبعها to-infinitive أو gerund',
      content: 'Followed by Gerund (-ing): enjoy, finish, mind, practice\nFollowed by To-Infinitive: want, decide, hope, plan, need'
    },
    exercises: [
      {
        id: 'ex-l2-7-1',
        lessonId: 'l2-7',
        type: 'multiple-choice',
        prompt: 'Choose the correct form: "She enjoys ___ books in her free time."',
        options: ['read', 'to read', 'reading', 'reads'],
        expectedAnswer: 'reading',
        explanation: 'الفعل enjoy يتبعه دائماً صيغة gerund (-ing).',
        arabicPrompt: 'اختر الشكل الصحيح للفعل بعد enjoy.'
      }
    ],
    quiz: [
      {
        id: 'q-l2-7-1',
        question: 'Which verb is typically followed by "to + infinitive"?',
        options: ['Enjoy', 'Finish', 'Want', 'Mind'],
        correctAnswerIndex: 2,
        explanation: 'الفعل want يتبعه to + infinitive.'
      }
    ],
    completionCriteria: 'Understand infinitive and gerund verb patterns.'
  },
  {
    id: 'l2-8',
    level: 2,
    section: 'Vocabulary',
    title: 'A2 Vocabulary: Travel, Shopping & Health',
    arabicTitle: 'مفردات المستوى A2: السفر والتسوق والصحة والحياة اليومية',
    objectives: [
      'Learn travel and transportation terminology (airport, ticket, reservation)',
      'Master shopping and financial expressions (discount, receipt, refund)',
      'Understand health and lifestyle vocabulary (symptom, pharmacy, exercise)'
    ],
    explanationAr: 'في المستوى A2، تتوسع حصيلتك المفرداتية لتشمل مواقف الحياة اليومية المتقدمة مثل السفر والتنقل، التسوق والمعاملات التجارية، والمفردات الصحية والطبية الأساسية.',
    examples: [
      { english: 'I need to book a flight ticket to London.', arabic: 'أحتاج لحجز تذكرة طيران إلى لندن.' },
      { english: 'Is there any discount on this laptop?', arabic: 'هل يوجد أي خصم على هذا الحاسوب المحمول؟' }
    ],
    visualContent: {
      type: 'table',
      title: 'مفردات السفر والتسوق',
      content: 'Airport (مطار) | Reservation (حجز) | Discount (خصم) | Receipt (إيصال)'
    },
    exercises: [
      {
        id: 'ex-l2-8-1',
        lessonId: 'l2-8',
        type: 'multiple-choice',
        prompt: 'What do you receive after paying for items in a store?',
        options: ['A passport', 'A receipt', 'A ticket', 'A prescription'],
        expectedAnswer: 'A receipt',
        explanation: 'تحصل على إيصال (receipt) بعد الدفع في المتجر.',
        arabicPrompt: 'ماذا تتسلم بعد الدفع مقابل مشترياتك في المتجر؟'
      }
    ],
    quiz: [
      {
        id: 'q-l2-8-1',
        question: 'Where do you go to catch an airplane?',
        options: ['Railway station', 'Airport', 'Supermarket', 'Library'],
        correctAnswerIndex: 1,
        explanation: 'تذهب إلى المطار (Airport) لاستقلال الطائرة.'
      }
    ],
    completionCriteria: 'Master A2 travel, shopping, and health vocabulary.'
  },
  {
    id: 'l2-9',
    level: 2,
    section: 'Writing',
    title: 'A2 Writing: Narrative Paragraphs & Informal Emails',
    arabicTitle: 'الكتابة في مستوى A2: الفقرات السردية ورسائل الأصدقاء',
    objectives: [
      'Write coherent narrative paragraphs about past experiences',
      'Use past tense connectors (first, then, after that, finally)',
      'Draft informal emails describing recent events or holiday trips'
    ],
    explanationAr: 'الكتابة السردية في مستوى A2 تتطلب سرد قصة قصيرة أو تجربة سابقة باستخدام أدوات الربط الزمنية (مثل first, then, after that, finally) وأفعال الماضي البسيط بانسجام.',
    examples: [
      { english: 'Last weekend, I went to the mountains. First, we packed our bags. Then, we drove...', arabic: 'في نهاية الأسبوع الماضي، ذهبت إلى الجبال. أولاً، حزمنا حقائبنا. ثم قمنا بالقيادة...' }
    ],
    visualContent: {
      type: 'diagram',
      title: 'أدوات الربط السردية',
      content: 'First (أولاً) -> Then (ثم) -> After that (بعد ذلك) -> Finally (وأخيراً)'
    },
    exercises: [
      {
        id: 'ex-l2-9-1',
        lessonId: 'l2-9',
        type: 'multiple-choice',
        prompt: 'Which transition word is best to conclude a narrative sequence?',
        options: ['First', 'Suddenly', 'Finally', 'However'],
        expectedAnswer: 'Finally',
        explanation: 'كلمة Finally تستخدم لختام تسلسل الأحداث السردية.',
        arabicPrompt: 'أي كلمة ربط تناسب خاتمة سرد الأحداث؟'
      }
    ],
    quiz: [
      {
        id: 'q-l2-9-1',
        question: 'What tense is primarily used in narrative writing about past trips?',
        options: ['Present Simple', 'Past Simple', 'Future Simple', 'Present Continuous'],
        correctAnswerIndex: 1,
        explanation: 'نستخدم بشكل أساسي زمن الماضي البسيط (Past Simple) في الكتابة السردية للماضي.'
      }
    ],
    completionCriteria: 'Master narrative writing structure and past tense sequencing.'
  }
];
