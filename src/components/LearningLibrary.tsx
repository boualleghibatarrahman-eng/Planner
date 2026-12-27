import { useState } from 'react';
import { AppData, LearningTopic, LearningCategory } from '../types';
import { Plus, BookOpen, Clock, CheckCircle2, AlertCircle, ExternalLink, Trash2 } from 'lucide-react';

interface LearningLibraryProps {
  appData: AppData;
  setAppData: (data: AppData) => void;
}

const CATEGORIES: LearningCategory[] = [
  'Computer Science',
  'Data & Artificial Intelligence',
  'Automation & Engineering',
  'Cybersecurity',
  'Design & Creativity',
  'Languages & Communication',
  'Literature & Intellectual Development',
  'Islamic Studies'
];

export default function LearningLibrary({ appData, setAppData }: LearningLibraryProps) {
  const [selectedCategory, setSelectedCategory] = useState<LearningCategory | 'All'>('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTopic, setNewTopic] = useState({
    title: '',
    category: CATEGORIES[0],
    description: '',
    difficulty: 'Intermediate' as const,
    priority: 'Medium' as const,
    estimatedHours: 20
  });

  const filteredTopics = selectedCategory === 'All'
    ? appData.learningTopics
    : appData.learningTopics.filter(t => t.category === selectedCategory);

  const addTopic = () => {
    if (!newTopic.title.trim()) return;

    const topic: LearningTopic = {
      id: 'l' + Date.now(),
      title: newTopic.title,
      category: newTopic.category,
      description: newTopic.description,
      status: 'To Learn',
      priority: newTopic.priority,
      difficulty: newTopic.difficulty,
      progress: 0,
      estimatedHours: newTopic.estimatedHours,
      actualHours: 0,
      resourceLinks: [],
      notes: '',
      completionDate: ''
    };

    setAppData({
      ...appData,
      learningTopics: [...appData.learningTopics, topic]
    });

    setNewTopic({
      title: '',
      category: CATEGORIES[0],
      description: '',
      difficulty: 'Intermediate',
      priority: 'Medium',
      estimatedHours: 20
    });
    setShowAddModal(false);
  };

  const updateProgress = (id: string, progress: number) => {
    setAppData({
      ...appData,
      learningTopics: appData.learningTopics.map(t => {
        if (t.id !== id) return t;
        const newStatus = progress === 100 ? 'Completed' : progress > 0 ? 'In Progress' : 'To Learn';
        const completionDate = progress === 100 ? new Date().toISOString().split('T')[0] : '';
        return { ...t, progress, status: newStatus, completionDate };
      })
    });
  };

  const deleteTopic = (id: string) => {
    if (confirm('Are you sure you want to delete this topic?')) {
      setAppData({
        ...appData,
        learningTopics: appData.learningTopics.filter(t => t.id !== id)
      });
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-navy dark:text-white">Learning Library</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Master computer science, AI, engineering, and Islamic sciences</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-royal to-royal-light text-white rounded-xl hover:shadow-lg transition-all"
        >
          <Plus size={20} />
          Add Topic
        </button>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        <button
          onClick={() => setSelectedCategory('All')}
          className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
            selectedCategory === 'All'
              ? 'bg-royal text-white shadow-md'
              : 'bg-white dark:bg-navy text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-navy-light hover:bg-gray-50'
          }`}
        >
          All Categories ({appData.learningTopics.length})
        </button>
        {CATEGORIES.map(cat => {
          const count = appData.learningTopics.filter(t => t.category === cat).length;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-royal text-white shadow-md'
                  : 'bg-white dark:bg-navy text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-navy-light hover:bg-gray-50'
              }`}
            >
              {cat} ({count})
            </button>
          );
        })}
      </div>

      {/* Topics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredTopics.map(topic => (
          <div
            key={topic.id}
            className="bg-white dark:bg-navy rounded-xl p-6 shadow-md border border-gray-200 dark:border-navy-light flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between mb-3">
                <span className="text-xs px-3 py-1 bg-royal/10 text-royal dark:bg-royal/20 dark:text-baby rounded-full font-medium">
                  {topic.category}
                </span>
                <div className="flex items-center gap-2">
                  <span
                    className={`text-xs px-2 py-1 rounded ${
                      topic.status === 'Completed'
                        ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                        : topic.status === 'In Progress'
                        ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                        : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
                    }`}
                  >
                    {topic.status}
                  </span>
                  <button
                    onClick={() => deleteTopic(topic.id)}
                    className="p-1 text-gray-400 hover:text-red-500 rounded transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              <h3 className="text-xl font-semibold text-navy dark:text-white mb-2">{topic.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{topic.description}</p>

              <div className="flex flex-wrap gap-4 text-xs text-gray-500 dark:text-gray-400 mb-4">
                <span>Difficulty: <strong className="text-navy dark:text-white">{topic.difficulty}</strong></span>
                <span>Priority: <strong className="text-navy dark:text-white">{topic.priority}</strong></span>
                <span>Est: <strong className="text-navy dark:text-white">{topic.estimatedHours}h</strong></span>
                <span>Spent: <strong className="text-navy dark:text-white">{topic.actualHours}h</strong></span>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-400 mb-1">
                <span>Progress</span>
                <span>{topic.progress}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={topic.progress}
                onChange={e => updateProgress(topic.id, parseInt(e.target.value))}
                className="w-full accent-royal cursor-pointer"
              />
            </div>
          </div>
        ))}

        {filteredTopics.length === 0 && (
          <div className="col-span-2 text-center py-12 bg-white dark:bg-navy rounded-xl border border-gray-200 dark:border-navy-light">
            <BookOpen className="mx-auto text-gray-400 mb-4" size={48} />
            <p className="text-gray-600 dark:text-gray-400">No topics found in this category.</p>
          </div>
        )}
      </div>

      {/* Add Topic Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-navy rounded-2xl p-6 max-w-lg w-full">
            <h2 className="text-2xl font-bold text-navy dark:text-white mb-4">Add Learning Topic</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Title</label>
                <input
                  type="text"
                  value={newTopic.title}
                  onChange={e => setNewTopic({ ...newTopic, title: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white focus:ring-2 focus:ring-royal outline-none"
                  placeholder="e.g., Transformers & Attention Mechanisms"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Category</label>
                <select
                  value={newTopic.category}
                  onChange={e => setNewTopic({ ...newTopic, category: e.target.value as any })}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white focus:ring-2 focus:ring-royal outline-none"
                >
                  {CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Description</label>
                <textarea
                  value={newTopic.description}
                  onChange={e => setNewTopic({ ...newTopic, description: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white focus:ring-2 focus:ring-royal outline-none"
                  rows={3}
                  placeholder="What will you learn in this topic?"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Difficulty</label>
                  <select
                    value={newTopic.difficulty}
                    onChange={e => setNewTopic({ ...newTopic, difficulty: e.target.value as any })}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white focus:ring-2 focus:ring-royal outline-none"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                    <option value="Expert">Expert</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Est. Hours</label>
                  <input
                    type="number"
                    value={newTopic.estimatedHours}
                    onChange={e => setNewTopic({ ...newTopic, estimatedHours: parseInt(e.target.value) || 0 })}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white focus:ring-2 focus:ring-royal outline-none"
                  />
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-navy-light rounded-lg hover:bg-gray-50 dark:hover:bg-navy-light transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={addTopic}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-royal to-royal-light text-white rounded-lg hover:shadow-lg transition-all"
              >
                Add Topic
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
