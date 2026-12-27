import { useState, useEffect } from 'react';
import { AppData, ModuleType } from '../types';
import { CheckCircle2, Circle, TrendingUp, Target, BookOpen, Timer, Sparkles, ExternalLink, Download, Upload, BarChart3, Award, Flame, Clock } from 'lucide-react';
import { saveAppData } from '../utils/storage';

interface DashboardProps {
  appData: AppData;
  setAppData: (data: AppData) => void;
  setActiveModule: (module: ModuleType) => void;
}

export default function Dashboard({ appData, setAppData, setActiveModule }: DashboardProps) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const today = new Date().toISOString().split('T')[0];
  const todayTasks = appData.tasks.filter(t => !t.dueDate || t.dueDate === today);
  const completedToday = todayTasks.filter(t => t.completed).length;

  // Habit completion
  const dailyHabits = appData.habits.filter(h => h.frequency === 'daily');
  const completedHabits = dailyHabits.filter(h => h.history[today] === true).length;
  const habitPercentage = dailyHabits.length > 0 ? Math.round((completedHabits / dailyHabits.length) * 100) : 0;

  // Active learning topics
  const activeTopics = appData.learningTopics.filter(t => t.status === 'In Progress').slice(0, 3);

  // --- Real Stats Calculations ---
  const currentYearMonth = today.substring(0, 7);
  let habitsCompletedThisMonth = 0;
  appData.habits.forEach(h => {
    Object.entries(h.history).forEach(([dateStr, completed]) => {
      if (completed && dateStr.startsWith(currentYearMonth)) {
        habitsCompletedThisMonth++;
      }
    });
  });

  const longestStreak = appData.habits.reduce((max, h) => Math.max(max, h.bestStreak || h.streak), 0);

  const now = new Date();
  const weekAgo = new Date();
  weekAgo.setDate(now.getDate() - 7);
  const focusMinutesThisWeek = appData.focusSessions
    .filter(s => new Date(s.date) >= weekAgo)
    .reduce((sum, s) => sum + s.durationMinutes, 0);

  const booksRead = appData.resources.filter(r => r.type === 'Book' && (r.status === 'Completed' || r.currentPage === r.totalPages)).length;
  const learningTopicsCompleted = appData.learningTopics.filter(t => t.status === 'Completed' || t.progress === 100).length;
  const learningTotal = appData.learningTopics.length;
  const learningPercentage = learningTotal > 0 ? Math.round((learningTopicsCompleted / learningTotal) * 100) : 0;

  // Weekly focus goal percentage (Target e.g. 300 minutes / 5 hours per week)
  const weeklyFocusTarget = 300;
  const focusPercentage = Math.min(100, Math.round((focusMinutesThisWeek / weeklyFocusTarget) * 100));

  // Weekly productivity chart data (last 7 days focus minutes)
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(now.getDate() - (6 - i));
    const dateStr = d.toISOString().split('T')[0];
    const dayLabel = d.toLocaleDateString('en-US', { weekday: 'short' });
    const mins = appData.focusSessions
      .filter(s => s.date === dateStr)
      .reduce((sum, s) => sum + s.durationMinutes, 0);
    return { dayLabel, mins };
  });

  const maxFocusMins = Math.max(...last7Days.map(d => d.mins), 60);

  const toggleTask = (taskId: string) => {
    setAppData({
      ...appData,
      tasks: appData.tasks.map(t =>
        t.id === taskId ? { ...t, completed: !t.completed } : t
      )
    });
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(appData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `hibarra-space-sanctuary-${today}.json`;
    link.click();
    URL.revokeObjectURL(url);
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
            const imported = JSON.parse(event.target?.result as string);
            saveAppData(imported);
            window.location.reload();
          } catch (err) {
            alert('Invalid backup file format');
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  // SVG Circular Progress Ring Helper
  const renderCircularProgress = (percentage: number, label: string, color: string) => {
    const radius = 36;
    const circ = 2 * Math.PI * radius;
    const strokeDashoffset = circ - (percentage / 100) * circ;

    return (
      <div className="flex flex-col items-center p-4 bg-white dark:bg-navy glass-card rounded-2xl shadow-sm border border-gray-100 dark:border-navy-light">
        <div className="relative w-24 h-24 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="48"
              cy="48"
              r={radius}
              stroke="currentColor"
              strokeWidth="8"
              className="text-gray-100 dark:text-navy-light fill-none"
            />
            <circle
              cx="48"
              cy="48"
              r={radius}
              stroke={color}
              strokeWidth="8"
              strokeDasharray={circ}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className="fill-none transition-all duration-1000 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-lg font-bold text-navy dark:text-white">{percentage}%</span>
          </div>
        </div>
        <p className="text-xs font-semibold text-gray-500 dark:text-gray-300 mt-2">{label}</p>
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12">
      {/* Hallmark Hero Banner */}
      <div className="bg-white dark:bg-navy glass-card rounded-3xl p-8 lg:p-12 shadow-sm border border-gray-100 dark:border-navy-light relative overflow-hidden flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-baby/20 via-lavender/10 to-transparent rounded-bl-full pointer-events-none" />

        <div className="max-w-2xl space-y-4 relative z-10">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold px-3.5 py-1.5 bg-softwhite dark:bg-navy-dark text-royal rounded-full tracking-wider uppercase border border-gray-200/50 dark:border-navy-light">
              Sanctuary OS 2027
            </span>
            <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-300 font-mono">
              <Clock size={14} className="text-royal animate-pulse" />
              {currentTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </div>
          </div>
          <h1 className="text-3xl lg:text-5xl font-extrabold text-navy dark:text-white tracking-tight leading-tight">
            Build the life you envision.
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-sm lg:text-base leading-relaxed font-light">
            A harmonious sanctuary bridging computer science, Islamic reflection, literature, and deep personal systems. Designed with calm precision.
          </p>
        </div>

        <div className="flex flex-wrap lg:flex-col gap-3 relative z-10 w-full lg:w-auto">
          <button
            onClick={() => setActiveModule('today')}
            className="flex-1 lg:flex-none px-6 py-3.5 bg-royal text-white rounded-2xl text-sm font-semibold hover:bg-royal-light transition-all shadow-md shadow-royal/20 text-center"
          >
            Open Today's Workspace
          </button>
          <div className="flex gap-2 w-full lg:w-auto">
            <button
              onClick={handleExport}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-softwhite dark:bg-navy-dark text-navy dark:text-white rounded-xl text-xs font-semibold hover:bg-gray-100 transition-colors border border-gray-200 dark:border-navy-light"
            >
              <Download size={14} /> Export JSON
            </button>
            <button
              onClick={handleImport}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-softwhite dark:bg-navy-dark text-navy dark:text-white rounded-xl text-xs font-semibold hover:bg-gray-100 transition-colors border border-gray-200 dark:border-navy-light"
            >
              <Upload size={14} /> Import JSON
            </button>
          </div>
        </div>
      </div>

      {/* Featured Verse of the Day Card */}
      <div className="bg-white dark:bg-navy glass-card rounded-3xl p-8 shadow-sm border border-gray-100 dark:border-navy-light relative overflow-hidden">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Sparkles className="text-royal" size={18} />
            <h3 className="text-xs font-bold uppercase tracking-wider text-royal">آية اليوم | Verse of the Day</h3>
          </div>
          <button
            onClick={() => setActiveModule('deen')}
            className="text-xs font-semibold text-royal hover:underline flex items-center gap-1"
          >
            Open Deen Section <ExternalLink size={12} />
          </button>
        </div>
        <div className="text-center space-y-4 my-2">
          <p className="text-2xl lg:text-3xl font-serif font-bold text-navy dark:text-baby-light leading-loose" dir="rtl">
            {appData.deen.dailyVerse.arabic}
          </p>
          <p className="text-xs text-gray-400 font-medium">
            Surah {appData.deen.dailyVerse.surah} ({appData.deen.dailyVerse.verseNum})
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-300 italic max-w-2xl mx-auto font-light">
            "{appData.deen.dailyVerse.translation}"
          </p>
        </div>
      </div>

      {/* Circular Progress Rings Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {renderCircularProgress(habitPercentage, 'Habit Consistency Today', '#345B9A')}
        {renderCircularProgress(focusPercentage, 'Weekly Focus Goal (5h)', '#A9C9ED')}
        {renderCircularProgress(learningPercentage, 'Learning Mastery', '#B8A9D9')}
      </div>

      {/* Stats Section: Real Calculated Metrics */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-navy dark:text-white flex items-center gap-2">
            <BarChart3 className="text-royal" size={20} />
            Sanctuary Metrics & Analytics
          </h3>
          <span className="text-xs text-gray-500 dark:text-gray-300">Calculated from live user data</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="bg-white dark:bg-navy glass-card rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-navy-light">
            <p className="text-xs font-medium text-gray-500 dark:text-baby/80 uppercase tracking-wider">Habits (This Month)</p>
            <p className="text-3xl font-extrabold text-navy dark:text-white mt-2">{habitsCompletedThisMonth}</p>
            <p className="text-[11px] text-gray-500 dark:text-gray-300 mt-1">Total check-ins</p>
          </div>

          <div className="bg-white dark:bg-navy glass-card rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-navy-light">
            <p className="text-xs font-medium text-gray-500 dark:text-baby/80 uppercase tracking-wider">Longest Streak</p>
            <p className="text-3xl font-extrabold text-royal mt-2 flex items-center gap-1.5">
              <Flame size={24} className="text-pink-400 animate-bounce" />
              {longestStreak}d
            </p>
            <p className="text-[11px] text-gray-500 dark:text-gray-300 mt-1">Best habit streak</p>
          </div>

          <div className="bg-white dark:bg-navy glass-card rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-navy-light">
            <p className="text-xs font-medium text-gray-500 dark:text-baby/80 uppercase tracking-wider">Focus Time (Week)</p>
            <p className="text-3xl font-extrabold text-navy dark:text-white mt-2">{Math.round(focusMinutesThisWeek / 60)}h {focusMinutesThisWeek % 60}m</p>
            <p className="text-[11px] text-gray-500 dark:text-gray-300 mt-1">Last 7 days</p>
          </div>

          <div className="bg-white dark:bg-navy glass-card rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-navy-light">
            <p className="text-xs font-medium text-gray-500 dark:text-baby/80 uppercase tracking-wider">Books Read</p>
            <p className="text-3xl font-extrabold text-navy dark:text-white mt-2">{booksRead}</p>
            <p className="text-[11px] text-gray-500 dark:text-gray-300 mt-1">Completed resources</p>
          </div>

          <div className="bg-white dark:bg-navy glass-card rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-navy-light">
            <p className="text-xs font-medium text-gray-500 dark:text-baby/80 uppercase tracking-wider">Topics Mastered</p>
            <p className="text-3xl font-extrabold text-navy dark:text-white mt-2">{learningTopicsCompleted}</p>
            <p className="text-[11px] text-gray-500 dark:text-gray-300 mt-1">Learning library</p>
          </div>
        </div>

        {/* Weekly Productivity Bar Chart */}
        <div className="bg-white dark:bg-navy glass-card rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-navy-light space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-base font-bold text-navy dark:text-white">Weekly Focus Productivity</h4>
              <p className="text-xs text-gray-500 dark:text-gray-300 mt-0.5">Focus minutes per day over the past week</p>
            </div>
            <span className="text-xs font-semibold px-3 py-1 bg-royal/10 text-royal rounded-full">
              {focusMinutesThisWeek} mins total
            </span>
          </div>

          <div className="grid grid-cols-7 gap-3 items-end h-40 pt-8 pb-2 px-4 border-b border-gray-100 dark:border-navy-light">
            {last7Days.map((d, i) => {
              const heightPercent = maxFocusMins > 0 ? Math.max(12, Math.round((d.mins / maxFocusMins) * 100)) : 12;
              return (
                <div key={i} className="flex flex-col items-center gap-2 h-full justify-end group">
                  <span className="text-[10px] font-semibold text-gray-500 dark:text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity">
                    {d.mins}m
                  </span>
                  <div
                    className="w-full bg-gradient-to-t from-royal to-baby rounded-t-xl transition-all duration-300 group-hover:brightness-110"
                    style={{ height: `${heightPercent}%` }}
                  />
                  <span className="text-xs font-medium text-gray-500 dark:text-gray-300 mt-1">{d.dayLabel}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Priorities */}
        <div className="bg-white dark:bg-navy glass-card rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-navy-light space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-navy dark:text-white">Today's Priorities</h2>
            <button
              onClick={() => setActiveModule('today')}
              className="text-xs font-semibold text-royal hover:underline"
            >
              Open Today's View
            </button>
          </div>
          <div className="space-y-3">
            {todayTasks.length === 0 ? (
              <div className="text-center py-8 space-y-3">
                <CheckCircle2 className="mx-auto text-gray-300" size={36} />
                <p className="text-gray-500 dark:text-gray-300 text-sm">No tasks scheduled for today. You are fully caught up!</p>
                <button
                  onClick={() => setActiveModule('today')}
                  className="px-4 py-2 bg-royal text-white rounded-xl text-xs font-semibold"
                >
                  Add Task
                </button>
              </div>
            ) : (
              todayTasks.map(task => (
                <div
                  key={task.id}
                  className="flex items-start gap-3 p-4 rounded-2xl bg-softwhite/50 dark:bg-navy-dark/50 border border-gray-100 dark:border-navy-light transition-colors"
                >
                  <button onClick={() => toggleTask(task.id)} className="mt-0.5">
                    {task.completed ? (
                      <CheckCircle2 className="text-royal" size={20} />
                    ) : (
                      <Circle className="text-gray-300 hover:text-royal transition-colors" size={20} />
                    )}
                  </button>
                  <div className="flex-1">
                    <p className={`text-sm font-medium ${task.completed ? 'line-through text-gray-400' : 'text-navy dark:text-white'}`}>
                      {task.title}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-300 mt-0.5">{task.category}</p>
                  </div>
                  <span
                    className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                      task.priority === 'High'
                        ? 'bg-pink/30 text-navy dark:text-pink-300'
                        : 'bg-baby/30 text-navy dark:text-baby'
                    }`}
                  >
                    {task.priority}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Active Learning Topics */}
        <div className="bg-white dark:bg-navy glass-card rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-navy-light space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-navy dark:text-white">Currently Exploring</h2>
            <button
              onClick={() => setActiveModule('learning')}
              className="text-xs font-semibold text-royal hover:underline"
            >
              View Learning Library
            </button>
          </div>
          <div className="space-y-3">
            {activeTopics.length === 0 ? (
              <div className="text-center py-8 space-y-3">
                <BookOpen className="mx-auto text-gray-300" size={36} />
                <p className="text-gray-500 dark:text-gray-300 text-sm">No active learning topics in progress.</p>
                <button
                  onClick={() => setActiveModule('learning')}
                  className="px-4 py-2 bg-royal text-white rounded-xl text-xs font-semibold"
                >
                  Explore Library
                </button>
              </div>
            ) : (
              activeTopics.map(topic => (
                <div key={topic.id} className="p-4 rounded-2xl bg-softwhite/50 dark:bg-navy-dark/50 border border-gray-100 dark:border-navy-light space-y-2">
                  <div className="flex items-start justify-between">
                    <p className="text-sm font-bold text-navy dark:text-white">{topic.title}</p>
                    <span className="text-xs font-bold text-royal">{topic.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-navy rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-royal to-baby h-2 rounded-full transition-all"
                      style={{ width: `${topic.progress}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-300 font-medium">{topic.category}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
