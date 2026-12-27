import { useState } from 'react';
import { AppData, PersonalGrowthItem } from '../types';
import { Heart, Plus, CheckCircle2, Circle, Trash2 } from 'lucide-react';

interface PersonalGrowthProps {
  appData: AppData;
  setAppData: (data: AppData) => void;
}

export default function PersonalGrowth({ appData, setAppData }: PersonalGrowthProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [newItem, setNewItem] = useState({
    category: 'Reading' as const,
    title: '',
    target: '',
    current: ''
  });

  const addItem = () => {
    if (!newItem.title.trim()) return;

    const item: PersonalGrowthItem = {
      id: 'g' + Date.now(),
      category: newItem.category,
      title: newItem.title,
      target: newItem.target,
      current: newItem.current,
      status: 'In Progress',
      date: new Date().toISOString().split('T')[0]
    };

    setAppData({
      ...appData,
      growthItems: [item, ...appData.growthItems]
    });

    setNewItem({ category: 'Reading', title: '', target: '', current: '' });
    setShowAddModal(false);
  };

  const deleteItem = (id: string) => {
    if (confirm('Delete this growth item?')) {
      setAppData({
        ...appData,
        growthItems: appData.growthItems.filter(i => i.id !== id)
      });
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-navy dark:text-white">Personal Growth</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Reading, writing, exercise, sleep routine, self-care, and personal projects</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-royal to-royal-light text-white rounded-xl hover:shadow-lg transition-all"
        >
          <Plus size={20} />
          Add Goal / Habit
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {appData.growthItems.map(item => (
          <div
            key={item.id}
            className="bg-white dark:bg-navy rounded-xl p-6 shadow-md border border-gray-200 dark:border-navy-light flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between mb-3">
                <span className="text-xs px-3 py-1 bg-royal/10 text-royal dark:bg-royal/20 dark:text-baby rounded-full font-medium">
                  {item.category}
                </span>
                <button
                  onClick={() => deleteItem(item.id)}
                  className="p-1 text-gray-400 hover:text-red-500 rounded transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              <h3 className="text-xl font-semibold text-navy dark:text-white mb-3">{item.title}</h3>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Target:</span>
                  <strong className="text-navy dark:text-white">{item.target}</strong>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Current:</span>
                  <strong className="text-royal">{item.current}</strong>
                </div>
              </div>
            </div>

            <span className="text-xs px-3 py-1.5 bg-gray-100 dark:bg-navy-light text-center rounded-lg text-gray-600 dark:text-gray-300 font-medium">
              {item.status}
            </span>
          </div>
        ))}
      </div>

      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-navy rounded-2xl p-6 max-w-md w-full">
            <h2 className="text-2xl font-bold text-navy dark:text-white mb-4">Add Personal Growth Goal</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Category</label>
                <select
                  value={newItem.category}
                  onChange={e => setNewItem({ ...newItem, category: e.target.value as any })}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white focus:ring-2 focus:ring-royal outline-none"
                >
                  <option value="Reading">Reading</option>
                  <option value="Writing">Writing</option>
                  <option value="Exercise">Exercise</option>
                  <option value="Sleep">Sleep</option>
                  <option value="Self-Care">Self-Care</option>
                  <option value="Room">Room</option>
                  <option value="Project">Project</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Title</label>
                <input
                  type="text"
                  value={newItem.title}
                  onChange={e => setNewItem({ ...newItem, title: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white focus:ring-2 focus:ring-royal outline-none"
                  placeholder="e.g., Read 24 Books"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Target</label>
                <input
                  type="text"
                  value={newItem.target}
                  onChange={e => setNewItem({ ...newItem, target: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white focus:ring-2 focus:ring-royal outline-none"
                  placeholder="e.g., 24 books"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Current Status</label>
                <input
                  type="text"
                  value={newItem.current}
                  onChange={e => setNewItem({ ...newItem, current: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white focus:ring-2 focus:ring-royal outline-none"
                  placeholder="e.g., 3 books"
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
                onClick={addItem}
                className="flex-1 px-4 py-2 bg-royal text-white rounded-lg"
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
