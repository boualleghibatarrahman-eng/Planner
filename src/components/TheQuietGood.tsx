import { useState } from 'react';
import { AppData, QuietGoodItem } from '../types';
import { Heart, Plus, Trash2, Edit3, Search, Calendar, Sparkles } from 'lucide-react';

interface TheQuietGoodProps {
  appData: AppData;
  setAppData: (data: AppData) => void;
}

export default function TheQuietGood({ appData, setAppData }: TheQuietGoodProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const isAr = appData.language === 'ar';

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [note, setNote] = useState('');

  const items = appData.quietGoodItems || [];

  const updateItems = (updated: QuietGoodItem[]) => {
    setAppData({ ...appData, quietGoodItems: updated });
  };

  const openNewModal = () => {
    setEditingId(null);
    setDate(new Date().toISOString().split('T')[0]);
    setNote('');
    setShowModal(true);
  };

  const openEditModal = (item: QuietGoodItem) => {
    setEditingId(item.id);
    setDate(item.date);
    setNote(item.note);
    setShowModal(true);
  };

  const handleSaveItem = () => {
    if (!note.trim()) {
      alert(isAr ? 'الرجاء إدخال ملاحظة لعملك الصامت.' : 'Please enter a note for your quiet good deed.');
      return;
    }

    const newItem: QuietGoodItem = {
      id: editingId || ('qg_' + Date.now()),
      date,
      note
    };

    if (editingId) {
      updateItems(items.map(i => i.id === editingId ? newItem : i));
    } else {
      updateItems([newItem, ...items]);
    }

    setShowModal(false);
  };

  const handleDeleteItem = (id: string) => {
    if (confirm(isAr ? 'حذف هذا السجل؟' : 'Delete this entry?')) {
      updateItems(items.filter(i => i.id !== id));
    }
  };

  const filteredItems = items.filter(i =>
    searchQuery === '' ||
    i.note.toLowerCase().includes(searchQuery.toLowerCase()) ||
    i.date.includes(searchQuery)
  ).sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-royal via-pink to-royal-light p-10 rounded-3xl text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-1/4 -translate-y-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-2xl space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold uppercase tracking-wider">
            <Sparkles size={14} /> {isAr ? 'ملاذ التأمل الخاص' : 'Private Reflection Sanctuary'}
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight">
            {isAr ? 'العمل الصامت' : 'The Quiet Good'}
          </h1>
          <p className="text-white/90 text-base leading-relaxed">
            {isAr
              ? 'مساحة خاصة وخفيفة لتوثيق أعمال البر الصغيرة والخير الصامت. بلا نقاط أو مستويات أو مشاركة عامة أو مكافآت. للتأمل الروحي الشخصي فقط.'
              : 'A private, minimal space for documenting small acts of kindness and good deeds. No points, streaks, rankings, public sharing, or rewards. Purely for personal spiritual reflection.'}
          </p>
          <div className="pt-2">
            <button
              onClick={openNewModal}
              className="flex items-center gap-2 px-6 py-3 bg-white text-royal rounded-2xl font-bold shadow-lg hover:bg-baby/20 transition-all"
            >
              <Plus size={20} /> {isAr ? 'توثيق عمل صامت' : 'Record Quiet Deed'}
            </button>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white dark:bg-navy p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light flex items-center justify-between gap-4">
        <div className="text-sm font-bold text-navy dark:text-white flex items-center gap-2">
          <Heart size={18} className="text-pink" /> {isAr ? `الأعمال الخاصة (${items.length})` : `Private Deeds (${items.length})`}
        </div>
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
          <input
            type="text"
            placeholder={isAr ? 'البحث في السجلات...' : 'Search records...'}
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-royal"
          />
        </div>
      </div>

      {/* Records List */}
      <div className="bg-white dark:bg-navy p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light space-y-6">
        {filteredItems.length === 0 ? (
          <div className="py-16 text-center text-gray-400">
            <Heart size={48} className="mx-auto mb-3 opacity-40" />
            <p className="text-lg font-medium">{isAr ? 'لا توجد أعمال صامتة مسجلة.' : 'No quiet deeds recorded.'}</p>
            <button onClick={openNewModal} className="mt-4 px-4 py-2 bg-royal text-white rounded-xl text-sm font-medium">
              {isAr ? 'توثيق العمل الأول' : 'Record First Deed'}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredItems.map(item => (
              <div key={item.id} className="bg-gray-50 dark:bg-navy-light/40 p-6 rounded-3xl border border-gray-100 dark:border-navy-light flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-2 flex-1">
                  <span className="text-xs font-semibold px-3 py-1 bg-royal/10 text-royal rounded-full inline-flex items-center gap-1">
                    <Calendar size={12} /> {item.date}
                  </span>
                  <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed font-medium italic">
                    "{item.note}"
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button onClick={() => openEditModal(item)} className="p-2 hover:bg-gray-200 dark:hover:bg-navy-light rounded-xl text-gray-500">
                    <Edit3 size={16} />
                  </button>
                  <button onClick={() => handleDeleteItem(item.id)} className="p-2 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-xl text-red-500">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* MODAL: ADD / EDIT QUIET DEED */}
      {showModal && (
        <div className="fixed inset-0 bg-navy/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-navy max-w-lg w-full rounded-3xl shadow-2xl border border-gray-100 dark:border-navy-light p-6 space-y-5">
            <h3 className="text-xl font-bold text-navy dark:text-white">
              {editingId ? (isAr ? 'تعديل الملاحظة' : 'Edit Deed Note') : (isAr ? 'توثيق عمل صامت' : 'Record Quiet Good Deed')}
            </h3>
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
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'ملاحظة التأمل الخاص' : 'Private Reflection Note'}</label>
              <textarea
                rows={4}
                placeholder={isAr ? 'عمل طيب خفي، إحسان، أو نية خالصة...' : 'A quiet act of kindness, charity, or sincere intention...'}
                value={note}
                onChange={e => setNote(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal resize-none"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button onClick={() => setShowModal(false)} className="px-5 py-2.5 bg-gray-100 dark:bg-navy-light rounded-2xl text-sm font-medium text-gray-600">{isAr ? 'إلغاء' : 'Cancel'}</button>
              <button onClick={handleSaveItem} className="px-6 py-2.5 bg-royal text-white rounded-2xl text-sm font-bold shadow-md">{isAr ? 'حفظ الملاحظة' : 'Save Note'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
