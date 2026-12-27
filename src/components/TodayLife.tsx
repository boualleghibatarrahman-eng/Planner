import { useState } from 'react';
import { AppData, Task, Habit } from '../types';
import { CheckCircle2, Circle, Plus, Trash2, Calendar, Tag, AlertCircle } from 'lucide-react';

interface TodayLifeProps {
  appData: AppData;
  setAppData: (data: AppData) => void;
}

export default function TodayLife({ appData, setAppData }: TodayLifeProps) {
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newCategory, setNewCategory] = useState<'Academic' | 'Spiritual' | 'Personal' | 'Professional' | 'Other'>('Academic');
  const [newPriority, setNewPriority] = useState<'Low' | 'Medium' | 'High'>('Medium');
  const [newTaskNotes, setNewTaskNotes] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('All');

  const today = new Date().toISOString().split('T')[0];
  const todayTasks = appData.tasks.filter(t => !t.dueDate || t.dueDate === today);
  const filteredTasks = selectedCategoryFilter === 'All'
    ? todayTasks
    : todayTasks.filter(t => t.category === selectedCategoryFilter);

  // Daily Habits
  const dailyHabits = appData.habits.filter(h => h.frequency === 'daily');
  const completedHabitsCount = dailyHabits.filter(h => h.history[today] === true).length;
  const habitPercentage = dailyHabits.length > 0 ? Math.round((completedHabitsCount / dailyHabits.length) * 100) : 0;

  const completedTasksCount = todayTasks.filter(t => t.completed).length;

  const addTask = () => {
    if (!newTaskTitle.trim()) return;

    const task: Task = {
      id: 't' + Date.now(),
      title: newTaskTitle,
      completed: false,
      category: newCategory,
      priority: newPriority,
      dueDate: today,
      notes: newTaskNotes
    };

    setAppData({
      ...appData,
      tasks: [task, ...appData.tasks]
    });

    setNewTaskTitle('');
    setNewTaskNotes('');
  };

  const toggleTask = (taskId: string) => {
    setAppData({
      ...appData,
      tasks: appData.tasks.map(t =>
        t.id === taskId ? { ...t, completed: !t.completed } : t
      )
    });
  };

  const deleteTask = (taskId: string) => {
    setAppData({
      ...appData,
      tasks: appData.tasks.filter(t => t.id !== taskId)
    });
  };

  const toggleHabit = (habitId: string) => {
    setAppData({
      ...appData,
      habits: appData.habits.map(h => {
        if (h.id !== habitId) return h;
        const isCompleted = h.history[today] || false;
        const newHistory = { ...h.history, [today]: !isCompleted };
        let newStreak = h.streak;
        if (!isCompleted) newStreak++;
        else newStreak = Math.max(0, newStreak - 1);
        return {
          ...h,
          history: newHistory,
          streak: newStreak,
          bestStreak: Math.max(h.bestStreak, newStreak)
        };
      })
    });
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-navy dark:text-white">Today's Life | يومي</h1>
        <p className="text-gray-600 dark:text-gray-300 mt-1">Your unified daily workspace for tasks and habits</p>
      </div>

      {/* Combined Daily Overview Bar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-navy rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-navy-light">
          <p className="text-xs font-semibold text-gray-400 uppercase">Total Tasks Today</p>
          <p className="text-3xl font-bold text-navy dark:text-white mt-1">{completedTasksCount}/{todayTasks.length}</p>
        </div>
        <div className="bg-white dark:bg-navy rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-navy-light">
          <p className="text-xs font-semibold text-gray-400 uppercase">Tasks Remaining</p>
          <p className="text-3xl font-bold text-royal mt-1">{todayTasks.length - completedTasksCount}</p>
        </div>
        <div className="bg-white dark:bg-navy rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-navy-light">
          <p className="text-xs font-semibold text-gray-400 uppercase">Habits Completed</p>
          <p className="text-3xl font-bold text-navy dark:text-white mt-1">{completedHabitsCount}/{dailyHabits.length}</p>
        </div>
        <div className="bg-white dark:bg-navy rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-navy-light">
          <p className="text-xs font-semibold text-gray-400 uppercase">Habit Consistency</p>
          <p className="text-3xl font-bold text-pink-500 mt-1">{habitPercentage}%</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Tasks Section (2 columns) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-navy rounded-3xl p-6 shadow-md border border-gray-100 dark:border-navy-light space-y-4">
            <h2 className="text-xl font-bold text-navy dark:text-white">Today's Tasks | مهام اليوم</h2>

            {/* Quick Add Form */}
            <div className="p-4 rounded-2xl bg-softwhite dark:bg-navy-dark space-y-3">
              <input
                type="text"
                value={newTaskTitle}
                onChange={e => setNewTaskTitle(e.target.value)}
                onKeyPress={e => e.key === 'Enter' && addTask()}
                placeholder="What needs to be accomplished today?"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-navy-light bg-white dark:bg-navy text-navy dark:text-white outline-none focus:ring-2 focus:ring-royal text-sm"
              />
              <div className="flex flex-wrap items-center gap-3">
                <select
                  value={newCategory}
                  onChange={e => setNewCategory(e.target.value as any)}
                  className="px-3 py-1.5 rounded-xl text-xs font-medium border border-gray-200 dark:border-navy-light bg-white dark:bg-navy text-navy dark:text-white"
                >
                  <option value="Academic">Academic</option>
                  <option value="Spiritual">Spiritual</option>
                  <option value="Personal">Personal</option>
                  <option value="Professional">Professional</option>
                  <option value="Other">Other</option>
                </select>

                <select
                  value={newPriority}
                  onChange={e => setNewPriority(e.target.value as any)}
                  className="px-3 py-1.5 rounded-xl text-xs font-medium border border-gray-200 dark:border-navy-light bg-white dark:bg-navy text-navy dark:text-white"
                >
                  <option value="Low">Low Priority</option>
                  <option value="Medium">Medium Priority</option>
                  <option value="High">High Priority</option>
                </select>

                <button
                  onClick={addTask}
                  className="ml-auto px-5 py-2 bg-royal text-white rounded-xl text-xs font-semibold hover:bg-royal-light transition-colors"
                >
                  Add Task
                </button>
              </div>
            </div>

            {/* Category Filter */}
            <div className="flex gap-2 overflow-x-auto pb-1">
              {['All', 'Academic', 'Spiritual', 'Personal', 'Professional', 'Other'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategoryFilter(cat)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium ${
                    selectedCategoryFilter === cat ? 'bg-royal text-white' : 'bg-gray-100 dark:bg-navy-dark text-gray-600 dark:text-gray-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Tasks List */}
            <div className="space-y-3">
              {filteredTasks.length === 0 ? (
                <p className="text-gray-400 text-sm py-8 text-center">No tasks found for today.</p>
              ) : (
                filteredTasks.map(task => (
                  <div
                    key={task.id}
                    className="flex items-start gap-3 p-4 rounded-2xl bg-softwhite/60 dark:bg-navy-dark/60 border border-gray-100 dark:border-navy-light"
                  >
                    <button onClick={() => toggleTask(task.id)} className="mt-0.5">
                      {task.completed ? (
                        <CheckCircle2 className="text-royal" size={20} />
                      ) : (
                        <Circle className="text-gray-300 hover:text-royal transition-colors" size={20} />
                      )}
                    </button>
                    <div className="flex-1">
                      <p className={`text-sm font-semibold ${task.completed ? 'line-through text-gray-400' : 'text-navy dark:text-white'}`}>
                        {task.title}
                      </p>
                      <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                        <span className="px-2 py-0.5 bg-baby/30 text-navy dark:text-baby rounded font-medium">{task.category}</span>
                        <span className={`font-semibold ${task.priority === 'High' ? 'text-pink-500' : 'text-gray-500'}`}>{task.priority} Priority</span>
                      </div>
                    </div>
                    <button
                      onClick={() => deleteTask(task.id)}
                      className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Today's Habits Section (1 column) */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-navy rounded-3xl p-6 shadow-md border border-gray-100 dark:border-navy-light space-y-4">
            <h2 className="text-xl font-bold text-navy dark:text-white">Today's Habits | عادات اليوم</h2>
            <div className="space-y-3">
              {dailyHabits.map(habit => {
                const isCompleted = habit.history[today] || false;
                return (
                  <div
                    key={habit.id}
                    onClick={() => toggleHabit(habit.id)}
                    className="flex items-center justify-between p-4 rounded-2xl bg-softwhite dark:bg-navy-dark cursor-pointer hover:bg-gray-100 dark:hover:bg-navy-light transition-colors border border-gray-100 dark:border-navy-light"
                  >
                    <div className="flex items-center gap-3">
                      {isCompleted ? (
                        <CheckCircle2 className="text-royal" size={22} />
                      ) : (
                        <Circle className="text-gray-300" size={22} />
                      )}
                      <div>
                        <p className={`text-sm font-semibold ${isCompleted ? 'line-through text-gray-400' : 'text-navy dark:text-white'}`}>
                          {habit.title}
                        </p>
                        <p className="text-xs text-gray-400 mt-0.5">🔥 {habit.streak} day streak</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
