import { useState } from 'react';
import { Sparkles, Lock, Unlock, Mail, X } from 'lucide-react';

interface NewYearExperienceProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function NewYearExperience({ isOpen, onClose }: NewYearExperienceProps) {
  const [showFullLetter, setShowFullLetter] = useState(false);
  const [showSealedLetter, setShowSealedLetter] = useState(false);

  if (!isOpen) return null;

  const now = new Date();
  const isDec31_2027 = (now.getFullYear() === 2027 && now.getMonth() === 11 && now.getDate() === 31) || now > new Date('2027-12-31') || localStorage.getItem('hibarra_force_dec31') === 'true';

  return (
    <div className="fixed inset-0 bg-navy/95 backdrop-blur-2xl z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="absolute inset-0 bg-gradient-to-tr from-navy via-navy-dark to-royal/20 pointer-events-none" />

      <div className="bg-white dark:bg-navy max-w-2xl w-full rounded-3xl shadow-2xl border border-royal/30 p-8 space-y-6 relative z-10 text-navy dark:text-softwhite my-auto animate-fade-in">
        <div className="flex items-center justify-between border-b border-gray-100 dark:border-navy-light pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-r from-royal to-pink text-white rounded-2xl shadow-md">
              <Sparkles size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold bg-gradient-to-r from-royal to-pink bg-clip-text text-transparent">
                Happy New Year 2027 | عام سعيد
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">January 1, 2027 • The Dawn of Your Sanctuary</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-baby/20 dark:hover:bg-navy-light rounded-2xl text-gray-400 hover:text-navy dark:hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {!showFullLetter ? (
          <div className="space-y-6 text-center py-6">
            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-tr from-royal to-pink flex items-center justify-center text-white shadow-xl animate-bounce">
              <Mail size={36} />
            </div>
            <div className="space-y-2">
              <h3 className="text-3xl font-extrabold text-navy dark:text-white">A Personal Letter for 2027</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 max-w-md mx-auto leading-relaxed">
                Bismillahi Rahmani Rahim. Welcome to the threshold of 2027. A year dedicated to sacred knowledge, deep work, and profound personal transformation.
              </p>
            </div>
            <button
              onClick={() => setShowFullLetter(true)}
              className="px-8 py-4 bg-gradient-to-r from-royal to-pink text-white rounded-2xl font-bold shadow-xl hover:scale-105 transition-all flex items-center justify-center gap-2 mx-auto"
            >
              <Sparkles size={18} /> OPEN YOUR 2027 LETTER
            </button>
          </div>
        ) : (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-baby/10 dark:bg-navy-light/50 p-6 rounded-2xl border border-royal/20 font-serif text-base leading-relaxed space-y-4">
              <p className="font-bold text-royal dark:text-baby text-lg">Bismillahi Rahmani Rahim,</p>
              <p>
                To the one opening this letter at the start of 2027: May this year be filled with barakah, clarity, and unwavering focus. HIBARRA SPACE has been crafted as your private digital sanctuary—a place where your academic pursuits, spiritual reflections, writing corner, and daily habits harmonize into a masterpiece of intentional living.
              </p>
              <p>
                Remember that every deep work session, every memorized ayah, and every quietly recorded journal entry compounds into greatness. Trust the process, protect your peace, and build the life you envision.
              </p>
              <p className="text-right font-bold text-pink">— With warmth & vision, HIBARRA SPACE 2027</p>
            </div>

            {/* Sealed Letter Section */}
            <div className="bg-gradient-to-r from-navy/5 to-pink/5 dark:from-navy-light/40 dark:to-navy-light/20 p-6 rounded-2xl border border-gray-200 dark:border-navy-light space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl ${isDec31_2027 ? 'bg-green-500/10 text-green-500' : 'bg-amber-500/10 text-amber-500'}`}>
                    {isDec31_2027 ? <Unlock size={20} /> : <Lock size={20} />}
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-navy dark:text-white">To the Girl Who Will Read This on December 31, 2027</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {isDec31_2027 ? 'Unlocked today! Read your end-of-year reflection.' : 'Sealed until December 31, 2027.'}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    if (isDec31_2027) {
                      setShowSealedLetter(!showSealedLetter);
                    } else {
                      alert('This letter is securely sealed until December 31, 2027. A message waiting at the end of the year.');
                    }
                  }}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    isDec31_2027
                      ? 'bg-green-600 text-white shadow-md hover:bg-green-700'
                      : 'bg-gray-200 dark:bg-navy-light text-gray-600 dark:text-gray-300 hover:bg-gray-300'
                  }`}
                >
                  {isDec31_2027 ? (showSealedLetter ? 'Hide Letter' : 'Open Sealed Letter') : '🔒 Sealed'}
                </button>
              </div>

              {showSealedLetter && isDec31_2027 && (
                <div className="bg-white dark:bg-navy p-6 rounded-2xl border border-green-500/30 font-serif text-sm leading-relaxed space-y-3 animate-fade-in">
                  <p className="font-bold text-green-600">Alhamdulillah for the completion of 2027!</p>
                  <p>
                    Look back at how far you have traveled. The challenges you overcame, the knowledge you acquired, the habits you cemented, and the deep sanctuary you built. You did it.
                  </p>
                </div>
              )}
            </div>

            <button
              onClick={onClose}
              className="w-full py-3.5 bg-gradient-to-r from-royal to-pink text-white rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all"
            >
              Enter Sanctuary & Begin 2027
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
