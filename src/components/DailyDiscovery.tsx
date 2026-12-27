import { useState } from 'react';
import { AppData, DailyDiscoveryItem } from '../types';
import { Lightbulb, Plus, Trash2, Edit3, Search, Sparkles, BookOpen } from 'lucide-react';

interface DailyDiscoveryProps {
  appData: AppData;
  setAppData: (data: AppData) => void;
}

export default function DailyDiscovery({ appData, setAppData }: DailyDiscoveryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const isAr = appData.language === 'ar';

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Science');
  const [explanation, setExplanation] = useState('');
  const [sourceReference, setSourceReference] = useState('');
  const [personalReflection, setPersonalReflection] = useState('');
  const [relatedTopics, setRelatedTopics] = useState('');

  const discoveries = appData.dailyDiscoveryItems || [];

  const updateDiscoveries = (updated: DailyDiscoveryItem[]) => {
    setAppData({ ...appData, dailyDiscoveryItems: updated });
  };

  const openNewModal = () => {
    setEditingId(null);
    setDate(new Date().toISOString().split('T')[0]);
    setTitle('');
    setCategory('Science');
    setExplanation('');
    setSourceReference('');
    setPersonalReflection('');
    setRelatedTopics('');
    setShowModal(true);
  };

  const openEditModal = (item: DailyDiscoveryItem) => {
    setEditingId(item.id);
    setDate(item.date);
    setTitle(item.title);
    setCategory(item.category);
    setExplanation(item.explanation);
    setSourceReference(item.sourceReference);
    setPersonalReflection(item.personalReflection);
    setRelatedTopics(item.relatedTopics.join(', '));
    setShowModal(true);
  };

  const handleSaveDiscovery = () => {
    if (!title.trim() || !explanation.trim()) {
      alert(isAr ? 'الرجاء إدخال العنوان والشرح.' : 'Please enter a title and explanation.');
      return;
    }

    const topicsArr = relatedTopics.split(',').map(s => s.trim()).filter(Boolean);

    const newItem: DailyDiscoveryItem = {
      id: editingId || ('dd_' + Date.now()),
      date,
      title,
      category,
      explanation,
      sourceReference,
      personalReflection,
      relatedTopics: topicsArr
    };

    if (editingId) {
      updateDiscoveries(discoveries.map(d => d.id === editingId ? newItem : d));
    } else {
      updateDiscoveries([newItem, ...discoveries]);
    }

    setShowModal(false);
  };

  const handleDeleteDiscovery = (id: string) => {
    if (confirm(isAr ? 'حذف هذا الاكتشاف اليومي؟' : 'Delete this daily discovery?')) {
      updateDiscoveries(discoveries.filter(d => d.id !== id));
    }
  };

  const categories = ['All', 'Science', 'Technology', 'Literature', 'History', 'Psychology', 'General Knowledge'];

  const filteredDiscoveries = discoveries.filter(d => {
    const matchesCat = selectedCategory === 'All' || d.category === selectedCategory;
    const matchesSearch = searchQuery === '' ||
      d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.explanation.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.personalReflection.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.date.includes(searchQuery);
    return matchesCat && matchesSearch;
  }).sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-royal via-pink to-royal-light p-10 rounded-3xl text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-1/4 -translate-y-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-2xl space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold uppercase tracking-wider">
            <Sparkles size={14} /> {isAr ? 'النمو الفكري' : 'Intellectual Growth'}
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight">
            {isAr ? 'الاكتشاف اليومي' : 'Daily Discovery'}
          </h1>
          <p className="text-white/90 text-base leading-relaxed">
            {isAr
              ? 'تسجيل اكتشاف فكري هادف واحد كل يوم عبر العلوم والتكنولوجيا والأدب والتاريخ والفلسفة. ذاتي ومحلي بالكامل.'
              : 'Record one meaningful intellectual discovery each day across science, technology, literature, history, and philosophy. Offline-first and manually curated.'}
          </p>
          <div className="pt-2">
            <button
              onClick={openNewModal}
              className="flex items-center gap-2 px-6 py-3 bg-white text-royal rounded-2xl font-bold shadow-lg hover:bg-baby/20 transition-all"
            >
              <Plus size={20} /> {isAr ? 'حفظ اكتشاف اليوم' : "Save Today's Discovery"}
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
            placeholder={isAr ? 'البحث في الاكتشافات...' : 'Search discoveries...'}
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-royal"
          />
        </div>
      </div>

      {/* Discoveries List */}
      <div className="bg-white dark:bg-navy p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light space-y-6">
        <h3 className="text-2xl font-bold text-navy dark:text-white flex items-center gap-2">
          <Lightbulb size={22} className="text-royal" /> {isAr ? 'الاكتشافات الفكرية' : 'Intellectual Discoveries'}
        </h3>

        {filteredDiscoveries.length === 0 ? (
          <div className="py-16 text-center text-gray-400">
            <Lightbulb size={48} className="mx-auto mb-3 opacity-40" />
            <p className="text-lg font-medium">{isAr ? 'لا توجد اكتشافات مسجلة.' : 'No discoveries recorded.'}</p>
            <button onClick={openNewModal} className="mt-4 px-4 py-2 bg-royal text-white rounded-xl text-sm font-medium">
              {isAr ? 'حفظ الاكتشاف الأول' : 'Save First Discovery'}
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredDiscoveries.map(item => (
              <div key={item.id} className="bg-gray-50 dark:bg-navy-light/40 p-6 rounded-3xl border border-gray-100 dark:border-navy-light space-y-4 relative group">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-semibold px-3 py-1 bg-royal/10 text-royal rounded-full">{item.date}</span>
                    <span className="text-xs font-bold px-3 py-1 bg-pink/10 text-pink rounded-full">{item.category}</span>
                  </div>
                  <div className="flex gap-1">
                    <button onClick={() => openEditModal(item)} className="p-2 hover:bg-gray-200 dark:hover:bg-navy-light rounded-xl text-gray-500">
                      <Edit3 size={16} />
                    </button>
                    <button onClick={() => handleDeleteDiscovery(item.id)} className="p-2 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-xl text-red-500">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                <h4 className="text-xl font-bold text-navy dark:text-white">{item.title}</h4>

                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-gray-400 uppercase">{isAr ? 'الشرح / المفاهيم' : 'Explanation / Concept'}</span>
                  <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed bg-white dark:bg-navy p-4 rounded-2xl border border-gray-100 dark:border-navy-light">{item.explanation}</p>
                </div>

                {item.personalReflection && (
                  <div className="bg-royal/5 p-4 rounded-2xl border border-royal/10 space-y-1">
                    <span className="text-[10px] font-bold text-royal uppercase">{isAr ? 'التأمل الشخصي' : 'Personal Reflection'}</span>
                    <p className="text-xs text-navy dark:text-white italic">{item.personalReflection}</p>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  {item.sourceReference && (
                    <span className="text-xs text-gray-500 font-medium flex items-center gap-1">
                      <BookOpen size={14} /> {isAr ? 'المصدر: ' : 'Source: '}{item.sourceReference}
                    </span>
                  )}
                  {item.relatedTopics.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {item.relatedTopics.map((top, i) => (
                        <span key={i} className="text-[10px] font-bold px-2 py-0.5 bg-white dark:bg-navy text-navy dark:text-softwhite rounded-md border border-gray-200 dark:border-navy-light">
                          #{top}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* MODAL: ADD / EDIT DISCOVERY */}
      {showModal && (
        <div className="fixed inset-0 bg-navy/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-navy max-w-xl w-full rounded-3xl shadow-2xl border border-gray-100 dark:border-navy-light p-6 space-y-5 max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold text-navy dark:text-white">
              {editingId ? (isAr ? 'تعديل الاكتشاف' : 'Edit Discovery') : (isAr ? 'اكتشاف فكري جديد' : 'New Intellectual Discovery')}
            </h3>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'عنوان الاكتشاف / المفهوم' : 'Discovery Title / Concept'}</label>
              <input
                type="text"
                placeholder="e.g. Hebbian Learning Theory"
                value={title}
                onChange={e => setTitle(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'الفئة' : 'Category'}</label>
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-bold text-navy dark:text-white"
                >
                  <option value="Science">Science</option>
                  <option value="Technology">Technology</option>
                  <option value="Literature">Literature</option>
                  <option value="History">History</option>
                  <option value="Psychology">Psychology</option>
                  <option value="General Knowledge">General Knowledge</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'التاريخ' : 'Date'}</label>
                <input
                  type="date"
                  value={date}
                  onChange={e => setDate(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'شرح موجز' : 'Short Explanation'}</label>
              <textarea
                rows={3}
                placeholder={isAr ? 'شرح واضح للمفهوم أو الفكرة...' : 'Clear explanation of the concept or idea...'}
                value={explanation}
                onChange={e => setExplanation(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'التأمل الشخصي' : 'Personal Reflection'}</label>
              <textarea
                rows={2}
                placeholder={isAr ? 'لماذا يهم هذا؟ كيف ترتبط بدراستك؟' : 'Why does this matter? How does it connect to your studies?'}
                value={personalReflection}
                onChange={e => setPersonalReflection(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal resize-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'المصدر / المرجع' : 'Source / Reference'}</label>
                <input
                  type="text"
                  placeholder="Book title, author, or URL"
                  value={sourceReference}
                  onChange={e => setSourceReference(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'المواضيع ذات الصلة (مفصولة بفاصلة)' : 'Related Topics (Comma separated)'}</label>
                <input
                  type="text"
                  placeholder="neuroscience, psychology"
                  value={relatedTopics}
                  onChange={e => setRelatedTopics(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button onClick={() => setShowModal(false)} className="px-5 py-2.5 bg-gray-100 dark:bg-navy-light rounded-2xl text-sm font-medium text-gray-600">{isAr ? 'إلغاء' : 'Cancel'}</button>
              <button onClick={handleSaveDiscovery} className="px-6 py-2.5 bg-royal text-white rounded-2xl text-sm font-bold shadow-md">{isAr ? 'حفظ الاكتشاف' : 'Save Discovery'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
