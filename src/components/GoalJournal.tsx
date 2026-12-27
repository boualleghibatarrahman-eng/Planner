import { useState } from 'react';
import { AppData, Goal, GoalJournalEntry } from '../types';
import { Target, Plus, Trash2, Sparkles, Image as ImageIcon, Paperclip } from 'lucide-react';
import { saveFileAttachment } from '../utils/fileStorage';

interface GoalJournalProps {
  appData: AppData;
  setAppData: (data: AppData) => void;
}

export default function GoalJournal({ appData, setAppData }: GoalJournalProps) {
  const goals = appData?.goals || [];
  const [selectedGoalId, setSelectedGoalId] = useState<string>(goals[0]?.id || '');
  const [showAddGoalModal, setShowAddGoalModal] = useState(false);
  const [showAddEntryModal, setShowAddEntryModal] = useState(false);

  const [newGoal, setNewGoal] = useState({
    title: '',
    category: 'Career',
    type: 'Annual' as const,
    targetDate: '2027-12-31'
  });

  const [newEntry, setNewEntry] = useState({
    title: '',
    description: '',
    category: 'Achievement',
    reflection: '',
    progressContribution: 10
  });
  const [entryImageFile, setEntryImageFile] = useState<File | null>(null);
  const [entryImagePreview, setEntryImagePreview] = useState<string>('');
  const [entryAttachmentFile, setEntryAttachmentFile] = useState<File | null>(null);

  const activeGoal = goals.find(g => g.id === selectedGoalId) || goals[0];

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setEntryImageFile(file);
      setEntryImagePreview(URL.createObjectURL(file));
    }
  };

  const addGoal = () => {
    if (!newGoal.title.trim()) return;

    const goal: Goal = {
      id: 'gl' + Date.now(),
      title: newGoal.title,
      category: newGoal.category,
      type: newGoal.type,
      progress: 0,
      targetDate: newGoal.targetDate,
      completed: false,
      goalJournalEntries: []
    };

    setAppData({
      ...appData,
      goals: [goal, ...goals]
    });

    setSelectedGoalId(goal.id);
    setNewGoal({ title: '', category: 'Career', type: 'Annual', targetDate: '2027-12-31' });
    setShowAddGoalModal(false);
  };

  const addJournalEntry = async () => {
    if (!activeGoal || !newEntry.title.trim()) return;

    const entryId = 'ge' + Date.now();
    let imageUrl = '';
    if (entryImageFile) {
      try {
        const stored = await saveFileAttachment(entryId, entryImageFile);
        imageUrl = URL.createObjectURL(stored.data);
      } catch (e) {
        console.error('Failed to save image attachment', e);
      }
    }

    let attachmentName = '';
    if (entryAttachmentFile) {
      try {
        await saveFileAttachment(entryId, entryAttachmentFile);
        attachmentName = entryAttachmentFile.name;
      } catch (e) {
        console.error('Failed to save file attachment', e);
      }
    }

    const entry: GoalJournalEntry = {
      id: entryId,
      date: new Date().toISOString().split('T')[0],
      title: newEntry.title,
      description: newEntry.description,
      category: newEntry.category,
      reflection: newEntry.reflection,
      progressContribution: newEntry.progressContribution,
      imageUrl,
      attachmentName
    };

    const updatedGoals = goals.map(g => {
      if (g.id !== activeGoal.id) return g;
      const updatedEntries = [entry, ...(g.goalJournalEntries || [])];
      // Calculate progress from actual milestones/entries sum
      const calculatedProgress = Math.min(100, updatedEntries.reduce((acc, en) => acc + (en.progressContribution || 0), 0));
      return {
        ...g,
        progress: calculatedProgress,
        completed: calculatedProgress >= 100,
        goalJournalEntries: updatedEntries
      };
    });

    setAppData({
      ...appData,
      goals: updatedGoals
    });

    setNewEntry({ title: '', description: '', category: 'Achievement', reflection: '', progressContribution: 10 });
    setEntryImageFile(null);
    setEntryImagePreview('');
    setEntryAttachmentFile(null);
    setShowAddEntryModal(false);
  };

  const deleteGoalEntry = (goalId: string, entryId: string) => {
    if (confirm('Delete this milestone entry?')) {
      const updatedGoals = goals.map(g => {
        if (g.id !== goalId) return g;
        const updatedEntries = g.goalJournalEntries.filter(e => e.id !== entryId);
        const calculatedProgress = Math.min(100, updatedEntries.reduce((acc, en) => acc + (en.progressContribution || 0), 0));
        return {
          ...g,
          progress: calculatedProgress,
          completed: calculatedProgress >= 100,
          goalJournalEntries: updatedEntries
        };
      });
      setAppData({ ...appData, goals: updatedGoals });
    }
  };

  const deleteGoal = (id: string) => {
    if (confirm('Delete this goal and its entire journal?')) {
      const remaining = goals.filter(g => g.id !== id);
      setAppData({ ...appData, goals: remaining });
      setSelectedGoalId(remaining[0]?.id || '');
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-navy dark:text-white flex items-center gap-3">
            <Target className="text-royal" size={28} />
            The Journey & Goal Journal | الرحلة وسجل الأهداف
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-1">Document chronological milestones, achievements, images, attachments, and real progress toward your vision</p>
        </div>
        <button
          onClick={() => setShowAddGoalModal(true)}
          className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-royal to-pink text-white rounded-2xl hover:shadow-lg transition-all font-medium"
        >
          <Plus size={20} />
          Create New Goal
        </button>
      </div>

      {/* Goal Selector Tabs */}
      <div className="flex gap-3 overflow-x-auto pb-2">
        {goals.map(goal => {
          const realProg = Math.min(100, (goal.goalJournalEntries || []).reduce((acc, en) => acc + (en.progressContribution || 0), 0));
          return (
            <button
              key={goal.id}
              onClick={() => setSelectedGoalId(goal.id)}
              className={`px-5 py-3 rounded-2xl text-sm font-semibold whitespace-nowrap transition-all ${
                selectedGoalId === goal.id
                  ? 'bg-royal text-white shadow-md shadow-royal/20'
                  : 'bg-white dark:bg-navy text-gray-700 dark:text-gray-300 border border-gray-100 dark:border-navy-light'
              }`}
            >
              {goal.title} ({realProg}%)
            </button>
          );
        })}
      </div>

      {activeGoal ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Goal Overview Card */}
          <div className="bg-white dark:bg-navy glass-card rounded-3xl p-6 shadow-md border border-gray-100 dark:border-navy-light space-y-6">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs px-3 py-1 bg-baby/30 text-navy dark:text-baby rounded-full font-bold">
                  {activeGoal.type} · {activeGoal.category}
                </span>
                <button
                  onClick={() => deleteGoal(activeGoal.id)}
                  className="p-1 text-gray-400 hover:text-red-500 rounded transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
              <h2 className="text-2xl font-bold text-navy dark:text-white mb-2">{activeGoal.title}</h2>
              <p className="text-xs text-gray-400">Target Date: {activeGoal.targetDate}</p>
            </div>

            {(() => {
              const realProg = Math.min(100, (activeGoal.goalJournalEntries || []).reduce((acc, en) => acc + (en.progressContribution || 0), 0));
              return (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm font-semibold">
                    <span className="text-gray-500">Calculated Progress</span>
                    <span className="text-royal">{realProg}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-navy-dark rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-royal to-pink h-3 rounded-full transition-all"
                      style={{ width: `${realProg}%` }}
                    />
                  </div>
                </div>
              );
            })()}

            <button
              onClick={() => setShowAddEntryModal(true)}
              className="w-full py-3 bg-gradient-to-r from-royal to-royal-light text-white rounded-2xl font-semibold shadow-md hover:shadow-royal/20 transition-all flex items-center justify-center gap-2"
            >
              <Plus size={18} />
              Add Dated Milestone
            </button>
          </div>

          {/* Goal Evolution Timeline (2 columns) */}
          <div className="lg:col-span-2 bg-white dark:bg-navy glass-card rounded-3xl p-6 shadow-md border border-gray-100 dark:border-navy-light space-y-6">
            <h3 className="text-xl font-bold text-navy dark:text-white flex items-center gap-2">
              <Sparkles className="text-pink-400" size={20} />
              Chronological Achievement Log & Timeline | سجل الإنجازات
            </h3>

            <div className="space-y-6 relative before:absolute before:inset-y-0 before:left-4 before:w-0.5 before:bg-gray-200 dark:before:bg-navy-light">
              {(!activeGoal.goalJournalEntries || activeGoal.goalJournalEntries.length === 0) ? (
                <p className="text-gray-400 text-sm py-12 text-center pl-8">No milestones recorded yet. Add your first achievement!</p>
              ) : (
                activeGoal.goalJournalEntries.map(entry => (
                  <div key={entry.id} className="relative pl-10 space-y-2">
                    <div className="absolute left-2.5 top-1.5 w-3.5 h-3.5 rounded-full bg-royal border-4 border-white dark:border-navy" />
                    <div className="p-5 rounded-2xl bg-softwhite/50 dark:bg-navy-dark/50 border border-gray-100 dark:border-navy-light space-y-3 relative group/card">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <h4 className="text-base font-bold text-navy dark:text-white">{entry.title}</h4>
                          {entry.progressContribution && (
                            <span className="text-[10px] font-bold px-2 py-0.5 bg-royal/10 text-royal rounded-full">
                              +{entry.progressContribution}%
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-semibold px-2.5 py-0.5 bg-pink/20 text-navy dark:text-pink-300 rounded-full">{entry.date}</span>
                          <button
                            onClick={() => deleteGoalEntry(activeGoal.id, entry.id)}
                            className="p-1 text-gray-400 hover:text-red-500 rounded"
                            title="Delete Milestone"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>

                      <p className="text-sm text-gray-700 dark:text-gray-300">{entry.description}</p>

                      {entry.imageUrl && (
                        <div className="h-48 rounded-2xl overflow-hidden shadow-sm border border-gray-200 dark:border-navy-light">
                          <img src={entry.imageUrl} alt={entry.title} className="w-full h-full object-cover" />
                        </div>
                      )}

                      {entry.attachmentName && (
                        <div className="flex items-center gap-2 text-xs text-royal font-medium bg-baby/20 dark:bg-navy-light p-2.5 rounded-xl">
                          <Paperclip size={14} /> Attached file: {entry.attachmentName}
                        </div>
                      )}

                      {entry.reflection && (
                        <p className="text-xs text-gray-500 dark:text-gray-400 italic bg-white dark:bg-navy p-3 rounded-xl border border-gray-100 dark:border-navy-light">
                          💡 Reflection: "{entry.reflection}"
                        </p>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-16 bg-white dark:bg-navy rounded-3xl border border-gray-100 dark:border-navy-light">
          <p className="text-gray-400">No goals created yet.</p>
        </div>
      )}

      {/* Add Goal Modal */}
      {showAddGoalModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-navy rounded-3xl p-8 max-w-md w-full shadow-2xl space-y-4">
            <h2 className="text-2xl font-bold text-navy dark:text-white">Create New Goal</h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Goal Title</label>
              <input
                type="text"
                value={newGoal.title}
                onChange={e => setNewGoal({ ...newGoal, title: e.target.value })}
                placeholder="e.g., Master Advanced AI Engineering"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Category</label>
              <input
                type="text"
                value={newGoal.category}
                onChange={e => setNewGoal({ ...newGoal, category: e.target.value })}
                placeholder="Career, Deen, Learning..."
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Type</label>
              <select
                value={newGoal.type}
                onChange={e => setNewGoal({ ...newGoal, type: e.target.value as any })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white outline-none"
              >
                <option value="Annual">Annual</option>
                <option value="Monthly">Monthly</option>
                <option value="Weekly">Weekly</option>
              </select>
            </div>
            <div className="flex gap-3 pt-4">
              <button
                onClick={() => setShowAddGoalModal(false)}
                className="flex-1 px-4 py-2.5 border border-gray-200 dark:border-navy-light rounded-xl text-gray-600"
              >
                Cancel
              </button>
              <button
                onClick={addGoal}
                className="flex-1 px-4 py-2.5 bg-royal text-white rounded-xl font-medium shadow-md"
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Progress / Milestone Modal */}
      {showAddEntryModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-navy rounded-3xl p-8 max-w-lg w-full shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold text-navy dark:text-white">Add Dated Milestone</h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Milestone Title</label>
              <input
                type="text"
                value={newEntry.title}
                onChange={e => setNewEntry({ ...newEntry, title: e.target.value })}
                placeholder="e.g., Completed core transformers module"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Description</label>
              <textarea
                value={newEntry.description}
                onChange={e => setNewEntry({ ...newEntry, description: e.target.value })}
                rows={3}
                placeholder="Details of what was accomplished..."
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white outline-none resize-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Personal Reflection</label>
              <input
                type="text"
                value={newEntry.reflection}
                onChange={e => setNewEntry({ ...newEntry, reflection: e.target.value })}
                placeholder="What did you learn from this milestone?"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Progress Contribution (%)</label>
              <input
                type="number"
                min="1"
                max="100"
                value={newEntry.progressContribution}
                onChange={e => setNewEntry({ ...newEntry, progressContribution: parseInt(e.target.value) || 10 })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white outline-none"
              />
            </div>

            {/* Optional Image Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Optional Image</label>
              <label className="border-2 border-dashed border-gray-300 dark:border-navy-light hover:border-royal rounded-2xl p-4 flex items-center gap-3 cursor-pointer bg-gray-50 dark:bg-navy-light/20 transition-all">
                <ImageIcon size={20} className="text-royal" />
                <span className="text-xs font-bold text-navy dark:text-white">Upload Achievement Photo</span>
                <input type="file" accept="image/*" onChange={handleImageSelect} className="hidden" />
              </label>
              {entryImagePreview && (
                <div className="h-20 w-36 rounded-xl overflow-hidden mt-2 relative border">
                  <img src={entryImagePreview} alt="preview" className="w-full h-full object-cover" />
                </div>
              )}
            </div>

            {/* Optional File Attachment */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Optional Attachment</label>
              <label className="border-2 border-dashed border-gray-300 dark:border-navy-light hover:border-royal rounded-2xl p-4 flex items-center gap-3 cursor-pointer bg-gray-50 dark:bg-navy-light/20 transition-all">
                <Paperclip size={20} className="text-royal" />
                <span className="text-xs font-bold text-navy dark:text-white">{entryAttachmentFile ? entryAttachmentFile.name : 'Attach Certificate / PDF / Doc'}</span>
                <input type="file" onChange={e => e.target.files && setEntryAttachmentFile(e.target.files[0])} className="hidden" />
              </label>
            </div>

            <div className="flex gap-3 pt-4">
              <button
                onClick={() => setShowAddEntryModal(false)}
                className="flex-1 px-4 py-2.5 border border-gray-200 dark:border-navy-light rounded-xl text-gray-600"
              >
                Cancel
              </button>
              <button
                onClick={addJournalEntry}
                className="flex-1 px-4 py-2.5 bg-royal text-white rounded-xl font-medium shadow-md"
              >
                Add Milestone
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
