export type ModuleType =
  | 'dashboard'
  | 'today'
  | 'habits'
  | 'learning'
  | 'resources'
  | 'academic'
  | 'deen'
  | 'writing'
  | 'writing-atelier'
  | 'ielts-academy'
  | 'growth'
  | 'focus'
  | 'journal'
  | 'goals'
  | 'review'
  | 'daily-frame'
  | 'hibarra-journal'
  | 'little-treasures'
  | 'reading-room'
  | 'idea-vault'
  | 'memory-lane'
  | 'yearbook'
  | 'timeline'
  | 'skills'
  | 'knowledge'
  | 'experiments'
  | 'portfolio'
  | 'wellness'
  | 'discovery'
  | 'quiet-good';

export type LanguageType = 'en' | 'ar';

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  category: 'Academic' | 'Spiritual' | 'Personal' | 'Professional' | 'Other' | string;
  dueDate?: string;
  priority: 'Low' | 'Medium' | 'High';
  moduleSource?: string;
  notes?: string;
}

export interface Habit {
  id: string;
  title: string;
  category: string;
  frequency: 'daily' | 'weekly' | 'custom';
  targetDays?: number[];
  streak: number;
  bestStreak: number;
  history: Record<string, boolean>;
  createdAt: string;
}

export type LearningCategory =
  | 'Science & Human Body'
  | 'Computer Science & Technology'
  | 'Artificial Intelligence & Future Technologies'
  | 'Psychology & Human Behavior'
  | 'Philosophy & Critical Thinking'
  | 'History & Civilizations'
  | 'Literature & Arabic Language'
  | 'Languages & Communication'
  | 'Islamic Knowledge & Quranic Reflection'
  | 'Art, Design & Creativity'
  | string;

export interface LearningTopic {
  id: string;
  title: string;
  category: LearningCategory;
  description: string;
  status: 'To Learn' | 'In Progress' | 'Completed';
  priority: 'Low' | 'Medium' | 'High';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  progress: number;
  estimatedHours: number;
  actualHours: number;
  resourceLinks: string[];
  notes: string;
  keyTakeaways?: string[];
  completionDate?: string;
}

export interface Resource {
  id: string;
  title: string;
  type: 'YouTube' | 'Course' | 'Article' | 'Book' | 'PDF' | 'Website';
  url: string;
  category: string;
  topicId?: string;
  status: 'Unread' | 'Reading' | 'Completed';
  bookmarked: boolean;
  notes: string;
  currentPage?: number;
  totalPages?: number;
  thumbnailUrl?: string;
  createdAt: string;
}

export interface AcademicChapter {
  id: string;
  title: string;
  summary: string;
  formulas?: string[];
  definitions?: string[];
  personalNotes?: string;
  completed: boolean;
}

export interface AcademicMaterial {
  id: string;
  title: string;
  type: 'PDF' | 'PPT' | 'Word' | 'Link';
  url: string;
}

export interface AcademicTdTp {
  id: string;
  title: string;
  type: 'TD' | 'TP';
  description: string;
  completed: boolean;
  solutionUrl?: string;
}

export interface AcademicSubject {
  id: string;
  name: string;
  code: string;
  semester: string;
  instructor: string;
  materials: AcademicMaterial[];
  chapters: AcademicChapter[];
  tdTps: AcademicTdTp[];
  exams: {
    id: string;
    title: string;
    date: string;
    paperUrl?: string;
    correctionUrl?: string;
    notes?: string;
  }[];
  githubRepo?: string;
}

export interface QuranReflectItem {
  id: string;
  title: string;
  url: string;
  surah: string;
  ayah: string;
  notes: string;
  author: string;
  createdAt: string;
}

export interface DeenTracker {
  quranPage: number;
  quranTargetDaily: number;
  memorizationJuz: number;
  surahProgress: { surah: string; verses: string; status: 'Memorized' | 'Revising' | 'In Progress' }[];
  tajweedRule: string;
  adhkar: { id: string; title: string; completed: boolean }[];
  goals: { id: string; title: string; completed: boolean }[];
  notes: { id: string; date: string; content: string }[];
  quranReflectItems: QuranReflectItem[];
  dailyVerse: {
    arabic: string;
    surah: string;
    verseNum: string;
    translation: string;
    tafsirSource: string;
    explanation: string;
  };
}

export interface WritingItem {
  id: string;
  type: 'Poetry' | 'Reflection' | 'Quote' | 'Idea' | 'Question' | 'Note' | 'Philosophy';
  title: string;
  content: string;
  authorOrSource: string;
  date: string;
  tags: string[];
  isIncomplete?: boolean;
}

export interface GoalJournalEntry {
  id: string;
  date: string;
  title: string;
  description: string;
  category: string;
  reflection?: string;
  progressContribution?: number;
  imageUrl?: string;
  attachmentName?: string;
}

export interface Goal {
  id: string;
  type: 'Annual' | 'Monthly' | 'Weekly';
  title: string;
  category: string;
  progress: number;
  targetDate: string;
  completed: boolean;
  goalJournalEntries: GoalJournalEntry[];
}

export interface PersonalGrowthItem {
  id: string;
  category: 'Reading' | 'Writing' | 'Exercise' | 'Sleep' | 'Self-Care' | 'Room' | 'Project';
  title: string;
  target: string;
  current: string;
  status: 'In Progress' | 'Achieved' | 'Ongoing';
  date: string;
}

export interface FocusSession {
  id: string;
  durationMinutes: number;
  taskTitle: string;
  date: string;
  type: 'pomodoro' | 'short-break' | 'long-break' | 'custom';
}

export interface JournalEntry {
  id: string;
  date: string;
  mood: '🚀 Energetic' | '💡 Inspired' | '🧘 Calm' | '🧠 Focused' | '⚡ Productive' | '🌙 Reflective';
  content: string;
  tags: string[];
  weeklyReflection?: boolean;
}

export interface WeeklyReviewData {
  weekStarting: string;
  wins: string;
  improvements: string;
  nextWeekFocus: string;
  rating: number;
}

export interface EvolutionMilestone {
  id: string;
  date: string;
  title: string;
  category: string;
  description: string;
}

export interface DailyFramePhoto {
  id: string;
  name: string;
  url?: string;
  fileId?: string;
}

export interface DailyFrameItem {
  id: string;
  date: string; // YYYY-MM-DD
  title: string;
  caption: string;
  tags: string[];
  photos: DailyFramePhoto[];
  createdAt: string;
}

export type HibarraJournalCategory = 'Essays' | 'Poetry' | 'Reflections' | 'Reading Notes' | 'Private Diaries' | 'Letters';
export type HibarraJournalStatus = 'Draft' | 'Published';

export interface HibarraJournalEntry {
  id: string;
  title: string;
  category: HibarraJournalCategory;
  status: HibarraJournalStatus;
  content: string;
  summary?: string;
  tags: string[];
  coverImageUrl?: string;
  readingTimeMinutes: number;
  isPrivate: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface LittleTreasuresTransaction {
  id: string;
  jarId?: string;
  fundId?: string;
  type: 'deposit' | 'withdrawal' | 'income' | 'expense' | 'sadaqah';
  amount: number;
  category: string;
  date: string;
  notes?: string;
}

export interface SavingsJar {
  id: string;
  name: string;
  targetAmount: number;
  currentBalance: number;
  colorTheme: string;
  createdAt: string;
}

export interface SadaqahRecord {
  id: string;
  date: string;
  amount: number;
  category: string;
  notes?: string;
}

export interface SadaqahIdea {
  id: string;
  title: string;
  completed: boolean;
}

export interface MoneyTransaction {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  date: string;
  notes?: string;
}

export interface MoneyBudget {
  category: string;
  monthlyLimit: number;
}

export interface SavingChallengeWeek {
  weekNumber: number;
  targetAmount: number;
  saved: boolean;
  date?: string;
}

export interface WishFundItem {
  id: string;
  name: string;
  targetAmount: number;
  currentBalance: number;
  category: string;
  wishlistName?: string;
  wishlistUrl?: string;
  createdAt: string;
}

export interface BookItem {
  id: string;
  title: string;
  author: string;
  category: string;
  coverUrl?: string;
  status: 'To Read' | 'Reading' | 'Completed';
  currentPage: number;
  totalPages: number;
  rating?: number;
  review?: string;
  quotations: string[];
  createdAt: string;
}

export interface IdeaItem {
  id: string;
  title: string;
  description: string;
  category: string;
  status: 'Captured' | 'In Progress' | 'Converted to Project' | 'Converted to Goal' | 'Archived';
  tags: string[];
  createdAt: string;
}

export interface MemoryItem {
  id: string;
  title: string;
  date: string;
  description: string;
  category: string;
  mood?: string;
  photoUrl?: string;
  createdAt: string;
}

export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  category: string;
  description: string;
  attachmentUrl?: string;
  sourceId?: string;
}

export interface SkillNode {
  id: string;
  parentId?: string | null;
  name: string;
  category: string;
  proficiency: 'Beginner' | 'Intermediate' | 'Advanced' | 'Master';
  status: 'To Learn' | 'In Progress' | 'Mastered';
  resourceLinks: string[];
  relatedProjects: string[];
  notes: string;
  completionDate?: string;
  progressHistory: { date: string; level: number; note: string }[];
}

export interface KnowledgeConnection {
  id: string;
  title: string;
  sourceType: string;
  sourceTitle: string;
  targetType: string;
  targetTitle: string;
  relationshipDescription: string;
  createdAt: string;
}

export interface ExperimentItem {
  id: string;
  title: string;
  hypothesis: string;
  objective: string;
  startDate: string;
  endDate?: string;
  method: string;
  observations: string;
  results: string;
  conclusion: string;
  status: 'Designing' | 'Running' | 'Concluded';
  attachmentUrl?: string;
  createdAt: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  description: string;
  category: 'Academic' | 'Programming' | 'Automation' | 'Research' | 'Presentation' | 'Design' | 'Writing' | string;
  technologies: string[];
  startDate: string;
  completionDate: string;
  status: 'In Progress' | 'Completed' | 'Archived';
  imageUrl?: string;
  fileUrl?: string;
  relatedResources: string[];
  lessonsLearned: string;
}

export interface DigitalWellnessItem {
  id: string;
  date: string;
  studyTimeHours: number;
  screenTimeObservations: string;
  meaningfulActivitiesTime: number;
  distractionsNotes: string;
  phoneFreeMinutes: number;
  weeklyReflection: string;
}

export interface DailyDiscoveryItem {
  id: string;
  date: string;
  title: string;
  category: 'Science' | 'Technology' | 'Literature' | 'History' | 'Psychology' | 'General Knowledge' | string;
  explanation: string;
  sourceReference: string;
  personalReflection: string;
  relatedTopics: string[];
}

export interface QuietGoodItem {
  id: string;
  date: string;
  note: string;
}

export interface LittleTreasuresData {
  jars: SavingsJar[];
  jarTransactions: LittleTreasuresTransaction[];
  sadaqahRecords: SadaqahRecord[];
  sadaqahMonthlyGoal: number;
  sadaqahIdeas: SadaqahIdea[];
  moneyTransactions: MoneyTransaction[];
  moneyBudgets: MoneyBudget[];
  savingChallengeWeeks: SavingChallengeWeek[];
  wishFunds: WishFundItem[];
  wishFundTransactions: LittleTreasuresTransaction[];
}

export type AtelierCategory = 'Literary Prose' | 'Essays' | 'Reflections' | 'Short Stories' | 'Descriptive Writing' | 'Personal Journal' | 'Academic Writing';
export type AtelierStatus = 'Draft' | 'In Revision' | 'Completed' | 'Archived';

export interface AtelierVersion {
  id: string;
  versionNumber: number;
  title: string;
  content: string;
  createdAt: string;
  note?: string;
}

export interface AtelierWritingSession {
  id: string;
  textId?: string;
  date: string;
  durationMinutes: number;
  wordsWritten: number;
}

export interface AtelierText {
  id: string;
  title: string;
  category: AtelierCategory;
  status: AtelierStatus;
  content: string;
  originalContent?: string;
  revisedContent?: string;
  summary?: string;
  tags: string[];
  readingTimeMinutes: number;
  wordCount: number;
  charCount: number;
  isRtl: boolean;
  versions: AtelierVersion[];
  createdAt: string;
  updatedAt: string;
}

export type GymCategory =
  | 'Sentence Construction'
  | 'Paragraph Development'
  | 'Descriptive Writing'
  | 'Vocabulary Enrichment'
  | 'Grammar Application'
  | 'Rewriting Weak Sentences'
  | 'Connecting Ideas'
  | 'Summarizing Texts'
  | 'Literary Expression'
  | 'Argumentation & Essay Writing';

export interface GymExercise {
  id: string;
  category: GymCategory;
  language: 'ar' | 'en';
  title: string;
  objective: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  instruction: string;
  promptText?: string;
  sampleAnswer?: string;
  explanation: string;
}

export interface GymAttempt {
  id: string;
  exerciseId: string;
  userAnswer: string;
  selfReviewNotes: string;
  score: number;
  completedAt: string;
}

export type GrammarRuleCategory =
  | 'الإملاء'
  | 'النحو'
  | 'الصرف'
  | 'علامات الترقيم'
  | 'التذكير والتأنيث'
  | 'المطابقة بين الفعل والفاعل'
  | 'المطابقة بين المبتدأ والخبر'
  | 'حروف الجر'
  | 'الهمزات'
  | 'التنوين'
  | 'تركيب الجمل'
  | 'سلامة الأسلوب';

export interface GrammarIssue {
  id: string;
  category: GrammarRuleCategory;
  originalSentence: string;
  problematicPart: string;
  correctVersion: string;
  explanation: string;
  newExample: string;
  testExercise: {
    prompt: string;
    expectedAnswer: string;
  };
  isStylisticPreference?: boolean;
}

export interface GrammarClinicAnalysis {
  id: string;
  inputText: string;
  analyzedAt: string;
  issues: GrammarIssue[];
  confidence: 'High' | 'Medium' | 'Low / Uncertain';
  note?: string;
}

export interface StyleMetricScore {
  category: string;
  score: number;
  observation: string;
  suggestion: string;
}

export interface StyleAnalysisResult {
  id: string;
  textId?: string;
  analyzedTextTitle: string;
  metrics: StyleMetricScore[];
  generalSuggestions: string[];
  analyzedAt: string;
}

export interface LiteraryPassage {
  id: string;
  title: string;
  authorOrSource: string;
  language: 'ar' | 'en';
  passageText: string;
  isRtl: boolean;
  vocabulary: { word: string; meaning: string }[];
  sentenceStructureAnalysis: string;
  literaryTechniques: string[];
  imageryAndRhetoric: string[];
  whyItWorks: string;
  imitationExercise: {
    prompt: string;
    objective: string;
  };
}

export interface ImitationProgress {
  id: string;
  passageId: string;
  userImitationText: string;
  completedAt: string;
  notes?: string;
}

export interface ErrorNotebookItem {
  id: string;
  category: string;
  mistake: string;
  correction: string;
  explanation: string;
  example: string;
  occurrenceCount: number;
  lastEncountered: string;
}

export interface VocabularyVaultItem {
  id: string;
  word: string;
  type: 'New Vocabulary' | 'Synonym' | 'Precise Expression' | 'Literary Phrase' | 'Frequently Misused' | 'Overused';
  meaning: string;
  usage: string;
  exampleSentence: string;
  relatedVocabulary: string[];
  nextReviewDate: string;
  masteryLevel: number;
  createdAt: string;
}

export type IeltsTaskType = 'Task 1 (Academic)' | 'Task 2 (Academic)' | 'Task 1 (General Letter)' | 'Task 2 (General Essay)';

export interface IeltsPrompt {
  id: string;
  track: 'Academic' | 'General Training';
  taskType: IeltsTaskType;
  title: string;
  promptText: string;
  dataDescription?: string;
  modelAnswer: string;
  structureGuide: string[];
  suggestedVocabulary: string[];
  timeLimitMinutes: number;
  wordCountTarget: number;
}

export interface IeltsAttempt {
  id: string;
  promptId: string;
  userEssay: string;
  timeSpentSeconds: number;
  wordCount: number;
  taskAchievementScore: number;
  coherenceScore: number;
  lexicalScore: number;
  grammaticalScore: number;
  overallBand: number;
  selfReviewNotes: string;
  completedAt: string;
}

export interface WritingAtelierData {
  texts: AtelierText[];
  sessions: AtelierWritingSession[];
  gymExercises: GymExercise[];
  gymAttempts: GymAttempt[];
  grammarAnalyses: GrammarClinicAnalysis[];
  styleAnalyses: StyleAnalysisResult[];
  literaryPassages: LiteraryPassage[];
  imitationProgresses: ImitationProgress[];
  errorNotebook: ErrorNotebookItem[];
  vocabularyVault: VocabularyVaultItem[];
  ieltsPrompts: IeltsPrompt[];
  ieltsAttempts: IeltsAttempt[];
}

export interface Quiz {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface EnglishExercise {
  id: string;
  lessonId: string;
  type: 'multiple-choice' | 'fill-blank' | 'matching' | 'translation' | 'sentence-ordering';
  prompt: string;
  options?: string[];
  expectedAnswer: string;
  explanation: string;
  arabicPrompt?: string;
}

export interface EnglishLesson {
  id: string;
  level: number; // 0 to 6
  section: string;
  title: string;
  arabicTitle: string;
  objectives: string[];
  explanationAr: string;
  examples: { english: string; arabic: string; note?: string }[];
  visualContent?: {
    type: 'diagram' | 'timeline' | 'table' | 'svg';
    title: string;
    content: string;
  };
  exercises: EnglishExercise[];
  quiz: Quiz[];
  completionCriteria: string;
  completed?: boolean;
}

export interface UserEnglishProgress {
  currentLevel: number;
  estimatedIeltsBand: number;
  completedLessonIds: string[];
  quizScores: Record<string, number>;
  studyTimeMinutes: number;
  streakDays: number;
  lastStudyDate: string;
  skillProgress: {
    listening: number;
    reading: number;
    writing: number;
    speaking: number;
    grammar: number;
    vocabulary: number;
  };
}

export interface MistakeEntry {
  id: string;
  originalAnswer: string;
  correctAnswer: string;
  explanation: string;
  relatedGrammarRule: string;
  date: string;
  repeatCount: number;
  relatedLessonId?: string;
  reviewStatus: 'Pending' | 'Mastered';
}

export interface VocabularyItem {
  id: string;
  word: string;
  pronunciation: string;
  ipa: string;
  partOfSpeech: string;
  arabicMeaning: string;
  englishDefinition: string;
  exampleSentence: string;
  arabicTranslation: string;
  collocations: string[];
  synonyms: string[];
  antonyms: string[];
  wordFamily: string[];
  commonMistakes: string;
  level: number;
  topic: string;
  mastered: boolean;
  nextReviewDate: string;
}

export interface WritingSubmission {
  id: string;
  promptTitle: string;
  taskType: string;
  originalDraft: string;
  revisedVersion: string;
  estimatedBand: number;
  criteriaScores: {
    taskAchievement: number;
    coherenceCohesion: number;
    lexicalResource: number;
    grammaticalAccuracy: number;
  };
  feedback: {
    grammarErrors: { original: string; correction: string; reason: string }[];
    vocabularyMisuse: { word: string; suggestion: string; reason: string }[];
    awkwardExpressions: { phrase: string; better: string; reason: string }[];
    stylisticImprovements: string[];
  };
  date: string;
}

export interface SpeakingPrompt {
  id: string;
  part: 1 | 2 | 3;
  topic: string;
  promptText: string;
  cueCardPoints?: string[];
  modelAnswer: string;
  arabicGuide: string;
  usefulExpressions: string[];
}

export interface ListeningItem {
  id: string;
  part: 1 | 2 | 3 | 4;
  title: string;
  audioContext: string;
  transcript: string;
  questions: { id: string; prompt: string; options?: string[]; answer: string; explanation: string }[];
}

export interface ReadingText {
  id: string;
  level: number;
  title: string;
  topic: string;
  text: string;
  vocabularyPrep: { word: string; meaning: string }[];
  questions: { id: string; prompt: string; options?: string[]; answer: string; explanation: string }[];
  analysis: string;
}

export interface IELTSMockExam {
  id: string;
  type: 'Academic' | 'General Training';
  title: string;
  sections: ('Listening' | 'Reading' | 'Writing' | 'Speaking')[];
  timeLimitMinutes: number;
  completed: boolean;
  score?: number;
  date?: string;
}

export interface BandDescriptor {
  band: number;
  category: string;
  description: string;
}

export interface StageExam {
  id: string;
  level: number;
  title: string;
  passingScore: number;
  attempts: { date: string; score: number; passed: boolean }[];
}

export interface StudySession {
  id: string;
  date: string;
  durationMinutes: number;
  activityType: string;
}

export interface IeltsAcademyData {
  targetFormat: 'Academic' | 'General Training';
  targetBandScore: number;
  progress: UserEnglishProgress;
  lessons: EnglishLesson[];
  mistakes: MistakeEntry[];
  vocabulary: VocabularyItem[];
  writingSubmissions: WritingSubmission[];
  speakingPrompts: SpeakingPrompt[];
  listeningItems: ListeningItem[];
  readingTexts: ReadingText[];
  mockExams: IELTSMockExam[];
  stageExams: StageExam[];
  studySessions: StudySession[];
}

export interface AppData {
  tasks: Task[];
  habits: Habit[];
  learningTopics: LearningTopic[];
  resources: Resource[];
  academicSubjects: AcademicSubject[];
  deen: DeenTracker;
  writingItems: WritingItem[];
  writingAtelier: WritingAtelierData;
  ieltsAcademy: IeltsAcademyData;
  growthItems: PersonalGrowthItem[];
  focusSessions: FocusSession[];
  journalEntries: JournalEntry[];
  goals: Goal[];
  evolutionMilestones: EvolutionMilestone[];
  weeklyReviews: WeeklyReviewData[];
  dailyFrames: DailyFrameItem[];
  hibarraJournals: HibarraJournalEntry[];
  littleTreasures: LittleTreasuresData;
  readingBooks: BookItem[];
  ideas: IdeaItem[];
  memories: MemoryItem[];
  timelineEvents: TimelineEvent[];
  skillNodes: SkillNode[];
  knowledgeConnections: KnowledgeConnection[];
  experimentItems: ExperimentItem[];
  portfolioProjects: PortfolioProject[];
  digitalWellnessItems: DigitalWellnessItem[];
  dailyDiscoveryItems: DailyDiscoveryItem[];
  quietGoodItems: QuietGoodItem[];
  yearbookReflections: Record<string, string>;
  customCategories: string[];
  language: LanguageType;
}
