import { useState } from 'react';
import { AppData, MemoryItem } from '../types';
import { History, Plus, Trash2, Edit3, Search, Calendar, Sparkles } from 'lucide-react';

interface MemoryLaneProps {
  appData: AppData;
  setAppData: (data: AppData) => void;
}

export default function MemoryLane({ appData, setAppData }: MemoryLaneProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Sanctuary');
  const [mood, setMood] = useState('🚀 Energetic');

  const memories = appData.memories || [];

  const updateMemories = (updated: MemoryItem[]) => {
    setAppData({ ...appData, memories: updated });
  };

  const openNewModal = () => {
    setEditingId(null);
    setTitle('');
    setDate(new Date().toISOString().split('T')[0]);
    setDescription('');
    setCategory('Sanctuary');
    setMood('🚀 Energetic');
    setShowModal(true);
  };

  const openEditModal = (mem: MemoryItem) => {
    setEditingId(mem.id);
    setTitle(mem.title);
    setDate(mem.date);
    setDescription(mem.description);
    setCategory(mem.category);
    setMood(mem.mood || '🚀 Energetic');
    setShowModal(true);
  };

  const handleSaveMemory = () => {
    if (!title.trim() || !description.trim()) {
      alert('Please enter title and description.');
      return;
    }

    const newMem: MemoryItem = {
      id: editingId || ('mem_' + Date.now()),
      title,
      date,
      description,
      category,
      mood,
      createdAt: new Date().toISOString().split('T')[0]
    };

    if (editingId) {
      updateMemories(memories.map(m => m.id === editingId ? newMem : m));
    } else {
      updateMemories([newMem, ...memories]);
    }

    setShowModal(false);
  };

  const handleDeleteMemory = (id: string) => {
    if (confirm('Delete this memory?')) {
      updateMemories(memories.filter(m => m.id !== id));
    }
  };

  const categories = Array.from(new Set(memories.map(m => m.category)));

  const filteredMemories = memories.filter(m => {
    const matchesCategory = selectedCategory === 'All' || m.category === selectedCategory;
    const matchesSearch = searchQuery === '' ||
      m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.date.includes(searchQuery);
    return matchesCategory && matchesSearch;
  }).sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-royal via-pink to-royal-light p-10 rounded-3xl text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-1/4 -translate-y-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-2xl space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold uppercase tracking-wider">
            <Sparkles size={14} /> Chronological Legacy
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight">Memory Lane | ممر الذكريات</h1>
          <p className="text-white/90 text-base leading-relaxed">
            A chronological timeline of cherished personal memories, milestones, and important events across 2027.
          </p>
          <div className="pt-2">
            <button
              onClick={openNewModal}
              className="flex items-center gap-2 px-6 py-3 bg-white text-royal rounded-2xl font-bold shadow-lg hover:bg-baby/20 transition-all"
            >
              <Plus size={20} /> Add Memory Event
            </button>
          </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white dark:bg-navy p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex gap-2 overflow-x-auto w-full md:w-auto">
          <button
            onClick={() => setSelectedCategory('All')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              selectedCategory === 'All' ? 'bg-royal text-white shadow-md' : 'bg-gray-100 dark:bg-navy-light text-gray-700 dark:text-gray-300'
            }`}
          >
            All Categories
          </button>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                selectedCategory === cat ? 'bg-royal text-white shadow-md' : 'bg-gray-100 dark:bg-navy-light text-gray-700 dark:text-gray-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search memories, dates..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-royal"
          />
        </div>
      </div>

      {/* Timeline View */}
      <div className="bg-white dark:bg-navy p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light space-y-6">
        <h3 className="text-2xl font-bold text-navy dark:text-white">Chronological Timeline</h3>
        {filteredMemories.length === 0 ? (
          <div className="py-16 text-center text-gray-400">
            <History size={48} className="mx-auto mb-3 opacity-40" />
            <p className="text-lg font-medium">No memory events recorded.</p>
            <button onClick={openNewModal} className="mt-4 px-4 py-2 bg-royal text-white rounded-xl text-sm font-medium">
              Add First Memory
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredMemories.map((mem, index) => (
              <div key={mem.id} className="flex gap-6 items-start group">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-royal to-pink text-white flex items-center justify-center font-bold text-sm shadow-md">
                    {mem.mood ? mem.mood.split(' ')[0] : '✨'}
                  </div>
                  {index < filteredMemories.length - 1 && (
                    <div className="w-0.5 h-full bg-gray-200 dark:bg-navy-light my-2 min-h-[4rem]" />
                  )}
                </div>
                <div className="flex-1 bg-gray-50 dark:bg-navy-light/40 p-6 rounded-3xl border border-gray-100 dark:border-navy-light space-y-3 relative group/card">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-semibold px-3 py-1 bg-royal/10 text-royal rounded-full flex items-center gap-1">
                        <Calendar size={12} /> {mem.date}
                      </span>
                      <span className="text-xs font-bold px-2.5 py-1 bg-pink/10 text-pink rounded-full">{mem.category}</span>
                    </div>
                    <div className="flex gap-1">
                      <button onClick={() => openEditModal(mem)} className="p-2 hover:bg-gray-200 dark:hover:bg-navy-light rounded-xl text-gray-500">
                        <Edit3 size={16} />
                      </button>
                      <button onClick={() => handleDeleteMemory(mem.id)} className="p-2 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-xl text-red-500">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  <h4 className="text-xl font-bold text-navy dark:text-white">{mem.title}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{mem.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* MODAL: ADD / EDIT MEMORY */}
      {showModal && (
        <div className="fixed inset-0 bg-navy/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-navy max-w-xl w-full rounded-3xl shadow-2xl border border-gray-100 dark:border-navy-light p-6 space-y-5">
            <h3 className="text-xl font-bold text-navy dark:text-white">{editingId ? 'Edit Memory' : 'Add Memory Event'}</h3>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Memory Title</label>
              <input
                type="text"
                placeholder="e.g. First Morning of HIBARRA SPACE 2027"
                value={title}
                onChange={e => setTitle(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={e => setDate(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Category</label>
                <input
                  type="text"
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Mood / Icon</label>
              <select
                value={mood}
                onChange={e => setMood(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-bold text-navy dark:text-white"
              >
                <option value="🚀 Energetic">🚀 Energetic</option>
                <option value="💡 Inspired">💡 Inspired</option>
                <option value="🧘 Calm">🧘 Calm</option>
                <option value="🧠 Focused">🧠 Focused</option>
                <option value="⚡ Productive">⚡ Productive</option>
                <option value="🌙 Reflective">🌙 Reflective</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Description</label>
              <textarea
                rows={4}
                placeholder="Describe this memory or milestone..."
                value={description}
                onChange={e => setDescription(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal resize-none"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button onClick={() => setShowModal(false)} className="px-5 py-2.5 bg-gray-100 dark:bg-navy-light rounded-2xl text-sm font-medium text-gray-600">Cancel</button>
              <button onClick={handleSaveMemory} className="px-6 py-2.5 bg-royal text-white rounded-2xl text-sm font-bold shadow-md">Save Memory</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
