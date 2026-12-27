import { useState } from 'react';
import { AppData, TimelineEvent } from '../types';
import { History, Plus, Trash2, Edit3, Search, Calendar, Sparkles, ExternalLink } from 'lucide-react';

interface LifeTimelineProps {
  appData: AppData;
  setAppData: (data: AppData) => void;
}

export default function LifeTimeline({ appData, setAppData }: LifeTimelineProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const isAr = appData.language === 'ar';

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [category, setCategory] = useState('Academic');
  const [description, setDescription] = useState('');
  const [attachmentUrl, setAttachmentUrl] = useState('');

  const timelineEvents = appData.timelineEvents || [];

  const updateEvents = (updated: TimelineEvent[]) => {
    setAppData({ ...appData, timelineEvents: updated });
  };

  const openNewModal = () => {
    setEditingId(null);
    setTitle('');
    setDate(new Date().toISOString().split('T')[0]);
    setCategory('Academic');
    setDescription('');
    setAttachmentUrl('');
    setShowModal(true);
  };

  const openEditModal = (ev: TimelineEvent) => {
    setEditingId(ev.id);
    setTitle(ev.title);
    setDate(ev.date);
    setCategory(ev.category);
    setDescription(ev.description);
    setAttachmentUrl(ev.attachmentUrl || '');
    setShowModal(true);
  };

  const handleSaveEvent = () => {
    if (!title.trim() || !description.trim()) {
      alert(isAr ? 'الرجاء إدخال العنوان والوصف.' : 'Please enter a title and description.');
      return;
    }

    const newEvent: TimelineEvent = {
      id: editingId || ('te_' + Date.now()),
      date,
      title,
      category,
      description,
      attachmentUrl: attachmentUrl.trim() ? attachmentUrl : undefined
    };

    if (editingId) {
      updateEvents(timelineEvents.map(e => e.id === editingId ? newEvent : e));
    } else {
      updateEvents([newEvent, ...timelineEvents]);
    }

    setShowModal(false);
  };

  const handleDeleteEvent = (id: string) => {
    if (confirm(isAr ? 'حذف الحدث الزمني؟' : 'Delete this timeline event?')) {
      updateEvents(timelineEvents.filter(e => e.id !== id));
    }
  };

  const derivedEvents: TimelineEvent[] = [
    ...timelineEvents,
    ...(appData.memories || []).map(m => ({
      id: `mem_derived_${m.id}`,
      date: m.date,
      title: m.title,
      category: 'Memory',
      description: m.description
    })),
    ...(appData.goals || []).filter(g => g.completed).map(g => ({
      id: `goal_derived_${g.id}`,
      date: g.targetDate || '2027-01-01',
      title: `${isAr ? 'هدف محقق: ' : 'Goal Achieved: '}${g.title}`,
      category: 'Goal',
      description: `${isAr ? 'تم إنجاز الهدف بنجاح في فئة ' : 'Successfully completed goal in category '}${g.category}.`
    }))
  ];

  const categories = ['All', 'Academic', 'Project', 'Goal', 'Book', 'Journal', 'Memory', 'Deen', 'Finance', 'Personal', 'System'];

  const filteredEvents = derivedEvents.filter(ev => {
    const matchesCategory = selectedCategory === 'All' || ev.category === selectedCategory;
    const matchesSearch = searchQuery === '' ||
      ev.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ev.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ev.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ev.date.includes(searchQuery);
    return matchesCategory && matchesSearch;
  }).sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-royal via-pink to-royal-light p-10 rounded-3xl text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-1/4 -translate-y-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-2xl space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold uppercase tracking-wider">
            <Sparkles size={14} /> {isAr ? 'التطور الزمني' : 'Chronological Progression'}
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight">
            {isAr ? 'جدول الحياة الزمني' : 'Life Timeline'}
          </h1>
          <p className="text-white/90 text-base leading-relaxed">
            {isAr
              ? 'ربط المعالم الهامة عبر الإنجازات الأكاديمية والأهداف والمشاريع والكتب والذكريات في خط زمني موحد.'
              : 'Connect important milestones across academic achievements, goal completions, projects, readings, and personal memories in one unified chronological timeline.'}
          </p>
          <div className="pt-2">
            <button
              onClick={openNewModal}
              className="flex items-center gap-2 px-6 py-3 bg-white text-royal rounded-2xl font-bold shadow-lg hover:bg-baby/20 transition-all"
            >
              <Plus size={20} /> {isAr ? 'إضافة حدث زمني' : 'Add Timeline Event'}
            </button>
          </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white dark:bg-navy p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                selectedCategory === cat ? 'bg-royal text-white shadow-md' : 'bg-gray-100 dark:bg-navy-light text-gray-700 dark:text-gray-300 hover:bg-baby/20'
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
            placeholder={isAr ? 'البحث في الأحداث...' : 'Search timeline events...'}
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-royal"
          />
        </div>
      </div>

      {/* Timeline View */}
      <div className="bg-white dark:bg-navy p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light space-y-6">
        <h3 className="text-2xl font-bold text-navy dark:text-white">
          {isAr ? 'السجل الزمني' : 'Chronological Record'}
        </h3>
        {filteredEvents.length === 0 ? (
          <div className="py-16 text-center text-gray-400">
            <History size={48} className="mx-auto mb-3 opacity-40" />
            <p className="text-lg font-medium">{isAr ? 'لا توجد أحداث زمنية.' : 'No timeline events found.'}</p>
            <button onClick={openNewModal} className="mt-4 px-4 py-2 bg-royal text-white rounded-xl text-sm font-medium">
              {isAr ? 'إضافة الحدث الأول' : 'Add First Event'}
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredEvents.map((ev, index) => {
              const isDerived = ev.id.startsWith('mem_derived_') || ev.id.startsWith('goal_derived_');
              return (
                <div key={ev.id} className="flex gap-6 items-start group">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-royal to-pink text-white flex items-center justify-center font-bold text-sm shadow-md">
                      {ev.category === 'Academic' ? '🎓' : ev.category === 'Goal' ? '🎯' : ev.category === 'Book' ? '📖' : ev.category === 'Memory' ? '✨' : '📌'}
                    </div>
                    {index < filteredEvents.length - 1 && (
                      <div className="w-0.5 h-full bg-gray-200 dark:bg-navy-light my-2 min-h-[4rem]" />
                    )}
                  </div>
                  <div className="flex-1 bg-gray-50 dark:bg-navy-light/40 p-6 rounded-3xl border border-gray-100 dark:border-navy-light space-y-3 relative group/card">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-semibold px-3 py-1 bg-royal/10 text-royal rounded-full flex items-center gap-1">
                          <Calendar size={12} /> {ev.date}
                        </span>
                        <span className="text-xs font-bold px-2.5 py-1 bg-pink/10 text-pink rounded-full">{ev.category}</span>
                        {isDerived && <span className="text-[10px] text-gray-400 italic">({isAr ? 'مزامنة تلقائية' : 'Auto-synced'})</span>}
                      </div>
                      {!isDerived && (
                        <div className="flex gap-1">
                          <button onClick={() => openEditModal(ev)} className="p-2 hover:bg-gray-200 dark:hover:bg-navy-light rounded-xl text-gray-500">
                            <Edit3 size={16} />
                          </button>
                          <button onClick={() => handleDeleteEvent(ev.id)} className="p-2 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-xl text-red-500">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      )}
                    </div>
                    <h4 className="text-xl font-bold text-navy dark:text-white">{ev.title}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{ev.description}</p>
                    {ev.attachmentUrl && (
                      <div className="pt-2">
                        <a
                          href={ev.attachmentUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-royal hover:underline"
                        >
                          <ExternalLink size={14} /> {isAr ? 'عرض رابط المرفق' : 'View Attachment Link'}
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* MODAL: ADD / EDIT TIMELINE EVENT */}
      {showModal && (
        <div className="fixed inset-0 bg-navy/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-navy max-w-xl w-full rounded-3xl shadow-2xl border border-gray-100 dark:border-navy-light p-6 space-y-5">
            <h3 className="text-xl font-bold text-navy dark:text-white">
              {editingId ? (isAr ? 'تعديل الحدث الزمني' : 'Edit Timeline Event') : (isAr ? 'إضافة حدث زمني' : 'Add Timeline Event')}
            </h3>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'عنوان الحدث' : 'Event Title'}</label>
              <input
                type="text"
                placeholder="e.g. Completed Industrial Automation Project"
                value={title}
                onChange={e => setTitle(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'التاريخ' : 'Date'}</label>
                <input
                  type="date"
                  value={date}
                  onChange={e => setDate(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'الفئة' : 'Category'}</label>
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-bold text-navy dark:text-white"
                >
                  <option value="Academic">Academic</option>
                  <option value="Project">Project</option>
                  <option value="Goal">Goal</option>
                  <option value="Book">Book</option>
                  <option value="Journal">Journal</option>
                  <option value="Memory">Memory</option>
                  <option value="Deen">Deen</option>
                  <option value="Finance">Finance</option>
                  <option value="Personal">Personal</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'الوصف' : 'Description'}</label>
              <textarea
                rows={4}
                placeholder={isAr ? 'صف هذا المعلم أو الحدث...' : 'Describe this milestone or event...'}
                value={description}
                onChange={e => setDescription(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'رابط المرفق (اختياري)' : 'Attachment URL (Optional)'}</label>
              <input
                type="text"
                placeholder="https://github.com/... or document link"
                value={attachmentUrl}
                onChange={e => setAttachmentUrl(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button onClick={() => setShowModal(false)} className="px-5 py-2.5 bg-gray-100 dark:bg-navy-light rounded-2xl text-sm font-medium text-gray-600">{isAr ? 'إلغاء' : 'Cancel'}</button>
              <button onClick={handleSaveEvent} className="px-6 py-2.5 bg-royal text-white rounded-2xl text-sm font-bold shadow-md">{isAr ? 'حفظ الحدث' : 'Save Event'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
