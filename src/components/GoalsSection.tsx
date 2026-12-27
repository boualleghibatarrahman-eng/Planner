import { useState } from 'react';
import { AppData, Goal } from '../types';
import { Target, Plus, Trash2 } from 'lucide-react';

interface GoalsSectionProps {
  appData: AppData;
  setAppData: (data: AppData) => void;
}

export default function GoalsSection({ appData, setAppData }: GoalsSectionProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [newGoal, setNewGoal] = useState({
    type: 'Annual' as const,
    title: '',
    category: 'Career',
    targetDate: '2027-12-31'
  });

  const addGoal = () => {
    if (!newGoal.title.trim()) return;

    const goal: Goal = {
      id: 'gl' + Date.now(),
      type: newGoal.type,
      title: newGoal.title,
      category: newGoal.category,
      progress: 0,
      targetDate: newGoal.targetDate,
      completed: false,
      goalJournalEntries: []
    };

    setAppData({
      ...appData,
      goals: [goal, ...appData.goals]
    });

    setNewGoal({ type: 'Annual', title: '', category: 'Career', targetDate: '2027-12-31' });
    setShowAddModal(false);
  };

  const updateProgress = (id: string, progress: number) => {
    setAppData({
      ...appData,
      goals: appData.goals.map(g =>
        g.id === id ? { ...g, progress, completed: progress === 100 } : g
      )
    });
  };

  const deleteGoal = (id: string) => {
    if (confirm('Delete this goal?')) {
      setAppData({
        ...appData,
        goals: appData.goals.filter(g => g.id !== id)
      });
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-navy dark:text-white">Goals & Milestones</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Define annual, monthly, and weekly objectives</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-royal to-royal-light text-white rounded-xl hover:shadow-lg transition-all"
        >
          <Plus size={20} />
          Add Goal
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {appData.goals.map(goal => (
          <div key={goal.id} className="bg-white dark:bg-navy rounded-xl p-6 shadow-md border border-gray-200 dark:border-navy-light space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs px-3 py-1 bg-royal/10 text-royal dark:bg-royal/20 dark:text-baby rounded-full font-medium">
                  {goal.type}
                </span>
                <span className="text-xs text-gray-500">{goal.category}</span>
              </div>
              <button
                onClick={() => deleteGoal(goal.id)}
                className="p-1 text-gray-400 hover:text-red-500 rounded"
              >
                <Trash2 size={16} />
              </button>
            </div>

            <h3 className="text-xl font-semibold text-navy dark:text-white">{goal.title}</h3>

            <div>
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>Progress</span>
                <span>{goal.progress}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={goal.progress}
                onChange={e => updateProgress(goal.id, parseInt(e.target.value))}
                className="w-full accent-royal cursor-pointer"
              />
            </div>
          </div>
        ))}
      </div>

      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-navy rounded-2xl p-6 max-w-md w-full">
            <h2 className="text-2xl font-bold text-navy dark:text-white mb-4">Add Goal</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Type</label>
                <select
                  value={newGoal.type}
                  onChange={e => setNewGoal({ ...newGoal, type: e.target.value as any })}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white"
                >
                  <option value="Annual">Annual</option>
                  <option value="Monthly">Monthly</option>
                  <option value="Weekly">Weekly</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Title</label>
                <input
                  type="text"
                  value={newGoal.title}
                  onChange={e => setNewGoal({ ...newGoal, title: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white"
                  placeholder="e.g., Master Advanced AI Engineering"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Category</label>
                <input
                  type="text"
                  value={newGoal.category}
                  onChange={e => setNewGoal({ ...newGoal, category: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white"
                  placeholder="e.g., Career, Learning, Deen"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-navy-light rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={addGoal}
                className="flex-1 px-4 py-2 bg-royal text-white rounded-lg"
              >
                Add Goal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
