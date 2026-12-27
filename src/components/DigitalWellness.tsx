import { useState } from 'react';
import { AppData, DigitalWellnessItem } from '../types';
import { Plus, Trash2, Edit3, Search, Sparkles, Smartphone, ShieldCheck, Clock } from 'lucide-react';

interface DigitalWellnessProps {
  appData: AppData;
  setAppData: (data: AppData) => void;
}

export default function DigitalWellness({ appData, setAppData }: DigitalWellnessProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const isAr = appData.language === 'ar';

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [studyTimeHours, setStudyTimeHours] = useState('4');
  const [screenTimeObservations, setScreenTimeObservations] = useState('');
  const [meaningfulActivitiesTime, setMeaningfulActivitiesTime] = useState('3');
  const [distractionsNotes, setDistractionsNotes] = useState('');
  const [phoneFreeMinutes, setPhoneFreeMinutes] = useState('120');
  const [weeklyReflection, setWeeklyReflection] = useState('');

  const items = appData.digitalWellnessItems || [];

  const updateItems = (updated: DigitalWellnessItem[]) => {
    setAppData({ ...appData, digitalWellnessItems: updated });
  };

  const openNewModal = () => {
    setEditingId(null);
    setDate(new Date().toISOString().split('T')[0]);
    setStudyTimeHours('4');
    setScreenTimeObservations('');
    setMeaningfulActivitiesTime('3');
    setDistractionsNotes('');
    setPhoneFreeMinutes('120');
    setWeeklyReflection('');
    setShowModal(true);
  };

  const openEditModal = (item: DigitalWellnessItem) => {
    setEditingId(item.id);
    setDate(item.date);
    setStudyTimeHours(String(item.studyTimeHours));
    setScreenTimeObservations(item.screenTimeObservations);
    setMeaningfulActivitiesTime(String(item.meaningfulActivitiesTime));
    setDistractionsNotes(item.distractionsNotes);
    setPhoneFreeMinutes(String(item.phoneFreeMinutes));
    setWeeklyReflection(item.weeklyReflection);
    setShowModal(true);
  };

  const handleSaveItem = () => {
    const newItem: DigitalWellnessItem = {
      id: editingId || ('dw_' + Date.now()),
      date,
      studyTimeHours: parseFloat(studyTimeHours) || 0,
      screenTimeObservations,
      meaningfulActivitiesTime: parseFloat(meaningfulActivitiesTime) || 0,
      distractionsNotes,
      phoneFreeMinutes: parseInt(phoneFreeMinutes) || 0,
      weeklyReflection
    };

    if (editingId) {
      updateItems(items.map(i => i.id === editingId ? newItem : i));
    } else {
      updateItems([newItem, ...items]);
    }

    setShowModal(false);
  };

  const handleDeleteItem = (id: string) => {
    if (confirm(isAr ? 'حذف سجل العافية الرقمية هذا؟' : 'Delete this digital wellness entry?')) {
      updateItems(items.filter(i => i.id !== id));
    }
  };

  const filteredItems = items.filter(i =>
    searchQuery === '' ||
    i.date.includes(searchQuery) ||
    i.screenTimeObservations.toLowerCase().includes(searchQuery.toLowerCase()) ||
    i.weeklyReflection.toLowerCase().includes(searchQuery.toLowerCase())
  ).sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-royal via-pink to-royal-light p-10 rounded-3xl text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-1/4 -translate-y-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-2xl space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold uppercase tracking-wider">
            <Sparkles size={14} /> {isAr ? 'عادات التقنية الواعية' : 'Mindful Technology Habits'}
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight">
            {isAr ? 'العافية الرقمية' : 'Digital Wellness'}
          </h1>
          <p className="text-white/90 text-base leading-relaxed">
            {isAr
              ? 'التتبع اليدوي المحلي لساعات الدراسة، وملاحظات وقت الشاشة، وفترات خلو الهاتف، والتأملات الأسبوعية.'
              : 'Manual local tracking of study hours, screen-time observations, phone-free periods, and weekly reflections. No fake background device monitoring.'}
          </p>
          <div className="pt-2">
            <button
              onClick={openNewModal}
              className="flex items-center gap-2 px-6 py-3 bg-white text-royal rounded-2xl font-bold shadow-lg hover:bg-baby/20 transition-all"
            >
              <Plus size={20} /> {isAr ? 'تسجيل سجل العافية الرقمية' : 'Log Digital Wellness Record'}
            </button>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white dark:bg-navy p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light flex items-center justify-between gap-4">
        <div className="text-sm font-bold text-navy dark:text-white flex items-center gap-2">
          <Smartphone size={18} className="text-royal" /> {isAr ? `سجلات العافية (${items.length})` : `Wellness Logs (${items.length})`}
        </div>
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
          <input
            type="text"
            placeholder={isAr ? 'البحث في السجلات...' : 'Search records by date or note...'}
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-royal"
          />
        </div>
      </div>

      {/* Wellness Records Grid */}
      <div className="bg-white dark:bg-navy p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light space-y-6">
        {filteredItems.length === 0 ? (
          <div className="py-16 text-center text-gray-400">
            <ShieldCheck size={48} className="mx-auto mb-3 opacity-40" />
            <p className="text-lg font-medium">{isAr ? 'لا توجد سجلات عافية رقمية.' : 'No digital wellness logs found.'}</p>
            <button onClick={openNewModal} className="mt-4 px-4 py-2 bg-royal text-white rounded-xl text-sm font-medium">
              {isAr ? 'إضافة السجل الأول' : 'Add First Log'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredItems.map(item => (
              <div key={item.id} className="bg-gray-50 dark:bg-navy-light/40 p-6 rounded-3xl border border-gray-100 dark:border-navy-light space-y-4 relative group">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold px-3 py-1 bg-royal/10 text-royal rounded-full flex items-center gap-1">
                    <Clock size={12} /> {item.date}
                  </span>
                  <div className="flex gap-1">
                    <button onClick={() => openEditModal(item)} className="p-2 hover:bg-gray-200 dark:hover:bg-navy-light rounded-xl text-gray-500">
                      <Edit3 size={16} />
                    </button>
                    <button onClick={() => handleDeleteItem(item.id)} className="p-2 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-xl text-red-500">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="bg-white dark:bg-navy p-3 rounded-2xl border border-gray-100 dark:border-navy-light">
                    <span className="text-[10px] text-gray-400 font-bold uppercase">{isAr ? 'وقت الدراسة' : 'Study Time'}</span>
                    <p className="text-lg font-extrabold text-royal mt-0.5">{item.studyTimeHours}h</p>
                  </div>
                  <div className="bg-white dark:bg-navy p-3 rounded-2xl border border-gray-100 dark:border-navy-light">
                    <span className="text-[10px] text-gray-400 font-bold uppercase">{isAr ? 'الأنشطة الهادفة' : 'Meaningful'}</span>
                    <p className="text-lg font-extrabold text-pink mt-0.5">{item.meaningfulActivitiesTime}h</p>
                  </div>
                  <div className="bg-white dark:bg-navy p-3 rounded-2xl border border-gray-100 dark:border-navy-light">
                    <span className="text-[10px] text-gray-400 font-bold uppercase">{isAr ? 'بدون هاتف' : 'Phone-Free'}</span>
                    <p className="text-lg font-extrabold text-navy dark:text-white mt-0.5">{item.phoneFreeMinutes}m</p>
                  </div>
                </div>

                {item.screenTimeObservations && (
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-gray-400 uppercase">{isAr ? 'ملاحظات وقت الشاشة' : 'Screen-Time Observations'}</span>
                    <p className="text-xs text-gray-700 dark:text-gray-300">{item.screenTimeObservations}</p>
                  </div>
                )}

                {item.distractionsNotes && (
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-gray-400 uppercase">{isAr ? 'المشتتات الرقمية المسجلة' : 'Digital Distractions Noted'}</span>
                    <p className="text-xs text-gray-700 dark:text-gray-300">{item.distractionsNotes}</p>
                  </div>
                )}

                {item.weeklyReflection && (
                  <div className="bg-royal/5 p-4 rounded-2xl border border-royal/10 space-y-1">
                    <span className="text-[10px] font-bold text-royal uppercase">{isAr ? 'التأمل الرقمي الأسبوعي' : 'Weekly Digital Reflection'}</span>
                    <p className="text-xs text-navy dark:text-white">{item.weeklyReflection}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* MODAL: ADD / EDIT DIGITAL WELLNESS */}
      {showModal && (
        <div className="fixed inset-0 bg-navy/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-navy max-w-xl w-full rounded-3xl shadow-2xl border border-gray-100 dark:border-navy-light p-6 space-y-5 max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold text-navy dark:text-white">
              {editingId ? (isAr ? 'تعديل سجل العافية' : 'Edit Wellness Log') : (isAr ? 'سجل عافية جديد' : 'New Wellness Log')}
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

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'وقت الدراسة (ساعات)' : 'Study Time (Hours)'}</label>
                <input
                  type="number"
                  step="0.5"
                  value={studyTimeHours}
                  onChange={e => setStudyTimeHours(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'الأنشطة الهادفة (ساعات)' : 'Meaningful (Hours)'}</label>
                <input
                  type="number"
                  step="0.5"
                  value={meaningfulActivitiesTime}
                  onChange={e => setMeaningfulActivitiesTime(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'فترة خلو الهاتف (دائق)' : 'Phone-Free (Mins)'}</label>
                <input
                  type="number"
                  value={phoneFreeMinutes}
                  onChange={e => setPhoneFreeMinutes(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'ملاحظات وقت الشاشة' : 'Screen-Time Observations'}</label>
              <textarea
                rows={2}
                placeholder={isAr ? 'ما الذي لاحظته حول استخدامك لجهازك؟' : 'What did you notice about your device usage?'}
                value={screenTimeObservations}
                onChange={e => setScreenTimeObservations(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'المشتتات الرقمية المسجلة' : 'Digital Distractions Noted'}</label>
              <textarea
                rows={2}
                placeholder={isAr ? 'التطبيقات أو العادات التي تسبب تشتتاً...' : 'Apps or habits that caused friction...'}
                value={distractionsNotes}
                onChange={e => setDistractionsNotes(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'التأمل الرقمي الأسبوعي' : 'Weekly Digital Reflection'}</label>
              <textarea
                rows={3}
                placeholder={isAr ? 'الحدود الرقمية الواعية والدروس المستفادة...' : 'Intentional digital boundaries and takeaways...'}
                value={weeklyReflection}
                onChange={e => setWeeklyReflection(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal resize-none"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button onClick={() => setShowModal(false)} className="px-5 py-2.5 bg-gray-100 dark:bg-navy-light rounded-2xl text-sm font-medium text-gray-600">{isAr ? 'إلغاء' : 'Cancel'}</button>
              <button onClick={handleSaveItem} className="px-6 py-2.5 bg-royal text-white rounded-2xl text-sm font-bold shadow-md">{isAr ? 'حفظ السجل' : 'Save Record'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
