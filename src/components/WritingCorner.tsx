import { useState } from 'react';
import { AppData, WritingItem } from '../types';
import { BookMarked, Plus, Trash2, Edit2, Bookmark, Sparkles } from 'lucide-react';

interface WritingCornerProps {
  appData: AppData;
  setAppData: (data: AppData) => void;
}

export default function WritingCorner({ appData, setAppData }: WritingCornerProps) {
  const [selectedType, setSelectedType] = useState<string>('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newItem, setNewItem] = useState({
    type: 'Reflection' as const,
    title: '',
    content: '',
    authorOrSource: '',
    tags: ''
  });

  const addItem = () => {
    if (!newItem.title.trim() || !newItem.content.trim()) return;

    const item: WritingItem = {
      id: 'w' + Date.now(),
      type: newItem.type,
      title: newItem.title,
      content: newItem.content,
      authorOrSource: newItem.authorOrSource || 'Personal',
      date: new Date().toISOString().split('T')[0],
      tags: newItem.tags ? newItem.tags.split(',').map(t => t.trim()) : []
    };

    setAppData({
      ...appData,
      writingItems: [item, ...appData.writingItems]
    });

    setNewItem({ type: 'Reflection', title: '', content: '', authorOrSource: '', tags: '' });
    setShowAddModal(false);
  };

  const deleteItem = (id: string) => {
    if (confirm('Delete this writing piece?')) {
      setAppData({
        ...appData,
        writingItems: appData.writingItems.filter(w => w.id !== id)
      });
    }
  };

  const filteredItems = selectedType === 'All'
    ? appData.writingItems
    : appData.writingItems.filter(w => w.type === selectedType);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-navy dark:text-white flex items-center gap-3">
            <Sparkles className="text-pink-500" size={28} />
            The Writing Corner | ركن الكتابة
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-1">A private sanctuary for Arabic poetry, philosophy, reflections, and texts</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-royal to-pink text-white rounded-2xl hover:shadow-lg transition-all font-medium"
        >
          <Plus size={20} />
          New Writing Piece
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {['All', 'Poetry', 'Reflection', 'Quote', 'Idea', 'Note'].map(type => (
          <button
            key={type}
            onClick={() => setSelectedType(type)}
            className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
              selectedType === type
                ? 'bg-royal text-white shadow-md'
                : 'bg-white dark:bg-navy text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-navy-light'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Writing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredItems.map(item => (
          <div
            key={item.id}
            className="bg-white dark:bg-navy rounded-2xl p-6 shadow-md border border-gray-100 dark:border-navy-light flex flex-col justify-between space-y-4 hover:shadow-lg transition-shadow"
          >
            <div>
              <div className="flex items-start justify-between mb-3">
                <span className="text-xs px-3 py-1 bg-pink/20 text-navy dark:text-baby rounded-full font-semibold">
                  {item.type}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-400">{item.date}</span>
                  <button
                    onClick={() => deleteItem(item.id)}
                    className="p-1 text-gray-400 hover:text-red-500 rounded transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              <h3 className="text-xl font-bold text-navy dark:text-white mb-2">{item.title}</h3>
              <p className="text-sm text-gray-700 dark:text-gray-200 whitespace-pre-wrap font-serif leading-relaxed bg-softwhite/50 dark:bg-navy-dark/50 p-4 rounded-xl border border-gray-100 dark:border-navy-light">
                {item.content}
              </p>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-navy-light">
              <span className="text-xs text-gray-500 italic">— {item.authorOrSource}</span>
              <div className="flex gap-1">
                {item.tags.map((tag, idx) => (
                  <span key={idx} className="text-xs px-2 py-0.5 bg-baby/30 text-navy dark:text-baby rounded">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-navy rounded-3xl p-8 max-w-lg w-full shadow-2xl space-y-4">
            <h2 className="text-2xl font-bold text-navy dark:text-white">Add Writing Piece</h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Type</label>
              <select
                value={newItem.type}
                onChange={e => setNewItem({ ...newItem, type: e.target.value as any })}
                className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white outline-none focus:ring-2 focus:ring-royal"
              >
                <option value="Poetry">Poetry (شعر)</option>
                <option value="Reflection">Reflection (تأمل)</option>
                <option value="Quote">Quote (حكمة)</option>
                <option value="Idea">Idea (فكرة)</option>
                <option value="Note">Note (ملاحظة)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Title</label>
              <input
                type="text"
                value={newItem.title}
                onChange={e => setNewItem({ ...newItem, title: e.target.value })}
                placeholder="e.g., Reflections on Silence"
                className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white outline-none focus:ring-2 focus:ring-royal"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Content</label>
              <textarea
                value={newItem.content}
                onChange={e => setNewItem({ ...newItem, content: e.target.value })}
                rows={5}
                placeholder="Write your thoughts, poetry, or reflection here..."
                className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white outline-none focus:ring-2 focus:ring-royal font-serif"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Author / Source</label>
              <input
                type="text"
                value={newItem.authorOrSource}
                onChange={e => setNewItem({ ...newItem, authorOrSource: e.target.value })}
                placeholder="e.g., Ibn Khaldun or Personal"
                className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white outline-none focus:ring-2 focus:ring-royal"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Tags (comma separated)</label>
              <input
                type="text"
                value={newItem.tags}
                onChange={e => setNewItem({ ...newItem, tags: e.target.value })}
                placeholder="poetry, philosophy, life"
                className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white outline-none focus:ring-2 focus:ring-royal"
              />
            </div>
            <div className="flex gap-3 pt-4">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 px-4 py-2.5 border border-gray-200 dark:border-navy-light rounded-xl hover:bg-gray-50 dark:hover:bg-navy-dark transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={addItem}
                className="flex-1 px-4 py-2.5 bg-royal text-white rounded-xl hover:bg-royal-light transition-colors font-medium"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
