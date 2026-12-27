import { useState, useEffect } from 'react';
import { AppData, AcademicSubject } from '../types';
import { GraduationCap, BookOpen, FileText, CheckCircle2, Circle, Plus, Trash2, Calendar, Code, Upload, Download } from 'lucide-react';
import { StoredFile, saveFileAttachment, getFilesForParent, deleteFileAttachment, downloadStoredFile } from '../utils/fileStorage';

interface AcademicVaultProps {
  appData: AppData;
  setAppData: (data: AppData) => void;
}

export default function AcademicVault({ appData, setAppData }: AcademicVaultProps) {
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(appData.academicSubjects[0]?.id || '');
  const [activeTab, setActiveTab] = useState<'materials' | 'chapters' | 'tdtp' | 'exams' | 'files'>('files');

  const [newChapter, setNewChapter] = useState({ title: '', summary: '' });
  const [newMaterial, setNewMaterial] = useState({ title: '', type: 'PDF' as const, url: '#' });
  const [newTdTp, setNewTdTp] = useState({ title: '', type: 'TD' as const, description: '' });

  // Attached files state from IndexedDB
  const [attachedFiles, setAttachedFiles] = useState<StoredFile[]>([]);
  const [uploading, setUploading] = useState(false);

  const activeSubject = appData.academicSubjects.find(s => s.id === selectedSubjectId) || appData.academicSubjects[0];

  useEffect(() => {
    if (activeSubject) {
      getFilesForParent(activeSubject.id).then(setAttachedFiles).catch(console.error);
    }
  }, [activeSubject?.id]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0 || !activeSubject) return;
    setUploading(true);
    try {
      for (let i = 0; i < files.length; i++) {
        await saveFileAttachment(activeSubject.id, files[i]);
      }
      const updated = await getFilesForParent(activeSubject.id);
      setAttachedFiles(updated);
    } catch (err) {
      console.error('Failed to attach files', err);
      alert('Failed to upload file(s)');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleDeleteFile = async (fileId: string) => {
    if (confirm('Delete this attached PC file?')) {
      try {
        await deleteFileAttachment(fileId);
        if (activeSubject) {
          const updated = await getFilesForParent(activeSubject.id);
          setAttachedFiles(updated);
        }
      } catch (err) {
        console.error('Failed to delete file', err);
      }
    }
  };

  const addChapter = () => {
    if (!newChapter.title.trim()) return;
    const chapter = {
      id: 'c' + Date.now(),
      title: newChapter.title,
      summary: newChapter.summary,
      completed: false
    };

    setAppData({
      ...appData,
      academicSubjects: appData.academicSubjects.map(s =>
        s.id === activeSubject.id ? { ...s, chapters: [...s.chapters, chapter] } : s
      )
    });
    setNewChapter({ title: '', summary: '' });
  };

  const deleteChapter = (chapterId: string) => {
    if (confirm('Delete this chapter?')) {
      setAppData({
        ...appData,
        academicSubjects: appData.academicSubjects.map(s => {
          if (s.id !== activeSubject.id) return s;
          return {
            ...s,
            chapters: s.chapters.filter(c => c.id !== chapterId)
          };
        })
      });
    }
  };

  const toggleChapter = (chapterId: string) => {
    setAppData({
      ...appData,
      academicSubjects: appData.academicSubjects.map(s => {
        if (s.id !== activeSubject.id) return s;
        return {
          ...s,
          chapters: s.chapters.map(c => c.id === chapterId ? { ...c, completed: !c.completed } : c)
        };
      })
    });
  };

  const addMaterial = () => {
    if (!newMaterial.title.trim()) return;
    const material = {
      id: 'm' + Date.now(),
      title: newMaterial.title,
      type: newMaterial.type,
      url: newMaterial.url
    };

    setAppData({
      ...appData,
      academicSubjects: appData.academicSubjects.map(s =>
        s.id === activeSubject.id ? { ...s, materials: [...s.materials, material] } : s
      )
    });
    setNewMaterial({ title: '', type: 'PDF', url: '#' });
  };

  const deleteMaterial = (materialId: string) => {
    if (confirm('Delete this course material?')) {
      setAppData({
        ...appData,
        academicSubjects: appData.academicSubjects.map(s => {
          if (s.id !== activeSubject.id) return s;
          return {
            ...s,
            materials: s.materials.filter(m => m.id !== materialId)
          };
        })
      });
    }
  };

  const addTdTp = () => {
    if (!newTdTp.title.trim()) return;
    const tdtp = {
      id: 'tp' + Date.now(),
      title: newTdTp.title,
      type: newTdTp.type,
      description: newTdTp.description,
      completed: false
    };

    setAppData({
      ...appData,
      academicSubjects: appData.academicSubjects.map(s =>
        s.id === activeSubject.id ? { ...s, tdTps: [...s.tdTps, tdtp] } : s
      )
    });
    setNewTdTp({ title: '', type: 'TD', description: '' });
  };

  const deleteTdTp = (tdtpId: string) => {
    if (confirm('Delete this TD/TP assignment?')) {
      setAppData({
        ...appData,
        academicSubjects: appData.academicSubjects.map(s => {
          if (s.id !== activeSubject.id) return s;
          return {
            ...s,
            tdTps: s.tdTps.filter(tp => tp.id !== tdtpId)
          };
        })
      });
    }
  };

  const deleteExam = (examId: string) => {
    if (confirm('Delete this exam entry?')) {
      setAppData({
        ...appData,
        academicSubjects: appData.academicSubjects.map(s => {
          if (s.id !== activeSubject.id) return s;
          return {
            ...s,
            exams: s.exams.filter(ex => ex.id !== examId)
          };
        })
      });
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-navy dark:text-white flex items-center gap-3">
            <GraduationCap className="text-royal" size={28} />
            Academic Vault — Semester 5 | الخزانة الأكاديمية
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-1">Dedicated independent workspaces with PC file attachments and instant deletion</p>
        </div>
      </div>

      {/* Subject Navigation Pills */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {appData.academicSubjects.map(subject => (
          <button
            key={subject.id}
            onClick={() => setSelectedSubjectId(subject.id)}
            className={`px-4 py-2.5 rounded-2xl text-xs font-semibold whitespace-nowrap transition-all ${
              selectedSubjectId === subject.id
                ? 'bg-royal text-white shadow-md shadow-royal/20'
                : 'bg-white dark:bg-navy text-gray-700 dark:text-gray-300 border border-gray-100 dark:border-navy-light'
            }`}
          >
            {subject.name}
          </button>
        ))}
      </div>

      {activeSubject && (
        <div className="bg-white dark:bg-navy rounded-3xl p-8 shadow-md border border-gray-100 dark:border-navy-light space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-gray-100 dark:border-navy-light">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs px-3 py-1 bg-baby/30 text-navy dark:text-baby rounded-full font-bold">
                  {activeSubject.code}
                </span>
                <span className="text-xs text-gray-400 font-medium">{activeSubject.semester}</span>
              </div>
              <h2 className="text-2xl font-bold text-navy dark:text-white">{activeSubject.name}</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Instructor: {activeSubject.instructor}</p>
            </div>
            {activeSubject.githubRepo && (
              <a
                href={activeSubject.githubRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-navy-dark text-navy dark:text-white rounded-xl text-xs font-semibold hover:bg-gray-200 transition-colors"
              >
                <Code size={16} /> GitHub Repository
              </a>
            )}
          </div>

          {/* Sub Tabs */}
          <div className="flex gap-2 border-b border-gray-100 dark:border-navy-light pb-4 overflow-x-auto">
            {(['files', 'materials', 'chapters', 'tdtp', 'exams'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap ${
                  activeTab === tab ? 'bg-royal/10 text-royal' : 'text-gray-500 hover:text-navy dark:hover:text-white'
                }`}
              >
                {tab === 'files' ? `PC Files (${attachedFiles.length})` : tab === 'materials' ? 'Course Materials' : tab === 'chapters' ? 'Chapters & Notes' : tab === 'tdtp' ? 'TD & TP' : 'Exams & Revision'}
              </button>
            ))}
          </div>

          {/* Tab Content: PC Files Attachments */}
          {activeTab === 'files' && (
            <div className="space-y-4">
              <div className="p-6 rounded-2xl bg-softwhite dark:bg-navy-dark border border-dashed border-gray-300 dark:border-navy-light text-center space-y-3">
                <Upload className="mx-auto text-royal" size={32} />
                <h4 className="text-sm font-bold text-navy dark:text-white">Attach Files from PC</h4>
                <p className="text-xs text-gray-500">Store PDFs, slides, code archives, or notes securely in IndexedDB</p>
                <label className="inline-block px-6 py-3 bg-royal text-white rounded-xl text-xs font-semibold cursor-pointer hover:bg-royal-light transition-colors shadow-md">
                  {uploading ? 'Uploading...' : 'Attach Files from PC'}
                  <input type="file" multiple onChange={handleFileUpload} className="hidden" />
                </label>
              </div>

              <div className="space-y-3">
                {attachedFiles.length === 0 ? (
                  <p className="text-gray-400 text-sm py-8 text-center">No files attached from PC yet.</p>
                ) : (
                  attachedFiles.map(file => (
                    <div key={file.id} className="p-4 rounded-2xl bg-softwhite/50 dark:bg-navy-dark/50 border border-gray-100 dark:border-navy-light flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <FileText className="text-royal" size={20} />
                        <div>
                          <p className="text-sm font-bold text-navy dark:text-white">{file.name}</p>
                          <p className="text-xs text-gray-400">
                            {(file.size / 1024).toFixed(1)} KB · {file.type || 'File'}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => downloadStoredFile(file)}
                          className="p-2 bg-royal/10 text-royal hover:bg-royal/20 rounded-xl transition-colors"
                          title="Download / Open"
                        >
                          <Download size={16} />
                        </button>
                        <button
                          onClick={() => handleDeleteFile(file.id)}
                          className="p-2 text-gray-400 hover:text-red-500 rounded-xl transition-colors"
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* Tab Content: Course Materials */}
          {activeTab === 'materials' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-softwhite dark:bg-navy-dark space-y-3">
                <h4 className="text-sm font-bold text-navy dark:text-white">Add Course Material Link/Ref</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={newMaterial.title}
                    onChange={e => setNewMaterial({ ...newMaterial, title: e.target.value })}
                    placeholder="Material Title..."
                    className="px-4 py-2 rounded-xl border border-gray-200 dark:border-navy-light bg-white dark:bg-navy text-navy dark:text-white text-sm outline-none"
                  />
                  <select
                    value={newMaterial.type}
                    onChange={e => setNewMaterial({ ...newMaterial, type: e.target.value as any })}
                    className="px-4 py-2 rounded-xl border border-gray-200 dark:border-navy-light bg-white dark:bg-navy text-navy dark:text-white text-sm outline-none"
                  >
                    <option value="PDF">PDF</option>
                    <option value="PPT">PowerPoint</option>
                    <option value="Word">Word</option>
                    <option value="Link">External Link</option>
                  </select>
                  <button
                    onClick={addMaterial}
                    className="px-5 py-2 bg-royal text-white rounded-xl text-sm font-semibold hover:bg-royal-light transition-colors"
                  >
                    Add Material
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeSubject.materials.length === 0 ? (
                  <p className="text-gray-400 text-sm py-8 text-center col-span-2">No materials uploaded yet.</p>
                ) : (
                  activeSubject.materials.map(mat => (
                    <div key={mat.id} className="p-4 rounded-2xl bg-softwhite/50 dark:bg-navy-dark/50 border border-gray-100 dark:border-navy-light flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <FileText className="text-royal" size={20} />
                        <div>
                          <p className="text-sm font-bold text-navy dark:text-white">{mat.title}</p>
                          <span className="text-xs px-2 py-0.5 bg-baby/30 text-navy dark:text-baby rounded font-semibold">{mat.type}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => deleteMaterial(mat.id)}
                        className="p-2 text-gray-400 hover:text-red-500 rounded-xl transition-colors"
                        title="Delete Material"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* Tab Content: Chapters */}
          {activeTab === 'chapters' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-softwhite dark:bg-navy-dark space-y-3">
                <h4 className="text-sm font-bold text-navy dark:text-white">Add Chapter & Summary</h4>
                <input
                  type="text"
                  value={newChapter.title}
                  onChange={e => setNewChapter({ ...newChapter, title: e.target.value })}
                  placeholder="Chapter Title..."
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-navy-light bg-white dark:bg-navy text-navy dark:text-white text-sm outline-none"
                />
                <textarea
                  value={newChapter.summary}
                  onChange={e => setNewChapter({ ...newChapter, summary: e.target.value })}
                  rows={2}
                  placeholder="Chapter summary and formulas..."
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-navy-light bg-white dark:bg-navy text-navy dark:text-white text-sm outline-none"
                />
                <button
                  onClick={addChapter}
                  className="px-5 py-2 bg-royal text-white rounded-xl text-sm font-semibold hover:bg-royal-light transition-colors"
                >
                  Add Chapter
                </button>
              </div>

              <div className="space-y-3">
                {activeSubject.chapters.length === 0 ? (
                  <p className="text-gray-400 text-sm py-8 text-center">No chapters recorded yet.</p>
                ) : (
                  activeSubject.chapters.map(chap => (
                    <div key={chap.id} className="p-4 rounded-2xl bg-softwhite/50 dark:bg-navy-dark/50 border border-gray-100 dark:border-navy-light flex items-start gap-3 justify-between">
                      <div className="flex items-start gap-3 flex-1">
                        <button onClick={() => toggleChapter(chap.id)} className="mt-1">
                          {chap.completed ? (
                            <CheckCircle2 className="text-royal" size={20} />
                          ) : (
                            <Circle className="text-gray-300" size={20} />
                          )}
                        </button>
                        <div>
                          <p className={`text-base font-bold ${chap.completed ? 'line-through text-gray-400' : 'text-navy dark:text-white'}`}>
                            {chap.title}
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{chap.summary}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => deleteChapter(chap.id)}
                        className="p-2 text-gray-400 hover:text-red-500 rounded-xl transition-colors"
                        title="Delete Chapter"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* Tab Content: TD & TP */}
          {activeTab === 'tdtp' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-softwhite dark:bg-navy-dark space-y-3">
                <h4 className="text-sm font-bold text-navy dark:text-white">Add TD or TP Assignment</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={newTdTp.title}
                    onChange={e => setNewTdTp({ ...newTdTp, title: e.target.value })}
                    placeholder="TD/TP Title..."
                    className="px-4 py-2 rounded-xl border border-gray-200 dark:border-navy-light bg-white dark:bg-navy text-navy dark:text-white text-sm outline-none"
                  />
                  <select
                    value={newTdTp.type}
                    onChange={e => setNewTdTp({ ...newTdTp, type: e.target.value as any })}
                    className="px-4 py-2 rounded-xl border border-gray-200 dark:border-navy-light bg-white dark:bg-navy text-navy dark:text-white text-sm outline-none"
                  >
                    <option value="TD">TD (Travaux Dirigés)</option>
                    <option value="TP">TP (Travaux Pratiques)</option>
                  </select>
                  <button
                    onClick={addTdTp}
                    className="px-5 py-2 bg-royal text-white rounded-xl text-sm font-semibold hover:bg-royal-light transition-colors"
                  >
                    Add Assignment
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                {activeSubject.tdTps.length === 0 ? (
                  <p className="text-gray-400 text-sm py-8 text-center">No TD or TP recorded yet.</p>
                ) : (
                  activeSubject.tdTps.map(tp => (
                    <div key={tp.id} className="p-4 rounded-2xl bg-softwhite/50 dark:bg-navy-dark/50 border border-gray-100 dark:border-navy-light flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-xs px-2.5 py-1 bg-pink/20 text-navy dark:text-pink-300 rounded-full font-bold">{tp.type}</span>
                        <p className="text-sm font-bold text-navy dark:text-white">{tp.title}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${tp.completed ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                          {tp.completed ? 'Completed' : 'In Progress'}
                        </span>
                        <button
                          onClick={() => deleteTdTp(tp.id)}
                          className="p-2 text-gray-400 hover:text-red-500 rounded-xl transition-colors"
                          title="Delete Assignment"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* Tab Content: Exams */}
          {activeTab === 'exams' && (
            <div className="space-y-4">
              <div className="space-y-3">
                {activeSubject.exams.length === 0 ? (
                  <p className="text-gray-400 text-sm py-8 text-center">No exams scheduled yet.</p>
                ) : (
                  activeSubject.exams.map(ex => (
                    <div key={ex.id} className="p-4 rounded-2xl bg-softwhite/50 dark:bg-navy-dark/50 border border-gray-100 dark:border-navy-light flex items-start justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center gap-3">
                          <h4 className="text-base font-bold text-navy dark:text-white">{ex.title}</h4>
                          <span className="text-xs font-semibold px-3 py-1 bg-baby/30 text-navy dark:text-baby rounded-full flex items-center gap-1">
                            <Calendar size={12} /> {ex.date}
                          </span>
                        </div>
                        {ex.notes && <p className="text-sm text-gray-600 dark:text-gray-300">{ex.notes}</p>}
                      </div>
                      <button
                        onClick={() => deleteExam(ex.id)}
                        className="p-2 text-gray-400 hover:text-red-500 rounded-xl transition-colors"
                        title="Delete Exam"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
