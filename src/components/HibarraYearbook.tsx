import { useState } from 'react';
import { AppData } from '../types';
import { BookOpen, Calendar, Award, Sparkles, CheckCircle2, Bookmark, Printer, Heart } from 'lucide-react';

interface HibarraYearbookProps {
  appData: AppData;
  setAppData: (data: AppData) => void;
}

const MONTHS = [
  { num: '01', name: 'January', arabic: 'يناير' },
  { num: '02', name: 'February', arabic: 'فبراير' },
  { num: '03', name: 'March', arabic: 'مارس' },
  { num: '04', name: 'April', arabic: 'أبريل' },
  { num: '05', name: 'May', arabic: 'مايو' },
  { num: '06', name: 'June', arabic: 'يونيو' },
  { num: '07', name: 'July', arabic: 'يوليو' },
  { num: '08', name: 'August', arabic: 'أغسطس' },
  { num: '09', name: 'September', arabic: 'سبتمبر' },
  { num: '10', name: 'October', arabic: 'أكتوبر' },
  { num: '11', name: 'November', arabic: 'نوفمبر' },
  { num: '12', name: 'December', arabic: 'ديسمبر' },
];

export default function HibarraYearbook({ appData, setAppData }: HibarraYearbookProps) {
  const currentMonthNum = String(new Date().getMonth() + 1).padStart(2, '0');
  const [selectedMonth, setSelectedMonth] = useState<string>(currentMonthNum);
  const isAr = appData.language === 'ar';

  const reflections = appData.yearbookReflections || {};

  const handleUpdateReflection = (monthKey: string, text: string) => {
    setAppData({
      ...appData,
      yearbookReflections: {
        ...reflections,
        [monthKey]: text
      }
    });
  };

  const booksRead = (appData.readingBooks || []).filter(b => b.status === 'Completed').length;
  const learningCompleted = (appData.learningTopics || []).filter(t => t.status === 'Completed').length;
  const goalsCompleted = (appData.goals || []).filter(g => g.completed).length;
  const totalMemories = (appData.memories || []).length;
  const totalJournals = (appData.journalEntries || []).length;

  const monthKey = `2027-${selectedMonth}`;
  const monthMemories = (appData.memories || []).filter(m => m.date.startsWith(monthKey));
  const monthJournals = (appData.journalEntries || []).filter(j => j.date.startsWith(monthKey));
  const monthBooks = (appData.readingBooks || []).filter(b => b.createdAt.startsWith(monthKey));
  const monthTimeline = (appData.timelineEvents || []).filter(t => t.date.startsWith(monthKey));

  const currentMonthObj = MONTHS.find(m => m.num === selectedMonth);
  const currentMonthName = isAr ? (currentMonthObj?.arabic || 'يناير') : (currentMonthObj?.name || 'January');

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-royal via-pink to-royal-light p-10 rounded-3xl text-white shadow-xl relative overflow-hidden print:bg-none print:text-navy print:p-0">
        <div className="absolute right-0 top-0 translate-x-1/4 -translate-y-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-2xl space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold uppercase tracking-wider print:hidden">
            <Sparkles size={14} /> {isAr ? 'الأرشيف السنوي 2027' : 'Annual Digital Archive 2027'}
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight">
            {isAr ? 'كتاب السنة هبارة' : 'Hibarra Yearbook'}
          </h1>
          <p className="text-white/90 dark:text-gray-200 text-base leading-relaxed">
            {isAr
              ? 'أرشيف الملاذ السنوي لعام 2027. يجمع تلقائياً الإنجازات الأكاديمية والأهداف المكتملة والكتب المقروءة والذكريات والتأملات الشهرية.'
              : 'Your 2027 annual sanctuary archive. Automatically aggregating academic achievements, completed goals, books read, cherished memories, and monthly reflections.'}
          </p>
          <div className="pt-2 print:hidden">
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-6 py-3 bg-white text-royal rounded-2xl font-bold shadow-lg hover:bg-baby/20 transition-all"
            >
              <Printer size={18} /> {isAr ? 'طباعة / تصدير التقرير السنوي' : 'Print / Export Annual Report'}
            </button>
          </div>
        </div>
      </div>

      {/* High-Level Annual Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-navy p-6 rounded-3xl border border-gray-100 dark:border-navy-light shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-royal/10 text-royal flex items-center justify-center font-bold">
            <BookOpen size={24} />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-semibold uppercase">{isAr ? 'الكتب المكتملة' : 'Books Completed'}</p>
            <p className="text-2xl font-extrabold text-navy dark:text-white mt-1">{booksRead}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-navy p-6 rounded-3xl border border-gray-100 dark:border-navy-light shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-pink/10 text-pink flex items-center justify-center font-bold">
            <Award size={24} />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-semibold uppercase">{isAr ? 'الأهداف المحققة' : 'Goals Achieved'}</p>
            <p className="text-2xl font-extrabold text-navy dark:text-white mt-1">{goalsCompleted}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-navy p-6 rounded-3xl border border-gray-100 dark:border-navy-light shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-baby/20 text-royal flex items-center justify-center font-bold">
            <Sparkles size={24} />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-semibold uppercase">{isAr ? 'مواضيع التعلم' : 'Learning Topics'}</p>
            <p className="text-2xl font-extrabold text-navy dark:text-white mt-1">{learningCompleted}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-navy p-6 rounded-3xl border border-gray-100 dark:border-navy-light shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-royal/10 text-royal flex items-center justify-center font-bold">
            <Heart size={24} />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-semibold uppercase">{isAr ? 'الذكريات والسجلات' : 'Memories & Entries'}</p>
            <p className="text-2xl font-extrabold text-navy dark:text-white mt-1">{totalMemories + totalJournals}</p>
          </div>
        </div>
      </div>

      {/* Month Selector Tabs */}
      <div className="bg-white dark:bg-navy p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light print:hidden">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">
          {isAr ? 'تصفح حسب شهر 2027' : 'Browse by Month 2027'}
        </h3>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-2">
          {MONTHS.map(m => (
            <button
              key={m.num}
              onClick={() => setSelectedMonth(m.num)}
              className={`py-3 px-2 rounded-2xl text-center transition-all ${
                selectedMonth === m.num
                  ? 'bg-gradient-to-tr from-royal to-pink text-white shadow-md font-bold'
                  : 'bg-gray-50 dark:bg-navy-light text-gray-700 dark:text-gray-300 hover:bg-baby/20'
              }`}
            >
              <div className="text-xs font-semibold">{isAr ? m.arabic : m.name.slice(0, 3)}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Selected Month Deep Dive */}
      <div className="bg-white dark:bg-navy p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 dark:border-navy-light pb-6">
          <div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold px-3 py-1 bg-royal/10 text-royal rounded-full flex items-center gap-1">
                <Calendar size={12} /> 2027 / {selectedMonth}
              </span>
            </div>
            <h2 className="text-3xl font-extrabold text-navy dark:text-white mt-2">
              {isAr ? `أرشيف شهر ${currentMonthName}` : `${currentMonthName} Archive`}
            </h2>
          </div>
        </div>

        {/* Monthly Reflection Editor */}
        <div className="space-y-3 bg-gray-50 dark:bg-navy-light/40 p-6 rounded-3xl border border-gray-100 dark:border-navy-light">
          <h4 className="text-sm font-bold text-navy dark:text-white flex items-center gap-2">
            <Sparkles size={16} className="text-royal" /> {isAr ? 'التأمل والملخص الشهري' : 'Monthly Reflection & Summary'}
          </h4>
          <textarea
            rows={3}
            value={reflections[monthKey] || ''}
            onChange={e => handleUpdateReflection(monthKey, e.target.value)}
            placeholder={isAr ? `اكتب تأملك أو ملخصك لشهر ${currentMonthName} 2027...` : `Write your personal reflection or summary for ${currentMonthName} 2027...`}
            className="w-full p-4 bg-white dark:bg-navy border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal resize-none"
          />
        </div>

        {/* Section: Timeline & Milestones */}
        <div className="space-y-4">
          <h4 className="text-lg font-bold text-navy dark:text-white flex items-center gap-2">
            <Calendar size={18} className="text-royal" /> {isAr ? `المعالم والأحداث في ${currentMonthName}` : `Milestones & Events in ${currentMonthName}`}
          </h4>
          {monthTimeline.length === 0 && monthMemories.length === 0 ? (
            <p className="text-sm text-gray-400 italic">{isAr ? 'لا توجد أحداث أو ذكريات مسجلة لهذا الشهر.' : 'No timeline events or memories recorded for this month yet.'}</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {monthTimeline.map(t => (
                <div key={t.id} className="p-4 bg-gray-50 dark:bg-navy-light/40 rounded-2xl border border-gray-100 dark:border-navy-light space-y-1">
                  <span className="text-[10px] font-bold px-2 py-0.5 bg-royal/10 text-royal rounded-md">{t.category}</span>
                  <h5 className="font-bold text-navy dark:text-white text-sm">{t.title}</h5>
                  <p className="text-xs text-gray-600 dark:text-gray-300">{t.description}</p>
                </div>
              ))}
              {monthMemories.map(m => (
                <div key={m.id} className="p-4 bg-gray-50 dark:bg-navy-light/40 rounded-2xl border border-gray-100 dark:border-navy-light space-y-1">
                  <span className="text-[10px] font-bold px-2 py-0.5 bg-pink/10 text-pink rounded-md">{isAr ? 'ذكرى · ' : 'Memory · '}{m.date}</span>
                  <h5 className="font-bold text-navy dark:text-white text-sm">{m.title}</h5>
                  <p className="text-xs text-gray-600 dark:text-gray-300">{m.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Section: Books & Readings */}
        <div className="space-y-4">
          <h4 className="text-lg font-bold text-navy dark:text-white flex items-center gap-2">
            <Bookmark size={18} className="text-pink" /> {isAr ? 'سجل الكتب والقراءة' : 'Books & Knowledge Log'}
          </h4>
          {monthBooks.length === 0 ? (
            <p className="text-sm text-gray-400 italic">{isAr ? 'لا توجد كتب مسجلة هذا الشهر.' : 'No books logged this month.'}</p>
          ) : (
            <div className="space-y-3">
              {monthBooks.map(b => (
                <div key={b.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-navy-light/40 rounded-2xl border border-gray-100 dark:border-navy-light">
                  <div>
                    <h5 className="font-bold text-navy dark:text-white text-sm">{b.title}</h5>
                    <p className="text-xs text-gray-500">{isAr ? 'المؤلف: ' : 'Author: '}{b.author} · {isAr ? 'الحالة: ' : 'Status: '}{b.status}</p>
                  </div>
                  {b.rating && (
                    <span className="text-xs font-bold px-3 py-1 bg-royal/10 text-royal rounded-full">★ {b.rating}/5</span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Section: Journal Entries */}
        <div className="space-y-4">
          <h4 className="text-lg font-bold text-navy dark:text-white flex items-center gap-2">
            <CheckCircle2 size={18} className="text-royal" /> {isAr ? `إدخالات المجلة في ${currentMonthName}` : `Journal Entries in ${currentMonthName}`}
          </h4>
          {monthJournals.length === 0 ? (
            <p className="text-sm text-gray-400 italic">{isAr ? 'لا توجد إدخالات مجلة مسجلة هذا الشهر.' : 'No journal entries recorded this month.'}</p>
          ) : (
            <div className="space-y-3">
              {monthJournals.map(j => (
                <div key={j.id} className="p-4 bg-gray-50 dark:bg-navy-light/40 rounded-2xl border border-gray-100 dark:border-navy-light space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-royal">{j.date}</span>
                    <span className="text-xs font-semibold px-2 py-0.5 bg-baby/20 text-navy dark:text-white rounded-lg">{j.mood}</span>
                  </div>
                  <p className="text-xs text-gray-700 dark:text-gray-300 leading-relaxed">{j.content}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
