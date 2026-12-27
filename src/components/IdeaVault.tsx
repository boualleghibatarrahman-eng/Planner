import { useState } from 'react';
import { AppData, IdeaItem, Task, Goal } from '../types';
import { Sparkles, Plus, Trash2, Edit3, Search, Lightbulb, ArrowRight, Check } from 'lucide-react';

interface IdeaVaultProps {
  appData: AppData;
  setAppData: (data: AppData) => void;
}

export default function IdeaVault({ appData, setAppData }: IdeaVaultProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Artificial Intelligence');
  const [status, setStatus] = useState<IdeaItem['status']>('Captured');
  const [tagsInput, setTagsInput] = useState('');

  const ideas = appData.ideas || [];

  const updateIdeas = (updated: IdeaItem[]) => {
    setAppData({ ...appData, ideas: updated });
  };

  const openNewModal = () => {
    setEditingId(null);
    setTitle('');
    setDescription('');
    setCategory('Artificial Intelligence');
    setStatus('Captured');
    setTagsInput('');
    setShowModal(true);
  };

  const openEditModal = (idea: IdeaItem) => {
    setEditingId(idea.id);
    setTitle(idea.title);
    setDescription(idea.description);
    setCategory(idea.category);
    setStatus(idea.status);
    setTagsInput(idea.tags.join(', '));
    setShowModal(true);
  };

  const handleSaveIdea = () => {
    if (!title.trim() || !description.trim()) {
      alert('Please enter title and description.');
      return;
    }

    const tags = tagsInput ? tagsInput.split(',').map(t => t.trim().toLowerCase()).filter(Boolean) : [];

    const newIdea: IdeaItem = {
      id: editingId || ('idea_' + Date.now()),
      title,
      description,
      category,
      status,
      tags,
      createdAt: new Date().toISOString().split('T')[0]
    };

    if (editingId) {
      updateIdeas(ideas.map(i => i.id === editingId ? newIdea : i));
    } else {
      updateIdeas([newIdea, ...ideas]);
    }

    setShowModal(false);
  };

  const handleDeleteIdea = (id: string) => {
    if (confirm('Delete this idea?')) {
      updateIdeas(ideas.filter(i => i.id !== id));
    }
  };

  const convertToProject = (idea: IdeaItem) => {
    const newTask: Task = {
      id: 't_' + Date.now(),
      title: `Project: ${idea.title}`,
      completed: false,
      category: 'Professional',
      priority: 'High',
      moduleSource: 'Idea Vault',
      notes: idea.description
    };

    const updatedIdeas = ideas.map(i => i.id === idea.id ? { ...i, status: 'Converted to Project' as const } : i);
    setAppData({
      ...appData,
      ideas: updatedIdeas,
      tasks: [newTask, ...appData.tasks]
    });
    alert('Idea successfully converted into a Project Task!');
  };

  const convertToGoal = (idea: IdeaItem) => {
    const newGoal: Goal = {
      id: 'gl_' + Date.now(),
      type: 'Monthly',
      title: idea.title,
      category: idea.category,
      progress: 0,
      targetDate: new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
      completed: false,
      goalJournalEntries: [
        {
          id: 'ge_' + Date.now(),
          date: new Date().toISOString().split('T')[0],
          title: 'Converted from Idea Vault',
          description: idea.description,
          category: idea.category,
          progressContribution: 0
        }
      ]
    };

    const updatedIdeas = ideas.map(i => i.id === idea.id ? { ...i, status: 'Converted to Goal' as const } : i);
    setAppData({
      ...appData,
      ideas: updatedIdeas,
      goals: [newGoal, ...appData.goals]
    });
    alert('Idea successfully converted into a Goal!');
  };

  const filteredIdeas = ideas.filter(i => {
    const matchesStatus = selectedStatus === 'All' || i.status === selectedStatus;
    const matchesSearch = searchQuery === '' ||
      i.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      i.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      i.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      i.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-royal via-pink to-royal-light p-10 rounded-3xl text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-1/4 -translate-y-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-2xl space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold uppercase tracking-wider">
            <Sparkles size={14} /> Innovation Studio
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight">Idea Vault | خزنة الأفكار</h1>
          <p className="text-white/90 text-base leading-relaxed">
            Capture sudden sparks of inspiration, organize brainstorms, and seamlessly convert them into actionable projects and goals.
          </p>
          <div className="pt-2">
            <button
              onClick={openNewModal}
              className="flex items-center gap-2 px-6 py-3 bg-white text-royal rounded-2xl font-bold shadow-lg hover:bg-baby/20 transition-all"
            >
              <Plus size={20} /> Capture New Idea
            </button>
          </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white dark:bg-navy p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex gap-2 overflow-x-auto w-full md:w-auto">
          {['All', 'Captured', 'In Progress', 'Converted to Project', 'Converted to Goal'].map(st => (
            <button
              key={st}
              onClick={() => setSelectedStatus(st)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                selectedStatus === st
                  ? 'bg-royal text-white shadow-md'
                  : 'bg-gray-100 dark:bg-navy-light text-gray-700 dark:text-gray-300 hover:bg-gray-200'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search ideas, tags..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-royal"
          />
        </div>
      </div>

      {/* Ideas Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredIdeas.length === 0 ? (
          <div className="col-span-full py-16 text-center text-gray-400 bg-white dark:bg-navy rounded-3xl border border-gray-100 dark:border-navy-light">
            <Lightbulb size={48} className="mx-auto mb-3 opacity-40" />
            <p className="text-lg font-medium">No ideas found.</p>
            <button onClick={openNewModal} className="mt-4 px-4 py-2 bg-royal text-white rounded-xl text-sm font-medium">
              Capture First Idea
            </button>
          </div>
        ) : (
          filteredIdeas.map(idea => (
            <div key={idea.id} className="bg-white dark:bg-navy p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light flex flex-col justify-between space-y-6 group hover:shadow-md transition-all">
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-xs font-semibold px-3 py-1 bg-royal/10 text-royal rounded-full">{idea.category}</span>
                    <span className="text-xs font-bold px-2.5 py-1 bg-pink/10 text-pink rounded-full ml-2">{idea.status}</span>
                  </div>
                  <div className="flex gap-1">
                    <button onClick={() => openEditModal(idea)} className="p-2 hover:bg-gray-100 dark:hover:bg-navy-light rounded-xl text-gray-500">
                      <Edit3 size={16} />
                    </button>
                    <button onClick={() => handleDeleteIdea(idea.id)} className="p-2 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-xl text-red-500">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-navy dark:text-white">{idea.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{idea.description}</p>

                {idea.tags && idea.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {idea.tags.map(t => (
                      <span key={t} className="text-[10px] bg-baby/30 dark:bg-navy-light text-royal dark:text-baby px-2.5 py-0.5 rounded-full font-medium">
                        #{t}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Conversion Buttons */}
              <div className="flex gap-2 pt-4 border-t border-gray-100 dark:border-navy-light">
                <button
                  onClick={() => convertToProject(idea)}
                  className="flex-1 py-2 bg-royal/10 hover:bg-royal hover:text-white text-royal rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1"
                >
                  <ArrowRight size={14} /> To Project
                </button>
                <button
                  onClick={() => convertToGoal(idea)}
                  className="flex-1 py-2 bg-pink/10 hover:bg-pink hover:text-white text-pink rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1"
                >
                  <Check size={14} /> To Goal
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* MODAL: ADD / EDIT IDEA */}
      {showModal && (
        <div className="fixed inset-0 bg-navy/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-navy max-w-xl w-full rounded-3xl shadow-2xl border border-gray-100 dark:border-navy-light p-6 space-y-5">
            <h3 className="text-xl font-bold text-navy dark:text-white">{editingId ? 'Edit Idea' : 'Capture New Idea'}</h3>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Idea Title</label>
              <input
                type="text"
                placeholder="e.g. AI-Powered Quranic Tadabbur Assistant"
                value={title}
                onChange={e => setTitle(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Category</label>
                <input
                  type="text"
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Status</label>
                <select
                  value={status}
                  onChange={e => setStatus(e.target.value as any)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-bold text-navy dark:text-white"
                >
                  <option value="Captured">Captured</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Converted to Project">Converted to Project</option>
                  <option value="Converted to Goal">Converted to Goal</option>
                  <option value="Archived">Archived</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Description</label>
              <textarea
                rows={4}
                placeholder="Detailed thoughts, architecture, or scope..."
                value={description}
                onChange={e => setDescription(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Tags (comma separated)</label>
              <input
                type="text"
                placeholder="ai, deen, rag"
                value={tagsInput}
                onChange={e => setTagsInput(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button onClick={() => setShowModal(false)} className="px-5 py-2.5 bg-gray-100 dark:bg-navy-light rounded-2xl text-sm font-medium text-gray-600">Cancel</button>
              <button onClick={handleSaveIdea} className="px-6 py-2.5 bg-royal text-white rounded-2xl text-sm font-bold shadow-md">Save Idea</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
