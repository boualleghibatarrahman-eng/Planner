import { useState } from 'react';
import { AppData, KnowledgeConnection } from '../types';
import { Network, Plus, Trash2, Edit3, Search, Sparkles, Link2 } from 'lucide-react';

interface KnowledgeConnectionsProps {
  appData: AppData;
  setAppData: (data: AppData) => void;
}

export default function KnowledgeConnections({ appData, setAppData }: KnowledgeConnectionsProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('All');
  const isAr = appData.language === 'ar';

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [sourceType, setSourceType] = useState('Book');
  const [sourceTitle, setSourceTitle] = useState('');
  const [targetType, setTargetType] = useState('Subject');
  const [targetTitle, setTargetTitle] = useState('');
  const [relationshipDescription, setRelationshipDescription] = useState('');

  const connections = appData.knowledgeConnections || [];

  const updateConnections = (updated: KnowledgeConnection[]) => {
    setAppData({ ...appData, knowledgeConnections: updated });
  };

  const openNewModal = () => {
    setEditingId(null);
    setTitle('');
    setSourceType('Book');
    setSourceTitle('');
    setTargetType('Subject');
    setTargetTitle('');
    setRelationshipDescription('');
    setShowModal(true);
  };

  const openEditModal = (conn: KnowledgeConnection) => {
    setEditingId(conn.id);
    setTitle(conn.title);
    setSourceType(conn.sourceType);
    setSourceTitle(conn.sourceTitle);
    setTargetType(conn.targetType);
    setTargetTitle(conn.targetTitle);
    setRelationshipDescription(conn.relationshipDescription);
    setShowModal(true);
  };

  const handleSaveConnection = () => {
    if (!title.trim() || !sourceTitle.trim() || !targetTitle.trim()) {
      alert(isAr ? 'الرجاء ملء العنوان والعنصرين المصدر والهدف.' : 'Please fill in title, source, and target items.');
      return;
    }

    const newConn: KnowledgeConnection = {
      id: editingId || ('kc_' + Date.now()),
      title,
      sourceType,
      sourceTitle,
      targetType,
      targetTitle,
      relationshipDescription,
      createdAt: new Date().toISOString().split('T')[0]
    };

    if (editingId) {
      updateConnections(connections.map(c => c.id === editingId ? newConn : c));
    } else {
      updateConnections([newConn, ...connections]);
    }

    setShowModal(false);
  };

  const handleDeleteConnection = (id: string) => {
    if (confirm(isAr ? 'حذف رابط المعرفة هذا؟' : 'Delete this knowledge connection?')) {
      updateConnections(connections.filter(c => c.id !== id));
    }
  };

  const types = ['All', 'Book', 'Concept', 'Subject', 'Project', 'Goal', 'Journal'];

  const filteredConnections = connections.filter(c => {
    const matchesType = selectedType === 'All' || c.sourceType === selectedType || c.targetType === selectedType;
    const matchesSearch = searchQuery === '' ||
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.sourceTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.targetTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.relationshipDescription.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-royal via-pink to-royal-light p-10 rounded-3xl text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-1/4 -translate-y-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-2xl space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold uppercase tracking-wider">
            <Sparkles size={14} /> {isAr ? 'ذكاء هبارة' : 'Hibarra Intelligence'}
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight">
            {isAr ? 'روابط المعرفة' : 'Knowledge Connections'}
          </h1>
          <p className="text-white/90 text-base leading-relaxed">
            {isAr
              ? 'اكتشف الروابط بين ما تدرسه وتقرأه وتكتبه وتنشئه عبر مختلف الوحدات.'
              : 'Discover connections between what you study, read, write, and create across modules without complicated graph databases.'}
          </p>
          <div className="pt-2">
            <button
              onClick={openNewModal}
              className="flex items-center gap-2 px-6 py-3 bg-white text-royal rounded-2xl font-bold shadow-lg hover:bg-baby/20 transition-all"
            >
              <Plus size={20} /> {isAr ? 'إنشاء رابط معرفي' : 'Create Connection'}
            </button>
          </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white dark:bg-navy p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
          {types.map(t => (
            <button
              key={t}
              onClick={() => setSelectedType(t)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                selectedType === t ? 'bg-royal text-white shadow-md' : 'bg-gray-100 dark:bg-navy-light text-gray-700 dark:text-gray-300 hover:bg-baby/20'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
          <input
            type="text"
            placeholder={isAr ? 'البحث في الروابط...' : 'Search connections...'}
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-royal"
          />
        </div>
      </div>

      {/* Connections List */}
      <div className="bg-white dark:bg-navy p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light space-y-6">
        <h3 className="text-2xl font-bold text-navy dark:text-white flex items-center gap-2">
          <Network size={22} className="text-royal" /> {isAr ? 'شبكة المعرفة المترابطة' : 'Linked Knowledge Graph'}
        </h3>

        {filteredConnections.length === 0 ? (
          <div className="py-16 text-center text-gray-400">
            <Network size={48} className="mx-auto mb-3 opacity-40" />
            <p className="text-lg font-medium">{isAr ? 'لا توجد روابط معرفية.' : 'No knowledge connections found.'}</p>
            <button onClick={openNewModal} className="mt-4 px-4 py-2 bg-royal text-white rounded-xl text-sm font-medium">
              {isAr ? 'إنشاء الرابط الأول' : 'Create First Connection'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredConnections.map(conn => (
              <div key={conn.id} className="bg-gray-50 dark:bg-navy-light/40 p-6 rounded-3xl border border-gray-100 dark:border-navy-light space-y-4 relative group">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold px-3 py-1 bg-royal/10 text-royal rounded-full flex items-center gap-1">
                    <Link2 size={12} /> {conn.createdAt}
                  </span>
                  <div className="flex gap-1">
                    <button onClick={() => openEditModal(conn)} className="p-2 hover:bg-gray-200 dark:hover:bg-navy-light rounded-xl text-gray-500">
                      <Edit3 size={16} />
                    </button>
                    <button onClick={() => handleDeleteConnection(conn.id)} className="p-2 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-xl text-red-500">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                <h4 className="text-lg font-bold text-navy dark:text-white">{conn.title}</h4>

                <div className="flex items-center gap-3 bg-white dark:bg-navy p-4 rounded-2xl border border-gray-100 dark:border-navy-light text-xs">
                  <div className="flex-1">
                    <span className="text-[10px] font-bold text-gray-400 uppercase">{conn.sourceType}</span>
                    <p className="font-bold text-navy dark:text-white mt-0.5">{conn.sourceTitle}</p>
                  </div>
                  <div className="text-royal font-bold">⇄</div>
                  <div className="flex-1">
                    <span className="text-[10px] font-bold text-gray-400 uppercase">{conn.targetType}</span>
                    <p className="font-bold text-navy dark:text-white mt-0.5">{conn.targetTitle}</p>
                  </div>
                </div>

                {conn.relationshipDescription && (
                  <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed italic">
                    "{conn.relationshipDescription}"
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* MODAL: ADD / EDIT CONNECTION */}
      {showModal && (
        <div className="fixed inset-0 bg-navy/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-navy max-w-xl w-full rounded-3xl shadow-2xl border border-gray-100 dark:border-navy-light p-6 space-y-5">
            <h3 className="text-xl font-bold text-navy dark:text-white">
              {editingId ? (isAr ? 'تعديل الرابط المعرفي' : 'Edit Connection') : (isAr ? 'إنشاء رابط معرفي' : 'Create Knowledge Connection')}
            </h3>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'عنوان الرابط' : 'Connection Title'}</label>
              <input
                type="text"
                placeholder="e.g. Distributed Consensus to Container Replication"
                value={title}
                onChange={e => setTitle(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'نوع وعنوان المصدر' : 'Source Type & Title'}</label>
                <select
                  value={sourceType}
                  onChange={e => setSourceType(e.target.value)}
                  className="w-full mb-2 px-4 py-2 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-xl text-xs font-bold text-navy dark:text-white"
                >
                  <option value="Book">Book</option>
                  <option value="Concept">Concept</option>
                  <option value="Subject">Subject</option>
                  <option value="Project">Project</option>
                  <option value="Goal">Goal</option>
                  <option value="Journal">Journal</option>
                </select>
                <input
                  type="text"
                  placeholder={isAr ? 'عنوان المصدر' : 'Source item title'}
                  value={sourceTitle}
                  onChange={e => setSourceTitle(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'نوع وعنوان الهدف' : 'Target Type & Title'}</label>
                <select
                  value={targetType}
                  onChange={e => setTargetType(e.target.value)}
                  className="w-full mb-2 px-4 py-2 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-xl text-xs font-bold text-navy dark:text-white"
                >
                  <option value="Subject">Subject</option>
                  <option value="Project">Project</option>
                  <option value="Goal">Goal</option>
                  <option value="Book">Book</option>
                  <option value="Concept">Concept</option>
                  <option value="Journal">Journal</option>
                </select>
                <input
                  type="text"
                  placeholder={isAr ? 'عنوان الهدف' : 'Target item title'}
                  value={targetTitle}
                  onChange={e => setTargetTitle(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'وصف العلاقة' : 'Relationship Description'}</label>
              <textarea
                rows={3}
                placeholder={isAr ? 'اشرح كيف ترتبط هذان العنصران...' : 'Explain how these two items connect...'}
                value={relationshipDescription}
                onChange={e => setRelationshipDescription(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal resize-none"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button onClick={() => setShowModal(false)} className="px-5 py-2.5 bg-gray-100 dark:bg-navy-light rounded-2xl text-sm font-medium text-gray-600">{isAr ? 'إلغاء' : 'Cancel'}</button>
              <button onClick={handleSaveConnection} className="px-6 py-2.5 bg-royal text-white rounded-2xl text-sm font-bold shadow-md">{isAr ? 'حفظ الرابط' : 'Save Connection'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
