import { useState } from 'react';
import { AppData, JournalEntry } from '../types';
import { BookMarked, Plus, Search, Trash2 } from 'lucide-react';

interface JournalProps {
  appData: AppData;
  setAppData: (data: AppData) => void;
}

export default function Journal({ appData, setAppData }: JournalProps) {
  const [search, setSearch] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newMood, setNewMood] = useState<any>('🚀 Energetic');

  const addEntry = () => {
    if (!newContent.trim()) return;

    const entry: JournalEntry = {
      id: 'j' + Date.now(),
      date: new Date().toISOString().split('T')[0],
      mood: newMood,
      content: newContent,
      tags: ['reflection']
    };

    setAppData({
      ...appData,
      journalEntries: [entry, ...appData.journalEntries]
    });

    setNewContent('');
  };

  const deleteEntry = (id: string) => {
    if (confirm('Delete this journal entry?')) {
      setAppData({
        ...appData,
        journalEntries: appData.journalEntries.filter(j => j.id !== id)
      });
    }
  };

  const filteredEntries = appData.journalEntries.filter(j =>
    j.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-navy dark:text-white">Digital Journal</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">Private daily entries, mood tracking, and free writing</p>
      </div>

      <div className="bg-white dark:bg-navy rounded-xl p-6 shadow-md border border-gray-200 dark:border-navy-light space-y-4">
        <h3 className="text-lg font-semibold text-navy dark:text-white">New Journal Entry</h3>
        <div className="flex gap-4">
          <select
            value={newMood}
            onChange={e => setNewMood(e.target.value)}
            className="px-4 py-2 rounded-xl border border-gray-300 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white"
          >
            <option value="🚀 Energetic">🚀 Energetic</option>
            <option value="💡 Inspired">💡 Inspired</option>
            <option value="🧘 Calm">🧘 Calm</option>
            <option value="🧠 Focused">🧠 Focused</option>
            <option value="⚡ Productive">⚡ Productive</option>
            <option value="🌙 Reflective">🌙 Reflective</option>
          </select>
        </div>
        <textarea
          value={newContent}
          onChange={e => setNewContent(e.target.value)}
          placeholder="Write your thoughts, reflections, and insights for today..."
          rows={4}
          className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white focus:ring-2 focus:ring-royal outline-none"
        />
        <button
          onClick={addEntry}
          className="px-6 py-2 bg-royal text-white rounded-xl font-medium"
        >
          Save Entry
        </button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-3 text-gray-400" size={20} />
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search journal entries..."
          className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 dark:border-navy-light bg-white dark:bg-navy text-navy dark:text-white"
        />
      </div>

      <div className="space-y-4">
        {filteredEntries.map(entry => (
          <div key={entry.id} className="bg-white dark:bg-navy rounded-xl p-6 shadow-md border border-gray-200 dark:border-navy-light space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold text-royal">{entry.mood}</span>
                <span className="text-xs text-gray-500">{entry.date}</span>
              </div>
              <button
                onClick={() => deleteEntry(entry.id)}
                className="p-1 text-gray-400 hover:text-red-500 rounded"
              >
                <Trash2 size={18} />
              </button>
            </div>
            <p className="text-sm text-navy dark:text-white whitespace-pre-wrap">{entry.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
