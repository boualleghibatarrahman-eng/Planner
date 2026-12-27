import { useState } from 'react';
import { AppData, SkillNode } from '../types';
import { GitBranch, Plus, Trash2, Edit3, Search, Sparkles } from 'lucide-react';

interface SkillTreeProps {
  appData: AppData;
  setAppData: (data: AppData) => void;
}

export default function SkillTree({ appData, setAppData }: SkillTreeProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const isAr = appData.language === 'ar';

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Computer Science');
  const [parentId, setParentId] = useState<string | null>(null);
  const [proficiency, setProficiency] = useState<'Beginner' | 'Intermediate' | 'Advanced' | 'Master'>('Intermediate');
  const [status, setStatus] = useState<'To Learn' | 'In Progress' | 'Mastered'>('In Progress');
  const [resourceLinks, setResourceLinks] = useState('');
  const [relatedProjects, setRelatedProjects] = useState('');
  const [notes, setNotes] = useState('');

  const skillNodes = appData.skillNodes || [];

  const updateSkills = (updated: SkillNode[]) => {
    setAppData({ ...appData, skillNodes: updated });
  };

  const openNewModal = (defaultParentId: string | null = null) => {
    setEditingId(null);
    setName('');
    setCategory('Computer Science');
    setParentId(defaultParentId);
    setProficiency('Intermediate');
    setStatus('In Progress');
    setResourceLinks('');
    setRelatedProjects('');
    setNotes('');
    setShowModal(true);
  };

  const openEditModal = (skill: SkillNode) => {
    setEditingId(skill.id);
    setName(skill.name);
    setCategory(skill.category);
    setParentId(skill.parentId || null);
    setProficiency(skill.proficiency);
    setStatus(skill.status);
    setResourceLinks(skill.resourceLinks.join(', '));
    setRelatedProjects(skill.relatedProjects.join(', '));
    setNotes(skill.notes);
    setShowModal(true);
  };

  const handleSaveSkill = () => {
    if (!name.trim()) {
      alert(isAr ? 'الرجاء إدخال اسم المهارة.' : 'Please enter a skill name.');
      return;
    }

    const linksArr = resourceLinks.split(',').map(s => s.trim()).filter(Boolean);
    const projArr = relatedProjects.split(',').map(s => s.trim()).filter(Boolean);

    const newSkill: SkillNode = {
      id: editingId || ('sk_' + Date.now()),
      name,
      category,
      parentId,
      proficiency,
      status,
      resourceLinks: linksArr,
      relatedProjects: projArr,
      notes,
      completionDate: status === 'Mastered' ? (editingId ? (skillNodes.find(s => s.id === editingId)?.completionDate || new Date().toISOString().split('T')[0]) : new Date().toISOString().split('T')[0]) : undefined,
      progressHistory: editingId
        ? (skillNodes.find(s => s.id === editingId)?.progressHistory || [])
        : [{ date: new Date().toISOString().split('T')[0], level: proficiency === 'Master' ? 4 : proficiency === 'Advanced' ? 3 : proficiency === 'Intermediate' ? 2 : 1, note: 'Initial creation' }]
    };

    if (editingId) {
      updateSkills(skillNodes.map(s => s.id === editingId ? newSkill : s));
    } else {
      updateSkills([...skillNodes, newSkill]);
    }

    setShowModal(false);
  };

  const handleDeleteSkill = (id: string) => {
    if (confirm(isAr ? 'حذف هذه المهارة وتقدمها المرتبط؟' : 'Delete this skill and its associated progress?')) {
      updateSkills(skillNodes.filter(s => s.id !== id && s.parentId !== id));
    }
  };

  const categories = ['All', ...Array.from(new Set(skillNodes.map(s => s.category)))];

  const filteredSkills = skillNodes.filter(s => {
    const matchesCat = selectedCategory === 'All' || s.category === selectedCategory;
    const matchesSearch = searchQuery === '' ||
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.notes.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const rootSkills = filteredSkills.filter(s => !s.parentId);
  const getChildren = (parentId: string) => skillNodes.filter(s => s.parentId === parentId);

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-royal via-pink to-royal-light p-10 rounded-3xl text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-1/4 -translate-y-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-2xl space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold uppercase tracking-wider">
            <Sparkles size={14} /> {isAr ? 'خريطة الكفاءات التفاعلية' : 'Interactive Competency Map'}
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight">
            {isAr ? 'شجرة المهارات' : 'Skill Tree'}
          </h1>
          <p className="text-white/90 text-base leading-relaxed">
            {isAr
              ? 'تنظيم التطوير الشخصي والخبرة التقنية بشكل هرمي. تتبع الكفاءة وملاحظات التعلم والمشاريع.'
              : 'Organize your personal development and technical expertise hierarchically. Track proficiency, learning notes, related projects, and growth pathways.'}
          </p>
          <div className="pt-2">
            <button
              onClick={() => openNewModal(null)}
              className="flex items-center gap-2 px-6 py-3 bg-white text-royal rounded-2xl font-bold shadow-lg hover:bg-baby/20 transition-all"
            >
              <Plus size={20} /> {isAr ? 'إضافة مهارة رئيسية' : 'Add Root Skill'}
            </button>
          </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white dark:bg-navy p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light flex flex-col md:flex-row items-center justify-between gap-4">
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
            placeholder={isAr ? 'البحث في المهارات...' : 'Search skills...'}
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-royal"
          />
        </div>
      </div>

      {/* Skill Tree Hierarchy View */}
      <div className="bg-white dark:bg-navy p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light space-y-6">
        <h3 className="text-2xl font-bold text-navy dark:text-white flex items-center gap-2">
          <GitBranch size={22} className="text-royal" /> {isAr ? 'شجرة المهارات الهرمية' : 'Hierarchical Skill Tree'}
        </h3>

        {rootSkills.length === 0 ? (
          <div className="py-16 text-center text-gray-400">
            <GitBranch size={48} className="mx-auto mb-3 opacity-40" />
            <p className="text-lg font-medium">{isAr ? 'لا توجد مهارات رئيسية.' : 'No root skills found.'}</p>
            <button onClick={() => openNewModal(null)} className="mt-4 px-4 py-2 bg-royal text-white rounded-xl text-sm font-medium">
              {isAr ? 'إضافة مهارة رئيسية' : 'Add Root Skill'}
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {rootSkills.map(root => {
              const children = getChildren(root.id);
              return (
                <div key={root.id} className="bg-gray-50 dark:bg-navy-light/40 p-6 rounded-3xl border border-gray-100 dark:border-navy-light space-y-4">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold px-2.5 py-1 bg-royal/10 text-royal rounded-full">{root.category}</span>
                        <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                          root.status === 'Mastered' ? 'bg-green-100 text-green-700' : 'bg-pink/10 text-pink'
                        }`}>{root.status}</span>
                        <span className="text-[10px] font-semibold text-gray-400">{isAr ? 'المستوى: ' : 'Proficiency: '}{root.proficiency}</span>
                      </div>
                      <h4 className="text-xl font-bold text-navy dark:text-white">{root.name}</h4>
                      {root.notes && <p className="text-xs text-gray-600 dark:text-gray-300">{root.notes}</p>}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => openNewModal(root.id)}
                        className="px-3 py-2 bg-royal/10 text-royal hover:bg-royal hover:text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1"
                      >
                        <Plus size={14} /> {isAr ? 'إضافة مهارة فرعية' : 'Add Sub-skill'}
                      </button>
                      <button onClick={() => openEditModal(root)} className="p-2 hover:bg-gray-200 dark:hover:bg-navy-light rounded-xl text-gray-500">
                        <Edit3 size={16} />
                      </button>
                      <button onClick={() => handleDeleteSkill(root.id)} className="p-2 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-xl text-red-500">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  {children.length > 0 && (
                    <div className="pl-6 border-l-2 border-royal/20 space-y-3 pt-2">
                      {children.map(child => (
                        <div key={child.id} className="bg-white dark:bg-navy p-5 rounded-2xl border border-gray-100 dark:border-navy-light flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                                child.status === 'Mastered' ? 'bg-green-100 text-green-700' : 'bg-pink/10 text-pink'
                              }`}>{child.status}</span>
                              <span className="text-[10px] font-semibold text-gray-400">{isAr ? 'المستوى: ' : 'Level: '}{child.proficiency}</span>
                            </div>
                            <h5 className="font-bold text-navy dark:text-white text-sm">↳ {child.name}</h5>
                            {child.notes && <p className="text-xs text-gray-500">{child.notes}</p>}
                          </div>

                          <div className="flex items-center gap-2">
                            <button onClick={() => openEditModal(child)} className="p-2 hover:bg-gray-100 dark:hover:bg-navy-light rounded-xl text-gray-500">
                              <Edit3 size={16} />
                            </button>
                            <button onClick={() => handleDeleteSkill(child.id)} className="p-2 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-xl text-red-500">
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* MODAL: ADD / EDIT SKILL */}
      {showModal && (
        <div className="fixed inset-0 bg-navy/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-navy max-w-xl w-full rounded-3xl shadow-2xl border border-gray-100 dark:border-navy-light p-6 space-y-5">
            <h3 className="text-xl font-bold text-navy dark:text-white">
              {editingId ? (isAr ? 'تعديل المهارة' : 'Edit Skill') : (isAr ? 'إضافة مهارة جديدة' : 'Add New Skill')}
            </h3>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'اسم المهارة' : 'Skill Name'}</label>
              <input
                type="text"
                placeholder="e.g. Advanced Transformers & Attention Mechanisms"
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'الفئة' : 'Category'}</label>
                <input
                  type="text"
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'المهارة الأصلية (اختياري)' : 'Parent Skill (Optional)'}</label>
                <select
                  value={parentId || ''}
                  onChange={e => setParentId(e.target.value ? e.target.value : null)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-bold text-navy dark:text-white"
                >
                  <option value="">{isAr ? 'بدون (مهارة رئيسية)' : 'None (Root Skill)'}</option>
                  {skillNodes.filter(s => s.id !== editingId).map(s => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'مستوى الكفاءة' : 'Proficiency Level'}</label>
                <select
                  value={proficiency}
                  onChange={e => setProficiency(e.target.value as any)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-bold text-navy dark:text-white"
                >
                  <option value="Beginner">{isAr ? 'مبتدئ' : 'Beginner'}</option>
                  <option value="Intermediate">{isAr ? 'متوسط' : 'Intermediate'}</option>
                  <option value="Advanced">{isAr ? 'متقدم' : 'Advanced'}</option>
                  <option value="Master">{isAr ? 'خبير' : 'Master'}</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'حالة التعلم' : 'Learning Status'}</label>
                <select
                  value={status}
                  onChange={e => setStatus(e.target.value as any)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-bold text-navy dark:text-white"
                >
                  <option value="To Learn">{isAr ? 'للتعلم' : 'To Learn'}</option>
                  <option value="In Progress">{isAr ? 'قيد التعلم' : 'In Progress'}</option>
                  <option value="Mastered">{isAr ? 'متقن' : 'Mastered'}</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'ملاحظات التعلم' : 'Learning Notes'}</label>
              <textarea
                rows={3}
                placeholder={isAr ? 'المفاهيم الأساسية، الصيغ، الرؤى...' : 'Key concepts, formulas, insights...'}
                value={notes}
                onChange={e => setNotes(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal resize-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'روابط الموارد (مفصولة بفاصلة)' : 'Resource Links (Comma separated)'}</label>
                <input
                  type="text"
                  placeholder="https://..., https://..."
                  value={resourceLinks}
                  onChange={e => setResourceLinks(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'المشاريع المرتبطة (مفصولة بفاصلة)' : 'Related Projects (Comma separated)'}</label>
                <input
                  type="text"
                  placeholder="Project 1, Project 2"
                  value={relatedProjects}
                  onChange={e => setRelatedProjects(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button onClick={() => setShowModal(false)} className="px-5 py-2.5 bg-gray-100 dark:bg-navy-light rounded-2xl text-sm font-medium text-gray-600">{isAr ? 'إلغاء' : 'Cancel'}</button>
              <button onClick={handleSaveSkill} className="px-6 py-2.5 bg-royal text-white rounded-2xl text-sm font-bold shadow-md">{isAr ? 'حفظ المهارة' : 'Save Skill'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
