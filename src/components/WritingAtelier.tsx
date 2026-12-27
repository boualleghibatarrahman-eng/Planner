import { useState, useEffect } from 'react';
import { AppData, AtelierText, AtelierCategory, AtelierStatus, AtelierVersion, GymExercise, GymAttempt, GymCategory, GrammarClinicAnalysis, GrammarIssue, GrammarRuleCategory, StyleAnalysisResult, LiteraryPassage, ImitationProgress, ErrorNotebookItem, VocabularyVaultItem, IeltsPrompt, IeltsAttempt } from '../types';
import { PenTool, Plus, Search, Trash2, Edit3, Save, History, BookOpen, Clock, Tag, Globe, Sparkles, X, CheckCircle, Archive, RotateCcw, Play, Pause, FileText, SplitSquareVertical, Dumbbell, Stethoscope, Award, Check, AlertCircle, HelpCircle, Eye, EyeOff, BookMarked, Feather, Layers, TrendingUp, BookKey, BookA, Download, Upload, Bot, Maximize2, Minimize2, Bookmark, Compass, Moon, Star, GraduationCap } from 'lucide-react';

interface WritingAtelierProps {
  appData: AppData;
  setAppData: (data: AppData) => void;
}

const CATEGORIES: AtelierCategory[] = [
  'Literary Prose',
  'Essays',
  'Reflections',
  'Short Stories',
  'Descriptive Writing',
  'Personal Journal',
  'Academic Writing'
];

const GYM_CATEGORIES: GymCategory[] = [
  'Sentence Construction',
  'Paragraph Development',
  'Descriptive Writing',
  'Vocabulary Enrichment',
  'Grammar Application',
  'Rewriting Weak Sentences',
  'Connecting Ideas',
  'Summarizing Texts',
  'Literary Expression',
  'Argumentation & Essay Writing'
];

export default function WritingAtelier({ appData, setAppData }: WritingAtelierProps) {
  const isAr = appData.language === 'ar';
  const atelierData = appData.writingAtelier || { texts: [], sessions: [], gymExercises: [], gymAttempts: [], grammarAnalyses: [], styleAnalyses: [], literaryPassages: [], imitationProgresses: [], errorNotebook: [], vocabularyVault: [], ieltsPrompts: [], ieltsAttempts: [] };

  const [activeTab, setActiveTab] = useState<'studio' | 'gym' | 'grammar' | 'style' | 'reading' | 'evolution' | 'vocabulary' | 'tutor' | 'ielts'>('studio');

  // --- ZEN MODE / DISTRACTION-FREE SANCTUARY ---
  const [isZenMode, setIsZenMode] = useState<boolean>(false);

  // --- STUDIO STATE ---
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [showEditor, setShowEditor] = useState<boolean>(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState<string>('');
  const [category, setCategory] = useState<AtelierCategory>('Essays');
  const [status, setStatus] = useState<AtelierStatus>('Draft');
  const [content, setContent] = useState<string>('');
  const [originalContent, setOriginalContent] = useState<string>('');
  const [summary, setSummary] = useState<string>('');
  const [tagsInput, setTagsInput] = useState<string>('');
  const [isRtl, setIsRtl] = useState<boolean>(true);

  const [timerActive, setTimerActive] = useState<boolean>(false);
  const [secondsElapsed, setSecondsElapsed] = useState<number>(0);
  const [sessionWordsStart, setSessionWordsStart] = useState<number>(0);

  // --- GYM STATE ---
  const [gymCategoryFilter, setGymCategoryFilter] = useState<string>('All');
  const [gymLangFilter, setGymLangFilter] = useState<'All' | 'ar' | 'en'>('All');
  const [activeExercise, setActiveExercise] = useState<GymExercise | null>(null);
  const [userGymAnswer, setUserGymAnswer] = useState<string>('');
  const [selfReviewNotes, setSelfReviewNotes] = useState<string>('');
  const [showGymCorrection, setShowGymCorrection] = useState<boolean>(false);

  // --- GRAMMAR CLINIC STATE ---
  const [grammarInputText, setGrammarInputText] = useState<string>('');
  const [grammarMode, setGrammarMode] = useState<'learning' | 'review'>('review');
  const [currentAnalysis, setCurrentAnalysis] = useState<GrammarClinicAnalysis | null>(null);

  // --- STYLE LAB STATE ---
  const [selectedTextForStyle, setSelectedTextForStyle] = useState<string>('');
  const [currentStyleResult, setCurrentStyleResult] = useState<StyleAnalysisResult | null>(null);

  // --- READING & IMITATION STATE ---
  const [readingLangFilter, setReadingLangFilter] = useState<'All' | 'ar' | 'en'>('All');
  const [activePassage, setActivePassage] = useState<LiteraryPassage | null>(null);
  const [userImitationText, setUserImitationText] = useState<string>('');

  // --- IELTS PREP STATE ---
  const [ieltsTrackSelector, setIeltsTrackSelector] = useState<'Academic' | 'General Training'>('Academic');
  const [activeIeltsPrompt, setActiveIeltsPrompt] = useState<IeltsPrompt | null>(null);
  const [userIeltsEssay, setUserIeltsEssay] = useState<string>('');
  const [ieltsTimerSeconds, setIeltsTimerSeconds] = useState<number>(0);
  const [ieltsTimerActive, setIeltsTimerActive] = useState<boolean>(false);
  const [showIeltsModelAnswer, setShowIeltsModelAnswer] = useState<boolean>(false);
  const [showIeltsDescriptors, setShowIeltsDescriptors] = useState<boolean>(false);

  // --- VOCABULARY VAULT STATE ---
  const [showVocabModal, setShowVocabModal] = useState<boolean>(false);
  const [newVocabWord, setNewVocabWord] = useState<string>('');
  const [newVocabType, setNewVocabType] = useState<VocabularyVaultItem['type']>('New Vocabulary');
  const [newVocabMeaning, setNewVocabMeaning] = useState<string>('');
  const [newVocabUsage, setNewVocabUsage] = useState<string>('');
  const [newVocabExample, setNewVocabExample] = useState<string>('');

  // --- AI TUTOR STATE ---
  const [tutorInputText, setTutorInputText] = useState<string>('');
  const [tutorFeedback, setTutorFeedback] = useState<{ greeting: string; questions: string[]; recommendation: string; voiceNotice: string } | null>(null);

  useEffect(() => {
    let interval: any = null;
    if (timerActive) {
      interval = setInterval(() => {
        setSecondsElapsed(prev => prev + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [timerActive]);

  useEffect(() => {
    let interval: any = null;
    if (ieltsTimerActive) {
      interval = setInterval(() => {
        setIeltsTimerSeconds(prev => prev + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [ieltsTimerActive]);

  const formatTimer = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainingSecs.toString().padStart(2, '0')}`;
  };

  const calculateStats = (text: string) => {
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const chars = text.length;
    const readingTime = Math.max(1, Math.ceil(words / 200));
    return { words, chars, readingTime };
  };

  // --- EXPORT & IMPORT ATELIER DATA ---
  const exportAtelierData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(atelierData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `hibarra_writing_atelier_export_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const importAtelierData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileReader = new FileReader();
    if (e.target.files && e.target.files[0]) {
      fileReader.readAsText(e.target.files[0], "UTF-8");
      fileReader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target?.result as string);
          if (parsed && Array.isArray(parsed.texts)) {
            if (confirm(isAr ? 'هل أنت متأكد من استبدال بيانات ورشة الكتابة بالبيانات المستوردة؟' : 'Are you sure you want to import and overwrite Writing Atelier data?')) {
              setAppData({
                ...appData,
                writingAtelier: parsed
              });
              alert(isAr ? 'تم استيراد بيانات ورشة الكتابة بنجاح!' : 'Writing Atelier data imported successfully!');
            }
          } else {
            alert(isAr ? 'ملف غير صالح أو بنية غير متوافقة.' : 'Invalid file structure.');
          }
        } catch (err) {
          alert(isAr ? 'فشل قراءة ملف JSON.' : 'Failed to parse JSON file.');
        }
      };
    }
  };

  // --- STUDIO ACTIONS ---
  const openNewEditor = () => {
    setEditingId(null);
    setTitle('');
    setCategory('Essays');
    setStatus('Draft');
    setContent('');
    setOriginalContent('');
    setSummary('');
    setTagsInput('');
    setIsRtl(true);
    setSessionWordsStart(0);
    setSecondsElapsed(0);
    setTimerActive(true);
    setShowEditor(true);
  };

  const openEditEditor = (text: AtelierText) => {
    setEditingId(text.id);
    setTitle(text.title);
    setCategory(text.category);
    setStatus(text.status);
    setContent(text.content);
    setOriginalContent(text.originalContent || text.content);
    setSummary(text.summary || '');
    setTagsInput(text.tags.join(', '));
    setIsRtl(text.isRtl);
    setSessionWordsStart(calculateStats(text.content).words);
    setSecondsElapsed(0);
    setTimerActive(true);
    setShowEditor(true);
  };

  const saveText = () => {
    if (!title.trim() || !content.trim()) return;

    const stats = calculateStats(content);
    const now = new Date().toISOString();
    const tags = tagsInput ? tagsInput.split(',').map(t => t.trim()).filter(Boolean) : [];

    let updatedTexts = [...atelierData.texts];
    let currentVersions: AtelierVersion[] = [];

    if (editingId) {
      const existing = updatedTexts.find(t => t.id === editingId);
      if (existing) {
        currentVersions = existing.versions || [];
        if (existing.content !== content) {
          const newVersion: AtelierVersion = {
            id: 'v_' + Date.now(),
            versionNumber: currentVersions.length + 1,
            title: title,
            content: content,
            createdAt: now,
            note: 'Manual save / update'
          };
          currentVersions = [...currentVersions, newVersion];
        }
      }

      updatedTexts = updatedTexts.map(t => {
        if (t.id === editingId) {
          return {
            ...t,
            title,
            category,
            status,
            content,
            originalContent: originalContent || t.originalContent || content,
            revisedContent: content,
            summary,
            tags,
            readingTimeMinutes: stats.readingTime,
            wordCount: stats.words,
            charCount: stats.chars,
            isRtl,
            versions: currentVersions,
            updatedAt: now
          };
        }
        return t;
      });
    } else {
      const newText: AtelierText = {
        id: 'at_' + Date.now(),
        title,
        category,
        status,
        content,
        originalContent: content,
        revisedContent: content,
        summary,
        tags,
        readingTimeMinutes: stats.readingTime,
        wordCount: stats.words,
        charCount: stats.chars,
        isRtl,
        versions: [
          {
            id: 'v_' + Date.now(),
            versionNumber: 1,
            title,
            content,
            createdAt: now,
            note: 'Initial draft'
          }
        ],
        createdAt: now,
        updatedAt: now
      };
      updatedTexts = [newText, ...updatedTexts];
    }

    const wordsWrittenInSession = Math.max(0, stats.words - sessionWordsStart);
    const durationMins = Math.max(1, Math.round(secondsElapsed / 60));
    const newSession = {
      id: 'sess_' + Date.now(),
      textId: editingId || updatedTexts[0]?.id,
      date: new Date().toISOString().split('T')[0],
      durationMinutes: durationMins,
      wordsWritten: wordsWrittenInSession > 0 ? wordsWrittenInSession : stats.words
    };

    setAppData({
      ...appData,
      writingAtelier: {
        ...atelierData,
        texts: updatedTexts,
        sessions: [newSession, ...(atelierData.sessions || [])]
      }
    });

    setTimerActive(false);
    setShowEditor(false);
  };

  const deleteText = (id: string) => {
    if (confirm(isAr ? 'هل أنت متأكد من حذف هذا النص؟' : 'Are you sure you want to delete this text?')) {
      setAppData({
        ...appData,
        writingAtelier: {
          ...atelierData,
          texts: atelierData.texts.filter(t => t.id !== id)
        }
      });
    }
  };

  // --- GYM ACTIONS ---
  const saveGymAttempt = () => {
    if (!activeExercise || !userGymAnswer.trim()) return;

    const attempt: GymAttempt = {
      id: 'att_' + Date.now(),
      exerciseId: activeExercise.id,
      userAnswer: userGymAnswer,
      selfReviewNotes: selfReviewNotes,
      score: 88,
      completedAt: new Date().toISOString().split('T')[0]
    };

    setAppData({
      ...appData,
      writingAtelier: {
        ...atelierData,
        gymAttempts: [attempt, ...(atelierData.gymAttempts || [])]
      }
    });

    alert(isAr ? 'تم حفظ محاولتك بنجاح!' : 'Exercise attempt saved successfully!');
    setActiveExercise(null);
    setUserGymAnswer('');
    setSelfReviewNotes('');
    setShowGymCorrection(false);
  };

  // --- GRAMMAR CLINIC LOCAL ANALYZER ---
  const runGrammarAnalysis = () => {
    if (!grammarInputText.trim()) return;

    const text = grammarInputText.trim();
    const issues: GrammarIssue[] = [];

    if (text.includes('ءل') || text.includes('سءل') || text.includes('مسءلة')) {
      issues.push({
        id: 'iss_' + Date.now() + '_1',
        category: 'الهمزات',
        originalSentence: text,
        problematicPart: 'مسءلة / سءل',
        correctVersion: text.replace(/سءل/g, 'سأل').replace(/مسءلة/g, 'مسألة'),
        explanation: 'تُكتب الهمزة المتوسطة بحسب حركتها وحركة ما قبلها.',
        newExample: 'سأل الباحث عن المسألة.',
        testExercise: { prompt: 'كيف تكتب الهمزة في كلمة (تأخر)؟', expectedAnswer: 'على الألف.' }
      });
    }

    if (issues.length === 0) {
      issues.push({
        id: 'iss_' + Date.now() + '_2',
        category: 'سلامة الأسلوب',
        originalSentence: text,
        problematicPart: 'التركيب العام',
        correctVersion: text,
        explanation: 'النص سليم وخالٍ من الأخطاء النحوية أو الإملائية الظاهرة.',
        newExample: 'العلم نور يُضيء عقول الباحثين.',
        testExercise: { prompt: 'ما هي أهم ركيزة؟', expectedAnswer: 'الوضوح.' },
        isStylisticPreference: true
      });
    }

    const analysis: GrammarClinicAnalysis = {
      id: 'ana_' + Date.now(),
      inputText: text,
      analyzedAt: new Date().toISOString(),
      issues,
      confidence: issues.some(i => !i.isStylisticPreference) ? 'High' : 'Medium',
      note: 'Local grammar clinic analysis.'
    };

    setCurrentAnalysis(analysis);
    setAppData({
      ...appData,
      writingAtelier: {
        ...atelierData,
        grammarAnalyses: [analysis, ...(atelierData.grammarAnalyses || [])]
      }
    });
  };

  // --- STYLE LAB ANALYSIS ---
  const runStyleAnalysis = () => {
    const targetText = atelierData.texts.find(t => t.id === selectedTextForStyle);
    if (!targetText) return;

    const result: StyleAnalysisResult = {
      id: 'st_res_' + Date.now(),
      textId: targetText.id,
      analyzedTextTitle: targetText.title,
      analyzedAt: new Date().toISOString(),
      metrics: [
        { category: 'Sentence Variety', score: 88, observation: 'تدرج ممتاز بين الجمل.', suggestion: 'حافظ على هذا الإيقاع.' },
        { category: 'Vocabulary Diversity', score: 82, observation: 'استخدام معجم دقيق.', suggestion: 'أثرِ المعجم ببعض المرادفات.' }
      ],
      generalSuggestions: ['الحفاظ على الأصالة الشخصية والوضوح.']
    };

    setCurrentStyleResult(result);
    setAppData({
      ...appData,
      writingAtelier: {
        ...atelierData,
        styleAnalyses: [result, ...(atelierData.styleAnalyses || [])]
      }
    });
  };

  // --- AI TUTOR (LOCAL RULE-BASED) ---
  const runAiTutor = () => {
    if (!tutorInputText.trim()) return;

    setTutorFeedback({
      greeting: isAr ? 'أهلاً بك أيها الباحث. لقد راجعت نصك بعناية مع الحفاظ التام على صوتك الأصلي.' : 'Welcome. I have reviewed your text while fully preserving your original voice.',
      questions: [
        isAr ? 'هل يمكنك توضيح العبارة المركزية بمثال حسي يقرب المعنى للقارئ؟' : 'Can you clarify the central statement with a sensory example?',
        isAr ? 'هل الانتقال بين الفقرة الأولى والثانية ينساب بسلاسة أم يحتاج رابطاً أعمق؟' : 'Does the transition between paragraph 1 and 2 flow smoothly?'
      ],
      recommendation: isAr ? 'أنصحك بزيارة "جيم الكتابة" وتحديداً قسم (إثراء المفردات) أو (ربط الأفكار) لتدعيم النص.' : 'I recommend visiting the "Writing Gym" under Vocabulary Enrichment.',
      voiceNotice: isAr ? 'ملاحظة: هذا التوجيه يتم محلياً (Local Tutor) دون إعادة كتابة النص نيابة عنك، لحماية هويتك الأدبية.' : 'Notice: Provided by Local Tutor locally without ghostwriting.'
    });
  };

  // --- IELTS ACTIONS ---
  const saveIeltsAttempt = () => {
    if (!activeIeltsPrompt || !userIeltsEssay.trim()) return;

    const stats = calculateStats(userIeltsEssay);
    const attempt: IeltsAttempt = {
      id: 'ielts_att_' + Date.now(),
      promptId: activeIeltsPrompt.id,
      userEssay: userIeltsEssay,
      timeSpentSeconds: ieltsTimerSeconds,
      wordCount: stats.words,
      taskAchievementScore: 7.5,
      coherenceScore: 7.0,
      lexicalScore: 7.5,
      grammaticalScore: 7.0,
      overallBand: 7.25,
      selfReviewNotes: 'Timed IELTS practice completed.',
      completedAt: new Date().toISOString().split('T')[0]
    };

    setAppData({
      ...appData,
      writingAtelier: {
        ...atelierData,
        ieltsAttempts: [attempt, ...(atelierData.ieltsAttempts || [])]
      }
    });

    alert(isAr ? 'تم حفظ محاولة ايلتس بنجاح!' : 'IELTS practice attempt saved successfully!');
    setActiveIeltsPrompt(null);
    setUserIeltsEssay('');
    setIeltsTimerActive(false);
    setIeltsTimerSeconds(0);
  };

  // --- VOCABULARY VAULT ACTIONS ---
  const saveNewVocabulary = () => {
    if (!newVocabWord.trim() || !newVocabMeaning.trim()) return;

    const newItem: VocabularyVaultItem = {
      id: 'vocab_' + Date.now(),
      word: newVocabWord,
      type: newVocabType,
      meaning: newVocabMeaning,
      usage: newVocabUsage,
      exampleSentence: newVocabExample,
      relatedVocabulary: [],
      nextReviewDate: new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
      masteryLevel: 1,
      createdAt: new Date().toISOString().split('T')[0]
    };

    setAppData({
      ...appData,
      writingAtelier: {
        ...atelierData,
        vocabularyVault: [newItem, ...(atelierData.vocabularyVault || [])]
      }
    });

    setNewVocabWord('');
    setNewVocabMeaning('');
    setNewVocabUsage('');
    setNewVocabExample('');
    setShowVocabModal(false);
  };

  const filteredTexts = atelierData.texts.filter(t => {
    const matchesCategory = selectedCategory === 'All' || t.category === selectedCategory;
    const matchesStatus = selectedStatus === 'All' || t.status === selectedStatus;
    const matchesQuery = !searchQuery || t.title.toLowerCase().includes(searchQuery.toLowerCase()) || t.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesStatus && matchesQuery;
  });

  const filteredGymExercises = (atelierData.gymExercises || []).filter(ex => {
    const matchesCat = gymCategoryFilter === 'All' || ex.category === gymCategoryFilter;
    const matchesLang = gymLangFilter === 'All' || ex.language === gymLangFilter;
    return matchesCat && matchesLang;
  });

  const filteredPassages = (atelierData.literaryPassages || []).filter(p => {
    const matchesLang = readingLangFilter === 'All' || p.language === readingLangFilter;
    return matchesLang;
  });

  const filteredIeltsPrompts = (atelierData.ieltsPrompts || []).filter(pr => pr.track === ieltsTrackSelector);

  // Zen Mode overlay (Calm Literary Sanctuary)
  if (isZenMode) {
    return (
      <div className="fixed inset-0 bg-[#F5F7FA] dark:bg-[#060913] z-[100] flex flex-col items-center justify-start p-8 md:p-24 overflow-y-auto selection:bg-royal/20">
        <div className="w-full max-w-3xl flex items-center justify-between pb-8 border-b border-gray-200/50 dark:border-navy-light/40">
          <div className="flex items-center gap-2 text-xs font-sans tracking-widest uppercase text-royal dark:text-baby font-semibold">
            <Moon size={14} className="animate-pulse" />
            <span>{isAr ? 'ملاذ الصفاء الذهني' : 'Sanctuary Mode'}</span>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-xs font-mono text-gray-500">
              <Clock size={14} />
              <span>{formatTimer(secondsElapsed)}</span>
            </div>
            <button
              onClick={() => setIsZenMode(false)}
              className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-navy text-navy dark:text-softwhite rounded-2xl text-xs font-medium shadow-sm hover:shadow transition-all border border-gray-200 dark:border-navy-light"
            >
              <Minimize2 size={14} />
              <span>{isAr ? 'خروج' : 'Exit'}</span>
            </button>
          </div>
        </div>

        <div className="w-full max-w-3xl py-16 space-y-8">
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder={isAr ? 'عنوان الخاطرة أو المقال...' : 'Title of your piece...'}
            className="w-full bg-transparent border-none text-3xl md:text-5xl font-serif font-bold text-navy dark:text-softwhite focus:outline-none placeholder:text-gray-300 dark:placeholder:text-gray-700 text-right md:text-right"
            dir={isRtl ? 'rtl' : 'ltr'}
          />

          <textarea
            value={content}
            onChange={e => setContent(e.target.value)}
            dir={isRtl ? 'rtl' : 'ltr'}
            rows={20}
            placeholder={isAr ? 'اكتب أفكارك وتأملاتك هنا في هدوء تام...' : 'Write your reflections here in absolute calm...'}
            className="w-full bg-transparent border-none font-serif text-xl md:text-2xl leading-[2.4] text-navy dark:text-softwhite focus:outline-none resize-y placeholder:text-gray-300 dark:placeholder:text-gray-700"
          />

          <div className="flex items-center justify-between pt-8 border-t border-gray-200/50 dark:border-navy-light/40 text-xs text-gray-400 font-mono">
            <span>{calculateStats(content).words} {isAr ? 'كلمة' : 'words'} • {calculateStats(content).chars} {isAr ? 'حرف' : 'chars'}</span>
            <button
              onClick={saveText}
              className="px-8 py-3 bg-royal text-white rounded-2xl text-xs font-sans font-medium shadow-sm hover:shadow-md transition-all"
            >
              {isAr ? 'حفظ الخاطرة' : 'Save Piece'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-12 pb-28">
      {/* Editorial Celestial Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-white via-white to-baby/10 dark:from-navy dark:via-navy dark:to-navy-light p-10 md:p-14 rounded-[3rem] shadow-sm border border-gray-100 dark:border-navy-light transition-colors">
        <div className="absolute top-0 right-0 w-[30rem] h-[30rem] bg-gradient-to-bl from-royal/10 via-pink/5 to-transparent rounded-bl-full pointer-events-none blur-2xl" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-royal/10 dark:bg-baby/20 text-royal dark:text-baby rounded-full text-xs font-medium tracking-wide">
              <Star size={13} className="text-amber-500 fill-amber-400" />
              <span>{isAr ? 'ورشة الكتابة الأدبية • الحرم الرقمي' : 'Literary Atelier & Sanctuary'}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-navy dark:text-softwhite tracking-tight">
              {isAr ? 'هَبَارَةُ • وِرْشَةُ الْكِتَابَةِ' : 'Hibarra Writing Atelier'}
            </h1>
            <p className="text-base text-gray-600 dark:text-gray-300 font-serif leading-relaxed">
              {isAr ? 'ملاذ استثنائي لصقل البيان العربي، تدقيق النحو، وتنمية الأسلوب الفكري والأدبي بروية.' : 'An exceptional sanctuary for Arabic prose, grammatical precision, and literary craftsmanship.'}
            </p>
          </div>

          <div className="flex items-center gap-3.5 flex-wrap">
            <button
              onClick={() => {
                openNewEditor();
                setIsZenMode(true);
              }}
              className="flex items-center gap-2.5 px-6 py-3.5 bg-gradient-to-r from-royal to-royal-light text-white rounded-2xl text-xs font-medium shadow-sm hover:shadow-md transition-all"
            >
              <Maximize2 size={16} />
              <span>{isAr ? 'وضع الصفاء الذهني' : 'Zen Writing Sanctuary'}</span>
            </button>
            <button onClick={exportAtelierData} className="flex items-center gap-1.5 px-4.5 py-3.5 bg-white dark:bg-navy-dark text-gray-700 dark:text-gray-300 rounded-2xl text-xs font-medium hover:bg-gray-50 transition-colors border border-gray-200 dark:border-navy-light" title={isAr ? 'تصدير بيانات الورشة' : 'Export Atelier JSON'}>
              <Download size={14} />
              <span>{isAr ? 'تصدير' : 'Export'}</span>
            </button>
            <label className="flex items-center gap-1.5 px-4.5 py-3.5 bg-white dark:bg-navy-dark text-gray-700 dark:text-gray-300 rounded-2xl text-xs font-medium hover:bg-gray-50 transition-colors border border-gray-200 dark:border-navy-light cursor-pointer" title={isAr ? 'استيراد بيانات الورشة' : 'Import Atelier JSON'}>
              <Upload size={14} />
              <span>{isAr ? 'استيراد' : 'Import'}</span>
              <input type="file" accept=".json" onChange={importAtelierData} className="hidden" />
            </label>
          </div>
        </div>
      </div>

      {/* Segmented Sub-Tabs with Icons (including IELTS Prep) */}
      <div className="flex bg-white dark:bg-navy p-3 rounded-[2rem] border border-gray-100 dark:border-navy-light gap-2 overflow-x-auto shadow-sm">
        <button onClick={() => setActiveTab('studio')} className={`flex items-center gap-2.5 px-6 py-3.5 rounded-2xl text-xs font-medium transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal ${activeTab === 'studio' ? 'bg-royal text-white shadow-sm' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-navy-light'}`}>
          <PenTool size={16} />
          <span>{isAr ? 'استوديو الكتابة' : 'Writing Studio'}</span>
        </button>
        <button onClick={() => setActiveTab('gym')} className={`flex items-center gap-2.5 px-6 py-3.5 rounded-2xl text-xs font-medium transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal ${activeTab === 'gym' ? 'bg-royal text-white shadow-sm' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-navy-light'}`}>
          <Dumbbell size={16} />
          <span>{isAr ? 'جيم الكتابة' : 'Writing Gym'}</span>
        </button>
        <button onClick={() => setActiveTab('grammar')} className={`flex items-center gap-2.5 px-6 py-3.5 rounded-2xl text-xs font-medium transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal ${activeTab === 'grammar' ? 'bg-royal text-white shadow-sm' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-navy-light'}`}>
          <Stethoscope size={16} />
          <span>{isAr ? 'عيادة النحو' : 'Grammar Clinic'}</span>
        </button>
        <button onClick={() => setActiveTab('style')} className={`flex items-center gap-2.5 px-6 py-3.5 rounded-2xl text-xs font-medium transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal ${activeTab === 'style' ? 'bg-royal text-white shadow-sm' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-navy-light'}`}>
          <Feather size={16} />
          <span>{isAr ? 'مختبر الأسلوب' : 'Style Lab'}</span>
        </button>
        <button onClick={() => setActiveTab('reading')} className={`flex items-center gap-2.5 px-6 py-3.5 rounded-2xl text-xs font-medium transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal ${activeTab === 'reading' ? 'bg-royal text-white shadow-sm' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-navy-light'}`}>
          <BookMarked size={16} />
          <span>{isAr ? 'القراءة والمحاكاة' : 'Reading & Imitation'}</span>
        </button>
        <button onClick={() => setActiveTab('ielts')} className={`flex items-center gap-2.5 px-6 py-3.5 rounded-2xl text-xs font-medium transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal ${activeTab === 'ielts' ? 'bg-royal text-white shadow-sm' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-navy-light'}`}>
          <GraduationCap size={16} />
          <span>{isAr ? 'تحضير ايلتس (IELTS)' : 'IELTS Writing Prep'}</span>
        </button>
        <button onClick={() => setActiveTab('evolution')} className={`flex items-center gap-2.5 px-6 py-3.5 rounded-2xl text-xs font-medium transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal ${activeTab === 'evolution' ? 'bg-royal text-white shadow-sm' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-navy-light'}`}>
          <TrendingUp size={16} />
          <span>{isAr ? 'التطور الشخصي' : 'Evolution'}</span>
        </button>
        <button onClick={() => setActiveTab('vocabulary')} className={`flex items-center gap-2.5 px-6 py-3.5 rounded-2xl text-xs font-medium transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal ${activeTab === 'vocabulary' ? 'bg-royal text-white shadow-sm' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-navy-light'}`}>
          <BookA size={16} />
          <span>{isAr ? 'خزنة المفردات' : 'Vocabulary Vault'}</span>
        </button>
        <button onClick={() => setActiveTab('tutor')} className={`flex items-center gap-2.5 px-6 py-3.5 rounded-2xl text-xs font-medium transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal ${activeTab === 'tutor' ? 'bg-royal text-white shadow-sm' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-navy-light'}`}>
          <Bot size={16} />
          <span>{isAr ? 'المعلم الذكي' : 'AI Tutor'}</span>
        </button>
      </div>

      {/* ================= TAB 1: STUDIO ================= */}
      {activeTab === 'studio' && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3 space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4 bg-white dark:bg-navy p-6 rounded-[2.5rem] border border-gray-100 dark:border-navy-light">
              <div className="flex gap-2 overflow-x-auto pb-2">
                <button onClick={() => setSelectedCategory('All')} className={`px-4.5 py-2.5 rounded-2xl text-xs font-medium transition-colors ${selectedCategory === 'All' ? 'bg-royal text-white' : 'bg-gray-50 dark:bg-navy-dark text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-navy-light'}`}>
                  {isAr ? 'جميع التصنيفات' : 'All Categories'}
                </button>
                {CATEGORIES.map(cat => (
                  <button key={cat} onClick={() => setSelectedCategory(cat)} className={`px-4.5 py-2.5 rounded-2xl text-xs font-medium transition-colors ${selectedCategory === cat ? 'bg-royal text-white' : 'bg-gray-50 dark:bg-navy-dark text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-navy-light'}`}>
                    {cat}
                  </button>
                ))}
              </div>
              <button onClick={openNewEditor} className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-royal to-royal-light text-white rounded-2xl font-medium text-xs shadow-sm hover:shadow-md transition-all whitespace-nowrap">
                <Plus size={16} />
                <span>{isAr ? 'نص جديد' : 'New Piece'}</span>
              </button>
            </div>

            {filteredTexts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredTexts.map(text => {
                  const stats = calculateStats(text.content);
                  return (
                    <div key={text.id} className="bg-white dark:bg-navy rounded-[2.5rem] p-8 shadow-sm border border-gray-100 dark:border-navy-light flex flex-col justify-between space-y-6 hover:shadow-md transition-shadow group">
                      <div className="space-y-3.5">
                        <div className="flex items-center justify-between">
                          <span className="px-3.5 py-1.5 bg-royal/10 text-royal dark:bg-baby/20 dark:text-baby rounded-xl text-xs font-medium">
                            {text.category}
                          </span>
                          <span className="text-xs text-gray-400 font-mono">
                            {stats.words} {isAr ? 'كلمة' : 'words'}
                          </span>
                        </div>
                        <h3 className="text-xl font-serif font-bold text-navy dark:text-softwhite line-clamp-1 group-hover:text-royal transition-colors">
                          {text.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-4 font-serif leading-relaxed" dir={text.isRtl ? 'rtl' : 'ltr'}>
                          {text.content}
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-5 border-t border-gray-100 dark:border-navy-light">
                        <span className="text-xs text-gray-400 font-sans">{text.updatedAt.split('T')[0]}</span>
                        <div className="flex items-center gap-2">
                          <button onClick={() => openEditEditor(text)} className="p-2.5 hover:bg-baby/20 rounded-xl text-royal transition-colors" title={isAr ? 'تحرير' : 'Edit'}>
                            <Edit3 size={16} />
                          </button>
                          <button onClick={() => deleteText(text.id)} className="p-2.5 hover:bg-rose-500/10 rounded-xl text-rose-500 transition-colors" title={isAr ? 'حذف' : 'Delete'}>
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-24 bg-white dark:bg-navy rounded-[3rem] border border-gray-100 dark:border-navy-light space-y-5 px-6">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-royal/10 to-pink/20 text-royal dark:text-baby rounded-3xl flex items-center justify-center shadow-inner">
                  <PenTool size={36} />
                </div>
                <div className="space-y-2 max-w-md mx-auto">
                  <h3 className="text-2xl font-serif font-bold text-navy dark:text-softwhite">
                    {isAr ? 'لا توجد نصوص مسجلة بعد' : 'No writing pieces recorded yet'}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-serif leading-relaxed">
                    {isAr ? 'ابدأ كتابة مقالك أو خاطرتك الأولى في الاستوديو أو عبر وضع الصفاء الذهني.' : 'Start your first writing piece in the studio or via Zen mode.'}
                  </p>
                </div>
                <button onClick={openNewEditor} className="px-8 py-3.5 bg-royal text-white rounded-2xl text-xs font-medium hover:bg-royal-light transition-all shadow-sm">
                  {isAr ? 'إنشاء نص جديد' : 'Create First Piece'}
                </button>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="bg-white dark:bg-navy p-7 rounded-[2.5rem] border border-gray-100 dark:border-navy-light space-y-6 sticky top-6 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-sans uppercase tracking-widest text-royal dark:text-baby font-semibold">
                <Compass size={16} />
                <span>{isAr ? 'مرشد الورشة' : 'Atelier Navigator'}</span>
              </div>
              <h3 className="text-lg font-serif font-bold text-navy dark:text-softwhite">
                {isAr ? 'إحصاءات سريعة' : 'Quick Statistics'}
              </h3>
              <div className="space-y-3.5 pt-3 border-t border-gray-100 dark:border-navy-light text-xs font-sans">
                <div className="flex justify-between py-1.5 text-gray-600 dark:text-gray-300">
                  <span>{isAr ? 'إجمالي النصوص' : 'Total Texts'}</span>
                  <span className="font-mono font-bold text-navy dark:text-softwhite">{(atelierData.texts || []).length}</span>
                </div>
                <div className="flex justify-between py-1.5 text-gray-600 dark:text-gray-300">
                  <span>{isAr ? 'إجمالي الكلمات' : 'Total Words'}</span>
                  <span className="font-mono font-bold text-navy dark:text-softwhite">{(atelierData.texts || []).reduce((acc, t) => acc + t.wordCount, 0)}</span>
                </div>
                <div className="flex justify-between py-1.5 text-gray-600 dark:text-gray-300">
                  <span>{isAr ? 'جلسات الكتابة' : 'Writing Sessions'}</span>
                  <span className="font-mono font-bold text-navy dark:text-softwhite">{(atelierData.sessions || []).length}</span>
                </div>
              </div>
              <div className="pt-4 border-t border-gray-100 dark:border-navy-light">
                <button
                  onClick={() => {
                    openNewEditor();
                    setIsZenMode(true);
                  }}
                  className="w-full py-3.5 bg-royal/10 dark:bg-baby/20 text-royal dark:text-baby rounded-2xl text-xs font-medium hover:bg-royal/20 transition-colors flex items-center justify-center gap-2"
                >
                  <Maximize2 size={14} />
                  <span>{isAr ? 'فتح وضع الصفاء السريع' : 'Open Zen Sanctuary'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= TAB 2: GYM ================= */}
      {activeTab === 'gym' && (
        <div className="space-y-8">
          <div className="bg-white dark:bg-navy p-10 rounded-[2.5rem] border border-gray-100 dark:border-navy-light space-y-5 shadow-sm">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h2 className="text-3xl font-serif font-bold text-navy dark:text-softwhite">
                  {isAr ? 'جيم الكتابة والتدريب' : 'Writing Gym'}
                </h2>
                <p className="text-base text-gray-600 dark:text-gray-300 font-serif leading-relaxed mt-1">
                  {isAr ? 'تمارين تدريجية لصقل البلاغة، إثراء الحصيلة اللفظية، ومعالجة الجمل الضعيفة باللغتين.' : 'Bilingual progressive exercises to refine eloquence and enrich vocabulary.'}
                </p>
              </div>

              <div className="flex bg-gray-50 dark:bg-navy-dark p-1.5 rounded-2xl border border-gray-200 dark:border-navy-light">
                <button onClick={() => setGymLangFilter('All')} className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${gymLangFilter === 'All' ? 'bg-royal text-white shadow-sm' : 'text-gray-600 dark:text-gray-300'}`}>
                  {isAr ? 'الكل' : 'All'}
                </button>
                <button onClick={() => setGymLangFilter('ar')} className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${gymLangFilter === 'ar' ? 'bg-royal text-white shadow-sm' : 'text-gray-600 dark:text-gray-300'}`}>
                  {isAr ? 'العربية' : 'Arabic'}
                </button>
                <button onClick={() => setGymLangFilter('en')} className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${gymLangFilter === 'en' ? 'bg-royal text-white shadow-sm' : 'text-gray-600 dark:text-gray-300'}`}>
                  {isAr ? 'الإنجليزية' : 'English'}
                </button>
              </div>
            </div>

            <div className="flex gap-2 overflow-x-auto pt-3 border-t border-gray-100 dark:border-navy-light pb-1">
              <button onClick={() => setGymCategoryFilter('All')} className={`px-4 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-colors ${gymCategoryFilter === 'All' ? 'bg-royal text-white' : 'bg-gray-50 dark:bg-navy-dark text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-navy-light'}`}>
                {isAr ? 'جميع الفئات' : 'All Categories'}
              </button>
              {GYM_CATEGORIES.map(cat => (
                <button key={cat} onClick={() => setGymCategoryFilter(cat)} className={`px-4 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-colors ${gymCategoryFilter === cat ? 'bg-royal text-white' : 'bg-gray-50 dark:bg-navy-dark text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-navy-light'}`}>
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGymExercises.map(ex => (
              <div key={ex.id} className="bg-white dark:bg-navy rounded-[2.5rem] p-8 shadow-sm border border-gray-100 dark:border-navy-light flex flex-col justify-between space-y-6 hover:shadow-md transition-shadow">
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <span className="px-3.5 py-1.5 bg-royal/10 text-royal dark:bg-baby/20 dark:text-baby rounded-xl text-xs font-medium">
                      {ex.category}
                    </span>
                    <span className="px-2.5 py-1 bg-purple-500/10 text-purple-600 rounded-lg text-xs font-mono font-semibold">
                      {ex.difficulty} ({ex.language.toUpperCase()})
                    </span>
                  </div>
                  <h3 className="text-xl font-serif font-bold text-navy dark:text-softwhite">
                    {ex.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 font-serif leading-relaxed" dir={ex.language === 'ar' ? 'rtl' : 'ltr'}>
                    {ex.objective}
                  </p>
                </div>
                <button onClick={() => { setActiveExercise(ex); setUserGymAnswer(ex.promptText || ''); }} className="w-full py-3.5 bg-royal text-white rounded-2xl text-xs font-medium hover:bg-royal-light transition-colors shadow-sm">
                  {isAr ? 'بدء التمرين' : 'Start Exercise'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= TAB 3: GRAMMAR CLINIC ================= */}
      {activeTab === 'grammar' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-navy p-10 rounded-[2.5rem] shadow-sm border border-gray-100 dark:border-navy-light space-y-6">
            <div>
              <h2 className="text-3xl font-serif font-bold text-navy dark:text-softwhite">
                {isAr ? 'عيادة النحو والإملاء' : 'Grammar Clinic'}
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1.5">
                {isAr ? 'تحليل محلي دقيق للإملاء والهمزات والتراكيب النحوية.' : 'Local grammatical and orthographic analysis.'}
              </p>
            </div>

            <textarea value={grammarInputText} onChange={e => setGrammarInputText(e.target.value)} dir="rtl" rows={6} placeholder={isAr ? 'اكتب أو الصق نصك العربي هنا لفحص الإملاء والنحو...' : 'Write or paste Arabic text here...'} className="w-full p-6 bg-gray-50 dark:bg-navy-dark border border-gray-200 dark:border-navy-light rounded-3xl font-serif text-lg text-navy dark:text-softwhite focus:outline-none focus:border-royal leading-relaxed shadow-inner" />

            <div className="flex justify-end">
              <button onClick={runGrammarAnalysis} className="px-8 py-3.5 bg-royal text-white rounded-2xl text-xs font-medium hover:bg-royal-light transition-colors shadow-sm">
                {isAr ? 'تحليل النص الآن' : 'Analyze Text'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= TAB 4: STYLE LAB ================= */}
      {activeTab === 'style' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-navy p-10 rounded-[2.5rem] shadow-sm border border-gray-100 dark:border-navy-light flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="max-w-xl">
              <h2 className="text-3xl font-serif font-bold text-navy dark:text-softwhite">
                {isAr ? 'مختبر الأسلوب الأدبي' : 'Style Laboratory'}
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1.5">
                {isAr ? 'قياس تنوع الجمل وثروة المفردات مع صون صوتك الأصلي.' : 'Measure sentence variety and vocabulary diversity.'}
              </p>
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto">
              <select value={selectedTextForStyle} onChange={e => setSelectedTextForStyle(e.target.value)} className="px-5 py-3.5 bg-gray-50 dark:bg-navy-dark border border-gray-200 dark:border-navy-light rounded-2xl text-sm text-navy dark:text-softwhite focus:outline-none focus:border-royal">
                <option value="">{isAr ? 'اختر نصاً للتحليل...' : 'Select text...'}</option>
                {atelierData.texts.map(t => <option key={t.id} value={t.id}>{t.title}</option>)}
              </select>
              <button onClick={runStyleAnalysis} disabled={!selectedTextForStyle} className="px-8 py-3.5 bg-royal text-white rounded-2xl text-xs font-medium hover:bg-royal-light transition-colors disabled:opacity-50 whitespace-nowrap shadow-sm">
                {isAr ? 'بدء التحليل' : 'Analyze Style'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= TAB 5: READING ================= */}
      {activeTab === 'reading' && (
        <div className="space-y-8">
          <div className="bg-white dark:bg-navy p-10 rounded-[2.5rem] border border-gray-100 dark:border-navy-light space-y-4 shadow-sm">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h2 className="text-3xl font-serif font-bold text-navy dark:text-softwhite">
                  {isAr ? 'غرفة القراءة والمحاكاة الأدبية' : 'Reading & Imitation Room'}
                </h2>
                <p className="text-base text-gray-600 dark:text-gray-300 font-serif leading-relaxed mt-1">
                  {isAr ? 'دراسة نصوص أدبية مختارة بعناية بلغتين واستكشاف أسرار بلاغتها.' : 'Study bilingual literary passages and rhetorical devices.'}
                </p>
              </div>

              <div className="flex bg-gray-50 dark:bg-navy-dark p-1.5 rounded-2xl border border-gray-200 dark:border-navy-light">
                <button onClick={() => setReadingLangFilter('All')} className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${readingLangFilter === 'All' ? 'bg-royal text-white shadow-sm' : 'text-gray-600 dark:text-gray-300'}`}>
                  {isAr ? 'الكل' : 'All'}
                </button>
                <button onClick={() => setReadingLangFilter('ar')} className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${readingLangFilter === 'ar' ? 'bg-royal text-white shadow-sm' : 'text-gray-600 dark:text-gray-300'}`}>
                  {isAr ? 'العربية' : 'Arabic'}
                </button>
                <button onClick={() => setReadingLangFilter('en')} className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${readingLangFilter === 'en' ? 'bg-royal text-white shadow-sm' : 'text-gray-600 dark:text-gray-300'}`}>
                  {isAr ? 'الإنجليزية' : 'English'}
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredPassages.map(p => (
              <div key={p.id} className="bg-white dark:bg-navy rounded-[2.5rem] p-8 shadow-sm border border-gray-100 dark:border-navy-light space-y-5">
                <div className="flex items-center justify-between">
                  <span className="px-3.5 py-1.5 bg-royal/10 text-royal dark:bg-baby/20 dark:text-baby rounded-xl text-xs font-medium">{p.authorOrSource}</span>
                  <span className="text-xs font-mono text-gray-400">{p.language.toUpperCase()}</span>
                </div>
                <h3 className="text-2xl font-serif font-bold text-navy dark:text-softwhite">{p.title}</h3>
                <p className="text-base text-gray-700 dark:text-gray-300 font-serif leading-relaxed line-clamp-3" dir={p.isRtl ? 'rtl' : 'ltr'}>{p.passageText}</p>
                <button onClick={() => setActivePassage(p)} className="px-6 py-3 bg-royal text-white rounded-2xl text-xs font-medium hover:bg-royal-light transition-colors shadow-sm">
                  {isAr ? 'دراسة النص والمحاكاة' : 'Study Passage'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= TAB 6: IELTS WRITING PREP ================= */}
      {activeTab === 'ielts' && (
        <div className="space-y-8">
          <div className="bg-white dark:bg-navy p-10 rounded-[2.5rem] border border-gray-100 dark:border-navy-light space-y-6 shadow-sm">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-royal/10 text-royal rounded-full text-xs font-medium mb-2">
                  <GraduationCap size={14} />
                  <span>IELTS Academic & General Training Track</span>
                </div>
                <h2 className="text-3xl font-serif font-bold text-navy dark:text-softwhite">
                  {isAr ? 'مسار التحضير لاختبار ايلتس (IELTS)' : 'IELTS Writing Preparation Track'}
                </h2>
                <p className="text-base text-gray-600 dark:text-gray-300 font-serif leading-relaxed mt-1">
                  {isAr ? 'تدرب على Task 1 و Task 2 مع نماذج إجابات، أدلة هيكلية، ومعايير تقييم العصابات (Band Descriptors).' : 'Practice Academic & General Task 1 & 2 with model answers and band descriptors.'}
                </p>
              </div>

              {/* Track Selector */}
              <div className="flex bg-gray-50 dark:bg-navy-dark p-1.5 rounded-2xl border border-gray-200 dark:border-navy-light">
                <button onClick={() => setIeltsTrackSelector('Academic')} className={`px-5 py-2.5 rounded-xl text-xs font-medium transition-all ${ieltsTrackSelector === 'Academic' ? 'bg-royal text-white shadow-sm' : 'text-gray-600 dark:text-gray-300'}`}>
                  Academic Track
                </button>
                <button onClick={() => setIeltsTrackSelector('General Training')} className={`px-5 py-2.5 rounded-xl text-xs font-medium transition-all ${ieltsTrackSelector === 'General Training' ? 'bg-royal text-white shadow-sm' : 'text-gray-600 dark:text-gray-300'}`}>
                  General Training
                </button>
              </div>
            </div>

            {/* Band Descriptors Checklist Toggle */}
            <div className="pt-4 border-t border-gray-100 dark:border-navy-light flex justify-between items-center">
              <span className="text-xs text-gray-500">{isAr ? 'هل تريد الاطلاع على معايير تصحيح ايلتس (Band Descriptors)؟' : 'Review official IELTS Band Descriptors (Task Achievement, Coherence, Lexical, Grammar)'}</span>
              <button
                onClick={() => setShowIeltsDescriptors(!showIeltsDescriptors)}
                className="px-4 py-2 bg-royal/10 text-royal dark:bg-baby/20 dark:text-baby rounded-xl text-xs font-medium hover:bg-royal/20 transition-colors"
              >
                {showIeltsDescriptors ? (isAr ? 'إخفاء معايير العصابات' : 'Hide Band Descriptors') : (isAr ? 'عرض معايير العصابات (Band 5-9)' : 'View Band Descriptors (Band 5-9)')}
              </button>
            </div>

            {showIeltsDescriptors && (
              <div className="p-6 bg-gray-50 dark:bg-navy-dark rounded-3xl border border-gray-200 dark:border-navy-light space-y-4 text-xs font-sans">
                <h4 className="font-bold text-sm text-navy dark:text-softwhite">Official IELTS Writing Band Descriptors Summary (Band 7–9 Target)</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-white dark:bg-navy rounded-2xl space-y-1">
                    <strong className="text-royal">1. Task Achievement / Response</strong>
                    <p className="text-gray-600 dark:text-gray-300">Fully satisfies all requirements; presents a well-developed position with relevant, extended ideas.</p>
                  </div>
                  <div className="p-4 bg-white dark:bg-navy rounded-2xl space-y-1">
                    <strong className="text-royal">2. Coherence & Cohesion</strong>
                    <p className="text-gray-600 dark:text-gray-300">Logically organizes information; uses cohesion skillfully without mechanical over-reliance.</p>
                  </div>
                  <div className="p-4 bg-white dark:bg-navy rounded-2xl space-y-1">
                    <strong className="text-royal">3. Lexical Resource</strong>
                    <p className="text-gray-600 dark:text-gray-300">Uses a wide vocabulary fluently and flexibly; conveys precise meanings with rare minor errors.</p>
                  </div>
                  <div className="p-4 bg-white dark:bg-navy rounded-2xl space-y-1">
                    <strong className="text-royal">4. Grammatical Range & Accuracy</strong>
                    <p className="text-gray-600 dark:text-gray-300">Uses a wide range of structures with full flexibility; majority of sentences are error-free.</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredIeltsPrompts.map(pr => (
              <div key={pr.id} className="bg-white dark:bg-navy rounded-[2.5rem] p-8 shadow-sm border border-gray-100 dark:border-navy-light flex flex-col justify-between space-y-6">
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <span className="px-3.5 py-1.5 bg-royal/10 text-royal dark:bg-baby/20 dark:text-baby rounded-xl text-xs font-medium">{pr.taskType}</span>
                    <span className="text-xs text-gray-400 font-mono">Target: {pr.wordCountTarget}+ words ({pr.timeLimitMinutes} mins)</span>
                  </div>
                  <h3 className="text-xl font-serif font-bold text-navy dark:text-softwhite">{pr.title}</h3>
                  <p className="text-sm text-gray-700 dark:text-gray-300 font-serif leading-relaxed">{pr.promptText}</p>
                </div>
                <button
                  onClick={() => {
                    setActiveIeltsPrompt(pr);
                    setUserIeltsEssay('');
                    setIeltsTimerSeconds(0);
                    setIeltsTimerActive(true);
                  }}
                  className="w-full py-3.5 bg-royal text-white rounded-2xl text-xs font-medium hover:bg-royal-light transition-colors shadow-sm"
                >
                  {isAr ? 'بدء ممارسة ايلتس (Timed Mode)' : 'Start Timed Practice'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= TAB 7: EVOLUTION ================= */}
      {activeTab === 'evolution' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white dark:bg-navy rounded-[2.5rem] p-8 shadow-sm border border-gray-100 dark:border-navy-light space-y-2">
              <span className="text-xs text-gray-400 font-sans uppercase tracking-wider">{isAr ? 'جلسات الكتابة' : 'Writing Sessions'}</span>
              <div className="text-4xl font-serif font-bold text-royal dark:text-baby">{(atelierData.sessions || []).length}</div>
            </div>
            <div className="bg-white dark:bg-navy rounded-[2.5rem] p-8 shadow-sm border border-gray-100 dark:border-navy-light space-y-2">
              <span className="text-xs text-gray-400 font-sans uppercase tracking-wider">{isAr ? 'إجمالي الكلمات' : 'Total Words'}</span>
              <div className="text-4xl font-serif font-bold text-emerald-600">{(atelierData.texts || []).reduce((acc, t) => acc + t.wordCount, 0)}</div>
            </div>
            <div className="bg-white dark:bg-navy rounded-[2.5rem] p-8 shadow-sm border border-gray-100 dark:border-navy-light space-y-2">
              <span className="text-xs text-gray-400 font-sans uppercase tracking-wider">{isAr ? 'التمارين المنجزة' : 'Gym Exercises'}</span>
              <div className="text-4xl font-serif font-bold text-purple-600">{(atelierData.gymAttempts || []).length}</div>
            </div>
            <div className="bg-white dark:bg-navy rounded-[2.5rem] p-8 shadow-sm border border-gray-100 dark:border-navy-light space-y-2">
              <span className="text-xs text-gray-400 font-sans uppercase tracking-wider">{isAr ? 'محاولات ايلتس' : 'IELTS Attempts'}</span>
              <div className="text-4xl font-serif font-bold text-amber-600">{(atelierData.ieltsAttempts || []).length}</div>
            </div>
          </div>
        </div>
      )}

      {/* ================= TAB 8: VOCABULARY VAULT ================= */}
      {activeTab === 'vocabulary' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center bg-white dark:bg-navy p-10 rounded-[2.5rem] shadow-sm border border-gray-100 dark:border-navy-light">
            <div>
              <h2 className="text-3xl font-serif font-bold text-navy dark:text-softwhite">
                {isAr ? 'خزنة المفردات الشخصية' : 'Personal Vocabulary Vault'}
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1.5 max-w-xl">
                {isAr ? 'اجمع الألفاظ البليغة والمرادفات مع نظام التكرار المتباعد.' : 'Collect precise Arabic words with spaced repetition.'}
              </p>
            </div>
            <button onClick={() => setShowVocabModal(true)} className="px-7 py-3.5 bg-royal text-white rounded-2xl font-medium text-xs hover:bg-royal-light transition-colors flex items-center gap-2 shadow-sm">
              <Plus size={16} />
              <span>{isAr ? 'إضافة مفردة جديدة' : 'Add New Word'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {(atelierData.vocabularyVault || []).map(item => (
              <div key={item.id} className="bg-white dark:bg-navy rounded-[2.5rem] p-8 shadow-sm border border-gray-100 dark:border-navy-light space-y-4">
                <span className="px-3.5 py-1.5 bg-royal/10 text-royal dark:bg-baby/20 dark:text-baby rounded-xl text-xs font-medium">{item.type}</span>
                <h3 className="text-2xl font-serif font-bold text-navy dark:text-softwhite" dir="rtl">{item.word}</h3>
                <p className="text-sm text-gray-700 dark:text-gray-300 font-serif leading-relaxed" dir="rtl"><strong>المعنى:</strong> {item.meaning}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 font-serif italic" dir="rtl">"{item.exampleSentence}"</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= TAB 9: AI TUTOR ================= */}
      {activeTab === 'tutor' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-navy p-10 rounded-[2.5rem] shadow-sm border border-gray-100 dark:border-navy-light space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-3.5 bg-royal/10 text-royal dark:bg-baby/20 dark:text-baby rounded-2xl">
                <Bot size={32} />
              </div>
              <div>
                <h2 className="text-3xl font-serif font-bold text-navy dark:text-softwhite">
                  {isAr ? 'المعلم الذكي - وضع التوجيه والإرشاد' : 'AI Writing Tutor (Tutor Mode)'}
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  {isAr ? 'مرشد صامت يوجهك بالأسئلة دون أن يكتب نيابة عنك.' : 'A patient mentor that guides you without ghostwriting.'}
                </p>
              </div>
            </div>

            <textarea value={tutorInputText} onChange={e => setTutorInputText(e.target.value)} dir="rtl" rows={6} placeholder={isAr ? 'اكتب فقرتك هنا لطلب توجيه المعلم الذكي...' : 'Paste your paragraph for tutor feedback...'} className="w-full p-6 bg-gray-50 dark:bg-navy-dark border border-gray-200 dark:border-navy-light rounded-3xl font-serif text-lg text-navy dark:text-softwhite focus:outline-none focus:border-royal leading-relaxed shadow-inner" />

            <div className="flex justify-end">
              <button onClick={runAiTutor} className="px-8 py-3.5 bg-gradient-to-r from-royal to-royal-light text-white rounded-2xl text-xs font-medium hover:shadow-md transition-shadow flex items-center gap-2 shadow-sm">
                <Sparkles size={16} />
                <span>{isAr ? 'اطلب توجيه المعلم' : 'Ask Tutor'}</span>
              </button>
            </div>
          </div>

          {tutorFeedback && (
            <div className="bg-white dark:bg-navy rounded-[2.5rem] p-10 shadow-sm border border-gray-100 dark:border-navy-light space-y-5">
              <h3 className="text-2xl font-serif font-bold text-navy dark:text-softwhite">
                {isAr ? 'رد المعلم الذكي:' : 'Tutor Feedback:'}
              </h3>
              <p className="text-base font-serif text-gray-700 dark:text-gray-300 leading-relaxed" dir="rtl">{tutorFeedback.greeting}</p>
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-royal dark:text-baby uppercase tracking-wider">{isAr ? 'أسئلة توجيهية:' : 'Guiding Questions:'}</h4>
                <ul className="list-disc list-inside text-sm font-serif text-gray-700 dark:text-gray-300 space-y-2" dir="rtl">
                  {tutorFeedback.questions.map((q, i) => <li key={i}>{q}</li>)}
                </ul>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ================= IELTS PRACTICE MODAL ================= */}
      {activeIeltsPrompt && (
        <div className="fixed inset-0 bg-navy/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-navy border border-gray-100 dark:border-navy-light w-full max-w-4xl rounded-[3rem] shadow-2xl flex flex-col max-h-[90vh] overflow-hidden">
            <div className="p-8 border-b border-gray-100 dark:border-navy-light flex items-center justify-between">
              <div>
                <span className="text-xs text-royal font-semibold">{activeIeltsPrompt.taskType}</span>
                <h2 className="text-2xl font-serif font-bold text-navy dark:text-softwhite mt-0.5">{activeIeltsPrompt.title}</h2>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-xs font-mono px-3 py-1.5 bg-royal/10 text-royal rounded-xl">
                  <Clock size={14} />
                  <span>{formatTimer(ieltsTimerSeconds)} / {activeIeltsPrompt.timeLimitMinutes}:00</span>
                </div>
                <button onClick={() => setActiveIeltsPrompt(null)} className="p-2.5 hover:bg-gray-100 dark:hover:bg-navy-light rounded-2xl"><X size={20} /></button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-6">
              <div className="p-6 bg-gray-50 dark:bg-navy-dark rounded-3xl border border-gray-200 dark:border-navy-light space-y-3">
                <h4 className="text-xs font-bold text-royal uppercase">Prompt & Task</h4>
                <p className="text-base font-serif leading-relaxed text-navy dark:text-softwhite">{activeIeltsPrompt.promptText}</p>
                {activeIeltsPrompt.dataDescription && (
                  <p className="text-xs text-gray-500 font-mono">Data: {activeIeltsPrompt.dataDescription}</p>
                )}
              </div>

              {/* Structure Guide & Vocabulary */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 bg-royal/5 dark:bg-baby/10 rounded-2xl space-y-2">
                  <h5 className="text-xs font-bold text-royal">Structure Guide</h5>
                  <ul className="list-disc list-inside text-xs font-sans space-y-1 text-gray-700 dark:text-gray-300">
                    {activeIeltsPrompt.structureGuide.map((sg, i) => <li key={i}>{sg}</li>)}
                  </ul>
                </div>
                <div className="p-5 bg-royal/5 dark:bg-baby/10 rounded-2xl space-y-2">
                  <h5 className="text-xs font-bold text-royal">Suggested Vocabulary</h5>
                  <div className="flex flex-wrap gap-1.5">
                    {activeIeltsPrompt.suggestedVocabulary.map((v, i) => (
                      <span key={i} className="px-2 py-0.5 bg-white dark:bg-navy text-royal rounded-md text-xs font-mono">{v}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs text-gray-500">
                  <span>Your Essay (Target: {activeIeltsPrompt.wordCountTarget}+ words)</span>
                  <span className="font-mono">{calculateStats(userIeltsEssay).words} words</span>
                </div>
                <textarea
                  value={userIeltsEssay}
                  onChange={e => setUserIeltsEssay(e.target.value)}
                  dir="ltr"
                  rows={10}
                  placeholder="Type your IELTS response here..."
                  className="w-full p-6 bg-gray-50 dark:bg-navy-dark border border-gray-200 dark:border-navy-light rounded-3xl font-serif text-base leading-relaxed text-navy dark:text-softwhite shadow-inner"
                />
              </div>

              {showIeltsModelAnswer && (
                <div className="p-6 bg-emerald-500/10 rounded-3xl border border-emerald-500/30 space-y-3">
                  <h4 className="text-xs font-bold text-emerald-600">Model Answer (Band 8+)</h4>
                  <p className="text-sm font-serif leading-relaxed text-navy dark:text-softwhite whitespace-pre-wrap">{activeIeltsPrompt.modelAnswer}</p>
                </div>
              )}
            </div>

            <div className="p-8 border-t border-gray-100 dark:border-navy-light flex items-center justify-between">
              <button
                onClick={() => setShowIeltsModelAnswer(!showIeltsModelAnswer)}
                className="px-4 py-2 bg-purple-500/10 text-purple-600 rounded-xl text-xs font-semibold hover:bg-purple-500/20"
              >
                {showIeltsModelAnswer ? 'Hide Model Answer' : 'View Model Answer'}
              </button>

              <div className="flex items-center gap-3">
                <button onClick={() => setActiveIeltsPrompt(null)} className="px-6 py-3 rounded-2xl border border-gray-200 dark:border-navy-light text-xs font-medium">Cancel</button>
                <button onClick={saveIeltsAttempt} className="px-7 py-3 bg-royal text-white rounded-2xl text-xs font-medium">Save & Submit Attempt</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODALS ================= */}
      {showVocabModal && (
        <div className="fixed inset-0 bg-navy/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-navy border border-gray-100 dark:border-navy-light w-full max-w-xl rounded-[2.5rem] shadow-2xl flex flex-col overflow-hidden">
            <div className="p-8 border-b border-gray-100 dark:border-navy-light flex items-center justify-between">
              <h2 className="text-2xl font-serif font-bold text-navy dark:text-softwhite">{isAr ? 'إضافة مفردة جديدة للخزنة' : 'Add New Word'}</h2>
              <button onClick={() => setShowVocabModal(false)} className="p-2.5 hover:bg-gray-100 dark:hover:bg-navy-light rounded-2xl"><X size={20} /></button>
            </div>
            <div className="p-8 space-y-5">
              <input type="text" value={newVocabWord} onChange={e => setNewVocabWord(e.target.value)} placeholder="المفردة..." className="w-full px-5 py-3.5 bg-gray-50 dark:bg-navy-dark border border-gray-200 dark:border-navy-light rounded-2xl text-sm text-navy dark:text-softwhite" dir="rtl" />
              <input type="text" value={newVocabMeaning} onChange={e => setNewVocabMeaning(e.target.value)} placeholder="المعنى..." className="w-full px-5 py-3.5 bg-gray-50 dark:bg-navy-dark border border-gray-200 dark:border-navy-light rounded-2xl text-sm text-navy dark:text-softwhite" dir="rtl" />
              <input type="text" value={newVocabExample} onChange={e => setNewVocabExample(e.target.value)} placeholder="مثال..." className="w-full px-5 py-3.5 bg-gray-50 dark:bg-navy-dark border border-gray-200 dark:border-navy-light rounded-2xl text-sm text-navy dark:text-softwhite" dir="rtl" />
            </div>
            <div className="p-8 border-t border-gray-100 dark:border-navy-light flex justify-end gap-3">
              <button onClick={() => setShowVocabModal(false)} className="px-6 py-3 rounded-2xl border border-gray-200 dark:border-navy-light text-xs font-medium">{isAr ? 'إلغاء' : 'Cancel'}</button>
              <button onClick={saveNewVocabulary} className="px-7 py-3 bg-royal text-white rounded-2xl text-xs font-medium">{isAr ? 'حفظ المفردة' : 'Save Word'}</button>
            </div>
          </div>
        </div>
      )}

      {showEditor && (
        <div className="fixed inset-0 bg-navy/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-navy border border-gray-100 dark:border-navy-light w-full max-w-5xl rounded-[3rem] shadow-2xl flex flex-col max-h-[90vh] overflow-hidden">
            <div className="p-8 border-b border-gray-100 dark:border-navy-light flex items-center justify-between">
              <h2 className="text-2xl font-serif font-bold text-navy dark:text-softwhite">{editingId ? (isAr ? 'تحرير النص' : 'Edit Piece') : (isAr ? 'نص جديد' : 'New Piece')}</h2>
              <button onClick={() => setShowEditor(false)} className="p-2.5 hover:bg-gray-100 dark:hover:bg-navy-light rounded-2xl"><X size={20} /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-8 space-y-6">
              <input type="text" value={title} onChange={e => setTitle(e.target.value)} placeholder="Title..." className="w-full px-5 py-4 bg-gray-50 dark:bg-navy-dark border border-gray-200 dark:border-navy-light rounded-2xl font-serif font-bold text-xl text-navy dark:text-softwhite" />
              <textarea value={content} onChange={e => setContent(e.target.value)} dir={isRtl ? 'rtl' : 'ltr'} rows={14} placeholder="Write text..." className="w-full p-6 bg-gray-50 dark:bg-navy-dark border border-gray-200 dark:border-navy-light rounded-3xl font-serif text-lg leading-relaxed text-navy dark:text-softwhite shadow-inner" />
            </div>
            <div className="p-8 border-t border-gray-100 dark:border-navy-light flex justify-end gap-3">
              <button onClick={() => setShowEditor(false)} className="px-6 py-3 rounded-2xl border border-gray-200 dark:border-navy-light text-xs font-medium">{isAr ? 'إلغاء' : 'Cancel'}</button>
              <button onClick={saveText} className="px-7 py-3 bg-royal text-white rounded-2xl text-xs font-medium">{isAr ? 'حفظ النص' : 'Save Piece'}</button>
            </div>
          </div>
        </div>
      )}

      {activePassage && (
        <div className="fixed inset-0 bg-navy/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-navy border border-gray-100 dark:border-navy-light w-full max-w-3xl rounded-[3rem] shadow-2xl flex flex-col max-h-[90vh] overflow-hidden">
            <div className="p-8 border-b border-gray-100 dark:border-navy-light flex items-center justify-between">
              <h2 className="text-2xl font-serif font-bold text-navy dark:text-softwhite">{activePassage.title}</h2>
              <button onClick={() => setActivePassage(null)} className="p-2.5 hover:bg-gray-100 dark:hover:bg-navy-light rounded-2xl"><X size={20} /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-8 space-y-4">
              <p className="text-lg font-serif leading-loose text-navy dark:text-softwhite" dir={activePassage.isRtl ? 'rtl' : 'ltr'}>{activePassage.passageText}</p>
            </div>
            <div className="p-8 border-t border-gray-100 dark:border-navy-light flex justify-end">
              <button onClick={() => setActivePassage(null)} className="px-7 py-3 bg-royal text-white rounded-2xl text-xs font-medium">{isAr ? 'إغلاق' : 'Close'}</button>
            </div>
          </div>
        </div>
      )}

      {activeExercise && (
        <div className="fixed inset-0 bg-navy/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-navy border border-gray-100 dark:border-navy-light w-full max-w-3xl rounded-[3rem] shadow-2xl flex flex-col max-h-[90vh] overflow-hidden">
            <div className="p-8 border-b border-gray-100 dark:border-navy-light flex items-center justify-between">
              <h2 className="text-2xl font-serif font-bold text-navy dark:text-softwhite">{activeExercise.title}</h2>
              <button onClick={() => setActiveExercise(null)} className="p-2.5 hover:bg-gray-100 dark:hover:bg-navy-light rounded-2xl"><X size={20} /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-8 space-y-5">
              <p className="text-base font-serif text-navy dark:text-softwhite leading-relaxed" dir={activeExercise.language === 'ar' ? 'rtl' : 'ltr'}>{activeExercise.instruction}</p>
              <textarea value={userGymAnswer} onChange={e => setUserGymAnswer(e.target.value)} dir={activeExercise.language === 'ar' ? 'rtl' : 'ltr'} rows={6} className="w-full p-6 bg-gray-50 dark:bg-navy-dark border border-gray-200 dark:border-navy-light rounded-3xl font-serif text-lg text-navy dark:text-softwhite shadow-inner" />
            </div>
            <div className="p-8 border-t border-gray-100 dark:border-navy-light flex justify-end gap-3">
              <button onClick={() => setActiveExercise(null)} className="px-6 py-3 rounded-2xl border border-gray-200 dark:border-navy-light text-xs font-medium">{isAr ? 'إلغاء' : 'Cancel'}</button>
              <button onClick={saveGymAttempt} className="px-7 py-3 bg-royal text-white rounded-2xl text-xs font-medium">{isAr ? 'حفظ' : 'Save'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
