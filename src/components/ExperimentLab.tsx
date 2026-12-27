import { useState } from 'react';
import { AppData, ExperimentItem } from '../types';
import { FlaskConical, Plus, Trash2, Edit3, Search, Sparkles } from 'lucide-react';

interface ExperimentLabProps {
  appData: AppData;
  setAppData: (data: AppData) => void;
}

export default function ExperimentLab({ appData, setAppData }: ExperimentLabProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const isAr = appData.language === 'ar';

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [hypothesis, setHypothesis] = useState('');
  const [objective, setObjective] = useState('');
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState('');
  const [method, setMethod] = useState('');
  const [observations, setObservations] = useState('');
  const [results, setResults] = useState('');
  const [conclusion, setConclusion] = useState('');
  const [status, setStatus] = useState<'Designing' | 'Running' | 'Concluded'>('Running');

  const experiments = appData.experimentItems || [];

  const updateExperiments = (updated: ExperimentItem[]) => {
    setAppData({ ...appData, experimentItems: updated });
  };

  const openNewModal = () => {
    setEditingId(null);
    setTitle('');
    setHypothesis('');
    setObjective('');
    setStartDate(new Date().toISOString().split('T')[0]);
    setEndDate('');
    setMethod('');
    setObservations('');
    setResults('');
    setConclusion('');
    setStatus('Running');
    setShowModal(true);
  };

  const openEditModal = (exp: ExperimentItem) => {
    setEditingId(exp.id);
    setTitle(exp.title);
    setHypothesis(exp.hypothesis);
    setObjective(exp.objective);
    setStartDate(exp.startDate);
    setEndDate(exp.endDate || '');
    setMethod(exp.method);
    setObservations(exp.observations);
    setResults(exp.results);
    setConclusion(exp.conclusion);
    setStatus(exp.status);
    setShowModal(true);
  };

  const handleSaveExperiment = () => {
    if (!title.trim() || !hypothesis.trim()) {
      alert(isAr ? 'الرجاء إدخال العنوان والفرضية.' : 'Please enter a title and hypothesis.');
      return;
    }

    const newExp: ExperimentItem = {
      id: editingId || ('exp_' + Date.now()),
      title,
      hypothesis,
      objective,
      startDate,
      endDate: endDate.trim() ? endDate : undefined,
      method,
      observations,
      results,
      conclusion,
      status,
      createdAt: new Date().toISOString().split('T')[0]
    };

    if (editingId) {
      updateExperiments(experiments.map(e => e.id === editingId ? newExp : e));
    } else {
      updateExperiments([newExp, ...experiments]);
    }

    setShowModal(false);
  };

  const handleDeleteExperiment = (id: string) => {
    if (confirm(isAr ? 'حذف سجل التجربة هذا؟' : 'Delete this experiment record?')) {
      updateExperiments(experiments.filter(e => e.id !== id));
    }
  };

  const statuses = ['All', 'Designing', 'Running', 'Concluded'];

  const filteredExperiments = experiments.filter(e => {
    const matchesStatus = selectedStatus === 'All' || e.status === selectedStatus;
    const matchesSearch = searchQuery === '' ||
      e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.hypothesis.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.objective.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.conclusion.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-royal via-pink to-royal-light p-10 rounded-3xl text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-1/4 -translate-y-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-2xl space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold uppercase tracking-wider">
            <Sparkles size={14} /> {isAr ? 'المختبر الشخصي والتعلم' : 'Personal & Learning Lab'}
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight">
            {isAr ? 'مختبر التجارب' : 'Experiment Lab'}
          </h1>
          <p className="text-white/90 text-base leading-relaxed">
            {isAr
              ? 'توثيق الروتين الشخصي وأساليب الدراسة والفرضيات التقنية. قارن التوقعات الأولية بالملاحظات والنتائج الفعلية.'
              : 'Document personal routines, study methods, and technical hypotheses. Compare initial expectations with real observations and conclusions.'}
          </p>
          <div className="pt-2">
            <button
              onClick={openNewModal}
              className="flex items-center gap-2 px-6 py-3 bg-white text-royal rounded-2xl font-bold shadow-lg hover:bg-baby/20 transition-all"
            >
              <Plus size={20} /> {isAr ? 'تجربة جديدة' : 'New Experiment'}
            </button>
          </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white dark:bg-navy p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
          {statuses.map(st => (
            <button
              key={st}
              onClick={() => setSelectedStatus(st)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                selectedStatus === st ? 'bg-royal text-white shadow-md' : 'bg-gray-100 dark:bg-navy-light text-gray-700 dark:text-gray-300 hover:bg-baby/20'
              }`}
            >
              {isAr ? (st === 'All' ? 'الكل' : st === 'Designing' ? 'قيد التصميم' : st === 'Running' ? 'جارية' : 'منتهية') : st}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
          <input
            type="text"
            placeholder={isAr ? 'البحث في التجارب...' : 'Search experiments...'}
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-royal"
          />
        </div>
      </div>

      {/* Experiments List */}
      <div className="bg-white dark:bg-navy p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light space-y-6">
        <h3 className="text-2xl font-bold text-navy dark:text-white flex items-center gap-2">
          <FlaskConical size={22} className="text-royal" /> {isAr ? 'سجل التجارب' : 'Experiment Registry'}
        </h3>

        {filteredExperiments.length === 0 ? (
          <div className="py-16 text-center text-gray-400">
            <FlaskConical size={48} className="mx-auto mb-3 opacity-40" />
            <p className="text-lg font-medium">{isAr ? 'لا توجد تجارب مسجلة.' : 'No experiments found.'}</p>
            <button onClick={openNewModal} className="mt-4 px-4 py-2 bg-royal text-white rounded-xl text-sm font-medium">
              {isAr ? 'بدء التجربة الأولى' : 'Start First Experiment'}
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredExperiments.map(exp => (
              <div key={exp.id} className="bg-gray-50 dark:bg-navy-light/40 p-6 rounded-3xl border border-gray-100 dark:border-navy-light space-y-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <span className={`text-[10px] font-bold px-3 py-1 rounded-full ${
                        exp.status === 'Concluded' ? 'bg-green-100 text-green-700' : exp.status === 'Running' ? 'bg-royal/10 text-royal' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {exp.status}
                      </span>
                      <span className="text-xs text-gray-500 font-medium">{isAr ? 'البدء: ' : 'Started: '}{exp.startDate} {exp.endDate ? `→ ${exp.endDate}` : ''}</span>
                    </div>
                    <h4 className="text-xl font-bold text-navy dark:text-white">{exp.title}</h4>
                  </div>

                  <div className="flex items-center gap-2">
                    <button onClick={() => openEditModal(exp)} className="p-2 hover:bg-gray-200 dark:hover:bg-navy-light rounded-xl text-gray-500">
                      <Edit3 size={16} />
                    </button>
                    <button onClick={() => handleDeleteExperiment(exp.id)} className="p-2 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-xl text-red-500">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white dark:bg-navy p-4 rounded-2xl border border-gray-100 dark:border-navy-light space-y-1">
                    <span className="text-[10px] font-bold text-gray-400 uppercase">{isAr ? 'الهدف' : 'Objective'}</span>
                    <p className="text-xs text-navy dark:text-white font-medium">{exp.objective}</p>
                  </div>
                  <div className="bg-white dark:bg-navy p-4 rounded-2xl border border-gray-100 dark:border-navy-light space-y-1">
                    <span className="text-[10px] font-bold text-gray-400 uppercase">{isAr ? 'الفرضية' : 'Hypothesis'}</span>
                    <p className="text-xs text-navy dark:text-white font-medium italic">"{exp.hypothesis}"</p>
                  </div>
                </div>

                {exp.method && (
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">{isAr ? 'المنهجية والخطوات' : 'Methodology'}</span>
                    <p className="text-xs text-gray-700 dark:text-gray-300 leading-relaxed bg-white dark:bg-navy p-4 rounded-2xl border border-gray-100 dark:border-navy-light">{exp.method}</p>
                  </div>
                )}

                {exp.observations && (
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">{isAr ? 'الملاحظات' : 'Observations'}</span>
                    <p className="text-xs text-gray-700 dark:text-gray-300 leading-relaxed bg-white dark:bg-navy p-4 rounded-2xl border border-gray-100 dark:border-navy-light">{exp.observations}</p>
                  </div>
                )}

                {(exp.results || exp.conclusion) && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                    {exp.results && (
                      <div className="bg-royal/5 p-4 rounded-2xl border border-royal/10 space-y-1">
                        <span className="text-[10px] font-bold text-royal uppercase">{isAr ? 'النتائج' : 'Results'}</span>
                        <p className="text-xs text-navy dark:text-white">{exp.results}</p>
                      </div>
                    )}
                    {exp.conclusion && (
                      <div className="bg-pink/5 p-4 rounded-2xl border border-pink/10 space-y-1">
                        <span className="text-[10px] font-bold text-pink uppercase">{isAr ? 'الخلاصة النهائية' : 'Final Conclusion'}</span>
                        <p className="text-xs text-navy dark:text-white">{exp.conclusion}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* MODAL: ADD / EDIT EXPERIMENT */}
      {showModal && (
        <div className="fixed inset-0 bg-navy/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-navy max-w-2xl w-full rounded-3xl shadow-2xl border border-gray-100 dark:border-navy-light p-6 space-y-5 max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold text-navy dark:text-white">
              {editingId ? (isAr ? 'تعديل التجربة' : 'Edit Experiment') : (isAr ? 'تجربة جديدة' : 'New Experiment')}
            </h3>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'عنوان التجربة' : 'Experiment Title'}</label>
              <input
                type="text"
                placeholder="e.g. Biphasic Deep Work Habit Optimization"
                value={title}
                onChange={e => setTitle(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'الحالة' : 'Status'}</label>
                <select
                  value={status}
                  onChange={e => setStatus(e.target.value as any)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-bold text-navy dark:text-white"
                >
                  <option value="Designing">{isAr ? 'قيد التصميم' : 'Designing'}</option>
                  <option value="Running">{isAr ? 'جارية' : 'Running'}</option>
                  <option value="Concluded">{isAr ? 'منتهية' : 'Concluded'}</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'تاريخ البدء' : 'Start Date'}</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={e => setStartDate(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'تاريخ الانتهاء (اختياري)' : 'End Date (Opt)'}</label>
                <input
                  type="date"
                  value={endDate}
                  onChange={e => setEndDate(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'الهدف' : 'Objective'}</label>
              <input
                type="text"
                placeholder={isAr ? 'ما الذي تهدف لاختباره أو تحقيقه؟' : 'What are you aiming to test or achieve?'}
                value={objective}
                onChange={e => setObjective(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'الفرضية' : 'Hypothesis'}</label>
              <textarea
                rows={2}
                placeholder="If I do X, then Y will happen because..."
                value={hypothesis}
                onChange={e => setHypothesis(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'المنهجية والخطوات' : 'Methodology / Steps'}</label>
              <textarea
                rows={3}
                placeholder={isAr ? 'كيف يتم إجراء التجربة؟' : 'How is the experiment conducted?'}
                value={method}
                onChange={e => setMethod(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'الملاحظات' : 'Observations'}</label>
              <textarea
                rows={3}
                placeholder={isAr ? 'ما الذي لاحظته أثناء العملية؟' : 'What did you notice during the process?'}
                value={observations}
                onChange={e => setObservations(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal resize-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'النتائج' : 'Results'}</label>
                <textarea
                  rows={2}
                  placeholder={isAr ? 'النتائج المقاسة...' : 'Measured outcomes...'}
                  value={results}
                  onChange={e => setResults(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal resize-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'الخلاصة النهائية' : 'Final Conclusion'}</label>
                <textarea
                  rows={2}
                  placeholder={isAr ? 'الدروس المستفادة والتطبيقات المستقبلية...' : 'Takeaways and future applications...'}
                  value={conclusion}
                  onChange={e => setConclusion(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal resize-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button onClick={() => setShowModal(false)} className="px-5 py-2.5 bg-gray-100 dark:bg-navy-light rounded-2xl text-sm font-medium text-gray-600">{isAr ? 'إلغاء' : 'Cancel'}</button>
              <button onClick={handleSaveExperiment} className="px-6 py-2.5 bg-royal text-white rounded-2xl text-sm font-bold shadow-md">{isAr ? 'حفظ التجربة' : 'Save Experiment'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
