import { useState, useEffect } from 'react';
import { AppData, DailyFrameItem, DailyFramePhoto } from '../types';
import { Camera, Calendar as CalendarIcon, Grid, Sparkles, Plus, Trash2, Edit3, Search, X, Download, Eye, Image as ImageIcon } from 'lucide-react';
import { saveFileAttachment, getFilesForParent, deleteFileAttachment } from '../utils/fileStorage';

interface DailyFrameProps {
  appData: AppData;
  setAppData: (data: AppData) => void;
}

export default function DailyFrame({ appData, setAppData }: DailyFrameProps) {
  const [viewMode, setViewMode] = useState<'calendar' | 'gallery' | 'retrospective'>('calendar');
  const [selectedMonth, setSelectedMonth] = useState<string>('2027-03'); // Default current month
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('All');

  const [showModal, setShowModal] = useState(false);
  const [editingFrameId, setEditingFrameId] = useState<string | null>(null);
  const [activeDate, setActiveDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [title, setTitle] = useState('');
  const [caption, setCaption] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);

  // Lightbox modal for viewing frame photos
  const [lightboxFrame, setLightboxFrame] = useState<DailyFrameItem | null>(null);
  const [lightboxPhotos, setLightboxPhotos] = useState<Array<{ id: string; url: string; name: string }>>([]);

  // Load photos for frames or cache blob URLs
  const [framePhotosMap, setFramePhotosMap] = useState<Record<string, Array<{ id: string; url: string; name: string }>>>({});

  useEffect(() => {
    // Load stored files for all frames from IndexedDB
    const loadAllPhotos = async () => {
      const map: Record<string, Array<{ id: string; url: string; name: string }>> = {};
      for (const frame of appData.dailyFrames || []) {
        try {
          const stored = await getFilesForParent(frame.id);
          map[frame.id] = stored.map(f => ({
            id: f.id,
            url: URL.createObjectURL(f.data),
            name: f.name
          }));
        } catch (e) {
          console.error('Failed to load photos for frame', frame.id, e);
        }
      }
      setFramePhotosMap(map);
    };
    loadAllPhotos();
    return () => {
      // Cleanup object URLs
      Object.values(framePhotosMap).forEach(photos => {
        photos.forEach(p => URL.revokeObjectURL(p.url));
      });
    };
  }, [appData.dailyFrames]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      setSelectedFiles(prev => [...prev, ...filesArray]);
      const newPreviews = filesArray.map(f => URL.createObjectURL(f));
      setPreviewUrls(prev => [...prev, ...newPreviews]);
    }
  };

  const removeSelectedPreview = (index: number) => {
    URL.revokeObjectURL(previewUrls[index]);
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
    setPreviewUrls(prev => prev.filter((_, i) => i !== index));
  };

  const openAddModalForDate = (dateStr: string) => {
    setEditingFrameId(null);
    setActiveDate(dateStr);
    setTitle('');
    setCaption('');
    setTagsInput('');
    setSelectedFiles([]);
    setPreviewUrls([]);
    setShowModal(true);
  };

  const openEditModal = (frame: DailyFrameItem) => {
    setEditingFrameId(frame.id);
    setActiveDate(frame.date);
    setTitle(frame.title);
    setCaption(frame.caption);
    setTagsInput(frame.tags.join(', '));
    setSelectedFiles([]);
    setPreviewUrls([]);
    setShowModal(true);
  };

  const saveFrame = async () => {
    if (!title.trim() || !activeDate) return;

    const frameId = editingFrameId || ('df_' + Date.now());
    const tags = tagsInput ? tagsInput.split(',').map(t => t.trim().toLowerCase()).filter(Boolean) : [];

    // Optional Supabase check
    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
    const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
    const isSupabaseActive = supabaseUrl && supabaseKey && (window as any).supabase;

    const newPhotos: DailyFramePhoto[] = [];
    for (const file of selectedFiles) {
      if (isSupabaseActive) {
        try {
          const supabase = (window as any).supabase;
          const fileName = `${frameId}/${Date.now()}_${file.name}`;
          const { error } = await supabase.storage.from('daily-frames').upload(fileName, file);
          if (!error) {
            const { data: publicUrlData } = supabase.storage.from('daily-frames').getPublicUrl(fileName);
            newPhotos.push({ id: fileName, name: file.name, url: publicUrlData.publicUrl });
            continue;
          }
        } catch (e) {
          console.warn('Supabase sync error, falling back to IndexedDB', e);
        }
      }
      // Save to IndexedDB
      try {
        const stored = await saveFileAttachment(frameId, file);
        newPhotos.push({ id: stored.id, name: file.name });
      } catch (e) {
        console.error('Failed to save file to IndexedDB', e);
      }
    }

    let updatedFrames = [...(appData.dailyFrames || [])];
    if (editingFrameId) {
      updatedFrames = updatedFrames.map(f => {
        if (f.id === editingFrameId) {
          return {
            ...f,
            date: activeDate,
            title,
            caption,
            tags,
            photos: [...f.photos, ...newPhotos]
          };
        }
        return f;
      });
    } else {
      const newFrame: DailyFrameItem = {
        id: frameId,
        date: activeDate,
        title,
        caption,
        tags,
        photos: newPhotos,
        createdAt: new Date().toISOString()
      };
      updatedFrames.push(newFrame);
    }

    setAppData({
      ...appData,
      dailyFrames: updatedFrames
    });

    setShowModal(false);
  };

  const deleteFrame = async (id: string) => {
    if (confirm('Delete this daily frame and its photos?')) {
      // Clean up files in IndexedDB
      try {
        const storedFiles = await getFilesForParent(id);
        for (const sf of storedFiles) {
          await deleteFileAttachment(sf.id);
        }
      } catch (e) {
        console.error('Error deleting frame files', e);
      }

      setAppData({
        ...appData,
        dailyFrames: (appData.dailyFrames || []).filter(f => f.id !== id)
      });
      if (lightboxFrame?.id === id) setLightboxFrame(null);
    }
  };

  // Collect all unique tags
  const allTags = Array.from(
    new Set((appData.dailyFrames || []).flatMap(f => f.tags))
  );

  // Filter frames by search & tag
  const filteredFrames = (appData.dailyFrames || []).filter(f => {
    const matchesSearch = searchQuery === '' ||
      f.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.caption.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
      f.date.includes(searchQuery);

    const matchesTag = selectedTag === 'All' || f.tags.includes(selectedTag);
    return matchesSearch && matchesTag;
  }).sort((a, b) => b.date.localeCompare(a.date));

  // Calendar calculations for selected month (e.g. 2027-03)
  const [yearNum, monthNum] = selectedMonth.split('-').map(Number);
  const daysInMonth = new Date(yearNum, monthNum, 0).getDate();
  const firstDayOfWeek = new Date(yearNum, monthNum - 1, 1).getDay();

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-navy p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light">
        <div>
          <h1 className="text-3xl font-bold text-navy dark:text-white flex items-center gap-3">
            <Camera className="text-royal" size={32} />
            Daily Frame | الإطار اليومي
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-1">
            Capture daily moments, photos, reflections, and memories across 2027. Offline-first IndexedDB storage.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => openAddModalForDate(new Date().toISOString().split('T')[0])}
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-royal to-pink text-white rounded-2xl hover:shadow-lg transition-all font-medium"
          >
            <Plus size={20} />
            Add Today's Frame
          </button>
        </div>
      </div>

      {/* View Mode Switcher & Filters */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white dark:bg-navy p-4 rounded-2xl border border-gray-100 dark:border-navy-light shadow-sm">
        <div className="flex gap-2 w-full md:w-auto">
          <button
            onClick={() => setViewMode('calendar')}
            className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              viewMode === 'calendar'
                ? 'bg-royal text-white shadow-md'
                : 'bg-gray-100 dark:bg-navy-light text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-navy-light/80'
            }`}
          >
            <CalendarIcon size={16} />
            Calendar View
          </button>
          <button
            onClick={() => setViewMode('gallery')}
            className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              viewMode === 'gallery'
                ? 'bg-royal text-white shadow-md'
                : 'bg-gray-100 dark:bg-navy-light text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-navy-light/80'
            }`}
          >
            <Grid size={16} />
            Gallery View
          </button>
          <button
            onClick={() => setViewMode('retrospective')}
            className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              viewMode === 'retrospective'
                ? 'bg-gradient-to-r from-pink to-royal text-white shadow-md'
                : 'bg-gray-100 dark:bg-navy-light text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-navy-light/80'
            }`}
          >
            <Sparkles size={16} />
            Year in Frames (2027)
          </button>
        </div>

        {/* Search & Month Picker */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search title, caption, tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-royal"
            />
          </div>
          {viewMode === 'calendar' && (
            <input
              type="month"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="px-3 py-2 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-xl text-sm font-medium text-navy dark:text-white"
            />
          )}
        </div>
      </div>

      {/* Tag Filters */}
      {allTags.length > 0 && viewMode !== 'retrospective' && (
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider whitespace-nowrap">Tags:</span>
          <button
            onClick={() => setSelectedTag('All')}
            className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
              selectedTag === 'All'
                ? 'bg-royal text-white'
                : 'bg-white dark:bg-navy text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-navy-light'
            }`}
          >
            All tags
          </button>
          {allTags.map(tag => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                selectedTag === tag
                  ? 'bg-royal text-white'
                  : 'bg-white dark:bg-navy text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-navy-light'
              }`}
            >
              #{tag}
            </button>
          ))}
        </div>
      )}

      {/* CALENDAR VIEW */}
      {viewMode === 'calendar' && (
        <div className="bg-white dark:bg-navy p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-navy dark:text-white flex items-center gap-2">
              <CalendarIcon size={20} className="text-royal" />
              {new Date(yearNum, monthNum - 1).toLocaleString('default', { month: 'long', year: 'numeric' })}
            </h2>
            <div className="text-xs text-gray-500">Click any day to add or view frames</div>
          </div>

          <div className="grid grid-cols-7 gap-2 mb-2 text-center font-semibold text-xs text-gray-400">
            <div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div>
          </div>

          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: firstDayOfWeek }).map((_, index) => (
              <div key={'empty-' + index} className="h-32 bg-gray-50/50 dark:bg-navy-light/20 rounded-2xl opacity-30" />
            ))}

            {Array.from({ length: daysInMonth }).map((_, index) => {
              const day = index + 1;
              const dayStr = `${yearNum}-${String(monthNum).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
              const dayFrames = filteredFrames.filter(f => f.date === dayStr);
              const isToday = dayStr === new Date().toISOString().split('T')[0];

              return (
                <div
                  key={dayStr}
                  onClick={() => {
                    if (dayFrames.length > 0) {
                      setLightboxFrame(dayFrames[0]);
                      setLightboxPhotos(framePhotosMap[dayFrames[0].id] || []);
                    } else {
                      openAddModalForDate(dayStr);
                    }
                  }}
                  className={`h-32 p-2 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between group overflow-hidden relative ${
                    isToday
                      ? 'border-royal bg-royal/5 dark:bg-royal/10 shadow-sm'
                      : dayFrames.length > 0
                      ? 'border-pink/40 bg-pink/5 hover:border-pink'
                      : 'border-gray-100 dark:border-navy-light bg-white dark:bg-navy hover:border-gray-300 dark:hover:border-gray-600'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${isToday ? 'bg-royal text-white' : 'text-gray-700 dark:text-gray-300'}`}>
                      {day}
                    </span>
                    {dayFrames.length > 0 && (
                      <span className="text-[10px] bg-pink text-white px-1.5 py-0.5 rounded-full font-medium">
                        {dayFrames.length} frame{dayFrames.length > 1 ? 's' : ''}
                      </span>
                    )}
                  </div>

                  {dayFrames.length > 0 ? (
                    <div className="flex-1 my-1 relative rounded-xl overflow-hidden bg-gray-100 dark:bg-navy-light flex items-center justify-center">
                      {framePhotosMap[dayFrames[0].id]?.[0]?.url ? (
                        <img
                          src={framePhotosMap[dayFrames[0].id][0].url}
                          alt={dayFrames[0].title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                      ) : (
                        <Camera size={20} className="text-gray-400" />
                      )}
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-1 text-[10px] text-white truncate">
                        {dayFrames[0].title}
                      </div>
                    </div>
                  ) : (
                    <div className="flex-1 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="p-1.5 bg-royal/10 text-royal rounded-xl text-xs flex items-center gap-1 font-medium">
                        <Plus size={14} /> Add
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* GALLERY VIEW */}
      {viewMode === 'gallery' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFrames.length === 0 ? (
            <div className="col-span-full py-16 text-center text-gray-400 bg-white dark:bg-navy rounded-3xl border border-gray-100 dark:border-navy-light">
              <Camera size={48} className="mx-auto mb-3 opacity-40" />
              <p className="text-lg font-medium">No daily frames found matching your criteria.</p>
              <button
                onClick={() => openAddModalForDate(new Date().toISOString().split('T')[0])}
                className="mt-4 px-4 py-2 bg-royal text-white rounded-xl text-sm font-medium"
              >
                Create First Frame
              </button>
            </div>
          ) : (
            filteredFrames.map(frame => {
              const photos = framePhotosMap[frame.id] || [];
              return (
                <div
                  key={frame.id}
                  className="bg-white dark:bg-navy rounded-3xl overflow-hidden shadow-sm border border-gray-100 dark:border-navy-light flex flex-col justify-between hover:shadow-md transition-all group"
                >
                  <div>
                    {/* Photo preview header */}
                    <div
                      onClick={() => {
                        setLightboxFrame(frame);
                        setLightboxPhotos(photos);
                      }}
                      className="h-56 bg-gray-100 dark:bg-navy-light relative cursor-pointer overflow-hidden flex items-center justify-center"
                    >
                      {photos.length > 0 ? (
                        <>
                          <img
                            src={photos[0].url}
                            alt={frame.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          {photos.length > 1 && (
                            <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md text-white text-xs px-2.5 py-1 rounded-full flex items-center gap-1">
                              <ImageIcon size={14} /> +{photos.length - 1}
                            </div>
                          )}
                        </>
                      ) : (
                        <div className="text-gray-400 flex flex-col items-center gap-2">
                          <Camera size={32} className="opacity-40" />
                          <span className="text-xs">No photos attached</span>
                        </div>
                      )}
                      <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md text-white text-xs px-3 py-1 rounded-full">
                        {frame.date}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 space-y-3">
                      <h3
                        onClick={() => {
                          setLightboxFrame(frame);
                          setLightboxPhotos(photos);
                        }}
                        className="text-lg font-bold text-navy dark:text-white cursor-pointer hover:text-royal transition-colors"
                      >
                        {frame.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-3">
                        {frame.caption}
                      </p>

                      {/* Tags */}
                      {frame.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-2">
                          {frame.tags.map(tag => (
                            <span key={tag} className="text-[10px] bg-baby/30 dark:bg-navy-light text-royal dark:text-baby px-2.5 py-0.5 rounded-full font-medium">
                              #{tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Footer actions */}
                  <div className="px-6 py-4 bg-gray-50/50 dark:bg-navy-light/20 border-t border-gray-100 dark:border-navy-light flex items-center justify-between">
                    <button
                      onClick={() => {
                        setLightboxFrame(frame);
                        setLightboxPhotos(photos);
                      }}
                      className="text-xs font-medium text-royal hover:underline flex items-center gap-1"
                    >
                      <Eye size={14} /> View Photos ({photos.length})
                    </button>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => openEditModal(frame)}
                        className="p-2 hover:bg-gray-200 dark:hover:bg-navy-light rounded-xl text-gray-600 dark:text-gray-300"
                        title="Edit Frame"
                      >
                        <Edit3 size={16} />
                      </button>
                      <button
                        onClick={() => deleteFrame(frame.id)}
                        className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 text-red-500 rounded-xl"
                        title="Delete Frame"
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
      )}

      {/* RETROSPECTIVE VIEW ("Year in Frames 2027") */}
      {viewMode === 'retrospective' && (
        <div className="space-y-8">
          <div className="bg-gradient-to-r from-royal via-pink to-royal-light p-10 rounded-3xl text-white shadow-xl relative overflow-hidden">
            <div className="absolute right-0 top-0 translate-x-1/4 -translate-y-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
            <div className="max-w-2xl space-y-4 relative z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold uppercase tracking-wider">
                <Sparkles size={14} /> End-of-2027 Retrospective
              </div>
              <h2 className="text-4xl font-extrabold tracking-tight">Year in Frames 2027</h2>
              <p className="text-white/90 text-sm leading-relaxed">
                A cinematic journey through the memories, milestones, focus sessions, and quiet sanctuary moments that shaped HIBARRA SPACE 2027.
              </p>
              <div className="flex flex-wrap gap-6 pt-4">
                <div className="bg-white/15 backdrop-blur-md px-6 py-3 rounded-2xl">
                  <div className="text-2xl font-bold">{(appData.dailyFrames || []).length}</div>
                  <div className="text-xs text-white/80">Total Daily Frames</div>
                </div>
                <div className="bg-white/15 backdrop-blur-md px-6 py-3 rounded-2xl">
                  <div className="text-2xl font-bold">
                    {Object.values(framePhotosMap).reduce((acc, p) => acc + p.length, 0)}
                  </div>
                  <div className="text-xs text-white/80">Total Photos Captured</div>
                </div>
                <div className="bg-white/15 backdrop-blur-md px-6 py-3 rounded-2xl">
                  <div className="text-2xl font-bold">{allTags.length}</div>
                  <div className="text-xs text-white/80">Unique Tags</div>
                </div>
              </div>
            </div>
          </div>

          {/* Chronological Timeline */}
          <div className="bg-white dark:bg-navy p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light space-y-6">
            <h3 className="text-2xl font-bold text-navy dark:text-white">Chronological Memory Lane</h3>
            <div className="space-y-6">
              {(appData.dailyFrames || []).sort((a, b) => a.date.localeCompare(b.date)).map((frame, index) => {
                const photos = framePhotosMap[frame.id] || [];
                return (
                  <div key={frame.id} className="flex gap-6 items-start group">
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 rounded-2xl bg-royal text-white flex items-center justify-center font-bold text-sm shadow-md">
                        {index + 1}
                      </div>
                      {index < (appData.dailyFrames || []).length - 1 && (
                        <div className="w-0.5 h-full bg-gray-200 dark:bg-navy-light my-2 min-h-[4rem]" />
                      )}
                    </div>
                    <div className="flex-1 bg-gray-50 dark:bg-navy-light/40 p-6 rounded-3xl border border-gray-100 dark:border-navy-light space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold px-3 py-1 bg-royal/10 text-royal rounded-full">
                          {frame.date}
                        </span>
                        <div className="flex gap-2">
                          {frame.tags.map(t => (
                            <span key={t} className="text-[10px] text-gray-500">#{t}</span>
                          ))}
                        </div>
                      </div>
                      <h4 className="text-xl font-bold text-navy dark:text-white">{frame.title}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-300">{frame.caption}</p>

                      {photos.length > 0 && (
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2">
                          {photos.map(p => (
                            <div key={p.id} className="h-32 rounded-2xl overflow-hidden shadow-sm relative group/img">
                              <img src={p.url} alt={p.name} className="w-full h-full object-cover group-hover/img:scale-105 transition-transform" />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ADD / EDIT MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-navy/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-navy max-w-2xl w-full rounded-3xl shadow-2xl border border-gray-100 dark:border-navy-light overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-6 border-b border-gray-100 dark:border-navy-light flex items-center justify-between">
              <h3 className="text-xl font-bold text-navy dark:text-white flex items-center gap-2">
                <Camera className="text-royal" size={22} />
                {editingFrameId ? 'Edit Daily Frame' : 'New Daily Frame'}
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-navy-light rounded-xl text-gray-500"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-5 overflow-y-auto flex-1">
              <div>
                <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                  Date
                </label>
                <input
                  type="date"
                  value={activeDate}
                  onChange={(e) => setActiveDate(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-royal text-navy dark:text-white font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                  Title
                </label>
                <input
                  type="text"
                  placeholder="e.g. Breakthrough in Neural Network Architecture"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-royal text-navy dark:text-white font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                  Caption / Reflection
                </label>
                <textarea
                  rows={3}
                  placeholder="Write a reflection or description of this moment..."
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-royal text-navy dark:text-white font-medium resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                  Tags (comma separated)
                </label>
                <input
                  type="text"
                  placeholder="e.g. coding, deepwork, sanctuary"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-royal text-navy dark:text-white font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                  Upload Photos from PC (1 or more)
                </label>
                <label className="border-2 border-dashed border-gray-300 dark:border-navy-light hover:border-royal rounded-3xl p-6 flex flex-col items-center justify-center cursor-pointer bg-gray-50/50 dark:bg-navy-light/20 transition-all">
                  <Camera size={36} className="text-royal mb-2" />
                  <span className="text-sm font-bold text-navy dark:text-white">Click to upload photos</span>
                  <span className="text-xs text-gray-400 mt-1">PNG, JPG, WEBP stored securely in IndexedDB</span>
                  <input type="file" multiple accept="image/*" onChange={handleFileSelect} className="hidden" />
                </label>

                {previewUrls.length > 0 && (
                  <div className="grid grid-cols-3 gap-3 mt-4">
                    {previewUrls.map((url, idx) => (
                      <div key={idx} className="h-24 rounded-2xl overflow-hidden relative group">
                        <img src={url} alt="preview" className="w-full h-full object-cover" />
                        <button
                          onClick={() => removeSelectedPreview(idx)}
                          className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="p-6 border-t border-gray-100 dark:border-navy-light flex items-center justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-5 py-2.5 rounded-2xl bg-gray-100 dark:bg-navy-light text-gray-700 dark:text-gray-300 font-medium text-sm"
              >
                Cancel
              </button>
              <button
                onClick={saveFrame}
                className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-royal to-pink text-white font-medium text-sm shadow-md hover:shadow-lg transition-all"
              >
                Save Frame
              </button>
            </div>
          </div>
        </div>
      )}

      {/* LIGHTBOX / PHOTO VIEWER MODAL */}
      {lightboxFrame && (
        <div className="fixed inset-0 bg-navy/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-navy max-w-4xl w-full rounded-3xl shadow-2xl border border-gray-100 dark:border-navy-light overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-6 border-b border-gray-100 dark:border-navy-light flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold px-3 py-1 bg-royal/10 text-royal rounded-full">
                  {lightboxFrame.date}
                </span>
                <h3 className="text-2xl font-bold text-navy dark:text-white mt-1">{lightboxFrame.title}</h3>
              </div>
              <button
                onClick={() => setLightboxFrame(null)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-navy-light rounded-xl text-gray-500"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-6 overflow-y-auto flex-1">
              <p className="text-gray-600 dark:text-gray-300 text-base leading-relaxed">
                {lightboxFrame.caption}
              </p>

              {lightboxPhotos.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {lightboxPhotos.map(photo => (
                    <div key={photo.id} className="rounded-3xl overflow-hidden bg-gray-100 dark:bg-navy-light shadow-md relative group">
                      <img src={photo.url} alt={photo.name} className="w-full h-80 object-cover" />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 flex items-center justify-between text-white">
                        <span className="text-xs font-medium truncate">{photo.name}</span>
                        <a
                          href={photo.url}
                          download={photo.name}
                          className="p-2 bg-white/20 backdrop-blur-md rounded-xl hover:bg-white/40 transition-colors"
                          title="Download Photo"
                        >
                          <Download size={16} />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-12 text-center text-gray-400">
                  <Camera size={40} className="mx-auto mb-2 opacity-40" />
                  <p>No photos attached to this frame.</p>
                </div>
              )}

              {lightboxFrame.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {lightboxFrame.tags.map(t => (
                    <span key={t} className="text-xs bg-baby/30 dark:bg-navy-light text-royal dark:text-baby px-3 py-1 rounded-full font-medium">
                      #{t}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="p-6 border-t border-gray-100 dark:border-navy-light flex items-center justify-between">
              <button
                onClick={() => {
                  const frame = lightboxFrame;
                  setLightboxFrame(null);
                  openEditModal(frame);
                }}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-navy-light text-gray-700 dark:text-gray-300 rounded-2xl text-sm font-medium hover:bg-gray-200"
              >
                <Edit3 size={16} /> Edit Frame & Add Photos
              </button>
              <button
                onClick={() => setLightboxFrame(null)}
                className="px-6 py-2 bg-royal text-white rounded-2xl text-sm font-medium shadow-md"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
