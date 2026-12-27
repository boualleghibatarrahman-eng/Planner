import { ReadingText } from '../types';

export const EXPANDED_READING_TEXTS: ReadingText[] = [
  {
    id: 'rt-1', level: 5, title: 'The Anthropocene Epoch and Biodiversity Loss', topic: 'Environment & Science',
    text: `The term "Anthropocene" has been increasingly adopted by geologists and environmental scientists to denote a new geological epoch in which human activity has become the dominant influence on climate and the environment. Unlike previous epochs characterized by natural planetary cycles, the Anthropocene is defined by rapid habitat destruction, industrial pollution, and unprecedented extinction rates.\n\nEcological studies indicate that current species extinction rates are hundreds of times higher than the pre-industrial background rate. This anthropogenic crisis threatens ecosystem stability and the vital services ecosystems provide, including pollination, carbon sequestration, and water purification. Conservation biologists argue that mitigating this trajectory requires systemic shifts in global economic models, transitioning from infinite resource consumption toward a regenerative circular bio-economy.\n\nFurthermore, international policy frameworks must integrate indigenous ecological knowledge with advanced satellite monitoring to protect biodiversity hotspots. Without immediate, coordinated intervention, irreversible tipping points may be crossed within the current century.`,
    vocabularyPrep: [
      { word: 'Anthropocene', meaning: 'The current geological age, viewed as the period during which human activity has been the dominant influence.' },
      { word: 'Anthropogenic', meaning: 'Chiefly originating in human activity.' },
      { word: 'Sequestration', meaning: 'The action of taking legal possession of assets or, in environmental science, capturing and storing carbon.' }
    ],
    questions: [
      {
        id: 'q-rt1-1',
        prompt: 'What defines the Anthropocene epoch according to the passage?',
        options: ['Natural climate cycles', 'Human activity as the dominant influence on climate and environment', 'Increased volcanic activity', 'Glacial expansion'],
        answer: 'Human activity as the dominant influence on climate and environment',
        explanation: 'The text states the Anthropocene is defined by human activity becoming the dominant influence.'
      }
    ],
    analysis: 'Academic passage utilizing C1 environmental terminology, formal hedging, and structured argumentation.'
  },
  {
    id: 'rt-2', level: 4, title: 'The Evolution of Modern Educational Pedagogies', topic: 'Education & Sociology',
    text: `Traditional educational models, rooted in the industrial era, prioritized rote memorization and standardized testing. However, the demands of the twenty-first-century knowledge economy necessitate a fundamental pedagogical transformation. Modern educational theorists advocate for inquiry-based learning, digital literacy, and collaborative problem-solving.\n\nBy fostering critical thinking rather than passive absorption of facts, contemporary classrooms prepare students for complex, unpredictable professional landscapes. Educational technology, when implemented thoughtfully, facilitates personalized learning pathways tailored to individual cognitive paces. Nevertheless, digital divides persist across socioeconomic strata, threatening equitable access to quality education.`,
    vocabularyPrep: [
      { word: 'Pedagogy', meaning: 'The method and practice of teaching.' },
      { word: 'Rote memorization', meaning: 'Learning by repetition rather than understanding.' },
      { word: 'Socioeconomic strata', meaning: 'Divisions of a society based on social and economic status.' }
    ],
    questions: [
      {
        id: 'q-rt2-1',
        prompt: 'What did industrial-era educational models prioritize?',
        options: ['Critical thinking', 'Rote memorization and standardized testing', 'Collaborative problem-solving', 'Inquiry-based learning'],
        answer: 'Rote memorization and standardized testing',
        explanation: 'The text notes traditional models prioritized rote memorization and standardized testing.'
      }
    ],
    analysis: 'Upper-intermediate academic text discussing educational reform with clear comparative structure.'
  },
  {
    id: 'rt-3', level: 6, title: 'Neuroplasticity and Lifelong Cognitive Reserve', topic: 'Psychology & Neuroscience',
    text: `For decades, neuroscientists operated under the dogma that the adult human brain was structurally immutable following critical developmental windows in early childhood. The discovery of neuroplasticity—the brain\'s capacity to reorganize itself by forming new neural connections throughout life—shattered this paradigm. Cognitive reserve, the brain\'s resilience to neuropathological damage, is actively bolstered by intellectual stimulation, bilingualism, and continuous skill acquisition.\n\nClinical neurology demonstrates that individuals with high cognitive reserve can sustain significant brain pathology while exhibiting minimal clinical impairment. Consequently, lifelong learning is not merely an intellectual pursuit but a vital prophylactic against cognitive decline in aging populations.`,
    vocabularyPrep: [
      { word: 'Neuroplasticity', meaning: 'The ability of the brain to form and reorganize synaptic connections.' },
      { word: 'Immutable', meaning: 'Unchanging over time or unable to be changed.' },
      { word: 'Prophylactic', meaning: 'Intended to prevent disease.' }
    ],
    questions: [
      {
        id: 'q-rt3-1',
        prompt: 'What did neuroscientists previously believe about the adult human brain?',
        options: ['It was highly plastic', 'It was structurally immutable', 'It regenerated rapidly', 'It ceased functioning at age 40'],
        answer: 'It was structurally immutable',
        explanation: 'The passage notes scientists operated under the dogma that the adult brain was structurally immutable.'
      }
    ],
    analysis: 'C2 advanced neuroscience passage featuring dense terminology and sophisticated clinical argumentation.'
  }
];
