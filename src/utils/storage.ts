import { AppData } from '../types';

const STORAGE_KEY = 'hibarra_space_data_2027_v3';
const LAST_EXPORT_KEY = 'hibarra_last_export_date';
const IDB_DB_NAME = 'HibarraSpaceAppDB';
const IDB_STORE_NAME = 'appdata';
const IDB_VERSION = 1;

const getTodayDateStr = () => {
  const d = new Date();
  return d.toISOString().split('T')[0];
};

const DAILY_AYAT = [
  {
    arabic: 'فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ',
    surah: 'Al-Baqarah',
    verseNum: '152',
    translation: 'So remember Me; I will remember you. And be grateful to Me and do not deny Me.',
    tafsirSource: 'Tafsir Al-Jalalayn',
    explanation: 'Remembrance of Allah brings inner peace and divine connection.'
  },
  {
    arabic: 'إِنَّ مَعَ الْعُسْرِ يُسْرًا',
    surah: 'Ash-Sharh',
    verseNum: '6',
    translation: 'Indeed, with hardship [will be] ease.',
    tafsirSource: 'Tafsir Ibn Kathir',
    explanation: 'A comforting reminder that every trial is accompanied by divine relief.'
  },
  {
    arabic: 'وَقُل رَّبِّ زِدْنِي عِلْمًا',
    surah: 'Ta-Ha',
    verseNum: '114',
    translation: 'And say, "My Lord, increase me in knowledge."',
    tafsirSource: 'Tafsir Al-Tabari',
    explanation: 'The continuous pursuit of sacred and beneficial knowledge is a lifelong journey.'
  },
  {
    arabic: 'وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ',
    surah: 'At-Talaq',
    verseNum: '2-3',
    translation: 'And whoever fears Allah - He will make for him a way out and will provide for him from where he does not expect.',
    tafsirSource: 'Tafsir As-Sa\'di',
    explanation: 'Piety and trust in Allah open unexpected doors of sustenance and ease.'
  },
  {
    arabic: 'رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِلدُنكَ رَحْمَةً',
    surah: "Ali 'Imran",
    verseNum: '8',
    translation: 'Our Lord, let not our hearts deviate after You have guided us and grant us from Yourself mercy.',
    tafsirSource: 'Tafsir Al-Qurtubi',
    explanation: 'Seeking steadfastness in guidance and mercy from the Creator.'
  },
  {
    arabic: 'رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي',
    surah: 'Ta-Ha',
    verseNum: '25-26',
    translation: 'My Lord, expand for me my chest [with assurance] and ease for me my task.',
    tafsirSource: 'Tafsir Ibn Kathir',
    explanation: 'Supplication for inner tranquility and ease in undertaking responsibilities.'
  },
  {
    arabic: 'وَتَوَكَّلْ عَلَى الْحَيِّ الَّذِي لَا يَمُوتُ',
    surah: 'Al-Furqan',
    verseNum: '58',
    translation: 'And rely upon the Ever-Living who does not die.',
    tafsirSource: 'Tafsir As-Sa\'di',
    explanation: 'Absolute reliance is placed solely upon the Eternal Creator.'
  }
];

export const getDailyVerse = () => {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = (now.getTime() - start.getTime()) + ((start.getTimezoneOffset() - now.getTimezoneOffset()) * 60 * 1000);
  const oneDay = 1000 * 60 * 60 * 24;
  const dayOfYear = Math.floor(diff / oneDay);
  const index = dayOfYear % DAILY_AYAT.length;
  return DAILY_AYAT[index];
};

const initialData: AppData = {
  language: 'en',
  tasks: [
    { id: 't1', title: 'Complete DevOps CI/CD pipeline configuration', completed: true, category: 'Academic', priority: 'High', dueDate: getTodayDateStr() },
    { id: 't2', title: 'Read 20 pages of Surah Al-Baqarah Tafsir', completed: false, category: 'Spiritual', priority: 'High', dueDate: getTodayDateStr() },
    { id: 't3', title: 'Review PLC Industrial Automation wiring schematics', completed: false, category: 'Academic', priority: 'Medium', dueDate: getTodayDateStr() },
    { id: 't4', title: 'Design HIBARRA SPACE sanctuary layout', completed: true, category: 'Professional', priority: 'High', dueDate: getTodayDateStr() }
  ],
  habits: [
    {
      id: 'h1',
      title: 'Deep Work / Focus Time (2+ hours)',
      category: 'Productivity',
      frequency: 'daily',
      streak: 14,
      bestStreak: 21,
      history: { [getTodayDateStr()]: true },
      createdAt: '2027-01-01'
    },
    {
      id: 'h2',
      title: 'Quran Reading & Tadabbur',
      category: 'Deen',
      frequency: 'daily',
      streak: 30,
      bestStreak: 45,
      history: { [getTodayDateStr()]: false },
      createdAt: '2027-01-01'
    },
    {
      id: 'h3',
      title: 'Algorithmic Practice & Coding',
      category: 'Computer Science',
      frequency: 'daily',
      streak: 8,
      bestStreak: 15,
      history: { [getTodayDateStr()]: true },
      createdAt: '2027-01-01'
    }
  ],
  learningTopics: [
    {
      id: 'l1',
      title: 'Advanced Neural Networks & Transformers',
      category: 'Artificial Intelligence & Future Technologies',
      description: 'Attention mechanisms, self-attention, multi-head attention, and GPT architecture fundamentals.',
      status: 'In Progress',
      priority: 'High',
      difficulty: 'Advanced',
      progress: 65,
      estimatedHours: 45,
      actualHours: 30,
      resourceLinks: ['https://pytorch.org'],
      notes: 'Focus on tensor shapes and multi-head projection layers.',
      keyTakeaways: ['Queries, Keys, and Values matrix multiplication', 'Positional encodings'],
      completionDate: ''
    },
    {
      id: 'l2',
      title: 'Islamic Finance & Maliki Fiqh Contracts',
      category: 'Islamic Knowledge & Quranic Reflection',
      description: 'Understanding Mudharabah, Musharakah, and commercial ethics in Maliki jurisprudence.',
      status: 'In Progress',
      priority: 'High',
      difficulty: 'Advanced',
      progress: 50,
      estimatedHours: 35,
      actualHours: 18,
      resourceLinks: [],
      notes: 'Study of prohibitions against Riba and Gharar.',
      completionDate: ''
    }
  ],
  resources: [
    {
      id: 'r1',
      title: 'Designing Data-Intensive Applications',
      type: 'Book',
      url: 'https://dataintensive.net',
      category: 'Computer Science & Technology',
      status: 'Reading',
      bookmarked: true,
      notes: 'Brilliant breakdown of distributed consensus and replication.',
      currentPage: 180,
      totalPages: 450,
      createdAt: '2027-01-05'
    }
  ],
  academicSubjects: [
    {
      id: 'as1',
      name: 'Méthodes de développement DevOps, CI/CD',
      code: 'DEV-501',
      semester: 'Semester 5',
      instructor: 'Dr. Ben Ali',
      materials: [
        { id: 'm1', title: 'Introduction to Docker & Kubernetes', type: 'PDF', url: '#' },
        { id: 'm2', title: 'Jenkins Pipeline Configuration', type: 'PDF', url: '#' }
      ],
      chapters: [
        { id: 'c1', title: 'Containerization Fundamentals', summary: 'Namespaces, cgroups, and Dockerfile optimization.', completed: true }
      ],
      tdTps: [
        { id: 'tp1', title: 'TP 1: CI/CD Pipeline with GitHub Actions', type: 'TP', description: 'Automated testing and building container images.', completed: true }
      ],
      exams: [
        { id: 'ex1', title: 'Midterm Examination 2027', date: '2027-04-20', notes: 'Focus on container networking.' }
      ],
      githubRepo: 'https://github.com/hibarra/devops-s5'
    },
    {
      id: 'as2',
      name: 'Capteurs et instrumentation industriels',
      code: 'CAP-502',
      semester: 'Semester 5',
      instructor: 'Prof. Al-Mansoor',
      materials: [],
      chapters: [],
      tdTps: [],
      exams: []
    },
    {
      id: 'as3',
      name: 'Électronique de puissance',
      code: 'ELP-503',
      semester: 'Semester 5',
      instructor: 'Dr. Tariq',
      materials: [],
      chapters: [],
      tdTps: [],
      exams: []
    },
    {
      id: 'as4',
      name: 'Systèmes asservis 2',
      code: 'SYS-504',
      semester: 'Semester 5',
      instructor: 'Dr. Kaddour',
      materials: [],
      chapters: [],
      tdTps: [],
      exams: []
    },
    {
      id: 'as5',
      name: 'Analyse de données',
      code: 'DAT-505',
      semester: 'Semester 5',
      instructor: 'Dr. Zahra',
      materials: [],
      chapters: [],
      tdTps: [],
      exams: []
    },
    {
      id: 'as6',
      name: "Système d'aide à la décision",
      code: 'SAD-506',
      semester: 'Semester 5',
      instructor: 'Prof. Mourad',
      materials: [],
      chapters: [],
      tdTps: [],
      exams: []
    },
    {
      id: 'as7',
      name: 'Administration des bases de données',
      code: 'DBA-507',
      semester: 'Semester 5',
      instructor: 'Dr. Salim',
      materials: [],
      chapters: [],
      tdTps: [],
      exams: []
    },
    {
      id: 'as8',
      name: 'Automates programmables industriels 1',
      code: 'API-508',
      semester: 'Semester 5',
      instructor: 'Prof. Rached',
      materials: [],
      chapters: [],
      tdTps: [],
      exams: []
    },
    {
      id: 'as9',
      name: 'Machines électriques et entraînement',
      code: 'MEE-509',
      semester: 'Semester 5',
      instructor: 'Dr. Brahim',
      materials: [],
      chapters: [],
      tdTps: [],
      exams: []
    },
    {
      id: 'as10',
      name: 'Programmation mobile et IoT',
      code: 'IOT-510',
      semester: 'Semester 5',
      instructor: 'Dr. Karim',
      materials: [],
      chapters: [],
      tdTps: [],
      exams: []
    },
    {
      id: 'as11',
      name: 'Calculateur Embarqué 1',
      code: 'EMB-511',
      semester: 'Semester 5',
      instructor: 'Prof. Nabil',
      materials: [],
      chapters: [],
      tdTps: [],
      exams: []
    },
    {
      id: 'as12',
      name: 'Sécurité informatique',
      code: 'SEC-512',
      semester: 'Semester 5',
      instructor: 'Dr. Amine',
      materials: [],
      chapters: [],
      tdTps: [],
      exams: []
    }
  ],
  deen: {
    quranPage: 184,
    quranTargetDaily: 10,
    memorizationJuz: 28,
    surahProgress: [
      { surah: 'Al-Mulk', verses: '1-30', status: 'Memorized' },
      { surah: 'Ya-Sin', verses: '1-83', status: 'Memorized' },
      { surah: 'Al-Waqiah', verses: '1-96', status: 'Revising' }
    ],
    tajweedRule: 'Idgham with Ghunnah & Iqlab rules application in Juz 10',
    adhkar: [
      { id: 'ad1', title: 'Morning Adhkar (Hisn al-Muslim)', completed: true },
      { id: 'ad2', title: 'Evening Adhkar', completed: false }
    ],
    goals: [
      { id: 'dg1', title: 'Complete Quran reading with Tafsir', completed: false }
    ],
    notes: [
      { id: 'n1', date: '2027-01-10', content: 'Reflection on Surah Al-Anfal: patience and steadfastness in trials.' }
    ],
    quranReflectItems: [
      {
        id: 'qr1',
        title: 'Reflections on Patience in Surah Al-Baqarah',
        url: 'https://quranreflect.com',
        surah: 'Al-Baqarah',
        ayah: '153',
        notes: 'A profound reminder that true strength comes through steadfast perseverance.',
        author: 'Dr. Nouman Ali Khan',
        createdAt: '2027-01-15'
      }
    ],
    dailyVerse: getDailyVerse()
  },
  writingItems: [
    {
      id: 'w1',
      type: 'Poetry',
      title: 'Echoes of the Ink',
      content: 'In quiet nights where knowledge flows like streams,\nWe build the systems that sustain our dreams.',
      authorOrSource: 'Original',
      date: '2027-03-20',
      tags: ['poetry', 'reflection']
    }
  ],
  growthItems: [
    { id: 'g1', category: 'Reading', title: 'Read 24 Books in 2027', target: '24 books', current: '3 books', status: 'In Progress', date: '2027-03-30' }
  ],
  focusSessions: [
    { id: 'fs1', durationMinutes: 50, taskTitle: 'Deep Work: PyTorch Neural Network', date: '2027-03-29', type: 'pomodoro' }
  ],
  journalEntries: [
    {
      id: 'j1',
      date: '2027-03-29',
      mood: '🚀 Energetic',
      content: 'Today was exceptionally productive. Finished DevOps CI/CD pipeline and studied Semester 5 modules.',
      tags: ['productivity', 'coding']
    }
  ],
  goals: [
    {
      id: 'gl1',
      type: 'Annual',
      title: 'Master AI Engineering & Advanced Computer Science',
      category: 'Career',
      progress: 60,
      targetDate: '2027-12-31',
      completed: false,
      goalJournalEntries: [
        {
          id: 'ge1',
          date: '2027-01-10',
          title: 'Started Advanced PyTorch Architecture',
          description: 'Completed introduction to custom multi-head attention mechanisms.',
          category: 'Learning',
          reflection: 'Understanding tensors mathematically is essential for debugging models.',
          progressContribution: 20
        },
        {
          id: 'ge2',
          date: '2027-02-15',
          title: 'Built Transformer Pipeline',
          description: 'Successfully trained a small transformer language model from scratch.',
          category: 'Project',
          reflection: 'Systems engineering mindset greatly accelerates machine learning workflows.',
          progressContribution: 40
        }
      ]
    }
  ],
  evolutionMilestones: [
    {
      id: 'em1',
      date: '2027-01-01',
      title: 'Launched HIBARRA SPACE 2027',
      category: 'System',
      description: 'Established the personal digital sanctuary and operating system.'
    }
  ],
  weeklyReviews: [
    {
      weekStarting: '2027-03-22',
      wins: 'Maintained 100% daily focus time streak; finished Semester 5 DevOps module.',
      improvements: 'Need to balance laboratory work with theoretical study.',
      nextWeekFocus: 'Focus on transformer architecture and Semester 5 project work.',
      rating: 5
    }
  ],
  dailyFrames: [
    {
      id: 'df1',
      date: '2027-01-01',
      title: 'Dawn of HIBARRA SPACE 2027',
      caption: 'The beginning of a transformative year dedicated to sacred knowledge, systems engineering, and personal mastery.',
      tags: ['sanctuary', 'beginning', '2027'],
      photos: [],
      createdAt: '2027-01-01T08:00:00.000Z'
    },
    {
      id: 'df2',
      date: '2027-03-29',
      title: 'Deep Work Sanctuary Setup',
      caption: 'Quiet morning focus session with neural network architectures and fragrant Turkish coffee.',
      tags: ['deepwork', 'coding', 'focus'],
      photos: [],
      createdAt: '2027-03-29T10:30:00.000Z'
    }
  ],
  hibarraJournals: [
    {
      id: 'hj1',
      title: 'Architecting the Digital Sanctuary: 2027 Vision',
      category: 'Essays',
      status: 'Published',
      content: '# Architecting the Digital Sanctuary\n\nIn an age of endless digital noise, the modern scholar requires a sanctuary. HIBARRA SPACE 2027 is designed to unify deep technical engineering with spiritual reflection, academic rigor, and personal wellness.\n\n## The Core Principles\n1. **Modularity**: Every module serves a precise purpose.\n2. **Clarity**: Clean design and typography reduce cognitive load.\n3. **Permanence**: Robust offline-first persistence ensures your data belongs to you.',
      summary: 'An essay on designing a private personal life operating system for maximum focus and spiritual grounding.',
      tags: ['architecture', 'sanctuary', 'philosophy'],
      readingTimeMinutes: 3,
      isPrivate: false,
      createdAt: '2027-01-02T10:00:00.000Z',
      updatedAt: '2027-01-02T10:00:00.000Z'
    },
    {
      id: 'hj2',
      title: 'Reflections on Surah Al-Baqarah and Deep Focus',
      category: 'Reflections',
      status: 'Published',
      content: '# Reflections on Patience and Knowledge\n\nTrue concentration is a spiritual discipline. When we recite and reflect upon the divine verses, our cognitive faculties align with a higher purpose.',
      summary: 'Connecting spiritual mindfulness with deep work productivity.',
      tags: ['deen', 'focus', 'reflection'],
      readingTimeMinutes: 2,
      isPrivate: false,
      createdAt: '2027-02-10T14:00:00.000Z',
      updatedAt: '2027-02-10T14:00:00.000Z'
    },
    {
      id: 'hj3',
      title: 'Private Diary: March 29, 2027',
      category: 'Private Diaries',
      status: 'Published',
      content: 'Today was a milestone in transformer architecture studies. Feeling grateful for the quiet early mornings and steadfast routines.',
      summary: 'Personal thoughts on progress and gratitude.',
      tags: ['diary', 'personal'],
      readingTimeMinutes: 1,
      isPrivate: true,
      createdAt: '2027-03-29T21:00:00.000Z',
      updatedAt: '2027-03-29T21:00:00.000Z'
    }
  ],
  littleTreasures: {
    jars: [
      { id: 'jar1', name: 'Emergency Safety Reserve', targetAmount: 2000, currentBalance: 1250, colorTheme: 'royal', createdAt: '2027-01-01' },
      { id: 'jar2', name: 'Sanctuary Equipment Upgrade', targetAmount: 800, currentBalance: 450, colorTheme: 'pink', createdAt: '2027-01-15' },
      { id: 'jar3', name: 'Knowledge & Books Fund', targetAmount: 300, currentBalance: 220, colorTheme: 'lavender', createdAt: '2027-02-01' }
    ],
    jarTransactions: [
      { id: 'jt1', jarId: 'jar1', type: 'deposit', amount: 500, category: 'Savings', date: '2027-01-10', notes: 'Initial deposit' },
      { id: 'jt2', jarId: 'jar1', type: 'deposit', amount: 750, category: 'Savings', date: '2027-02-15', notes: 'Monthly allocation' },
      { id: 'jt3', jarId: 'jar2', type: 'deposit', amount: 450, category: 'Hardware', date: '2027-02-20', notes: 'Peripherals fund' }
    ],
    sadaqahRecords: [
      { id: 'sad1', date: '2027-01-15', amount: 100, category: 'Orphan Support', notes: 'Monthly recurring sadaqah' },
      { id: 'sad2', date: '2027-02-10', amount: 75, category: 'Water Well Project', notes: 'Sadaqah Jariyah' }
    ],
    sadaqahMonthlyGoal: 300,
    sadaqahIdeas: [
      { id: 'si1', title: 'Smile at family and peers, spreading peace and warmth', completed: true },
      { id: 'si2', title: 'Help family members with household chores without being asked', completed: true },
      { id: 'si3', title: 'Feed stray animals or set out fresh water for birds', completed: false },
      { id: 'si4', title: 'Make heartfelt sincere du\'a in secret for 10 people', completed: false }
    ],
    moneyTransactions: [
      { id: 'mt1', type: 'income', amount: 2500, category: 'Stipend / Freelance', date: '2027-03-01', notes: 'March fellowship' },
      { id: 'mt2', type: 'expense', amount: 400, category: 'Books & Subscriptions', date: '2027-03-05', notes: 'Cloud & AI tools' },
      { id: 'mt3', type: 'expense', amount: 600, category: 'Living & Sanctuary', date: '2027-03-10', notes: 'Groceries and utilities' }
    ],
    moneyBudgets: [
      { category: 'Books & Subscriptions', monthlyLimit: 500 },
      { category: 'Living & Sanctuary', monthlyLimit: 800 },
      { category: 'Professional Tools', monthlyLimit: 300 }
    ],
    savingChallengeWeeks: Array.from({ length: 52 }, (_, i) => ({
      weekNumber: i + 1,
      targetAmount: (i + 1) * 5,
      saved: i < 12,
      date: i < 12 ? `2027-0${Math.floor(i / 4) + 1}-${(i % 4) * 7 + 1}` : undefined
    })),
    wishFunds: [
      { id: 'wf1', name: 'Ergonomic Standing Desk', targetAmount: 450, currentBalance: 300, category: 'Workspace', wishlistName: 'Standing Desk Pro', wishlistUrl: '#', createdAt: '2027-01-10' },
      { id: 'wf2', name: 'Advanced Transformers & AI Specialization', targetAmount: 200, currentBalance: 200, category: 'Education', wishlistName: 'AI Course', wishlistUrl: '#', createdAt: '2027-02-01' }
    ],
    wishFundTransactions: [
      { id: 'wft1', fundId: 'wf1', type: 'deposit', amount: 300, category: 'Workspace', date: '2027-02-15', notes: 'Saved from side project' },
      { id: 'wft2', fundId: 'wf2', type: 'deposit', amount: 200, category: 'Education', date: '2027-02-28', notes: 'Fully funded course' }
    ]
  },
  readingBooks: [
    {
      id: 'bk1',
      title: 'Designing Data-Intensive Applications',
      author: 'Martin Kleppmann',
      category: 'Computer Science',
      status: 'Reading',
      currentPage: 240,
      totalPages: 450,
      rating: 5,
      review: 'An absolute masterpiece on reliable, scalable, and maintainable distributed systems.',
      quotations: [
        'Data-intensive applications are typically built from standard building blocks that provide commonly needed functionality.',
        'Simplicity is a prerequisite for reliability.'
      ],
      createdAt: '2027-01-05'
    },
    {
      id: 'bk2',
      title: 'The Great Divorce',
      author: 'C.S. Lewis',
      category: 'Philosophy & Literature',
      status: 'Completed',
      currentPage: 160,
      totalPages: 160,
      rating: 5,
      review: 'A profound allegorical exploration of choice, heavenly reality, and earthly attachments.',
      quotations: [
        'There are only two kinds of people in the end: those who say to God, "Thy will be done," and those to whom God says, in the end, "Thy will be done."'
      ],
      createdAt: '2027-02-01'
    }
  ],
  ideas: [
    {
      id: 'id1',
      title: 'AI-Powered Quranic Tadabbur Assistant',
      description: 'Build an offline RAG engine over classical classical tafsirs (Ibn Kathir, Al-Tabari) for contextual verse reflection.',
      category: 'Artificial Intelligence',
      status: 'In Progress',
      tags: ['ai', 'deen', 'rag'],
      createdAt: '2027-01-10'
    },
    {
      id: 'id2',
      title: 'Automated Pomodoro Ambient Soundscape Generator',
      description: 'Web audio API synthesizer generating custom rain and cafe ambiance synced with focus timer.',
      category: 'Productivity',
      status: 'Captured',
      tags: ['audio', 'focus', 'react'],
      createdAt: '2027-02-15'
    }
  ],
  memories: [
    {
      id: 'mem1',
      title: 'First Morning of HIBARRA SPACE 2027',
      date: '2027-01-01',
      description: 'Woke up before dawn, brewed Turkish coffee, and established the foundational sanctuary operating system.',
      category: 'Sanctuary',
      mood: '🚀 Energetic',
      createdAt: '2027-01-01'
    },
    {
      id: 'mem2',
      title: 'Successfully Deployed DevOps CI/CD Pipeline',
      date: '2027-03-20',
      description: 'Passed all automated test suites and container deployments for Semester 5 project work.',
      category: 'Academic',
      mood: '⚡ Productive',
      createdAt: '2027-03-20'
    }
  ],
  timelineEvents: [
    { id: 'te1', date: '2027-01-01', title: 'Launched HIBARRA SPACE 2027', category: 'System', description: 'Established personal digital sanctuary operating system.' },
    { id: 'te2', date: '2027-01-10', title: 'Started Advanced PyTorch Architecture', category: 'Learning', description: 'Completed introduction to custom multi-head attention mechanisms.' },
    { id: 'te3', date: '2027-02-15', title: 'Finished The Great Divorce', category: 'Book', description: 'Explored profound allegorical choices and eternal realities.' },
    { id: 'te4', date: '2027-03-20', title: 'Deployed DevOps CI/CD Pipeline', category: 'Academic', description: 'Successfully passed all automated test suites and container deployments.' }
  ],
  skillNodes: [
    {
      id: 'sk1',
      parentId: null,
      name: 'Computer Science & Software Engineering',
      category: 'Core',
      proficiency: 'Advanced',
      status: 'In Progress',
      resourceLinks: ['https://dataintensive.net'],
      relatedProjects: ['devops-s5'],
      notes: 'Foundation of reliable distributed systems and scalable architecture.',
      progressHistory: [{ date: '2027-01-01', level: 3, note: 'Initial baseline' }]
    },
    {
      id: 'sk2',
      parentId: 'sk1',
      name: 'Java & Object-Oriented Programming',
      category: 'Programming',
      proficiency: 'Advanced',
      status: 'Mastered',
      resourceLinks: [],
      relatedProjects: [],
      notes: 'Robust backend development and enterprise design patterns.',
      completionDate: '2027-02-10',
      progressHistory: [{ date: '2027-02-10', level: 4, note: 'Mastered core paradigms' }]
    },
    {
      id: 'sk3',
      parentId: 'sk1',
      name: 'Data Structures & Algorithms',
      category: 'Programming',
      proficiency: 'Advanced',
      status: 'In Progress',
      resourceLinks: [],
      relatedProjects: [],
      notes: 'Graph theory, trees, dynamic programming, and algorithmic efficiency.',
      progressHistory: [{ date: '2027-03-01', level: 3, note: 'Practicing advanced trees' }]
    },
    {
      id: 'sk4',
      parentId: null,
      name: 'Artificial Intelligence & Machine Learning',
      category: 'AI',
      proficiency: 'Intermediate',
      status: 'In Progress',
      resourceLinks: ['https://pytorch.org'],
      relatedProjects: ['transformer-pipeline'],
      notes: 'Neural networks, PyTorch, transformers, and attention mechanisms.',
      progressHistory: [{ date: '2027-01-15', level: 2, note: 'Started PyTorch modules' }]
    },
    {
      id: 'sk5',
      parentId: 'sk4',
      name: 'PyTorch & Transformers',
      category: 'AI',
      proficiency: 'Intermediate',
      status: 'In Progress',
      resourceLinks: [],
      relatedProjects: ['transformer-pipeline'],
      notes: 'Attention mechanism tensors and training loops.',
      progressHistory: [{ date: '2027-02-20', level: 3, note: 'Built custom attention layer' }]
    }
  ],
  knowledgeConnections: [
    {
      id: 'kc1',
      title: 'Designing Data-Intensive Applications → DevOps CI/CD',
      sourceType: 'Book',
      sourceTitle: 'Designing Data-Intensive Applications',
      targetType: 'Subject',
      targetTitle: 'Méthodes de développement DevOps, CI/CD',
      relationshipDescription: 'Distributed systems consensus principles directly inform container replication strategies.',
      createdAt: '2027-01-15'
    },
    {
      id: 'kc2',
      title: 'PyTorch Transformers → AI Goal',
      sourceType: 'Concept',
      sourceTitle: 'Advanced Neural Networks & Transformers',
      targetType: 'Goal',
      targetTitle: 'Master AI Engineering & Advanced Computer Science',
      relationshipDescription: 'Core milestone toward mastering modern artificial intelligence architectures.',
      createdAt: '2027-02-01'
    }
  ],
  experimentItems: [
    {
      id: 'exm1',
      title: 'Ultrasonic Distance Sensor Calibration in Industrial PLC',
      hypothesis: 'Filtering out high-frequency electrical noise will reduce sensor reading jitter by at least 85%.',
      objective: 'Accurate distance measurement in noisy industrial environments using PLC counters.',
      startDate: '2027-02-10',
      endDate: '2027-02-18',
      method: 'Tested moving average filter vs median filter across 1,000 samples under simulated motor interference.',
      observations: 'Median filter successfully discarded electrical spike outliers without introducing response lag.',
      results: 'Jitter reduced by 92%, exceeding the initial 85% threshold.',
      conclusion: 'Median filtering is robust for industrial ultrasonic sensor instrumentation.',
      status: 'Concluded',
      createdAt: '2027-02-10'
    },
    {
      id: 'exm2',
      title: 'Biphasic Deep Work Habit Optimization',
      hypothesis: 'Splitting deep work into a 2-hour pre-dawn session and 1.5-hour evening reflection increases daily output.',
      objective: 'Optimize cognitive stamina and avoid afternoon mental fatigue.',
      startDate: '2027-03-01',
      method: 'Tracked daily focus duration and subjective energy levels for 3 weeks.',
      observations: 'Pre-dawn sessions yield highest concentration; evening sessions are best for code review and journaling.',
      results: 'Weekly completed tasks increased by 25%.',
      conclusion: 'Biphasic schedule significantly enhances cognitive performance.',
      status: 'Running',
      createdAt: '2027-03-01'
    }
  ],
  portfolioProjects: [
    {
      id: 'pf1',
      title: 'HIBARRA SPACE 2027 Personal OS',
      description: 'An offline-first React 19 + TypeScript + Vite personal life operating system designed around modular lifestyle, academic, and spiritual management.',
      category: 'Programming',
      technologies: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Vite'],
      startDate: '2027-01-01',
      completionDate: '2027-03-30',
      status: 'Completed',
      relatedResources: ['https://github.com/hibarra/hibarra-space'],
      lessonsLearned: 'Local-first architecture and modular component design ensure long-term data ownership and exceptional performance.'
    },
    {
      id: 'pf2',
      title: 'Automated DevOps CI/CD Pipeline',
      description: 'End-to-end containerized pipeline using Docker, Kubernetes, and GitHub Actions with automated testing suites.',
      category: 'Automation',
      technologies: ['Docker', 'Kubernetes', 'GitHub Actions', 'Jenkins'],
      startDate: '2027-02-01',
      completionDate: '2027-03-20',
      status: 'Completed',
      relatedResources: ['https://github.com/hibarra/devops-s5'],
      lessonsLearned: 'Robust logging and automated container health checks prevent silent deployment failures.'
    }
  ],
  digitalWellnessItems: [
    {
      id: 'dw1',
      date: '2027-03-29',
      studyTimeHours: 5,
      screenTimeObservations: 'Felt highly focused during morning study blocks; minimized social media checking.',
      meaningfulActivitiesTime: 3.5,
      distractionsNotes: 'Occasional news site checking during mid-afternoon energy dip.',
      phoneFreeMinutes: 180,
      weeklyReflection: 'Intentional phone-free periods significantly boosted reading comprehension and inner calm.'
    }
  ],
  dailyDiscoveryItems: [
    {
      id: 'dd1',
      date: '2027-03-29',
      title: 'The Free Energy Principle in Neuroscience',
      category: 'Science',
      explanation: 'Karl Friston\'s theory that biological systems (like the brain) act to minimize surprise and entropy by actively updating internal generative models.',
      sourceReference: 'Active Inference: The Free Energy Principle in Mind, Brain, and Behavior',
      personalReflection: 'Connects deeply with why clear mental models and structured sanctuary routines reduce cognitive fatigue.',
      relatedTopics: ['neuroscience', 'entropy', 'cognitive-load']
    }
  ],
  quietGoodItems: [
    {
      id: 'qg1',
      date: '2027-03-28',
      note: 'Helped a fellow student debug a complex asynchronous concurrency issue in Java without seeking recognition.'
    },
    {
      id: 'qg2',
      date: '2027-03-29',
      note: 'Made sincere silent du\'a for friends facing difficult university examinations.'
    }
  ],
  yearbookReflections: {
    '2027-01': 'January was dedicated to laying down the foundations of the HIBARRA SPACE sanctuary and starting advanced AI studies.',
    '2027-02': 'February brought deep focus on Islamic jurisprudence, software architecture, and reading literary classics.',
    '2027-03': 'March marked significant milestones in DevOps deployments, algorithmic problem solving, and daily spiritual consistency.'
  },
  writingAtelier: {
    texts: [
      {
        id: 'at1',
        title: 'بناء الملاذ الرقمي والصفاء الذهني',
        category: 'Essays',
        status: 'Completed',
        content: '# عمارة الملاذ الرقمي\n\nفي عصر الضجيج الرقمي المتواصل، يحتاج الباحث المعاصر إلى ملاذ هادئ يعينه على التركيز والتأمل ونقاء الفكر.\n\nإن هبارة سبيس مصمم ليجمع بين متانة الهندسة التقنية وعمق التأمل الروحي والصفاء الأدبي.',
        originalContent: 'في عصر الضجيج، يحتاج الإنسان إلى مكان هادئ.',
        revisedContent: '# عمارة الملاذ الرقمي\n\nفي عصر الضجيج الرقمي المتواصل، يحتاج الباحث المعاصر إلى ملاذ هادئ يعينه على التركيز والتأمل ونقاء الفكر.',
        summary: 'مقال تأملي في أهمية بناء بيئة رقمية هادئة تعزز الإنتاجية والعمق الفكري.',
        tags: ['أدب', 'فلسفة', 'ملاذ'],
        readingTimeMinutes: 2,
        wordCount: 42,
        charCount: 215,
        isRtl: true,
        versions: [
          { id: 'v1', versionNumber: 1, title: 'مسودة أولية', content: 'في عصر الضجيج، يحتاج الإنسان إلى مكان هادئ.', createdAt: '2027-01-05T10:00:00.000Z', note: 'المسودة الأولى' },
          { id: 'v2', versionNumber: 2, title: 'بناء الملاذ الرقمي والصفاء الذهني', content: '# عمارة الملاذ الرقمي\n\nفي عصر الضجيج الرقمي المتواصل، يحتاج الباحث المعاصر إلى ملاذ هادئ يعينه على التركيز والتأمل ونقاء الفكر.', createdAt: '2027-01-06T12:00:00.000Z', note: 'مراجعة أسلوبية وتوسيع الأفكار' }
        ],
        createdAt: '2027-01-05T10:00:00.000Z',
        updatedAt: '2027-01-06T12:00:00.000Z'
      }
    ],
    sessions: [
      { id: 'sess1', textId: 'at1', date: getTodayDateStr(), durationMinutes: 25, wordsWritten: 42 }
    ],
    gymExercises: [
      {
        id: 'ge1',
        category: 'Sentence Construction',
        language: 'ar',
        title: 'إتقان الجملة الفعلية المترابطة',
        objective: 'إعادة صياغة جملة ضعيفة بتركيبة فعلية قوية وبليغة.',
        difficulty: 'Intermediate',
        instruction: 'حول الجملة الاسمية البسيطة التالية إلى جملة فعلية معبرة: "الكاتب يكتب مقالته بهدوء في الصباح."',
        promptText: 'الكاتب يكتب مقالته بهدوء في الصباح.',
        sampleAnswer: 'يخطّ الكاتب مقالته في سكون الصباح ببراعة وروية.',
        explanation: 'استخدام أفعال قوية مثل (يخطّ) وظروف معبرة مثل (في سكون الصباح) يضفي جمالية وعمقاً على النص.'
      },
      {
        id: 'ge2',
        category: 'Vocabulary Enrichment',
        language: 'ar',
        title: 'إبدال الألفاظ المكررة بمرادفات دقيقة',
        objective: 'الارتقاء بثروتك اللفظية واختيار الكلمة الأدق دلالة.',
        difficulty: 'Advanced',
        instruction: 'استبدل كلمة "كثير" في العبارة التالية بمرادف بليغ: "كان لديه علم كثير في الفلسفة."',
        promptText: 'كان لديه علم كثير في الفلسفة.',
        sampleAnswer: 'كان لديه باع طويل وحصيلة وافرة في علوم الفلسفة.',
        explanation: 'التعابير الاصطلاحية والمرادفات المخصوصة تزيل الرتابة وترفع مستوى التعبير.'
      },
      {
        id: 'ge3',
        category: 'Grammar Application',
        language: 'ar',
        title: 'ضبط الهمزات والمتشابهات الإملائية',
        objective: 'التطبيق السليم لقواعد الهمزة المتوسطة والمكتوبة على النبرة أو السطر.',
        difficulty: 'Intermediate',
        instruction: 'صحح الإملاء في الجملة: "سأل المعلم الطلاب عن أسءلتهم الصعبة."',
        promptText: 'سأل المعلم الطلاب عن أسءلتهم الصعبة.',
        sampleAnswer: 'سأل المعلم الطلاب عن أسئلتهم الصعبة.',
        explanation: 'تُكتب الهمزة على النبرة (أسئلتهم) لأنها مكسورة وما قبلها ساكن، والكسرة أقوى الحركات.'
      },
      {
        id: 'ge4',
        category: 'Paragraph Development',
        language: 'ar',
        title: 'تطوير فقرة استهلالية متماسكة',
        objective: 'بناء فقرة افتتاحية تأسر القارئ وتهندس الفكرة الرئيسة.',
        difficulty: 'Advanced',
        instruction: 'اكتب فقرة من ثلاثة أسطر تفتتح مقالاً عن "أهمية الصمت في عصر الضجيج الرقمي".',
        promptText: 'الضجيج يحيط بنا من كل جانب، والصمت أصبح عملة نادرة.',
        sampleAnswer: 'في لُجّة العالم المتسارع، حيث تتقاذفنا أمواج الإشعارات والمنشورات العابرة، يبرز الصمت بوصفه الواحة النقية التي يستعيد فيها الإنسان سيادته على روحه وأفكاره.',
        explanation: 'الافتتاح بالصور البيانية (لُجّة العالم، أمواج الإشعارات) يجذب الانتباه فوراً.'
      },
      {
        id: 'ge5',
        category: 'Descriptive Writing',
        language: 'ar',
        title: 'الوصف الحسي الدقيق للمكان',
        objective: 'نقل تفاصيل المكان عبر الحواس لا عبر التقرير الجاف.',
        difficulty: 'Intermediate',
        instruction: 'صف مكتبة قديمة هادئة مستخدماً حواس البصر والشم والسمع.',
        promptText: 'دخلت المكتبة القديمة وكان الجو هادئاً.',
        sampleAnswer: 'تسلقتُ عتبات المكتبة العتيقة، فاستقبلني عبق الورق الأصفر القديم ورائحة الصمغ المعتق، بينما تتهادى حبات الغبار في أشعة الشمس الشاحبة المنسلة من الكوة.',
        explanation: 'التركيز على تفاصيل الحواس (عبق الورق، أشعة الشمس الشاحبة) يجعل المشهد مجسداً أمام القارئ.'
      },
      {
        id: 'ge6',
        category: 'Rewriting Weak Sentences',
        language: 'ar',
        title: 'تخليص الجملة من الحشو والتطويل',
        objective: 'الاقتصاد في الألفاظ وإيصال المعنى بأقصى قوة.',
        difficulty: 'Beginner',
        instruction: 'اختصر الجملة التالية وأزل حشوها: "لقد قام المدير بإعطاء الأوامر للموظفين لكي يعملوا بجد وإخلاص."',
        promptText: 'لقد قام المدير بإعطاء الأوامر للموظفين لكي يعملوا بجد وإخلاص.',
        sampleAnswer: 'أمر المدير موظفيه بالإخلاص والجد في العمل.',
        explanation: 'حذف التراكيب الزائدة (قام بـ، إعطاء، لكي) يمنح الجملة رشاقة وسرعة وصول.'
      },
      {
        id: 'ge7',
        category: 'Connecting Ideas',
        language: 'ar',
        title: 'استخدام أدوات الربط البلاغية ببراعة',
        objective: 'تحقيق التلاحم المنطقي بين الأفكار المتباينة.',
        difficulty: 'Advanced',
        instruction: 'اربط بين فكرة "صعوبة البدايات" وفكرة "حلاوة الثمار" بأدوات ربط بليغة.',
        promptText: 'البدايات صعبة. الثمار حلوة.',
        sampleAnswer: 'إن طريق المعرفة شاق ووعر في مستهله، بيد أن قطاف الثمار البارفة ينسي المرء مرارة السير ومشقته.',
        explanation: 'استخدام أدوات مثل (بيد أن) يربط بين التضاد بمنطقية وأناقة أدبية.'
      },
      {
        id: 'ge8',
        category: 'Summarizing Texts',
        language: 'ar',
        title: 'التكثيف والتلخيص الموجز',
        objective: 'استخلاص زبدة النص دون الإخلال بجوهره.',
        difficulty: 'Expert',
        instruction: 'تلخيص مقال طويل عن تاريخ الفلسفة في سطرين مكثفين.',
        promptText: 'الفلسفة هي رحلة عقلية بشرية بدأت مع الأسئلة الكبرى حول الوجود والكون والأخلاق وصولاً إلى المذاهب المعاصرة.',
        sampleAnswer: 'تتمظهر الفلسفة في سعي الإنسان الدائم لتفكيك ألغاز الوجود والأخلاق عبر عصور الفكر.',
        explanation: 'التلخيص الاحترافي يستبعد التوضيحات الثانوية ويبقي على الجوهر الفكري.'
      },
      {
        id: 'ge9',
        category: 'Literary Expression',
        language: 'ar',
        title: 'نسج الاستعارة المكنية البليغة',
        objective: 'الارتقاء بالمعنى المجرد إلى صورة حسية نابضة.',
        difficulty: 'Expert',
        instruction: 'صور "الوقت" بصورة حسية معبرة.',
        promptText: 'الوقت يمر سريعاً.',
        sampleAnswer: 'يمضي الوقت كالسيل العرم، لا تلوي أطرافه على أحد، ولا ترده أيمان الراغبين.',
        explanation: 'تجسيد الزمن بصورة مادية متحركة يضاعف من تأثيره الدرامي والبلاغي.'
      },
      {
        id: 'ge10',
        category: 'Argumentation & Essay Writing',
        language: 'ar',
        title: 'بناء الحجة المقنعة',
        objective: 'صياغة برهان عقلي مدعوم بدليل منطقي.',
        difficulty: 'Expert',
        instruction: 'اكتب حجة قصيرة تثبت أن "القراءة الواعية تغذي التفكير النقدي".',
        promptText: 'القراءة مهمة للتفكير.',
        sampleAnswer: 'حين يغوص القارئ في نصوص متباينة الأطروحات، فإنه لا يتلقى المعرفة فحسب، بل يتدرب تلقائياً على تفكيك الحجج ومقارنة الأدلة، وهو جوهر التفكير النقدي.',
        explanation: 'البرهان القوي يستند إلى الآلية العقلية المباشرة (التلقي ثم التفكيك والمقارنة).'
      },
      {
        id: 'ge11',
        category: 'Sentence Construction',
        language: 'en',
        title: 'Crafting Dynamic Active Sentences',
        objective: 'Transform passive, sluggish phrasing into crisp active sentences.',
        difficulty: 'Intermediate',
        instruction: 'Rewrite the following passive sentence into an active, punchy statement: "The complex algorithm was designed by the engineering team."',
        promptText: 'The complex algorithm was designed by the engineering team.',
        sampleAnswer: 'The engineering team engineered the complex algorithm.',
        explanation: 'Using strong direct verbs eliminates unnecessary auxiliary phrasing.'
      },
      {
        id: 'ge12',
        category: 'Vocabulary Enrichment',
        language: 'en',
        title: 'Elevating Everyday Diction',
        objective: 'Replace mundane adjectives with precise, evocative terminology.',
        difficulty: 'Advanced',
        instruction: 'Replace "very sad" in the sentence with a sophisticated adjective: "She felt very sad when reading the historical letter."',
        promptText: 'She felt very sad when reading the historical letter.',
        sampleAnswer: 'She felt a profound melancholy when absorbing the historical letter.',
        explanation: 'Precision words like "profound melancholy" convey emotional nuance accurately.'
      },
      {
        id: 'ge13',
        category: 'Grammar Application',
        language: 'en',
        title: 'Mastering Punctuation & Clause Boundaries',
        objective: 'Apply semicolons and em dashes correctly to join related independent clauses.',
        difficulty: 'Intermediate',
        instruction: 'Correct the punctuation in: "Technology advances rapidly human wisdom evolves slowly."',
        promptText: 'Technology advances rapidly human wisdom evolves slowly.',
        sampleAnswer: 'Technology advances rapidly; human wisdom evolves slowly.',
        explanation: 'A semicolon correctly links two closely related independent clauses without a coordinating conjunction.'
      },
      {
        id: 'ge14',
        category: 'Paragraph Development',
        language: 'en',
        title: 'Building Cohesive Topic Sentences',
        objective: 'Compose strong topic sentences that anchor paragraph focus.',
        difficulty: 'Advanced',
        instruction: 'Write a powerful topic sentence for a paragraph about the discipline of deep work.',
        promptText: 'Deep work requires focus in a distracted world.',
        sampleAnswer: 'In an era engineered for distraction, the capacity for unbroken, deep focus has become the ultimate cognitive superpower.',
        explanation: 'Strong framing contrasts external chaos with internal capability.'
      },
      {
        id: 'ge15',
        category: 'Descriptive Writing',
        language: 'en',
        title: 'Evocative Atmosphere & Setting',
        objective: 'Paint a vivid atmosphere without relying on cliché adjectives.',
        difficulty: 'Advanced',
        instruction: 'Describe an autumn evening using atmospheric sensory details.',
        promptText: 'It was a cold autumn evening in the city.',
        sampleAnswer: 'Dusk draped the cobblestone streets in slate grey, while the sharp scent of woodsmoke mingled with damp asphalt under the amber streetlights.',
        explanation: 'Sensory grounding (slate grey, woodsmoke, damp asphalt) creates immediate immersion.'
      },
      {
        id: 'ge16',
        category: 'Rewriting Weak Sentences',
        language: 'en',
        title: 'Pruning Clutter and Nominalizations',
        objective: 'Remove nominalizations and redundant filler words.',
        difficulty: 'Beginner',
        instruction: 'Streamline: "There are many reasons why we need to make an investigation into the matter."',
        promptText: 'There are many reasons why we need to make an investigation into the matter.',
        sampleAnswer: 'We must investigate the matter immediately.',
        explanation: 'Replacing "make an investigation into" with the active verb "investigate" slashes word count and sharpens impact.'
      },
      {
        id: 'ge17',
        category: 'Connecting Ideas',
        language: 'en',
        title: 'Seamless Transitional Architecture',
        objective: 'Build logical bridges between contrasting philosophical arguments.',
        difficulty: 'Expert',
        instruction: 'Connect empirical data collection with intuitive creative leaps using sophisticated transitions.',
        promptText: 'Data informs science. Intuition sparks art.',
        sampleAnswer: 'While rigorous empirical data provides the foundation upon which scientific consensus is built, it is often the unquantifiable intuitive leap that catalyzes true artistic breakthroughs.',
        explanation: 'Subordinating conjunctions ("While") establish nuanced balance between two forces.'
      },
      {
        id: 'ge18',
        category: 'Summarizing Texts',
        language: 'en',
        title: 'Distilling Core Arguments',
        objective: 'Summarize a complex thesis into a single precise sentence.',
        difficulty: 'Expert',
        instruction: 'Summarize the philosophy of stoicism in one eloquent sentence.',
        promptText: 'Stoicism teaches us to control our reactions rather than external events.',
        sampleAnswer: 'Stoicism posits that true tranquility stems from mastering our internal judgments while remaining indifferent to external circumstances beyond our command.',
        explanation: 'A concise summary captures both the principle and its operational boundary.'
      },
      {
        id: 'ge19',
        category: 'Literary Expression',
        language: 'en',
        title: 'Crafting Original Metaphor',
        objective: 'Invent a fresh metaphor that avoids tired clichés.',
        difficulty: 'Expert',
        instruction: 'Create an original metaphor describing human memory.',
        promptText: 'Memory is like a photograph album.',
        sampleAnswer: 'Memory is an artisan workshop where yesterday’s raw grief is hammered into tomorrow’s quiet wisdom.',
        explanation: 'Moving beyond photo albums to artisan workshops provides fresh metaphorical depth.'
      },
      {
        id: 'ge20',
        category: 'Argumentation & Essay Writing',
        language: 'en',
        title: 'Structuring Persuasive Thesis Statements',
        objective: 'Write a watertight thesis statement for a critical essay.',
        difficulty: 'Expert',
        instruction: 'Draft a thesis statement arguing that digital literacy requires ethical philosophy.',
        promptText: 'Digital literacy is important for modern students.',
        sampleAnswer: 'True digital literacy transcends mere technical proficiency; it demands a rigorous grounding in ethical philosophy to navigate the profound societal implications of automated systems.',
        explanation: 'A powerful thesis establishes both a claim and the philosophical stakes involved.'
      }
    ],
    gymAttempts: [],
    grammarAnalyses: [],
    styleAnalyses: [
      {
        id: 'st_1',
        analyzedTextTitle: 'بناء الملاذ الرقمي والصفاء الذهني',
        analyzedAt: '2027-01-06T12:00:00.000Z',
        metrics: [
          { category: 'Sentence Variety', score: 85, observation: 'تنوع جيد بين الجمل القصيرة والطويلة.', suggestion: 'حافظ على هذا الإيقاع المتوازن.' },
          { category: 'Vocabulary Diversity', score: 90, observation: 'استخدام ألفاظ دقيقة وموضوعية.', suggestion: 'أثرِ المعجم ببعض المرادفات الأدبية.' },
          { category: 'Clarity of Expression', score: 92, observation: 'الأفكار واضحة وخالية من الغموض المقصود.', suggestion: 'استمر في وضوح العبارة.' }
        ],
        generalSuggestions: [
          'استخدام روابط انتقالية أقوى بين الفقرات.',
          'الابتعاد عن التكرار اللفظي في الجمل المتتالية.'
        ]
      }
    ],
    literaryPassages: [
      {
        id: 'lp_1',
        title: 'في طلب العلم وسكون الليل',
        authorOrSource: 'اقتباس أدبي أصلي',
        language: 'ar',
        passageText: 'كان الصبح يبسط أ رواقه الهادئة على ركن الغرفة، فتنبعث من السكون طاقة خفية تعين الباحث على سبر أغوار العلوم. إن الكلمة الطيبة كالشجرة الطيبة، أصلها ثابت وفرعها في السماء.',
        isRtl: true,
        vocabulary: [
          { word: 'يبسط أ رواقه', meaning: 'ينشر ويهدئ الأجواء' },
          { word: 'سبر أغوار', meaning: 'استكشاف العمق والفهم الدقيق' }
        ],
        sentenceStructureAnalysis: 'تبدأ الجملة بفعل تام ثم فاعل مضاف، تليها جملة حالية، ثم استئنافية تعبيرية استشهادية.',
        literaryTechniques: ['التشبيه التمثيلي', 'الاستعارة المكنية', 'التناغم الإيقاعي'],
        imageryAndRhetoric: ['تشبيه الكلمة الطيبة بالشجرة الطيبة (اقتباس قرآني بليغ).'],
        whyItWorks: 'يمزج النص بين السرد الهادئ والاستشهاد بأسلوب بليغ دون تكلف أو مبالغة في الزخرفة اللفظية.',
        imitationExercise: {
          prompt: 'اكتب فقرة قصيرة تصف فيها هدوء الصباح وأثره على صفاء ذهنك وتركيزك مستخدماً استعارة بليغة.',
          objective: 'التدريب على وصف الأجواء الهادئة برسم صور خيالية رقيقة.'
        }
      },
      {
        id: 'lp_2',
        title: 'The Architecture of Focus',
        authorOrSource: 'Original Excerpt',
        language: 'en',
        passageText: 'Silence is not merely the absence of noise; it is the fertile soil from which genuine insight grows. When the mind is granted sanctuary from perpetual interruption, its latent creative faculties awaken.',
        isRtl: false,
        vocabulary: [
          { word: 'Fertile soil', meaning: 'Ground rich in potential' },
          { word: 'Latent', meaning: 'Existing dormant or hidden until developed' }
        ],
        sentenceStructureAnalysis: 'Opens with a balanced antithesis statement followed by an explanatory conditional clause.',
        literaryTechniques: ['Antithesis', 'Metaphorical grounding', 'Cadenced rhythm'],
        imageryAndRhetoric: ['Comparing silence to fertile soil cultivating insight.'],
        whyItWorks: 'It establishes an immediate philosophical premise and supports it with elegant, logical progression.',
        imitationExercise: {
          prompt: 'Write a short paragraph defining an abstract virtue (like patience or curiosity) using a natural metaphor.',
          objective: 'Practice metaphorical grounding in English prose.'
        }
      }
    ],
    imitationProgresses: [],
    errorNotebook: [
      {
        id: 'err_1',
        category: 'الهمزات',
        mistake: 'سءل / مسءلة',
        correction: 'سأل / مسألة',
        explanation: 'الهمزة المتوسطة المفتوحة بعد فتحة أو ألف تُرسم على الألف.',
        example: 'سأل الباحث عن المسألة.',
        occurrenceCount: 2,
        lastEncountered: '2027-03-20'
      }
    ],
    vocabularyVault: [
      {
        id: 'vocab_1',
        word: 'سبر أغوار',
        type: 'Literary Phrase',
        meaning: 'استكشاف العمق والفهم الدقيق والشامل.',
        usage: 'تستخدم في السياقات الأكاديمية والأدبية للتعبير عن التعمق في موضوع.',
        exampleSentence: 'يعمل الباحث على سبر أغوار علوم الذكاء الاصطناعي.',
        relatedVocabulary: ['استقصاء', 'تبحر', 'إحاطة'],
        nextReviewDate: '2027-04-10',
        masteryLevel: 3,
        createdAt: '2027-01-10'
      },
      {
        id: 'vocab_2',
        word: 'روية',
        type: 'Precise Expression',
        meaning: 'تأنٍّ وهدوء وتفكير متعمق دون استعجال.',
        usage: 'تستخدم لوصف طريقة العمل أو الكتابة بهدوء.',
        exampleSentence: 'يكتب مقالته بروية وتمعن.',
        relatedVocabulary: ['تأني', 'تعدل', 'هدوء'],
        nextReviewDate: '2027-04-05',
        masteryLevel: 4,
        createdAt: '2027-01-15'
      }
    ],
    ieltsPrompts: [
      {
        id: 'ielts_1',
        track: 'Academic',
        taskType: 'Task 1 (Academic)',
        title: 'Academic Task 1: Line Graph Analysis',
        promptText: 'The line graph below shows the percentage of households with internet access in three countries between 2000 and 2020. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.',
        dataDescription: 'Country A rose steadily from 20% to 85%. Country B started at 40% and plateaued at 70%. Country C surged rapidly from 10% to 90%.',
        modelAnswer: 'The provided line graph illustrates the proportion of households possessing internet connections across three distinct nations—Country A, Country B, and Country C—over a two-decade span from 2000 to 2020. Overall, all three countries witnessed a substantial upward trajectory in internet penetration, with Country C experiencing the most dramatic surge.\n\nAt the beginning of the period in 2000, Country B recorded the highest accessibility at 40%, whereas Country A and Country C stood at 20% and 10% respectively. Over the subsequent ten years, Country C grew exponentially, overtaking the other two nations by 2010 to reach 75%. Meanwhile, Country B experienced a more moderate growth rate, eventually plateauing at 70% toward the end of the decade.\n\nIn contrast, Country A demonstrated a steady and consistent climb throughout the twenty years, finishing closely behind Country C at approximately 85% in 2020. By the end of the timeframe, Country C claimed the leading position at 90%.',
        structureGuide: [
          'Introduction: Paraphrase the prompt using synonyms ("illustrates the proportion", "distinct nations").',
          'Overview: Highlight general trends (overall upward trajectory, Country C highest surge).',
          'Body Paragraph 1: Detail initial figures and mid-point comparisons.',
          'Body Paragraph 2: Contrast final figures and terminal trends.'
        ],
        suggestedVocabulary: ['proportion', 'upward trajectory', 'exponentially', 'plateaued', 'exponential growth', 'subsequent decade'],
        timeLimitMinutes: 20,
        wordCountTarget: 150
      },
      {
        id: 'ielts_2',
        track: 'Academic',
        taskType: 'Task 2 (Academic)',
        title: 'Academic Task 2: Opinion Essay (Technology & Education)',
        promptText: 'Some people think that universities should provide graduates with the knowledge and skills needed in the workplace. Others think that the true function of a university should be to give access to knowledge for its own sake. Discuss both views and give your opinion.',
        modelAnswer: 'The debate surrounding the primary purpose of higher education remains contentious. While a pragmatic faction argues that universities must function primarily as vocational training grounds for the modern workforce, others maintain that academic institutions exist to preserve and disseminate pure, unapplied knowledge. In my view, while theoretical inquiry forms the intellectual backbone of society, contemporary universities must balance this heritage with practical professional preparation.\n\nProponents of the vocational model contend that sky-high tuition fees and fiercely competitive job markets necessitate immediate employability. Universities equipped with industry-aligned curricula ensure that graduates possess technical proficiency, reducing corporate training overhead. For instance, engineering and computer science programs directly bridge academic theory with software development standards, yielding productive professionals from day one.\n\nConversely, advocates for pure academia emphasize that treating universities merely as corporate feeders stifles foundational research and critical philosophical inquiry. Pure mathematics, classical philosophy, and theoretical physics may not offer immediate commercial applications, yet they cultivate the rigorous critical thinking upon which future technological paradigms are built. Without this intellectual bedrock, innovation stagnates into mere repetition.\n\nIn conclusion, while the pursuit of knowledge for its own sake safeguards humanity’s intellectual heritage, modern universities cannot afford to ignore economic realities. Therefore, an optimal educational model harmonizes rigorous theoretical foundation with robust professional skill acquisition.',
        structureGuide: [
          'Introduction: Hook, paraphrase both views, clear thesis statement.',
          'Body Paragraph 1: Discuss the vocational / workplace perspective with examples.',
          'Body Paragraph 2: Discuss the pure knowledge / academic perspective with reasoning.',
          'Conclusion: Reiterate main arguments and state personal synthesis.'
        ],
        suggestedVocabulary: ['contentious', 'pragmatic faction', 'vocational training', 'intellectual bedrock', 'harmonizes', 'unapplied knowledge'],
        timeLimitMinutes: 40,
        wordCountTarget: 250
      }
    ],
    ieltsAttempts: []
  },
  ieltsAcademy: {
    targetFormat: 'Academic',
    targetBandScore: 7.5,
    progress: {
      currentLevel: 0,
      estimatedIeltsBand: 4.0,
      completedLessonIds: [],
      quizScores: {},
      studyTimeMinutes: 45,
      streakDays: 5,
      lastStudyDate: getTodayDateStr(),
      skillProgress: {
        listening: 20,
        reading: 25,
        writing: 15,
        speaking: 20,
        grammar: 30,
        vocabulary: 35
      }
    },
    lessons: [],
    mistakes: [],
    vocabulary: [],
    writingSubmissions: [],
    speakingPrompts: [],
    listeningItems: [],
    readingTexts: [],
    mockExams: [],
    stageExams: [],
    studySessions: []
  },
  customCategories: [],
};

// --- IndexedDB & LocalStorage Robust Persistence Layer ---

let pendingSavePromise: Promise<void> | null = null;

export const openAppDB = (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      return reject(new Error('IndexedDB not supported'));
    }
    const request = indexedDB.open(IDB_DB_NAME, IDB_VERSION);
    request.onerror = () => {
      console.warn('IndexedDB open error:', request.error);
      reject(request.error);
    };
    request.onsuccess = () => resolve(request.result);
    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(IDB_STORE_NAME)) {
        db.createObjectStore(IDB_STORE_NAME);
      }
    };
  });
};

export const loadAppDataFromIDB = async (): Promise<AppData | null> => {
  try {
    const db = await openAppDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(IDB_STORE_NAME, 'readonly');
      const store = transaction.objectStore(IDB_STORE_NAME);
      const request = store.get('current');
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => {
        console.warn('IndexedDB get error:', request.error);
        resolve(null);
      };
    });
  } catch (e) {
    console.warn('IndexedDB unavailable or load failed, falling back to localStorage:', e);
    return null;
  }
};

export const saveAppDataToIDB = async (data: AppData): Promise<void> => {
  try {
    const db = await openAppDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(IDB_STORE_NAME, 'readwrite');
      const store = transaction.objectStore(IDB_STORE_NAME);
      const request = store.put(data, 'current');
      request.onsuccess = () => resolve();
      request.onerror = () => {
        console.warn('IndexedDB put error:', request.error);
        reject(request.error);
      };
    });
  } catch (e) {
    console.warn('IndexedDB save failed:', e);
  }
};

const sanitizeAndHydrateData = (data: AppData): AppData => {
  if (!data.timelineEvents) data.timelineEvents = initialData.timelineEvents;
  if (!data.skillNodes) data.skillNodes = initialData.skillNodes;
  if (!data.knowledgeConnections) data.knowledgeConnections = initialData.knowledgeConnections;
  if (!data.experimentItems) data.experimentItems = initialData.experimentItems;
  if (!data.portfolioProjects) data.portfolioProjects = initialData.portfolioProjects;
  if (!data.digitalWellnessItems) data.digitalWellnessItems = initialData.digitalWellnessItems;
  if (!data.dailyDiscoveryItems) data.dailyDiscoveryItems = initialData.dailyDiscoveryItems;
  if (!data.quietGoodItems) data.quietGoodItems = initialData.quietGoodItems;
  if (!data.yearbookReflections) data.yearbookReflections = initialData.yearbookReflections;
  if (!data.ieltsAcademy) data.ieltsAcademy = initialData.ieltsAcademy;
  if (!data.writingAtelier) data.writingAtelier = initialData.writingAtelier;
  if (!data.writingAtelier.gymExercises) data.writingAtelier.gymExercises = initialData.writingAtelier.gymExercises;
  if (!data.writingAtelier.gymAttempts) data.writingAtelier.gymAttempts = [];
  if (!data.writingAtelier.styleAnalyses) data.writingAtelier.styleAnalyses = initialData.writingAtelier.styleAnalyses;
  if (!data.writingAtelier.literaryPassages) data.writingAtelier.literaryPassages = initialData.writingAtelier.literaryPassages;
  if (!data.writingAtelier.errorNotebook) data.writingAtelier.errorNotebook = initialData.writingAtelier.errorNotebook;
  if (!data.writingAtelier.ieltsPrompts) data.writingAtelier.ieltsPrompts = initialData.writingAtelier.ieltsPrompts;
  if (!data.writingAtelier.ieltsAttempts) data.writingAtelier.ieltsAttempts = [];
  if (data.deen) {
    data.deen.dailyVerse = getDailyVerse();
  }
  return data;
};

// Synchronous load with automatic localStorage fallback
export const loadAppData = (): AppData => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const data: AppData = JSON.parse(saved);
      return sanitizeAndHydrateData(data);
    }
  } catch (e) {
    console.error('Failed to load app data from localStorage:', e);
  }
  return initialData;
};

// Asynchronous load checking IndexedDB first, with safe localStorage migration and fallback
export const loadAppDataAsync = async (): Promise<AppData> => {
  let resolvedData: AppData | null = null;
  try {
    const idbData = await loadAppDataFromIDB();
    if (idbData && typeof idbData === 'object' && idbData.tasks) {
      resolvedData = sanitizeAndHydrateData(idbData);
      // Mirror to localStorage immediately
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(resolvedData));
      } catch (err) {
        console.warn('Failed to mirror IDB data to localStorage:', err);
      }
    }
  } catch (e) {
    console.warn('Async load from IndexedDB failed:', e);
  }

  if (!resolvedData) {
    // Fall back to localStorage
    const syncData = loadAppData();
    resolvedData = syncData;
    // Migrate localStorage data to IndexedDB safely
    pendingSavePromise = saveAppDataToIDB(resolvedData).catch(() => {});
  }

  return resolvedData || initialData;
};

export const saveAppData = (data: AppData) => {
  const sanitized = sanitizeAndHydrateData(data);
  // 1. Synchronously persist to localStorage (guarantees instant durability on PC restart/close)
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sanitized));
  } catch (e) {
    console.error('Failed to save app data to localStorage:', e);
  }
  // 2. Asynchronously persist to IndexedDB
  pendingSavePromise = saveAppDataToIDB(sanitized).catch(e => {
    console.error('Failed to persist to IndexedDB:', e);
  });
};

// Flush listener for page unload / close / restart
if (typeof window !== 'undefined') {
  const handleBeforeUnload = () => {
    if (pendingSavePromise) {
      // Best effort tracking
    }
  };
  window.addEventListener('beforeunload', handleBeforeUnload);
  window.addEventListener('pagehide', handleBeforeUnload);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      // Background / hidden flush trigger
    }
  });
}

// --- Backup & Validation utilities ---

export const checkBackupReminder = (): boolean => {
  try {
    const lastExport = localStorage.getItem(LAST_EXPORT_KEY);
    if (!lastExport) return true;
    const lastDate = new Date(lastExport);
    const now = new Date();
    const diffDays = (now.getTime() - lastDate.getTime()) / (1000 * 3600 * 24);
    return diffDays >= 7;
  } catch {
    return false;
  }
};

export const recordExportTimestamp = () => {
  try {
    localStorage.setItem(LAST_EXPORT_KEY, new Date().toISOString());
  } catch (e) {
    console.error('Failed to record export timestamp', e);
  }
};

export const validateImportData = (raw: any): { valid: boolean; data?: AppData; error?: string } => {
  if (!raw || typeof raw !== 'object') {
    return { valid: false, error: 'Invalid JSON format: root must be an object.' };
  }
  const requiredKeys = ['tasks', 'habits', 'learningTopics', 'resources', 'academicSubjects', 'deen'];
  for (const key of requiredKeys) {
    if (!raw[key]) {
      return { valid: false, error: `Missing required property: "${key}".` };
    }
  }
  return { valid: true, data: raw as AppData };
};
