import { useState } from 'react';
import { AppData, WeeklyReviewData } from '../types';
import { FileText, Plus, Printer } from 'lucide-react';

interface WeeklyReviewProps {
  appData: AppData;
  setAppData: (data: AppData) => void;
}

export default function WeeklyReview({ appData, setAppData }: WeeklyReviewProps) {
  const [wins, setWins] = useState('');
  const [improvements, setImprovements] = useState('');
  const [nextWeekFocus, setNextWeekFocus] = useState('');
  const [rating, setRating] = useState(5);

  const saveReview = () => {
    if (!wins.trim()) return;

    const review: WeeklyReviewData = {
      weekStarting: new Date().toISOString().split('T')[0],
      wins,
      improvements,
      nextWeekFocus,
      rating
    };

    setAppData({
      ...appData,
      weeklyReviews: [review, ...appData.weeklyReviews]
    });

    setWins('');
    setImprovements('');
    setNextWeekFocus('');
    alert('Weekly review saved successfully!');
  };

  const handleExportPDF = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-navy dark:text-white">Weekly Review</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Reflect on progress, habit consistency, and focus hours</p>
        </div>
        <button
          onClick={handleExportPDF}
          className="flex items-center gap-2 px-4 py-2.5 bg-softwhite dark:bg-navy-dark text-navy dark:text-white rounded-xl text-xs font-semibold hover:bg-gray-100 transition-colors border border-gray-200 dark:border-navy-light shadow-sm"
        >
          <Printer size={16} /> Export Review as PDF
        </button>
      </div>

      <div className="bg-white dark:bg-navy glass-card rounded-xl p-8 shadow-md border border-gray-200 dark:border-navy-light space-y-6">
        <h3 className="text-xl font-semibold text-navy dark:text-white">New Weekly Reflection</h3>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">What went well this week? (Wins)</label>
          <textarea
            value={wins}
            onChange={e => setWins(e.target.value)}
            rows={3}
            className="w-full px-4 py-2 rounded-xl border border-gray-300 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white outline-none"
            placeholder="Key accomplishments and positive momentum..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">What needs improvement?</label>
          <textarea
            value={improvements}
            onChange={e => setImprovements(e.target.value)}
            rows={3}
            className="w-full px-4 py-2 rounded-xl border border-gray-300 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white outline-none"
            placeholder="Bottlenecks, missed habits, or distractions..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Focus for Next Week</label>
          <textarea
            value={nextWeekFocus}
            onChange={e => setNextWeekFocus(e.target.value)}
            rows={3}
            className="w-full px-4 py-2 rounded-xl border border-gray-300 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white outline-none"
            placeholder="Top priorities and systems to upgrade..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Week Rating (1-5)</label>
          <input
            type="number"
            min="1"
            max="5"
            value={rating}
            onChange={e => setRating(parseInt(e.target.value) || 5)}
            className="w-32 px-4 py-2 rounded-xl border border-gray-300 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white outline-none"
          />
        </div>

        <button
          onClick={saveReview}
          className="px-6 py-3 bg-royal text-white rounded-xl font-bold shadow-lg"
        >
          Save Weekly Review
        </button>
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-navy dark:text-white">Past Reviews</h3>
        {appData.weeklyReviews.length === 0 ? (
          <div className="text-center py-8 text-gray-400 text-sm">No past reviews recorded yet.</div>
        ) : (
          appData.weeklyReviews.map((rev, idx) => (
            <div key={idx} className="bg-white dark:bg-navy glass-card rounded-xl p-6 shadow-md border border-gray-200 dark:border-navy-light space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-royal">Week Starting: {rev.weekStarting}</span>
                <span className="text-sm bg-royal/20 text-royal dark:text-baby px-3 py-1 rounded-full font-semibold">Rating: {rev.rating}/5</span>
              </div>
              <p className="text-sm text-navy dark:text-white"><strong>Wins:</strong> {rev.wins}</p>
              <p className="text-sm text-navy dark:text-white"><strong>Improvements:</strong> {rev.improvements}</p>
              <p className="text-sm text-navy dark:text-white"><strong>Next Week Focus:</strong> {rev.nextWeekFocus}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
