import { EnglishLesson } from '../types';

export const EXPANDED_GRAMMAR_LESSONS: EnglishLesson[] = [
  {
    id: 'g-1', level: 1, section: 'Grammar',
    title: 'Present Simple Tense', arabicTitle: 'زمن المضارع البسيط (Present Simple)',
    objectives: ['Master Present Simple structures', 'Understand daily routine usage', 'Correct third-person singular -s errors'],
    explanationAr: 'يُستخدم المضارع البسيط للتعبير عن الحقائق العامة، العادات، والأفعال المتكررة.',
    examples: [
      { english: 'Water boils at 100 degrees Celsius.', arabic: 'يغلي الماء عند 100 درجة مئوية.' },
      { english: 'She works at a university.', arabic: 'هي تعمل في جامعة.' }
    ],
    visualContent: { type: 'table', title: 'صيغة المضارع البسيط', content: 'Affirmative: I work / He works\nNegative: I do not work / He does not work\nQuestion: Do you work? / Does he work?' },
    exercises: [
      {
        id: 'ex-g1', lessonId: 'g-1', type: 'multiple-choice',
        prompt: 'Choose the correct form: He ___ to library every morning.',
        options: ['go', 'goes', 'going', 'gone'], expectedAnswer: 'goes',
        explanation: 'مع ضمائر المفرد الغائب (He, She, It)، نضيف s للفعل.',
        arabicPrompt: 'اختر الشكل الصحيح للفعل مع الضمير He.'
      }
    ],
    quiz: [
      { id: 'qz-g1', question: 'When do we use Present Simple?', options: ['For actions happening right now', 'For permanent truths and habits', 'For past completed events', 'For future intentions'], correctAnswerIndex: 1, explanation: 'المضارع البسيط مخصص للحقائق الثابتة والعادات.' }
    ],
    completionCriteria: 'Study rules, examples, and pass quiz.'
  },
  {
    id: 'g-2', level: 2, section: 'Grammar',
    title: 'Past Simple vs Present Perfect', arabicTitle: 'المقارنة بين الماضي البسيط والمضارع التام',
    objectives: ['Distinguish completed past actions from past actions with present relevance'],
    explanationAr: 'الماضي البسيط يشير إلى حدث وقع في وقت محدد وانتهى في الماضي، بينما المضارع التام يربط الماضي بالحاضر.',
    examples: [
      { english: 'I visited London in 2020.', arabic: 'زرت لندن في عام 2020 (وقت محدد).' },
      { english: 'I have visited London three times.', arabic: 'زرت لندن ثلاث مرات (تجارب حتى الحاضر).' }
    ],
    visualContent: { type: 'table', title: 'مقارنة زمنية', content: 'Past Simple: Finished time (yesterday, in 2010)\nPresent Perfect: Unfinished time / relevance to now (ever, since, already)' },
    exercises: [
      {
        id: 'ex-g2', lessonId: 'g-2', type: 'multiple-choice',
        prompt: 'Choose the correct tense: She ___ her degree last year.',
        options: ['has finished', 'finished', 'finishes', 'is finishing'], expectedAnswer: 'finished',
        explanation: 'وجود ظرف الزمان "last year" يتطلب الماضي البسيط.'
      }
    ],
    quiz: [
      { id: 'qz-g2', question: 'Which tense is used with "since 2015"?', options: ['Past Simple', 'Present Perfect', 'Future Simple', 'Past Continuous'], correctAnswerIndex: 1, explanation: 'Since تستخدم دائماً مع المضارع التام.' }
    ],
    completionCriteria: 'Master the distinction between finished time and present relevance.'
  }
];
