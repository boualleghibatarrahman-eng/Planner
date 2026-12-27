import { IELTSMockExam, StageExam, BandDescriptor } from '../types';

export const PHASE7_MOCK_EXAM: IELTSMockExam = {
  id: 'mock-1',
  type: 'Academic',
  title: 'Full IELTS Academic Mock Examination 2027',
  sections: ['Listening', 'Reading', 'Writing'],
  timeLimitMinutes: 165,
  completed: false
};

export const PHASE7_STAGE_EXAMS: StageExam[] = [
  {
    id: 'stage-c1',
    level: 5,
    title: 'C1 Advanced Mastery & Stage Progression Examination',
    passingScore: 80,
    attempts: []
  }
];

export const BAND_DESCRIPTORS_WRITING: BandDescriptor[] = [
  {
    band: 9,
    category: 'Writing',
    description: 'Fully operational command; handles complex argumentation with complete nuance and zero systematic errors.'
  },
  {
    band: 8,
    category: 'Writing',
    description: 'Skilfully manages complex arguments; rare minor slips; sophisticated lexical resource and cohesion.'
  },
  {
    band: 7,
    category: 'Writing',
    description: 'Logical organization; sufficient range of vocabulary and structures with good control.'
  }
];
