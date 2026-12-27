import { ListeningItem } from '../types';

export const EXPANDED_LISTENING_ITEMS: ListeningItem[] = [
  {
    id: 'lt-1', part: 4, title: 'University Lecture on Urban Heat Island Effect',
    audioContext: 'Academic Lecture (Environmental Science)',
    transcript: `Professor: Good morning. Today we examine the Urban Heat Island phenomenon, where metropolitan areas experience significantly elevated temperatures compared to surrounding rural peripheries. This temperature disparity is primarily driven by impervious surfaces such as asphalt and concrete, which absorb and reradiate solar radiation, coupled with anthropogenic waste heat from vehicular traffic and HVAC systems. Mitigation strategies mandate the expansion of urban forestry and green roofs.`,
    questions: [
      {
        id: 'q-lt1-1',
        prompt: 'What primarily drives the Urban Heat Island temperature disparity?',
        options: ['Agricultural irrigation', 'Impervious surfaces and anthropogenic waste heat', 'Ocean currents', 'Solar eclipses'],
        answer: 'Impervious surfaces and anthropogenic waste heat',
        explanation: 'The lecture highlights impervious surfaces and anthropogenic waste heat as primary drivers.'
      }
    ]
  },
  {
    id: 'lt-2', part: 3, title: 'Student Discussion on Research Methodology Seminar',
    audioContext: 'University Seminar Discussion (Two students and a tutor)',
    transcript: `Tutor: How is your literature review progressing for the dissertation?\nStudent A: We have synthesized over forty peer-reviewed papers, but we are struggling to reconcile conflicting findings on qualitative sampling sizes.\nStudent B: Dr. Evans suggested we adopt a thematic synthesis approach to categorize qualitative variables effectively.`,
    questions: [
      {
        id: 'q-lt2-1',
        prompt: 'What difficulty are the students experiencing with their literature review?',
        options: ['Finding books in the library', 'Reconciling conflicting findings on qualitative sampling sizes', 'Formatting the bibliography', 'Scheduling interviews'],
        answer: 'Reconciling conflicting findings on qualitative sampling sizes',
        explanation: 'Student A states they are struggling to reconcile conflicting findings on qualitative sampling sizes.'
      }
    ]
  }
];
