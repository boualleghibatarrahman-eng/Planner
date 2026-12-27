import { useState } from 'react';
import { AppData, Resource } from '../types';
import { Plus, Bookmark, ExternalLink, Search, Trash2, BookOpen, Video, FileText, Globe } from 'lucide-react';

interface ResourceManagerProps {
  appData: AppData;
  setAppData: (data: AppData) => void;
}

export default function ResourceManager({ appData, setAppData }: ResourceManagerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newResource, setNewResource] = useState<{
    title: string;
    type: 'YouTube' | 'Course' | 'Article' | 'Book' | 'PDF' | 'Website';
    url: string;
    category: string;
    notes: string;
    thumbnailUrl: string;
  }>({
    title: '',
    type: 'YouTube',
    url: '',
    category: 'Computer Science',
    notes: '',
    thumbnailUrl: ''
  });
  const [isFetchingMeta, setIsFetchingMeta] = useState(false);

  const extractYouTubeVideoId = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const handleUrlChange = async (url: string) => {
    setNewResource(prev => ({ ...prev, url }));
    if (newResource.type === 'YouTube' || url.includes('youtube.com') || url.includes('youtu.be')) {
      const videoId = extractYouTubeVideoId(url);
      if (videoId) {
        const fallbackThumb = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
        setNewResource(prev => ({ ...prev, type: 'YouTube', thumbnailUrl: fallbackThumb }));

        setIsFetchingMeta(true);
        try {
          const res = await fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(url)}&format=json`);
          if (res.ok) {
            const data = await res.json();
            if (data.title) {
              setNewResource(prev => ({
                ...prev,
                title: data.title,
                thumbnailUrl: data.thumbnail_url || fallbackThumb
              }));
            }
          }
        } catch (e) {
          // Graceful offline fallback
          console.warn('YouTube oEmbed fetch failed, using fallback thumbnail & manual title', e);
        } finally {
          setIsFetchingMeta(false);
        }
      }
    }
  };

  const filteredResources = appData.resources.filter(r => {
    const matchesSearch = r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          r.notes.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'All' || r.type === selectedType;
    return matchesSearch && matchesType;
  });

  const addResource = () => {
    if (!newResource.title.trim() || !newResource.url.trim()) return;

    const resource: Resource = {
      id: 'r' + Date.now(),
      title: newResource.title,
      type: newResource.type,
      url: newResource.url,
      category: newResource.category,
      status: 'Unread',
      bookmarked: false,
      notes: newResource.notes,
      thumbnailUrl: newResource.thumbnailUrl,
      createdAt: new Date().toISOString().split('T')[0]
    };

    setAppData({
      ...appData,
      resources: [resource, ...appData.resources]
    });

    setNewResource({ title: '', type: 'YouTube', url: '', category: 'Computer Science', notes: '', thumbnailUrl: '' });
    setShowAddModal(false);
  };

  const toggleBookmark = (id: string) => {
    setAppData({
      ...appData,
      resources: appData.resources.map(r =>
        r.id === id ? { ...r, bookmarked: !r.bookmarked } : r
      )
    });
  };

  const deleteResource = (id: string) => {
    if (confirm('Delete this resource?')) {
      setAppData({
        ...appData,
        resources: appData.resources.filter(r => r.id !== id)
      });
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'YouTube': return <Video className="text-red-500" size={20} />;
      case 'Book': return <BookOpen className="text-royal" size={20} />;
      case 'PDF': return <FileText className="text-lavender" size={20} />;
      default: return <Globe className="text-baby" size={20} />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-navy dark:text-white">Resource Manager</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Organize courses, videos with YouTube auto-fetch, books, and websites</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-royal to-royal-light text-white rounded-xl hover:shadow-lg transition-all"
        >
          <Plus size={20} />
          Add Resource
        </button>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 text-gray-400" size={20} />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search resources..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 dark:border-navy-light bg-white dark:bg-navy text-navy dark:text-white focus:ring-2 focus:ring-royal outline-none"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {['All', 'YouTube', 'Course', 'Article', 'Book', 'PDF', 'Website'].map(type => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
                selectedType === type
                  ? 'bg-royal text-white'
                  : 'bg-white dark:bg-navy text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-navy-light'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Resources Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResources.map(resource => (
          <div
            key={resource.id}
            className="bg-white dark:bg-navy glass-card rounded-xl p-6 shadow-md border border-gray-200 dark:border-navy-light flex flex-col justify-between space-y-4"
          >
            <div>
              {resource.thumbnailUrl && (
                <div className="mb-4 rounded-xl overflow-hidden h-36 bg-gray-100 dark:bg-navy-dark relative">
                  <img src={resource.thumbnailUrl} alt={resource.title} className="w-full h-full object-cover" />
                </div>
              )}

              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  {getIcon(resource.type)}
                  <span className="text-xs px-2 py-1 bg-gray-100 dark:bg-navy-light text-gray-600 dark:text-gray-300 rounded">
                    {resource.type}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleBookmark(resource.id)}
                    className={`p-1 rounded transition-colors ${resource.bookmarked ? 'text-yellow-500' : 'text-gray-400'}`}
                  >
                    <Bookmark size={18} fill={resource.bookmarked ? 'currentColor' : 'none'} />
                  </button>
                  <button
                    onClick={() => deleteResource(resource.id)}
                    className="p-1 text-gray-400 hover:text-red-500 rounded transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>

              <h3 className="text-lg font-semibold text-navy dark:text-white mb-2">{resource.title}</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">{resource.category}</p>
              {resource.notes && <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">{resource.notes}</p>}
            </div>

            <a
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-2 bg-gray-50 dark:bg-navy-light hover:bg-gray-100 dark:hover:bg-navy-dark text-royal rounded-lg text-sm font-medium transition-colors"
            >
              Open Resource <ExternalLink size={16} />
            </a>
          </div>
        ))}
      </div>

      {/* Add Resource Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-navy rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <h2 className="text-2xl font-bold text-navy dark:text-white mb-4">Add Resource</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Type</label>
                <select
                  value={newResource.type}
                  onChange={e => setNewResource({ ...newResource, type: e.target.value as any })}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white focus:ring-2 focus:ring-royal outline-none"
                >
                  <option value="YouTube">YouTube</option>
                  <option value="Course">Course</option>
                  <option value="Article">Article</option>
                  <option value="Book">Book</option>
                  <option value="PDF">PDF</option>
                  <option value="Website">Website</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">URL {newResource.type === 'YouTube' && '(Auto-fetches title & thumbnail)'}</label>
                <input
                  type="url"
                  value={newResource.url}
                  onChange={e => handleUrlChange(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white focus:ring-2 focus:ring-royal outline-none"
                  placeholder="https://..."
                />
                {isFetchingMeta && <p className="text-xs text-royal mt-1">Fetching YouTube metadata...</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Title</label>
                <input
                  type="text"
                  value={newResource.title}
                  onChange={e => setNewResource({ ...newResource, title: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white focus:ring-2 focus:ring-royal outline-none"
                  placeholder="e.g., Advanced System Design Guide"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Category</label>
                <input
                  type="text"
                  value={newResource.category}
                  onChange={e => setNewResource({ ...newResource, category: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white focus:ring-2 focus:ring-royal outline-none"
                  placeholder="Computer Science, AI, Deen..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Notes (Optional)</label>
                <textarea
                  value={newResource.notes}
                  onChange={e => setNewResource({ ...newResource, notes: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white focus:ring-2 focus:ring-royal outline-none"
                  rows={2}
                  placeholder="Personal notes..."
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-navy-light rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={addResource}
                className="flex-1 px-4 py-2 bg-royal text-white rounded-lg font-semibold"
              >
                Add Resource
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
