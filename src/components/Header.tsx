import { useState, useEffect, useRef } from 'react';
import { Menu, Sun, Moon, Download, Upload, Globe, Sparkles, Search, AlertCircle } from 'lucide-react';
import { AppData, ModuleType } from '../types';
import { saveAppData, recordExportTimestamp, validateImportData, checkBackupReminder } from '../utils/storage';

interface HeaderProps {
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  appData: AppData;
  setAppData: (data: AppData) => void;
  setActiveModule?: (module: ModuleType) => void;
}

interface SearchResult {
  id: string;
  title: string;
  module: ModuleType;
  moduleLabel: string;
  snippet: string;
}

const MOOD_PHRASES = [
  "Build systems, not temporary motivation.",
  "Consistent small steps compound into mastery.",
  "Knowledge is light; seek it with steadfast patience.",
  "Focus is the ultimate superpower of the 2027 creator.",
  "Excellence is not an act, but a daily habit.",
  "Reflect deeply, execute with precision.",
  "Every line of code and verse studied shapes your legacy."
];

export default function Header({ darkMode, setDarkMode, sidebarOpen, setSidebarOpen, appData, setAppData }: HeaderProps) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [needsBackup, setNeedsBackup] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    setNeedsBackup(checkBackupReminder());
  }, []);

  // Close search dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Perform global search
  useEffect(() => {
    if (!searchQuery.trim() || searchQuery.length < 2) {
      setSearchResults([]);
      setShowDropdown(false);
      return;
    }

    const q = searchQuery.toLowerCase();
    const results: SearchResult[] = [];

    appData.habits.forEach(h => {
      if (h.title.toLowerCase().includes(q) || h.category.toLowerCase().includes(q)) {
        results.push({ id: h.id, title: h.title, module: 'habits', moduleLabel: 'Habit Tracker', snippet: `Category: ${h.category} · Streak: ${h.streak}d` });
      }
    });

    appData.learningTopics.forEach(t => {
      if (t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q)) {
        results.push({ id: t.id, title: t.title, module: 'learning', moduleLabel: 'Learning Library', snippet: `${t.category} · ${t.progress}% complete` });
      }
    });

    appData.resources.forEach(r => {
      if (r.title.toLowerCase().includes(q) || r.notes.toLowerCase().includes(q)) {
        results.push({ id: r.id, title: r.title, module: 'resources', moduleLabel: 'Resource Manager', snippet: `${r.type} · ${r.category}` });
      }
    });

    appData.journalEntries.forEach(j => {
      if (j.content.toLowerCase().includes(q)) {
        results.push({ id: j.id, title: `Journal (${j.date})`, module: 'journal', moduleLabel: 'Journal', snippet: j.content.substring(0, 80) + '...' });
      }
    });

    appData.goals.forEach(g => {
      if (g.title.toLowerCase().includes(q) || g.category.toLowerCase().includes(q)) {
        results.push({ id: g.id, title: g.title, module: 'goals', moduleLabel: 'Goal Journal', snippet: `Progress: ${g.progress}% · ${g.type}` });
      }
    });

    appData.writingItems.forEach(w => {
      if (w.title.toLowerCase().includes(q) || w.content.toLowerCase().includes(q)) {
        results.push({ id: w.id, title: w.title, module: 'writing', moduleLabel: 'Writing Corner', snippet: `${w.type} · ${w.authorOrSource}` });
      }
    });

    (appData.timelineEvents || []).forEach(te => {
      if (te.title.toLowerCase().includes(q) || te.description.toLowerCase().includes(q)) {
        results.push({ id: te.id, title: te.title, module: 'timeline', moduleLabel: 'Life Timeline', snippet: `${te.category} · ${te.date}` });
      }
    });

    (appData.skillNodes || []).forEach(sk => {
      if (sk.name.toLowerCase().includes(q) || sk.notes.toLowerCase().includes(q)) {
        results.push({ id: sk.id, title: sk.name, module: 'skills', moduleLabel: 'Skill Tree', snippet: `${sk.category} · ${sk.status}` });
      }
    });

    (appData.knowledgeConnections || []).forEach(kc => {
      if (kc.title.toLowerCase().includes(q) || kc.sourceTitle.toLowerCase().includes(q) || kc.targetTitle.toLowerCase().includes(q)) {
        results.push({ id: kc.id, title: kc.title, module: 'knowledge', moduleLabel: 'Knowledge Connections', snippet: `${kc.sourceType} ⇄ ${kc.targetType}` });
      }
    });

    (appData.experimentItems || []).forEach(ex => {
      if (ex.title.toLowerCase().includes(q) || ex.hypothesis.toLowerCase().includes(q) || ex.objective.toLowerCase().includes(q)) {
        results.push({ id: ex.id, title: ex.title, module: 'experiments', moduleLabel: 'Experiment Lab', snippet: `${ex.status} · ${ex.startDate}` });
      }
    });

    (appData.portfolioProjects || []).forEach(pf => {
      if (pf.title.toLowerCase().includes(q) || pf.description.toLowerCase().includes(q) || pf.technologies.some(t => t.toLowerCase().includes(q))) {
        results.push({ id: pf.id, title: pf.title, module: 'portfolio', moduleLabel: 'My Portfolio', snippet: `${pf.category} · ${pf.status}` });
      }
    });

    (appData.digitalWellnessItems || []).forEach(dw => {
      if (dw.screenTimeObservations.toLowerCase().includes(q) || dw.weeklyReflection.toLowerCase().includes(q)) {
        results.push({ id: dw.id, title: `Digital Wellness (${dw.date})`, module: 'wellness', moduleLabel: 'Digital Wellness', snippet: `Study: ${dw.studyTimeHours}h · Phone-Free: ${dw.phoneFreeMinutes}m` });
      }
    });

    (appData.dailyDiscoveryItems || []).forEach(dd => {
      if (dd.title.toLowerCase().includes(q) || dd.explanation.toLowerCase().includes(q)) {
        results.push({ id: dd.id, title: dd.title, module: 'discovery', moduleLabel: 'Daily Discovery', snippet: `${dd.category} · ${dd.date}` });
      }
    });

    (appData.quietGoodItems || []).forEach(qg => {
      if (qg.note.toLowerCase().includes(q)) {
        results.push({ id: qg.id, title: `Quiet Deed (${qg.date})`, module: 'quiet-good', moduleLabel: 'The Quiet Good', snippet: qg.note.substring(0, 70) + '...' });
      }
    });

    setSearchResults(results.slice(0, 8));
    setShowDropdown(true);
  }, [searchQuery, appData]);

  const handleSelectResult = (module: ModuleType) => {
    window.location.hash = module;
    setShowDropdown(false);
    setSearchQuery('');
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(appData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `hibarra-space-sanctuary-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    recordExportTimestamp();
    setNeedsBackup(false);
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          try {
            const raw = JSON.parse(event.target?.result as string);
            const validation = validateImportData(raw);
            if (!validation.valid || !validation.data) {
              alert(`Import failed: ${validation.error || 'Invalid format'}`);
              return;
            }
            const confirmed = window.confirm('Are you sure you want to overwrite your current sanctuary data with this backup? This will update all modules.');
            if (confirmed) {
              saveAppData(validation.data);
              setAppData(validation.data);
              alert('Sanctuary data successfully restored from backup!');
              window.location.reload();
            }
          } catch (err) {
            alert('Invalid backup file format (JSON parse error)');
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  const toggleLanguage = () => {
    const newLang = appData.language === 'en' ? 'ar' : 'en';
    setAppData({ ...appData, language: newLang });
  };

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (appData.language === 'ar') {
      if (hour < 12) return 'صباح الخير';
      if (hour < 18) return 'مساء النور';
      return 'مساء الخير';
    }
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
  const moodPhrase = MOOD_PHRASES[dayOfYear % MOOD_PHRASES.length];

  return (
    <header className="bg-white/80 dark:bg-navy/80 backdrop-blur-md border-b border-gray-100 dark:border-navy-light px-6 py-4 sticky top-0 z-20">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2 hover:bg-baby/20 dark:hover:bg-navy-light rounded-xl transition-colors"
          >
            <Menu size={20} />
          </button>

          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-navy dark:text-baby-light">
                {getGreeting()}
              </h2>
              <Sparkles size={16} className="text-pink-400" />
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-2">
              <span>{currentTime.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</span>
              <span className="hidden sm:inline-block px-2 py-0.5 bg-royal/10 text-royal rounded-md font-medium text-[11px]">
                💡 {moodPhrase}
              </span>
            </p>
          </div>
        </div>

        {/* Global Search Bar */}
        <div className="relative flex-1 max-w-md hidden md:block" ref={searchRef}>
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search across sanctuary modules, wellness, discoveries, deeds..."
              className="w-full pl-9 pr-4 py-2 bg-softwhite dark:bg-navy-dark border border-gray-200 dark:border-navy-light rounded-2xl text-xs text-navy dark:text-white outline-none focus:ring-2 focus:ring-royal transition-all"
            />
          </div>

          {showDropdown && searchResults.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-navy rounded-2xl shadow-xl border border-gray-100 dark:border-navy-light max-h-96 overflow-y-auto z-30 p-2 space-y-1">
              <p className="text-[10px] font-semibold text-gray-400 uppercase px-3 py-1">Search Results</p>
              {searchResults.map(res => (
                <button
                  key={res.id}
                  onClick={() => handleSelectResult(res.module)}
                  className="w-full text-left p-3 rounded-xl hover:bg-softwhite dark:hover:bg-navy-dark transition-colors flex items-center justify-between group"
                >
                  <div>
                    <p className="text-xs font-bold text-navy dark:text-white group-hover:text-royal transition-colors">{res.title}</p>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">{res.snippet}</p>
                  </div>
                  <span className="text-[10px] font-semibold px-2 py-1 bg-royal/10 text-royal rounded-lg whitespace-nowrap">
                    {res.moduleLabel}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          {needsBackup && (
            <button
              onClick={handleExport}
              className="flex items-center gap-1 px-2.5 py-1.5 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded-xl text-[11px] font-semibold hover:bg-amber-500/20 transition-colors animate-pulse"
              title="Backup Reminder: It has been over 7 days since your last JSON backup."
            >
              <AlertCircle size={14} />
              <span>Backup Due</span>
            </button>
          )}

          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 px-3 py-2 bg-baby/20 dark:bg-navy-light text-navy dark:text-baby rounded-xl text-xs font-semibold hover:bg-baby/40 transition-colors"
            title="Switch Language (EN/AR)"
          >
            <Globe size={16} />
            {appData.language.toUpperCase()}
          </button>

          <button
            onClick={handleExport}
            className="p-2 hover:bg-baby/20 dark:hover:bg-navy-light rounded-xl transition-colors text-gray-600 dark:text-gray-300 relative"
            title="Export Sanctuary Backup"
          >
            <Download size={18} />
          </button>

          <button
            onClick={handleImport}
            className="p-2 hover:bg-baby/20 dark:hover:bg-navy-light rounded-xl transition-colors text-gray-600 dark:text-gray-300"
            title="Import Sanctuary Backup"
          >
            <Upload size={18} />
          </button>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 hover:bg-baby/20 dark:hover:bg-navy-light rounded-xl transition-colors text-gray-600 dark:text-gray-300"
            title="Toggle Theme"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
