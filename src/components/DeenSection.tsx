import { useState } from 'react';
import { AppData, QuranReflectItem } from '../types';
import { Moon as Crescent, CheckCircle2, Circle, BookOpen, Plus, Edit2, Trash2, Save, X, ExternalLink, Sparkles, Copy, Share2 } from 'lucide-react';

interface DeenSectionProps {
  appData: AppData;
  setAppData: (data: AppData) => void;
}

export default function DeenSection({ appData, setAppData }: DeenSectionProps) {
  const [newNote, setNewNote] = useState('');
  const [editingTajweed, setEditingTajweed] = useState(false);
  const [tajweedText, setTajweedText] = useState(appData.deen.tajweedRule);
  const [editingJuz, setEditingJuz] = useState(false);
  const [juzNumber, setJuzNumber] = useState(appData.deen.memorizationJuz);
  const [showAddSurah, setShowAddSurah] = useState(false);
  const [newSurah, setNewSurah] = useState({ surah: '', verses: '', status: 'In Progress' as const });

  // QuranReflect modal / form state
  const [showAddQuranReflect, setShowAddQuranReflect] = useState(false);
  const [newReflect, setNewReflect] = useState({
    title: '',
    url: 'https://quranreflect.com/',
    surah: '',
    ayah: '',
    notes: '',
    author: ''
  });

  const handleCopyAyah = () => {
    const text = `${appData.deen.dailyVerse.arabic}\n\n"${appData.deen.dailyVerse.translation}"\n- Surah ${appData.deen.dailyVerse.surah} (${appData.deen.dailyVerse.verseNum})`;
    navigator.clipboard.writeText(text);
    alert('Ayah copied to clipboard!');
  };

  const handleShareAyah = () => {
    const text = `${appData.deen.dailyVerse.arabic}\n\n"${appData.deen.dailyVerse.translation}"\n- Surah ${appData.deen.dailyVerse.surah} (${appData.deen.dailyVerse.verseNum})`;
    if (navigator.share) {
      navigator.share({ title: 'Verse of the Day', text }).catch(console.error);
    } else {
      handleCopyAyah();
    }
  };

  const toggleAdhkar = (id: string) => {
    setAppData({
      ...appData,
      deen: {
        ...appData.deen,
        adhkar: appData.deen.adhkar.map(a =>
          a.id === id ? { ...a, completed: !a.completed } : a
        )
      }
    });
  };

  const addNote = () => {
    if (!newNote.trim()) return;
    const note = {
      id: 'n' + Date.now(),
      date: new Date().toISOString().split('T')[0],
      content: newNote
    };

    setAppData({
      ...appData,
      deen: {
        ...appData.deen,
        notes: [note, ...appData.deen.notes]
      }
    });
    setNewNote('');
  };

  const deleteNote = (id: string) => {
    setAppData({
      ...appData,
      deen: {
        ...appData.deen,
        notes: appData.deen.notes.filter(n => n.id !== id)
      }
    });
  };

  const saveTajweed = () => {
    setAppData({
      ...appData,
      deen: { ...appData.deen, tajweedRule: tajweedText }
    });
    setEditingTajweed(false);
  };

  const saveJuz = () => {
    setAppData({
      ...appData,
      deen: { ...appData.deen, memorizationJuz: juzNumber }
    });
    setEditingJuz(false);
  };

  const updateQuranPage = (page: number) => {
    setAppData({
      ...appData,
      deen: { ...appData.deen, quranPage: Math.max(0, Math.min(604, page)) }
    });
  };

  const updateDailyTarget = (target: number) => {
    setAppData({
      ...appData,
      deen: { ...appData.deen, quranTargetDaily: Math.max(1, target) }
    });
  };

  const addSurah = () => {
    if (!newSurah.surah.trim()) return;
    setAppData({
      ...appData,
      deen: {
        ...appData.deen,
        surahProgress: [...appData.deen.surahProgress, newSurah]
      }
    });
    setNewSurah({ surah: '', verses: '', status: 'In Progress' });
    setShowAddSurah(false);
  };

  const deleteSurah = (index: number) => {
    setAppData({
      ...appData,
      deen: {
        ...appData.deen,
        surahProgress: appData.deen.surahProgress.filter((_, i) => i !== index)
      }
    });
  };

  const updateSurahStatus = (index: number, status: 'Memorized' | 'Revising' | 'In Progress') => {
    setAppData({
      ...appData,
      deen: {
        ...appData.deen,
        surahProgress: appData.deen.surahProgress.map((s, i) =>
          i === index ? { ...s, status } : s
        )
      }
    });
  };

  const addQuranReflectItem = () => {
    if (!newReflect.title.trim()) return;
    const item: QuranReflectItem = {
      id: 'qr' + Date.now(),
      title: newReflect.title,
      url: newReflect.url || 'https://quranreflect.com/',
      surah: newReflect.surah,
      ayah: newReflect.ayah,
      notes: newReflect.notes,
      author: newReflect.author || 'QuranReflect Contributor',
      createdAt: new Date().toISOString().split('T')[0]
    };

    setAppData({
      ...appData,
      deen: {
        ...appData.deen,
        quranReflectItems: [item, ...appData.deen.quranReflectItems]
      }
    });

    setNewReflect({ title: '', url: 'https://quranreflect.com/', surah: '', ayah: '', notes: '', author: '' });
    setShowAddQuranReflect(false);
  };

  const deleteQuranReflectItem = (id: string) => {
    setAppData({
      ...appData,
      deen: {
        ...appData.deen,
        quranReflectItems: appData.deen.quranReflectItems.filter(item => item.id !== id)
      }
    });
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-navy dark:text-white flex items-center gap-3">
          <Crescent className="text-royal" size={28} />
          Deen & Reflection | الإيمان والتأمل
        </h1>
        <p className="text-gray-600 dark:text-gray-300 mt-1">Quran reading, Tadabbur, Memorization, Tajweed, Adhkar, and QuranReflect</p>
      </div>

      {/* Daily Verse Sanctuary Card (آية اليوم) with Tafsir Snippet & Copy/Share */}
      <div className="bg-gradient-to-br from-baby/30 via-lavender/35 to-pink/20 rounded-3xl p-8 shadow-sm border border-gray-100 dark:border-navy-light text-center space-y-4 relative">
        <div className="absolute top-6 right-6 flex items-center gap-2">
          <button
            onClick={handleCopyAyah}
            className="p-2 bg-white/80 dark:bg-navy/80 rounded-xl text-navy dark:text-white hover:bg-white transition-colors"
            title="Copy Ayah"
          >
            <Copy size={16} />
          </button>
          <button
            onClick={handleShareAyah}
            className="p-2 bg-white/80 dark:bg-navy/80 rounded-xl text-navy dark:text-white hover:bg-white transition-colors"
            title="Share Ayah"
          >
            <Share2 size={16} />
          </button>
        </div>

        <span className="text-xs font-bold px-3.5 py-1 bg-white dark:bg-navy text-royal rounded-full shadow-sm">
          آية اليوم | Verse to Reflect Upon
        </span>
        <p className="text-2xl lg:text-3xl font-serif font-bold text-navy dark:text-baby-light leading-loose" dir="rtl">
          {appData.deen.dailyVerse.arabic}
        </p>
        <p className="text-sm font-semibold text-gray-600 dark:text-gray-300">
          Surah {appData.deen.dailyVerse.surah} ({appData.deen.dailyVerse.verseNum})
        </p>
        <p className="text-sm text-gray-700 dark:text-gray-300 italic max-w-2xl mx-auto">
          "{appData.deen.dailyVerse.translation}"
        </p>

        {/* Short Tafsir Snippet */}
        <div className="max-w-2xl mx-auto p-4 bg-white/60 dark:bg-navy/60 backdrop-blur-sm rounded-2xl border border-white/40 text-xs text-gray-600 dark:text-gray-300 space-y-1">
          <p className="font-bold text-royal">📖 Tafsir Insight ({appData.deen.dailyVerse.tafsirSource}):</p>
          <p>{appData.deen.dailyVerse.explanation}</p>
        </div>
      </div>

      {/* QuranReflect Integration Section */}
      <div className="bg-white dark:bg-navy rounded-3xl p-6 shadow-md border border-gray-100 dark:border-navy-light space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-navy dark:text-white flex items-center gap-2">
              <Sparkles className="text-pink-400" size={22} />
              Explore QuranReflect | اكتشف تأملات قرآنية
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              تأملات قرآنية، ومعانٍ تفتح أبواباً جديدة للتدبر. Save external reflections and notes into your personal collection.
            </p>
          </div>
          <div className="flex gap-2">
            <a
              href="https://quranreflect.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 bg-royal text-white rounded-2xl hover:bg-royal-light transition-colors text-sm font-medium shadow-md shadow-royal/20"
            >
              Explore Reflections <ExternalLink size={16} />
            </a>
            <button
              onClick={() => setShowAddQuranReflect(true)}
              className="flex items-center gap-2 px-4 py-2.5 bg-pink/20 dark:bg-navy-light text-navy dark:text-baby rounded-2xl hover:bg-pink/30 transition-colors text-sm font-medium"
            >
              <Plus size={16} /> Save Reflection
            </button>
          </div>
        </div>

        {/* Saved QuranReflect Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {appData.deen.quranReflectItems.length === 0 ? (
            <div className="col-span-2 text-center py-8 space-y-3">
              <Sparkles className="mx-auto text-gray-300" size={36} />
              <p className="text-gray-400 text-sm">No saved QuranReflect entries yet. Save your first Tadabbur note!</p>
            </div>
          ) : (
            appData.deen.quranReflectItems.map(item => (
              <div key={item.id} className="p-5 rounded-2xl bg-softwhite/50 dark:bg-navy-dark/50 border border-gray-100 dark:border-navy-light flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-start justify-between mb-2">
                    <span className="text-xs font-semibold px-2.5 py-1 bg-royal/10 text-royal rounded-full">
                      Surah {item.surah} : {item.ayah}
                    </span>
                    <button
                      onClick={() => deleteQuranReflectItem(item.id)}
                      className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <h4 className="text-base font-bold text-navy dark:text-white mb-1">{item.title}</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 italic mb-2">By {item.author}</p>
                  <p className="text-sm text-gray-700 dark:text-gray-300 bg-white dark:bg-navy p-3 rounded-xl border border-gray-100 dark:border-navy-light">
                    {item.notes}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-navy-light text-xs">
                  <span className="text-gray-400">{item.createdAt}</span>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-royal font-semibold hover:underline flex items-center gap-1"
                  >
                    View on QuranReflect <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Quran & Memorization Progress */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-navy rounded-3xl p-6 shadow-md border border-gray-100 dark:border-navy-light">
          <div className="flex items-center gap-3 mb-4">
            <BookOpen className="text-royal" size={24} />
            <h3 className="text-xl font-semibold text-navy dark:text-white">Quran Reading</h3>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-600 dark:text-gray-400">Current Page: {appData.deen.quranPage} / 604</p>
                <input
                  type="number"
                  min="0"
                  max="604"
                  value={appData.deen.quranPage}
                  onChange={(e) => updateQuranPage(parseInt(e.target.value) || 0)}
                  className="w-20 px-2 py-1 text-sm border border-gray-200 dark:border-navy-light rounded-xl bg-white dark:bg-navy-dark text-navy dark:text-white outline-none"
                />
              </div>
              <div className="w-full bg-gray-200 dark:bg-navy-dark rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-royal to-pink h-3 rounded-full transition-all"
                  style={{ width: `${(appData.deen.quranPage / 604) * 100}%` }}
                />
              </div>
            </div>
            <div className="flex justify-between items-center bg-softwhite dark:bg-navy-dark p-4 rounded-2xl">
              <div className="flex-1">
                <p className="text-sm font-medium text-navy dark:text-white mb-2">Daily Target</p>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min="1"
                    value={appData.deen.quranTargetDaily}
                    onChange={(e) => updateDailyTarget(parseInt(e.target.value) || 1)}
                    className="w-16 px-2 py-1 text-sm border border-gray-200 dark:border-navy-light rounded-xl bg-white dark:bg-navy-dark text-navy dark:text-white outline-none"
                  />
                  <span className="text-xs text-gray-500 dark:text-gray-400">pages/day</span>
                </div>
              </div>
              <button
                onClick={() => updateQuranPage(appData.deen.quranPage + appData.deen.quranTargetDaily)}
                className="px-4 py-2.5 bg-royal text-white rounded-xl text-sm hover:bg-royal-light transition-colors font-medium"
              >
                +{appData.deen.quranTargetDaily} Pages
              </button>
            </div>
          </div>
        </div>

        {/* Tajweed & Memorization */}
        <div className="bg-white dark:bg-navy rounded-3xl p-6 shadow-md border border-gray-100 dark:border-navy-light">
          <div className="flex items-center gap-3 mb-4">
            <Crescent className="text-lavender" size={24} />
            <h3 className="text-xl font-semibold text-navy dark:text-white">Memorization & Tajweed</h3>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-600 dark:text-gray-400">Current Memorization:</p>
              {editingJuz ? (
                <div className="flex items-center gap-2">
                  <span className="text-sm">Juz</span>
                  <input
                    type="number"
                    min="1"
                    max="30"
                    value={juzNumber}
                    onChange={(e) => setJuzNumber(parseInt(e.target.value) || 1)}
                    className="w-16 px-2 py-1 text-sm border border-gray-200 dark:border-navy-light rounded-xl bg-white dark:bg-navy-dark text-navy dark:text-white"
                  />
                  <button onClick={saveJuz} className="p-1 text-green-600 hover:bg-green-50 rounded">
                    <Save size={16} />
                  </button>
                  <button onClick={() => setEditingJuz(false)} className="p-1 text-gray-500 hover:bg-gray-100 rounded">
                    <X size={16} />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <strong className="text-navy dark:text-white">Juz {appData.deen.memorizationJuz}</strong>
                  <button onClick={() => setEditingJuz(true)} className="p-1 text-gray-400 hover:text-royal">
                    <Edit2 size={14} />
                  </button>
                </div>
              )}
            </div>

            <div className="p-3.5 bg-softwhite dark:bg-navy-dark rounded-2xl">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs text-gray-500 dark:text-gray-400">Active Tajweed Focus</p>
                {!editingTajweed && (
                  <button onClick={() => setEditingTajweed(true)} className="p-1 text-gray-400 hover:text-royal">
                    <Edit2 size={14} />
                  </button>
                )}
              </div>
              {editingTajweed ? (
                <div className="space-y-2">
                  <textarea
                    value={tajweedText}
                    onChange={(e) => setTajweedText(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-navy-light rounded-xl bg-white dark:bg-navy-dark text-navy dark:text-white outline-none"
                    rows={2}
                  />
                  <div className="flex gap-2">
                    <button onClick={saveTajweed} className="px-3 py-1 bg-royal text-white rounded-lg text-sm">
                      Save
                    </button>
                    <button onClick={() => setEditingTajweed(false)} className="px-3 py-1 bg-gray-200 dark:bg-navy-dark text-gray-700 dark:text-gray-300 rounded-lg text-sm">
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <p className="text-sm font-medium text-navy dark:text-white">{appData.deen.tajweedRule}</p>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-medium text-gray-600 dark:text-gray-400">Surah Progress</p>
                <button
                  onClick={() => setShowAddSurah(true)}
                  className="p-1 text-royal hover:bg-royal/10 rounded-lg"
                >
                  <Plus size={16} />
                </button>
              </div>
              {appData.deen.surahProgress.map((s, idx) => (
                <div key={idx} className="flex justify-between items-center text-sm p-2.5 rounded-xl bg-softwhite dark:bg-navy-dark group">
                  <span className="flex-1 font-medium">Surah {s.surah} ({s.verses})</span>
                  <select
                    value={s.status}
                    onChange={(e) => updateSurahStatus(idx, e.target.value as any)}
                    className="text-xs px-2.5 py-1 bg-baby/30 text-navy dark:text-baby rounded-lg mr-2 border-none outline-none cursor-pointer font-semibold"
                  >
                    <option value="In Progress">In Progress</option>
                    <option value="Revising">Revising</option>
                    <option value="Memorized">Memorized</option>
                  </select>
                  <button
                    onClick={() => deleteSurah(idx)}
                    className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-red-500 transition-opacity"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Daily Adhkar */}
      <div className="bg-white dark:bg-navy rounded-3xl p-6 shadow-md border border-gray-100 dark:border-navy-light">
        <h3 className="text-xl font-semibold text-navy dark:text-white mb-4">Daily Adhkar Checklist</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {appData.deen.adhkar.map(item => (
            <div
              key={item.id}
              onClick={() => toggleAdhkar(item.id)}
              className="flex items-center gap-3 p-4 rounded-2xl bg-softwhite dark:bg-navy-dark cursor-pointer hover:bg-gray-100 dark:hover:bg-navy-light transition-colors"
            >
              {item.completed ? (
                <CheckCircle2 className="text-royal" size={24} />
              ) : (
                <Circle className="text-gray-300" size={24} />
              )}
              <span className={`text-sm font-medium ${item.completed ? 'line-through text-gray-400' : 'text-navy dark:text-white'}`}>
                {item.title}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Notes & Reflections */}
      <div className="bg-white dark:bg-navy rounded-3xl p-6 shadow-md border border-gray-100 dark:border-navy-light">
        <h3 className="text-xl font-semibold text-navy dark:text-white mb-4">Beneficial Insights & Notes</h3>
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={newNote}
            onChange={e => setNewNote(e.target.value)}
            onKeyPress={e => e.key === 'Enter' && addNote()}
            placeholder="Add beneficial insight or Quranic reflection..."
            className="flex-1 px-4 py-2.5 rounded-2xl border border-gray-200 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white focus:ring-2 focus:ring-royal outline-none"
          />
          <button
            onClick={addNote}
            className="px-5 py-2.5 bg-royal text-white rounded-2xl hover:bg-royal-light transition-colors font-medium"
          >
            Add Note
          </button>
        </div>
        <div className="space-y-3">
          {appData.deen.notes.length === 0 ? (
            <div className="text-center py-6 text-gray-400 text-sm">No notes added yet.</div>
          ) : (
            appData.deen.notes.map(note => (
              <div key={note.id} className="p-4 rounded-2xl bg-softwhite dark:bg-navy-dark group relative">
                <p className="text-xs text-gray-400 mb-1">{note.date}</p>
                <p className="text-sm text-navy dark:text-white pr-8">{note.content}</p>
                <button
                  onClick={() => deleteNote(note.id)}
                  className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-red-500 transition-opacity"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Add QuranReflect Modal */}
      {showAddQuranReflect && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-navy rounded-3xl p-8 max-w-lg w-full shadow-2xl space-y-4">
            <h2 className="text-2xl font-bold text-navy dark:text-white">Save QuranReflect Link & Reflection</h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Title</label>
              <input
                type="text"
                value={newReflect.title}
                onChange={e => setNewReflect({ ...newReflect, title: e.target.value })}
                placeholder="e.g., Reflections on Patience"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">QuranReflect URL</label>
              <input
                type="url"
                value={newReflect.url}
                onChange={e => setNewReflect({ ...newReflect, url: e.target.value })}
                placeholder="https://quranreflect.com/..."
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Surah</label>
                <input
                  type="text"
                  value={newReflect.surah}
                  onChange={e => setNewReflect({ ...newReflect, surah: e.target.value })}
                  placeholder="e.g., Al-Baqarah"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Ayah</label>
                <input
                  type="text"
                  value={newReflect.ayah}
                  onChange={e => setNewReflect({ ...newReflect, ayah: e.target.value })}
                  placeholder="e.g., 153"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Author / Contributor</label>
              <input
                type="text"
                value={newReflect.author}
                onChange={e => setNewReflect({ ...newReflect, author: e.target.value })}
                placeholder="e.g., Dr. Nouman Ali Khan"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Personal Notes & Reflections</label>
              <textarea
                value={newReflect.notes}
                onChange={e => setNewReflect({ ...newReflect, notes: e.target.value })}
                rows={3}
                placeholder="What did you learn from this reflection?"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white outline-none"
              />
            </div>
            <div className="flex gap-3 pt-4">
              <button
                onClick={() => setShowAddQuranReflect(false)}
                className="flex-1 px-4 py-2.5 border border-gray-200 dark:border-navy-light rounded-xl hover:bg-gray-50 dark:hover:bg-navy-dark transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={addQuranReflectItem}
                className="flex-1 px-4 py-2.5 bg-royal text-white rounded-xl hover:bg-royal-light transition-colors font-medium"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Surah Modal */}
      {showAddSurah && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-navy rounded-3xl p-8 max-w-md w-full shadow-2xl space-y-4">
            <h2 className="text-2xl font-bold text-navy dark:text-white">Add Surah to Track</h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Surah Name</label>
              <input
                type="text"
                value={newSurah.surah}
                onChange={e => setNewSurah({ ...newSurah, surah: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white outline-none"
                placeholder="e.g., Al-Kahf"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Verses</label>
              <input
                type="text"
                value={newSurah.verses}
                onChange={e => setNewSurah({ ...newSurah, verses: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white outline-none"
                placeholder="e.g., 1-110"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Status</label>
              <select
                value={newSurah.status}
                onChange={e => setNewSurah({ ...newSurah, status: e.target.value as any })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white outline-none"
              >
                <option value="In Progress">In Progress</option>
                <option value="Revising">Revising</option>
                <option value="Memorized">Memorized</option>
              </select>
            </div>
            <div className="flex gap-3 pt-4">
              <button
                onClick={() => setShowAddSurah(false)}
                className="flex-1 px-4 py-2.5 border border-gray-200 dark:border-navy-light rounded-xl hover:bg-gray-50 dark:hover:bg-navy-dark transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={addSurah}
                className="flex-1 px-4 py-2.5 bg-royal text-white rounded-xl hover:bg-royal-light transition-colors font-medium"
              >
                Add Surah
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
