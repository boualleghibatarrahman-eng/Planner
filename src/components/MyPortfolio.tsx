import { useState } from 'react';
import { AppData, PortfolioProject } from '../types';
import { Briefcase, Plus, Trash2, Edit3, Search, Sparkles, ExternalLink, Printer } from 'lucide-react';

interface MyPortfolioProps {
  appData: AppData;
  setAppData: (data: AppData) => void;
}

export default function MyPortfolio({ appData, setAppData }: MyPortfolioProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const isAr = appData.language === 'ar';

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Programming');
  const [technologies, setTechnologies] = useState('');
  const [startDate, setStartDate] = useState('2027-01-01');
  const [completionDate, setCompletionDate] = useState(new Date().toISOString().split('T')[0]);
  const [status, setStatus] = useState<'In Progress' | 'Completed' | 'Archived'>('Completed');
  const [relatedResources, setRelatedResources] = useState('');
  const [lessonsLearned, setLessonsLearned] = useState('');

  const projects = appData.portfolioProjects || [];

  const updateProjects = (updated: PortfolioProject[]) => {
    setAppData({ ...appData, portfolioProjects: updated });
  };

  const openNewModal = () => {
    setEditingId(null);
    setTitle('');
    setDescription('');
    setCategory('Programming');
    setTechnologies('');
    setStartDate('2027-01-01');
    setCompletionDate(new Date().toISOString().split('T')[0]);
    setStatus('Completed');
    setRelatedResources('');
    setLessonsLearned('');
    setShowModal(true);
  };

  const openEditModal = (proj: PortfolioProject) => {
    setEditingId(proj.id);
    setTitle(proj.title);
    setDescription(proj.description);
    setCategory(proj.category);
    setTechnologies(proj.technologies.join(', '));
    setStartDate(proj.startDate);
    setCompletionDate(proj.completionDate);
    setStatus(proj.status);
    setRelatedResources(proj.relatedResources.join(', '));
    setLessonsLearned(proj.lessonsLearned);
    setShowModal(true);
  };

  const handleSaveProject = () => {
    if (!title.trim() || !description.trim()) {
      alert(isAr ? 'الرجاء إدخال عنوان المشروع ووصفه.' : 'Please enter a project title and description.');
      return;
    }

    const techArr = technologies.split(',').map(s => s.trim()).filter(Boolean);
    const resArr = relatedResources.split(',').map(s => s.trim()).filter(Boolean);

    const newProj: PortfolioProject = {
      id: editingId || ('pf_' + Date.now()),
      title,
      description,
      category,
      technologies: techArr,
      startDate,
      completionDate,
      status,
      relatedResources: resArr,
      lessonsLearned
    };

    if (editingId) {
      updateProjects(projects.map(p => p.id === editingId ? newProj : p));
    } else {
      updateProjects([newProj, ...projects]);
    }

    setShowModal(false);
  };

  const handleDeleteProject = (id: string) => {
    if (confirm(isAr ? 'حذف مشروع المعرض هذا؟' : 'Delete this portfolio project?')) {
      updateProjects(projects.filter(p => p.id !== id));
    }
  };

  const categories = ['All', 'Academic', 'Programming', 'Automation', 'Research', 'Presentation', 'Design', 'Writing'];

  const filteredProjects = projects.filter(p => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch = searchQuery === '' ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.technologies.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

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
            <Sparkles size={14} /> {isAr ? 'معرض الأعمال المهنية' : 'Private Professional Showcase'}
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight">
            {isAr ? 'معرض أعمالي' : 'My Portfolio'}
          </h1>
          <p className="text-white/90 dark:text-gray-200 text-base leading-relaxed">
            {isAr
              ? 'تنظيم المشاريع الأكاديمية والبرمجية والأبحاث والأعمال الإبداعية. جميع السجلات خاصة ومحلية بالكامل ما لم تقم بتصديرها.'
              : 'Organize academic projects, programming achievements, research reports, and creative work. All records remain completely private and local unless exported.'}
          </p>
          <div className="pt-2 flex gap-3 print:hidden">
            <button
              onClick={openNewModal}
              className="flex items-center gap-2 px-6 py-3 bg-white text-royal rounded-2xl font-bold shadow-lg hover:bg-baby/20 transition-all"
            >
              <Plus size={20} /> {isAr ? 'إضافة مشروع' : 'Add Portfolio Project'}
            </button>
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-6 py-3 bg-white/25 backdrop-blur-md text-white rounded-2xl font-bold hover:bg-white/30 transition-all"
            >
              <Printer size={18} /> {isAr ? 'تصدير مستند المعرض' : 'Export Portfolio Document'}
            </button>
          </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white dark:bg-navy p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light flex flex-col md:flex-row items-center justify-between gap-4 print:hidden">
        <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                selectedCategory === cat ? 'bg-royal text-white shadow-md' : 'bg-gray-100 dark:bg-navy-light text-gray-700 dark:text-gray-300 hover:bg-baby/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
          <input
            type="text"
            placeholder={isAr ? 'البحث في المشاريع...' : 'Search projects, technologies...'}
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-royal"
          />
        </div>
      </div>

      {/* Portfolio Grid */}
      <div className="bg-white dark:bg-navy p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light space-y-6">
        <h3 className="text-2xl font-bold text-navy dark:text-white flex items-center gap-2">
          <Briefcase size={22} className="text-royal" /> {isAr ? 'سجل الأعمال والمشاريع' : 'Works & Projects Registry'}
        </h3>

        {filteredProjects.length === 0 ? (
          <div className="py-16 text-center text-gray-400">
            <Briefcase size={48} className="mx-auto mb-3 opacity-40" />
            <p className="text-lg font-medium">{isAr ? 'لا توجد مشاريع في المعرض.' : 'No portfolio projects found.'}</p>
            <button onClick={openNewModal} className="mt-4 px-4 py-2 bg-royal text-white rounded-xl text-sm font-medium">
              {isAr ? 'إضافة المشروع الأول' : 'Add First Project'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map(proj => (
              <div key={proj.id} className="bg-gray-50 dark:bg-navy-light/40 p-6 rounded-3xl border border-gray-100 dark:border-navy-light space-y-4 relative group">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold px-3 py-1 bg-royal/10 text-royal rounded-full">{proj.category}</span>
                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                      proj.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-pink/10 text-pink'
                    }`}>{proj.status}</span>
                  </div>
                  <div className="flex gap-1 print:hidden">
                    <button onClick={() => openEditModal(proj)} className="p-2 hover:bg-gray-200 dark:hover:bg-navy-light rounded-xl text-gray-500">
                      <Edit3 size={16} />
                    </button>
                    <button onClick={() => handleDeleteProject(proj.id)} className="p-2 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-xl text-red-500">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                <h4 className="text-xl font-bold text-navy dark:text-white">{proj.title}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{proj.description}</p>

                {proj.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {proj.technologies.map((tech, idx) => (
                      <span key={idx} className="text-[10px] font-bold px-2.5 py-1 bg-white dark:bg-navy text-navy dark:text-softwhite rounded-lg border border-gray-200 dark:border-navy-light">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                {proj.lessonsLearned && (
                  <div className="bg-white dark:bg-navy p-4 rounded-2xl border border-gray-100 dark:border-navy-light space-y-1">
                    <span className="text-[10px] font-bold text-gray-400 uppercase">{isAr ? 'الدروس المستفادة الرئيسية' : 'Key Lessons Learned'}</span>
                    <p className="text-xs text-navy dark:text-white italic">{proj.lessonsLearned}</p>
                  </div>
                )}

                {proj.relatedResources.length > 0 && (
                  <div className="pt-2 flex flex-wrap gap-3">
                    {proj.relatedResources.map((res, i) => (
                      <a
                        key={i}
                        href={res.startsWith('http') ? res : `#`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-royal hover:underline"
                      >
                        <ExternalLink size={14} /> {isAr ? `رابط المورد ${i + 1}` : `Resource Link ${i + 1}`}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* MODAL: ADD / EDIT PORTFOLIO PROJECT */}
      {showModal && (
        <div className="fixed inset-0 bg-navy/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-navy max-w-xl w-full rounded-3xl shadow-2xl border border-gray-100 dark:border-navy-light p-6 space-y-5 max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold text-navy dark:text-white">
              {editingId ? (isAr ? 'تعديل المشروع' : 'Edit Project') : (isAr ? 'إضافة مشروع للمعرض' : 'Add Portfolio Project')}
            </h3>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'عنوان المشروع' : 'Project Title'}</label>
              <input
                type="text"
                placeholder="e.g. HIBARRA SPACE 2027 Personal OS"
                value={title}
                onChange={e => setTitle(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'الفئة' : 'Category'}</label>
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-bold text-navy dark:text-white"
                >
                  <option value="Academic">Academic</option>
                  <option value="Programming">Programming</option>
                  <option value="Automation">Automation</option>
                  <option value="Research">Research</option>
                  <option value="Presentation">Presentation</option>
                  <option value="Design">Design</option>
                  <option value="Writing">Writing</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'الحالة' : 'Status'}</label>
                <select
                  value={status}
                  onChange={e => setStatus(e.target.value as any)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-bold text-navy dark:text-white"
                >
                  <option value="In Progress">{isAr ? 'قيد التنفيذ' : 'In Progress'}</option>
                  <option value="Completed">{isAr ? 'مكتمل' : 'Completed'}</option>
                  <option value="Archived">{isAr ? 'مؤرشف' : 'Archived'}</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'الوصف' : 'Description'}</label>
              <textarea
                rows={3}
                placeholder={isAr ? 'ملخص لما يفعله المشروع...' : 'Summary of what the project does...'}
                value={description}
                onChange={e => setDescription(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'التقنيات والمهارات المستخدمة (مفصولة بفاصلة)' : 'Technologies & Skills Used (Comma separated)'}</label>
              <input
                type="text"
                placeholder="React, TypeScript, Docker, PyTorch"
                value={technologies}
                onChange={e => setTechnologies(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'تاريخ الانتهاء' : 'Completion Date'}</label>
                <input
                  type="date"
                  value={completionDate}
                  onChange={e => setCompletionDate(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'الدروس المستفادة' : 'Lessons Learned'}</label>
              <textarea
                rows={2}
                placeholder={isAr ? 'الرؤى المعمارية والدروس...' : 'Key takeaways and architectural insights...'}
                value={lessonsLearned}
                onChange={e => setLessonsLearned(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'روابط الموارد ذات الصلة (مفصولة بفاصلة)' : 'Related Resource Links (Comma separated)'}</label>
              <input
                type="text"
                placeholder="https://github.com/..., https://..."
                value={relatedResources}
                onChange={e => setRelatedResources(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button onClick={() => setShowModal(false)} className="px-5 py-2.5 bg-gray-100 dark:bg-navy-light rounded-2xl text-sm font-medium text-gray-600">{isAr ? 'إلغاء' : 'Cancel'}</button>
              <button onClick={handleSaveProject} className="px-6 py-2.5 bg-royal text-white rounded-2xl text-sm font-bold shadow-md">{isAr ? 'حفظ المشروع' : 'Save Project'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
