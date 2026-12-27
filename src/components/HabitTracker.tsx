import { useState } from 'react';
import { AppData, Habit } from '../types';
import { Plus, Trash2, TrendingUp, Calendar, CheckCircle2, Circle, Flame } from 'lucide-react';

interface HabitTrackerProps {
  appData: AppData;
  setAppData: (data: AppData) => void;
}

export default function HabitTracker({ appData, setAppData }: HabitTrackerProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [newHabit, setNewHabit] = useState({
    title: '',
    category: '',
    frequency: 'daily' as const
  });

  const today = new Date().toISOString().split('T')[0];

  const toggleHabit = (habitId: string) => {
    setAppData({
      ...appData,
      habits: appData.habits.map(h => {
        if (h.id !== habitId) return h;

        const isCompleted = h.history[today] || false;
        const newHistory = { ...h.history, [today]: !isCompleted };

        let newStreak = h.streak;
        if (!isCompleted) {
          newStreak = h.streak + 1;
        } else {
          newStreak = Math.max(0, h.streak - 1);
        }

        return {
          ...h,
          history: newHistory,
          streak: newStreak,
          bestStreak: Math.max(h.bestStreak, newStreak)
        };
      })
    });
  };

  const addHabit = () => {
    if (!newHabit.title.trim()) return;

    const habit: Habit = {
      id: 'h' + Date.now(),
      title: newHabit.title,
      category: newHabit.category || 'General',
      frequency: newHabit.frequency,
      streak: 0,
      bestStreak: 0,
      history: {},
      createdAt: new Date().toISOString()
    };

    setAppData({
      ...appData,
      habits: [...appData.habits, habit]
    });

    setNewHabit({ title: '', category: '', frequency: 'daily' });
    setShowAddModal(false);
  };

  const deleteHabit = (habitId: string) => {
    if (confirm('Are you sure you want to delete this habit?')) {
      setAppData({
        ...appData,
        habits: appData.habits.filter(h => h.id !== habitId)
      });
    }
  };

  const getWeeklyConsistency = (habit: Habit) => {
    let completed = 0;
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      if (habit.history[dateStr]) completed++;
    }
    return Math.round((completed / 7) * 100);
  };

  // Generate full-year heatmap data (last 365 days)
  const getFullYearHeatmapDays = () => {
    const days = [];
    for (let i = 364; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      days.push(date.toISOString().split('T')[0]);
    }
    return days;
  };

  const yearDays = getFullYearHeatmapDays();

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-navy dark:text-white">Habit Tracker & Heatmap</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Build consistent systems with full-year GitHub-style consistency tracking</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-royal to-royal-light text-white rounded-xl hover:shadow-lg transition-all"
        >
          <Plus size={20} />
          Add Habit
        </button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-navy glass-card rounded-xl p-6 shadow-md border border-gray-200 dark:border-navy-light">
          <p className="text-sm text-gray-600 dark:text-gray-400">Total Habits</p>
          <p className="text-3xl font-bold text-navy dark:text-white mt-1">{appData.habits.length}</p>
        </div>
        <div className="bg-white dark:bg-navy glass-card rounded-xl p-6 shadow-md border border-gray-200 dark:border-navy-light">
          <p className="text-sm text-gray-600 dark:text-gray-400">Completed Today</p>
          <p className="text-3xl font-bold text-navy dark:text-white mt-1">
            {appData.habits.filter(h => h.history[today]).length}
          </p>
        </div>
        <div className="bg-white dark:bg-navy glass-card rounded-xl p-6 shadow-md border border-gray-200 dark:border-navy-light">
          <p className="text-sm text-gray-600 dark:text-gray-400">Today's Completion</p>
          <p className="text-3xl font-bold text-navy dark:text-white mt-1">
            {appData.habits.length > 0
              ? Math.round((appData.habits.filter(h => h.history[today]).length / appData.habits.length) * 100)
              : 0}%
          </p>
        </div>
      </div>

      {/* Habits List */}
      <div className="space-y-6">
        {appData.habits.map(habit => {
          const isCompletedToday = habit.history[today] || false;
          const weeklyConsistency = getWeeklyConsistency(habit);
          const isHighStreak = habit.streak >= 7;

          return (
            <div
              key={habit.id}
              className="bg-white dark:bg-navy glass-card rounded-2xl p-6 shadow-md border border-gray-200 dark:border-navy-light space-y-4"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4 flex-1">
                  <button
                    onClick={() => toggleHabit(habit.id)}
                    className="mt-1"
                  >
                    {isCompletedToday ? (
                      <CheckCircle2 className="text-royal" size={28} />
                    ) : (
                      <Circle className="text-gray-400 hover:text-royal transition-colors" size={28} />
                    )}
                  </button>
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <h3 className="text-lg font-semibold text-navy dark:text-white">{habit.title}</h3>
                      {isHighStreak && (
                        <span className="flex items-center gap-1 px-2.5 py-0.5 bg-pink/20 text-pink-500 rounded-full text-xs font-bold animate-pulse shadow-sm shadow-pink/30">
                          <Flame size={14} /> {habit.streak} Days Streak!
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-600 dark:text-gray-400">
                      <span className="px-2.5 py-0.5 bg-baby/20 rounded-full text-xs font-semibold">{habit.category}</span>
                      <span className="capitalize text-xs">{habit.frequency}</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => deleteHabit(habit.id)}
                  className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-3 bg-gray-50 dark:bg-navy-light rounded-xl">
                  <p className="text-2xl font-bold text-royal">{habit.streak}</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Current Streak</p>
                </div>
                <div className="text-center p-3 bg-gray-50 dark:bg-navy-light rounded-xl">
                  <p className="text-2xl font-bold text-lavender">{habit.bestStreak}</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Best Streak</p>
                </div>
                <div className="text-center p-3 bg-gray-50 dark:bg-navy-light rounded-xl">
                  <p className="text-2xl font-bold text-baby">{weeklyConsistency}%</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">7-Day Consistency</p>
                </div>
              </div>

              {/* Full-Year GitHub-Style Heatmap */}
              <div className="pt-2">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-2 flex items-center gap-2">
                  <Calendar size={14} />
                  Full-Year Consistency Heatmap (365 Days)
                </p>
                <div className="overflow-x-auto pb-2">
                  <div className="grid grid-flow-col grid-rows-7 gap-1.5 min-w-[700px]">
                    {yearDays.map(day => {
                      const completed = habit.history[day] || false;
                      return (
                        <div
                          key={day}
                          className={`w-3 h-3 rounded-sm transition-colors ${
                            completed
                              ? 'bg-royal shadow-sm shadow-royal/30'
                              : 'bg-gray-100 dark:bg-navy-dark border border-gray-200/40 dark:border-navy-light/40'
                          }`}
                          title={`${day}: ${completed ? 'Completed' : 'Missed'}`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {appData.habits.length === 0 && (
          <div className="text-center py-16 bg-white dark:bg-navy rounded-2xl border border-gray-200 dark:border-navy-light space-y-4">
            <TrendingUp className="mx-auto text-gray-400" size={48} />
            <p className="text-gray-600 dark:text-gray-400">No habits created yet. Start building your daily systems!</p>
            <button
              onClick={() => setShowAddModal(true)}
              className="px-5 py-2.5 bg-royal text-white rounded-xl text-sm font-semibold"
            >
              Create Habit
            </button>
          </div>
        )}
      </div>

      {/* Add Habit Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-navy rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <h2 className="text-2xl font-bold text-navy dark:text-white mb-4">Add New Habit</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Habit Name
                </label>
                <input
                  type="text"
                  value={newHabit.title}
                  onChange={e => setNewHabit({ ...newHabit, title: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white focus:ring-2 focus:ring-royal outline-none"
                  placeholder="e.g., Morning meditation"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Category
                </label>
                <input
                  type="text"
                  value={newHabit.category}
                  onChange={e => setNewHabit({ ...newHabit, category: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white focus:ring-2 focus:ring-royal outline-none"
                  placeholder="e.g., Health, Productivity"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Frequency
                </label>
                <select
                  value={newHabit.frequency}
                  onChange={e => setNewHabit({ ...newHabit, frequency: e.target.value as any })}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white focus:ring-2 focus:ring-royal outline-none"
                >
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="custom">Custom</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-navy-light rounded-lg hover:bg-gray-50 dark:hover:bg-navy-light transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={addHabit}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-royal to-royal-light text-white rounded-lg hover:shadow-lg transition-all"
              >
                Add Habit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
