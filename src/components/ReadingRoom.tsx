import { useState } from 'react';
import { AppData, BookItem } from '../types';
import { BookOpen, Plus, Trash2, Edit3, Search, Star, Quote, BookMarked, X } from 'lucide-react';

interface ReadingRoomProps {
  appData: AppData;
  setAppData: (data: AppData) => void;
}

export default function ReadingRoom({ appData, setAppData }: ReadingRoomProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState('Computer Science');
  const [status, setStatus] = useState<'To Read' | 'Reading' | 'Completed'>('Reading');
  const [currentPage, setCurrentPage] = useState('0');
  const [totalPages, setTotalPages] = useState('300');
  const [rating, setRating] = useState('5');
  const [review, setReview] = useState('');
  const [quoteInput, setQuoteInput] = useState('');
  const [quotations, setQuotations] = useState<string[]>([]);

  const books = appData.readingBooks || [];
  const isAr = appData.language === 'ar';

  const updateBooks = (updated: BookItem[]) => {
    setAppData({ ...appData, readingBooks: updated });
  };

  const openNewModal = () => {
    setEditingId(null);
    setTitle('');
    setAuthor('');
    setCategory('Computer Science');
    setStatus('Reading');
    setCurrentPage('0');
    setTotalPages('300');
    setRating('5');
    setReview('');
    setQuoteInput('');
    setQuotations([]);
    setShowModal(true);
  };

  const openEditModal = (book: BookItem) => {
    setEditingId(book.id);
    setTitle(book.title);
    setAuthor(book.author);
    setCategory(book.category);
    setStatus(book.status);
    setCurrentPage(String(book.currentPage));
    setTotalPages(String(book.totalPages));
    setRating(String(book.rating || 5));
    setReview(book.review || '');
    setQuoteInput('');
    setQuotations(book.quotations || []);
    setShowModal(true);
  };

  const handleSaveBook = () => {
    if (!title.trim() || !author.trim()) {
      alert(isAr ? 'الرجاء إدخال عنوان الكتاب والمؤلف.' : 'Please enter book title and author.');
      return;
    }

    const cur = parseInt(currentPage) || 0;
    const tot = parseInt(totalPages) || 100;
    const rat = parseInt(rating) || 5;

    const newBook: BookItem = {
      id: editingId || ('bk_' + Date.now()),
      title,
      author,
      category,
      status,
      currentPage: cur,
      totalPages: tot,
      rating: rat,
      review,
      quotations,
      createdAt: new Date().toISOString().split('T')[0]
    };

    if (editingId) {
      updateBooks(books.map(b => b.id === editingId ? newBook : b));
    } else {
      updateBooks([newBook, ...books]);
    }

    setShowModal(false);
  };

  const handleDeleteBook = (id: string) => {
    if (confirm(isAr ? 'حذف هذا الكتاب من غرفة القراءة؟' : 'Delete this book from your Reading Room?')) {
      updateBooks(books.filter(b => b.id !== id));
    }
  };

  const handleAddQuote = () => {
    if (!quoteInput.trim()) return;
    setQuotations([...quotations, quoteInput.trim()]);
    setQuoteInput('');
  };

  const filteredBooks = books.filter(b => {
    const matchesStatus = selectedStatus === 'All' || b.status === selectedStatus;
    const matchesSearch = searchQuery === '' ||
      b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-royal via-pink to-royal-light p-10 rounded-3xl text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-1/4 -translate-y-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-2xl space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold uppercase tracking-wider">
            <BookMarked size={14} /> {isAr ? 'الملاذ الأدبي' : 'Literary Sanctuary'}
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight">
            {isAr ? 'غرفة القراءة' : 'Reading Room'}
          </h1>
          <p className="text-white/90 text-base leading-relaxed">
            {isAr
              ? 'تنظيم مكتبة الكتب الشخصية، تتبع تقدم القراءة صفحة بصفحة، وجمع الاقتباسات العميقة.'
              : 'Curate your personal book collection, track reading progress page-by-page, collect profound quotations, and write reviews.'}
          </p>
          <div className="pt-2">
            <button
              onClick={openNewModal}
              className="flex items-center gap-2 px-6 py-3 bg-white text-royal rounded-2xl font-bold shadow-lg hover:bg-baby/20 transition-all"
            >
              <Plus size={20} /> {isAr ? 'إضافة كتاب جديد' : 'Add New Book'}
            </button>
          </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white dark:bg-navy p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
          {['All', 'To Read', 'Reading', 'Completed'].map(st => (
            <button
              key={st}
              onClick={() => setSelectedStatus(st)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                selectedStatus === st ? 'bg-royal text-white shadow-md' : 'bg-gray-100 dark:bg-navy-light text-gray-700 dark:text-gray-300 hover:bg-baby/20'
              }`}
            >
              {isAr ? (st === 'All' ? 'الكل' : st === 'To Read' ? 'للقراءة' : st === 'Reading' ? 'قيد القراءة' : 'مكتمل') : st}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
          <input
            type="text"
            placeholder={isAr ? 'البحث عن كتب...' : 'Search books, authors...'}
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-royal"
          />
        </div>
      </div>

      {/* Books Grid */}
      <div className="bg-white dark:bg-navy p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light space-y-6">
        <h3 className="text-2xl font-bold text-navy dark:text-white flex items-center gap-2">
          <BookOpen size={22} className="text-royal" /> {isAr ? 'مكتبة الكتب' : 'Library Collection'}
        </h3>

        {filteredBooks.length === 0 ? (
          <div className="py-16 text-center text-gray-400">
            <BookMarked size={48} className="mx-auto mb-3 opacity-40" />
            <p className="text-lg font-medium">{isAr ? 'لم يتم تسجيل أي كتب.' : 'No books found.'}</p>
            <button onClick={openNewModal} className="mt-4 px-4 py-2 bg-royal text-white rounded-xl text-sm font-medium">
              {isAr ? 'إضافة الكتاب الأول' : 'Add First Book'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredBooks.map(book => {
              const progress = Math.min(100, Math.round((book.currentPage / book.totalPages) * 100)) || 0;
              return (
                <div key={book.id} className="bg-gray-50 dark:bg-navy-light/40 p-6 rounded-3xl border border-gray-100 dark:border-navy-light space-y-4 relative group">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold px-3 py-1 bg-royal/10 text-royal rounded-full">{book.category}</span>
                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                        book.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-pink/10 text-pink'
                      }`}>{book.status}</span>
                    </div>
                    <div className="flex gap-1">
                      <button onClick={() => openEditModal(book)} className="p-2 hover:bg-gray-200 dark:hover:bg-navy-light rounded-xl text-gray-500">
                        <Edit3 size={16} />
                      </button>
                      <button onClick={() => handleDeleteBook(book.id)} className="p-2 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-xl text-red-500">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xl font-bold text-navy dark:text-white">{book.title}</h4>
                    <p className="text-xs text-gray-500 mt-0.5">{isAr ? 'المؤلف: ' : 'Author: '}{book.author}</p>
                  </div>

                  {/* Progress bar */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold text-gray-500">
                      <span>{isAr ? 'التقدم' : 'Progress'} ({book.currentPage} / {book.totalPages} {isAr ? 'صفحة' : 'pages'})</span>
                      <span>{progress}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 dark:bg-navy-light rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-royal to-pink rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
                    </div>
                  </div>

                  {book.rating && (
                    <div className="flex items-center gap-1 text-yellow-500 text-xs font-bold">
                      {Array.from({ length: book.rating }).map((_, i) => (
                        <Star key={i} size={14} fill="currentColor" />
                      ))}
                      <span className="text-gray-400 ml-1">({book.rating}/5)</span>
                    </div>
                  )}

                  {book.review && (
                    <p className="text-xs text-gray-600 dark:text-gray-300 italic bg-white dark:bg-navy p-3 rounded-2xl border border-gray-100 dark:border-navy-light">
                      "{book.review}"
                    </p>
                  )}

                  {book.quotations && book.quotations.length > 0 && (
                    <div className="space-y-2 pt-1">
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1">
                        <Quote size={12} /> {isAr ? 'الاقتباسات المحفوظة' : 'Saved Quotations'} ({book.quotations.length})
                      </span>
                      {book.quotations.map((q, idx) => (
                        <p key={idx} className="text-xs text-royal dark:text-baby font-medium bg-royal/5 p-2.5 rounded-xl border border-royal/10">
                          "{q}"
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* MODAL: ADD / EDIT BOOK */}
      {showModal && (
        <div className="fixed inset-0 bg-navy/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-navy max-w-xl w-full rounded-3xl shadow-2xl border border-gray-100 dark:border-navy-light p-6 space-y-5 max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold text-navy dark:text-white">
              {editingId ? (isAr ? 'تعديل الكتاب' : 'Edit Book') : (isAr ? 'إضافة كتاب جديد' : 'Add New Book')}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'عنوان الكتاب' : 'Book Title'}</label>
                <input
                  type="text"
                  placeholder="e.g. Designing Data-Intensive Applications"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'المؤلف' : 'Author'}</label>
                <input
                  type="text"
                  placeholder="e.g. Martin Kleppmann"
                  value={author}
                  onChange={e => setAuthor(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'التصنيف' : 'Category'}</label>
                <input
                  type="text"
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'الحالة' : 'Status'}</label>
                <select
                  value={status}
                  onChange={e => setStatus(e.target.value as any)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-bold text-navy dark:text-white"
                >
                  <option value="To Read">{isAr ? 'للقراءة' : 'To Read'}</option>
                  <option value="Reading">{isAr ? 'قيد القراءة' : 'Reading'}</option>
                  <option value="Completed">{isAr ? 'مكتمل' : 'Completed'}</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'التقييم (1-5)' : 'Rating (1-5)'}</label>
                <input
                  type="number"
                  min="1"
                  max="5"
                  value={rating}
                  onChange={e => setRating(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'الصفحة الحالية' : 'Current Page'}</label>
                <input
                  type="number"
                  value={currentPage}
                  onChange={e => setCurrentPage(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'إجمالي الصفحات' : 'Total Pages'}</label>
                <input
                  type="number"
                  value={totalPages}
                  onChange={e => setTotalPages(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{isAr ? 'مراجعة أو ملاحظات الكتاب' : 'Book Review / Notes'}</label>
              <textarea
                rows={3}
                placeholder={isAr ? 'انطباعاتك وملاحظاتك حول الكتاب...' : 'Your reflections and review of the book...'}
                value={review}
                onChange={e => setReview(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal resize-none"
              />
            </div>

            {/* Quotations Section */}
            <div className="space-y-3 bg-gray-50 dark:bg-navy-light/40 p-4 rounded-2xl border border-gray-100 dark:border-navy-light">
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">{isAr ? 'اقتباسات مميزة' : 'Key Quotations'}</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder={isAr ? 'أضف اقتباساً مفيداً...' : 'Add a profound quote...'}
                  value={quoteInput}
                  onChange={e => setQuoteInput(e.target.value)}
                  className="flex-1 px-4 py-2 bg-white dark:bg-navy border border-gray-200 dark:border-navy-light rounded-xl text-xs text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
                />
                <button
                  type="button"
                  onClick={handleAddQuote}
                  className="px-4 py-2 bg-royal text-white rounded-xl text-xs font-bold hover:bg-royal-light transition-colors"
                >
                  {isAr ? 'إضافة' : 'Add'}
                </button>
              </div>

              {quotations.length > 0 && (
                <div className="space-y-2 pt-2">
                  {quotations.map((q, idx) => (
                    <div key={idx} className="flex items-center justify-between bg-white dark:bg-navy p-2.5 rounded-xl border border-gray-200 dark:border-navy-light text-xs">
                      <span className="italic text-gray-700 dark:text-gray-300">"{q}"</span>
                      <button
                        type="button"
                        onClick={() => setQuotations(quotations.filter((_, i) => i !== idx))}
                        className="text-red-500 hover:text-red-700 ml-2"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button onClick={() => setShowModal(false)} className="px-5 py-2.5 bg-gray-100 dark:bg-navy-light rounded-2xl text-sm font-medium text-gray-600">{isAr ? 'إلغاء' : 'Cancel'}</button>
              <button onClick={handleSaveBook} className="px-6 py-2.5 bg-royal text-white rounded-2xl text-sm font-bold shadow-md">{isAr ? 'حفظ الكتاب' : 'Save Book'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
