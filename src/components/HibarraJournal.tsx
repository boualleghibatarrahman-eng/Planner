import { useState, useEffect } from 'react';
import { AppData, HibarraJournalEntry, HibarraJournalCategory, HibarraJournalStatus } from '../types';
import { BookOpen, Plus, Search, Trash2, Edit3, Lock, Download, Printer, Image as ImageIcon, Sparkles, X, Clock, Calendar } from 'lucide-react';
import { saveFileAttachment, getFilesForParent, deleteFileAttachment } from '../utils/fileStorage';

interface HibarraJournalProps {
  appData: AppData;
  setAppData: (data: AppData) => void;
}

export default function HibarraJournal({ appData, setAppData }: HibarraJournalProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('All');

  // Editor / View modal state
  const [showEditor, setShowEditor] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<HibarraJournalCategory>('Essays');
  const [status, setStatus] = useState<HibarraJournalStatus>('Draft');
  const [content, setContent] = useState('');
  const [summary, setSummary] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [isPrivate, setIsPrivate] = useState(false);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState<string>('');

  // Reader modal state
  const [readingEntry, setReadingEntry] = useState<HibarraJournalEntry | null>(null);

  // Cover image URLs stored in IndexedDB map
  const [coverUrlsMap, setCoverUrlsMap] = useState<Record<string, string>>({});

  useEffect(() => {
    const loadCovers = async () => {
      const map: Record<string, string> = {};
      for (const entry of appData.hibarraJournals || []) {
        try {
          const stored = await getFilesForParent(entry.id);
          if (stored.length > 0) {
            map[entry.id] = URL.createObjectURL(stored[0].data);
          }
        } catch (e) {
          console.error('Failed to load cover for journal entry', entry.id, e);
        }
      }
      setCoverUrlsMap(map);
    };
    loadCovers();
    return () => {
      Object.values(coverUrlsMap).forEach(url => URL.revokeObjectURL(url));
    };
  }, [appData.hibarraJournals]);

  const handleCoverSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setCoverFile(file);
      setCoverPreview(URL.createObjectURL(file));
    }
  };

  const openNewEditor = () => {
    setEditingId(null);
    setTitle('');
    setCategory('Essays');
    setStatus('Draft');
    setContent('');
    setSummary('');
    setTagsInput('');
    setIsPrivate(false);
    setCoverFile(null);
    setCoverPreview('');
    setShowEditor(true);
  };

  const openEditEditor = (entry: HibarraJournalEntry) => {
    setEditingId(entry.id);
    setTitle(entry.title);
    setCategory(entry.category);
    setStatus(entry.status);
    setContent(entry.content);
    setSummary(entry.summary || '');
    setTagsInput(entry.tags.join(', '));
    setIsPrivate(entry.isPrivate || entry.category === 'Private Diaries');
    setCoverFile(null);
    setCoverPreview(coverUrlsMap[entry.id] || '');
    setShowEditor(true);
  };

  const calculateReadingTime = (text: string): number => {
    const words = text.trim().split(/\s+/).length;
    return Math.max(1, Math.ceil(words / 200)); // ~200 words per minute
  };

  const saveEntry = async () => {
    if (!title.trim() || !content.trim()) return;

    const entryId = editingId || ('hj_' + Date.now());
    const tags = tagsInput ? tagsInput.split(',').map(t => t.trim().toLowerCase()).filter(Boolean) : [];
    const readingTimeMinutes = calculateReadingTime(content);
    const privateFlag = isPrivate || category === 'Private Diaries';

    if (coverFile) {
      try {
        await saveFileAttachment(entryId, coverFile);
      } catch (e) {
        console.error('Failed to save cover image to IndexedDB', e);
      }
    }

    const now = new Date().toISOString();
    let updatedEntries = [...(appData.hibarraJournals || [])];

    if (editingId) {
      updatedEntries = updatedEntries.map(e => {
        if (e.id === editingId) {
          return {
            ...e,
            title,
            category,
            status,
            content,
            summary,
            tags,
            readingTimeMinutes,
            isPrivate: privateFlag,
            updatedAt: now
          };
        }
        return e;
      });
    } else {
      const newEntry: HibarraJournalEntry = {
        id: entryId,
        title,
        category,
        status,
        content,
        summary,
        tags,
        readingTimeMinutes,
        isPrivate: privateFlag,
        createdAt: now,
        updatedAt: now
      };
      updatedEntries.push(newEntry);
    }

    setAppData({
      ...appData,
      hibarraJournals: updatedEntries
    });

    setShowEditor(false);
  };

  const deleteEntry = async (id: string) => {
    if (confirm('Delete this journal piece?')) {
      try {
        const storedFiles = await getFilesForParent(id);
        for (const sf of storedFiles) {
          await deleteFileAttachment(sf.id);
        }
      } catch (e) {
        console.error('Error cleaning up entry files', e);
      }

      setAppData({
        ...appData,
        hibarraJournals: (appData.hibarraJournals || []).filter(e => e.id !== id)
      });
      if (readingEntry?.id === id) setReadingEntry(null);
    }
  };

  const exportMarkdown = (entry: HibarraJournalEntry) => {
    const mdContent = `# ${entry.title}\n**Category:** ${entry.category} | **Status:** ${entry.status} | **Date:** ${entry.createdAt.split('T')[0]}\n\n${entry.content}`;
    const blob = new Blob([mdContent], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${entry.title.toLowerCase().replace(/[^a-z0-9]/g, '_')}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const exportPDFPrint = (entry: HibarraJournalEntry) => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;
    printWindow.document.write(`
      <html>
        <head>
          <title>${entry.title}</title>
          <style>
            body { font-family: Georgia, serif; line-height: 1.8; max-width: 800px; margin: 40px auto; padding: 0 20px; color: #1e293b; }
            h1 { font-size: 2.5em; margin-bottom: 10px; color: #0f172a; }
            .meta { font-size: 0.9em; color: #64748b; margin-bottom: 30px; border-bottom: 1px solid #e2e8f0; padding-bottom: 15px; }
            .content { white-space: pre-wrap; font-size: 1.1em; }
          </style>
        </head>
        <body>
          <h1>${entry.title}</h1>
          <div class="meta">
            Category: ${entry.category} &bull; Published: ${entry.createdAt.split('T')[0]} &bull; Reading Time: ${entry.readingTimeMinutes} min
            ${entry.isPrivate ? ' &bull; [PRIVATE DIARY - NO SHARING]' : ''}
          </div>
          <div class="content">${entry.content}</div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
    }, 500);
  };

  // Unique tags
  const allTags = Array.from(
    new Set((appData.hibarraJournals || []).flatMap(e => e.tags))
  );

  const categories: HibarraJournalCategory[] = ['Essays', 'Poetry', 'Reflections', 'Reading Notes', 'Private Diaries', 'Letters'];

  const filteredEntries = (appData.hibarraJournals || []).filter(entry => {
    const matchesCategory = selectedCategory === 'All' || entry.category === selectedCategory;
    const matchesStatus = selectedStatus === 'All' || entry.status === selectedStatus;
    const matchesTag = selectedTag === 'All' || entry.tags.includes(selectedTag);
    const matchesSearch = searchQuery === '' ||
      entry.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (entry.summary && entry.summary.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesStatus && matchesTag && matchesSearch;
  }).sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-20">
      {/* Header Studio Banner */}
      <div className="bg-gradient-to-r from-royal via-pink to-royal-light p-10 rounded-3xl text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-1/4 -translate-y-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-2xl space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold uppercase tracking-wider">
            <Sparkles size={14} /> Editorial Magazine Studio
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight">HIBARRA JOURNAL | مجلة حبارة</h1>
          <p className="text-white/90 text-base leading-relaxed">
            A premium writing studio for essays, poetry, profound reflections, reading notes, letters, and secure private diaries.
          </p>
          <div className="pt-2">
            <button
              onClick={openNewEditor}
              className="flex items-center gap-2 px-6 py-3 bg-white text-royal rounded-2xl font-bold shadow-lg hover:bg-baby/20 transition-all"
            >
              <Plus size={20} />
              New Writing Piece
            </button>
          </div>
        </div>
      </div>

      {/* Filters & Search Bar */}
      <div className="bg-white dark:bg-navy p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light space-y-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
            <button
              onClick={() => setSelectedCategory('All')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                selectedCategory === 'All'
                  ? 'bg-royal text-white shadow-md'
                  : 'bg-gray-100 dark:bg-navy-light text-gray-700 dark:text-gray-300 hover:bg-gray-200'
              }`}
            >
              All Categories
            </button>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-royal text-white shadow-md'
                    : 'bg-gray-100 dark:bg-navy-light text-gray-700 dark:text-gray-300 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search & Status Filter */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search articles & diaries..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-royal"
              />
            </div>
            <select
              value={selectedStatus}
              onChange={e => setSelectedStatus(e.target.value)}
              className="px-4 py-2 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-xl text-sm font-medium text-navy dark:text-white"
            >
              <option value="All">All Status</option>
              <option value="Published">Published</option>
              <option value="Draft">Draft</option>
            </select>
          </div>
        </div>

        {/* Tags */}
        {allTags.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto pt-2 border-t border-gray-100 dark:border-navy-light">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider whitespace-nowrap">Tags:</span>
            <button
              onClick={() => setSelectedTag('All')}
              className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                selectedTag === 'All' ? 'bg-royal text-white' : 'bg-gray-100 dark:bg-navy-light text-gray-600 dark:text-gray-400'
              }`}
            >
              All Tags
            </button>
            {allTags.map(tag => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                  selectedTag === tag ? 'bg-royal text-white' : 'bg-gray-100 dark:bg-navy-light text-gray-600 dark:text-gray-400'
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* MAGAZINE GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEntries.length === 0 ? (
          <div className="col-span-full py-16 text-center text-gray-400 bg-white dark:bg-navy rounded-3xl border border-gray-100 dark:border-navy-light">
            <BookOpen size={48} className="mx-auto mb-3 opacity-40" />
            <p className="text-lg font-medium">No writing pieces found in this category.</p>
            <button
              onClick={openNewEditor}
              className="mt-4 px-4 py-2 bg-royal text-white rounded-xl text-sm font-medium"
            >
              Create New Piece
            </button>
          </div>
        ) : (
          filteredEntries.map(entry => {
            const coverUrl = coverUrlsMap[entry.id];
            const isPrivateDiary = entry.isPrivate || entry.category === 'Private Diaries';

            return (
              <div
                key={entry.id}
                className="bg-white dark:bg-navy rounded-3xl overflow-hidden shadow-sm border border-gray-100 dark:border-navy-light flex flex-col justify-between hover:shadow-lg transition-all group"
              >
                <div>
                  {/* Cover Image or Category Header Banner */}
                  <div
                    onClick={() => setReadingEntry(entry)}
                    className="h-48 bg-gradient-to-br from-royal/20 to-pink/20 relative cursor-pointer overflow-hidden flex items-center justify-center"
                  >
                    {coverUrl ? (
                      <img src={coverUrl} alt={entry.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="text-royal dark:text-baby font-bold text-lg tracking-wider opacity-60">
                        {entry.category}
                      </div>
                    )}

                    {/* Status & Privacy Badges */}
                    <div className="absolute top-3 right-3 flex items-center gap-2">
                      {isPrivateDiary && (
                        <span className="bg-red-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-md">
                          <Lock size={12} /> PRIVATE — NO SHARING
                        </span>
                      )}
                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md ${
                        entry.status === 'Published' ? 'bg-green-500 text-white' : 'bg-amber-500 text-white'
                      }`}>
                        {entry.status}
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md text-white text-xs px-3 py-1 rounded-full">
                      {entry.category}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-3 text-xs text-gray-400">
                      <span className="flex items-center gap-1"><Calendar size={12} /> {entry.createdAt.split('T')[0]}</span>
                      <span>&bull;</span>
                      <span className="flex items-center gap-1"><Clock size={12} /> {entry.readingTimeMinutes} min read</span>
                    </div>

                    <h3
                      onClick={() => setReadingEntry(entry)}
                      className="text-xl font-bold text-navy dark:text-white cursor-pointer hover:text-royal transition-colors line-clamp-2"
                    >
                      {entry.title}
                    </h3>

                    <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-3">
                      {entry.summary || entry.content}
                    </p>

                    {entry.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {entry.tags.map(t => (
                          <span key={t} className="text-[10px] bg-baby/30 dark:bg-navy-light text-royal dark:text-baby px-2.5 py-0.5 rounded-full font-medium">
                            #{t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="px-6 py-4 bg-gray-50/50 dark:bg-navy-light/20 border-t border-gray-100 dark:border-navy-light flex items-center justify-between">
                  <button
                    onClick={() => setReadingEntry(entry)}
                    className="text-xs font-bold text-royal hover:underline flex items-center gap-1"
                  >
                    Read Article &rarr;
                  </button>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => exportMarkdown(entry)}
                      className="p-2 hover:bg-gray-200 dark:hover:bg-navy-light rounded-xl text-gray-600 dark:text-gray-300"
                      title="Export Markdown (.md)"
                    >
                      <Download size={16} />
                    </button>
                    <button
                      onClick={() => exportPDFPrint(entry)}
                      className="p-2 hover:bg-gray-200 dark:hover:bg-navy-light rounded-xl text-gray-600 dark:text-gray-300"
                      title="Print / PDF Export"
                    >
                      <Printer size={16} />
                    </button>
                    <button
                      onClick={() => openEditEditor(entry)}
                      className="p-2 hover:bg-gray-200 dark:hover:bg-navy-light rounded-xl text-gray-600 dark:text-gray-300"
                      title="Edit Piece"
                    >
                      <Edit3 size={16} />
                    </button>
                    <button
                      onClick={() => deleteEntry(entry.id)}
                      className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 text-red-500 rounded-xl"
                      title="Delete Piece"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* WRITING STUDIO EDITOR MODAL */}
      {showEditor && (
        <div className="fixed inset-0 bg-navy/70 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-navy max-w-4xl w-full rounded-3xl shadow-2xl border border-gray-100 dark:border-navy-light overflow-hidden flex flex-col max-h-[92vh]">
            <div className="p-6 border-b border-gray-100 dark:border-navy-light flex items-center justify-between">
              <h3 className="text-xl font-bold text-navy dark:text-white flex items-center gap-2">
                <BookOpen className="text-royal" size={24} />
                {editingId ? 'Edit Writing Piece' : 'New Writing Studio Piece'}
              </h3>
              <button
                onClick={() => setShowEditor(false)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-navy-light rounded-xl text-gray-500"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-5 overflow-y-auto flex-1">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">Title</label>
                  <input
                    type="text"
                    placeholder="Article or diary title..."
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">Category</label>
                  <select
                    value={category}
                    onChange={e => {
                      const val = e.target.value as HibarraJournalCategory;
                      setCategory(val);
                      if (val === 'Private Diaries') setIsPrivate(true);
                    }}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-bold text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
                  >
                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">Status</label>
                  <select
                    value={status}
                    onChange={e => setStatus(e.target.value as HibarraJournalStatus)}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
                  >
                    <option value="Draft">Draft</option>
                    <option value="Published">Published</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">Tags (comma separated)</label>
                  <input
                    type="text"
                    placeholder="e.g. poetry, essay, philosophy"
                    value={tagsInput}
                    onChange={e => setTagsInput(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
                  />
                </div>
                <div className="flex items-center pt-6">
                  <label className="flex items-center gap-3 cursor-pointer p-3 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 rounded-2xl w-full">
                    <input
                      type="checkbox"
                      checked={isPrivate || category === 'Private Diaries'}
                      disabled={category === 'Private Diaries'}
                      onChange={e => setIsPrivate(e.target.checked)}
                      className="w-4 h-4 rounded text-red-600 focus:ring-red-500"
                    />
                    <span className="text-xs font-bold text-red-600 dark:text-red-400 flex items-center gap-1">
                      <Lock size={14} /> Private Diary (No Sharing)
                    </span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">Summary / Subtitle</label>
                <input
                  type="text"
                  placeholder="Brief summary or hook..."
                  value={summary}
                  onChange={e => setSummary(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">Cover Image Upload</label>
                <div className="flex items-center gap-4">
                  <label className="border-2 border-dashed border-gray-300 dark:border-navy-light hover:border-royal rounded-2xl px-6 py-4 flex items-center gap-3 cursor-pointer bg-gray-50/50 dark:bg-navy-light/20 transition-all">
                    <ImageIcon size={20} className="text-royal" />
                    <span className="text-xs font-bold text-navy dark:text-white">Upload Cover Image</span>
                    <input type="file" accept="image/*" onChange={handleCoverSelect} className="hidden" />
                  </label>
                  {coverPreview && (
                    <div className="h-16 w-32 rounded-xl overflow-hidden relative border border-gray-200">
                      <img src={coverPreview} alt="cover" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Content (Markdown / Rich Text)
                  </label>
                  <span className="text-xs text-gray-400">Estimated reading time: {calculateReadingTime(content)} min</span>
                </div>
                <textarea
                  rows={10}
                  placeholder="Write your article in Markdown or plain text..."
                  value={content}
                  onChange={e => setContent(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-mono text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal leading-relaxed resize-y"
                />
              </div>
            </div>

            <div className="p-6 border-t border-gray-100 dark:border-navy-light flex items-center justify-end gap-3">
              <button
                onClick={() => setShowEditor(false)}
                className="px-5 py-2.5 rounded-2xl bg-gray-100 dark:bg-navy-light text-gray-700 dark:text-gray-300 font-medium text-sm"
              >
                Cancel
              </button>
              <button
                onClick={saveEntry}
                className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-royal to-pink text-white font-medium text-sm shadow-md hover:shadow-lg transition-all"
              >
                Save Piece
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MAGAZINE ARTICLE READER MODAL */}
      {readingEntry && (
        <div className="fixed inset-0 bg-navy/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-navy max-w-3xl w-full rounded-3xl shadow-2xl border border-gray-100 dark:border-navy-light overflow-hidden flex flex-col max-h-[92vh]">
            <div className="p-6 border-b border-gray-100 dark:border-navy-light flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold px-3 py-1 bg-royal/10 text-royal rounded-full">
                  {readingEntry.category}
                </span>
                {(readingEntry.isPrivate || readingEntry.category === 'Private Diaries') && (
                  <span className="text-xs font-bold px-3 py-1 bg-red-100 text-red-600 rounded-full flex items-center gap-1">
                    <Lock size={12} /> PRIVATE DIARY
                  </span>
                )}
              </div>
              <button
                onClick={() => setReadingEntry(null)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-navy-light rounded-xl text-gray-500"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-8 space-y-6 overflow-y-auto flex-1">
              <h2 className="text-3xl font-extrabold text-navy dark:text-white tracking-tight">{readingEntry.title}</h2>
              <div className="flex items-center gap-4 text-xs text-gray-400 border-b border-gray-100 dark:border-navy-light pb-4">
                <span>Published: {readingEntry.createdAt.split('T')[0]}</span>
                <span>&bull;</span>
                <span>Reading time: {readingEntry.readingTimeMinutes} min</span>
                <span>&bull;</span>
                <span>Status: {readingEntry.status}</span>
              </div>

              {coverUrlsMap[readingEntry.id] && (
                <div className="h-72 rounded-2xl overflow-hidden shadow-md">
                  <img src={coverUrlsMap[readingEntry.id]} alt="cover" className="w-full h-full object-cover" />
                </div>
              )}

              <div className="prose dark:prose-invert max-w-none text-navy dark:text-softwhite whitespace-pre-wrap font-serif text-lg leading-relaxed">
                {readingEntry.content}
              </div>

              {readingEntry.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-100 dark:border-navy-light">
                  {readingEntry.tags.map(t => (
                    <span key={t} className="text-xs bg-baby/30 dark:bg-navy-light text-royal dark:text-baby px-3 py-1 rounded-full font-medium">
                      #{t}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="p-6 border-t border-gray-100 dark:border-navy-light flex items-center justify-between">
              <div className="flex gap-2">
                <button
                  onClick={() => exportMarkdown(readingEntry)}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-navy-light text-gray-700 dark:text-gray-300 rounded-2xl text-sm font-medium hover:bg-gray-200"
                >
                  <Download size={16} /> Export .md
                </button>
                <button
                  onClick={() => exportPDFPrint(readingEntry)}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-navy-light text-gray-700 dark:text-gray-300 rounded-2xl text-sm font-medium hover:bg-gray-200"
                >
                  <Printer size={16} /> Print / PDF
                </button>
              </div>
              <button
                onClick={() => setReadingEntry(null)}
                className="px-6 py-2 bg-royal text-white rounded-2xl text-sm font-medium shadow-md"
              >
                Close Reader
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
