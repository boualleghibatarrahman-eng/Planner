import { useState, useEffect, useCallback, useRef } from 'react';
import { AppData, FocusSession } from '../types';
import { Timer, Play, Pause, RotateCcw, Volume2, VolumeX, CloudRain, Waves, Coffee } from 'lucide-react';

interface FocusRoomProps {
  appData: AppData;
  setAppData: (data: AppData) => void;
}

const STORAGE_SESSION_KEY = 'hibarra_focus_session_state';

type AmbientSoundType = 'none' | 'rain' | 'waves' | 'cafe';

export default function FocusRoom({ appData, setAppData }: FocusRoomProps) {
  const [mode, setMode] = useState<'pomodoro' | 'short-break' | 'long-break'>('pomodoro');
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [taskTitle, setTaskTitle] = useState('Deep Work Session');
  const [endTime, setEndTime] = useState<number | null>(null);

  // Ambient sound state
  const [ambientSound, setAmbientSound] = useState<AmbientSoundType>('none');
  const [volume, setVolume] = useState(0.3);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const ambientNodeRef = useRef<{ source: AudioNode; gain: GainNode } | null>(null);

  // Request notification permission once on mount
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  // Handle Web Audio API ambient sounds
  useEffect(() => {
    if (ambientSound === 'none') {
      if (ambientNodeRef.current) {
        try {
          (ambientNodeRef.current.source as any).stop?.();
          ambientNodeRef.current.source.disconnect();
          ambientNodeRef.current.gain.disconnect();
        } catch (e) {}
        ambientNodeRef.current = null;
      }
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
      return;
    }

    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      const bufferSize = 2 * ctx.sampleRate;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      const filter = ctx.createBiquadFilter();
      if (ambientSound === 'rain') {
        filter.type = 'bandpass';
        filter.frequency.value = 1000;
        filter.Q.value = 1.2;
      } else if (ambientSound === 'waves') {
        filter.type = 'lowpass';
        filter.frequency.value = 400;
        filter.Q.value = 3.0;
      } else {
        // cafe
        filter.type = 'lowpass';
        filter.frequency.value = 600;
        filter.Q.value = 0.8;
      }

      const gainNode = ctx.createGain();
      gainNode.gain.setValueAtTime(volume, ctx.currentTime);

      whiteNoise.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(ctx.destination);

      whiteNoise.start();
      ambientNodeRef.current = { source: whiteNoise, gain: gainNode };

      return () => {
        try {
          whiteNoise.stop();
          whiteNoise.disconnect();
          filter.disconnect();
          gainNode.disconnect();
          if (ctx.state !== 'closed') ctx.close();
        } catch (e) {}
      };
    } catch (e) {
      console.error('Ambient audio error', e);
    }
  }, [ambientSound]);

  // Update volume dynamically
  useEffect(() => {
    if (ambientNodeRef.current && audioCtxRef.current) {
      ambientNodeRef.current.gain.gain.setValueAtTime(volume, audioCtxRef.current.currentTime);
    }
  }, [volume]);

  const playSoftChime = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, audioCtx.currentTime); // D5 note
      gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 1.5);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 1.5);
    } catch (e) {
      console.error('Audio playback failed', e);
    }
  };

  const handleSessionComplete = useCallback(() => {
    setIsActive(false);
    setEndTime(null);
    localStorage.removeItem(STORAGE_SESSION_KEY);
    playSoftChime();

    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('Focus Session Completed! 🎯', {
        body: `Great job completing your ${mode} session: "${taskTitle}"`,
        icon: '/favicon.svg'
      });
    }

    const duration = mode === 'pomodoro' ? 25 : mode === 'short-break' ? 5 : 15;
    const session: FocusSession = {
      id: 'fs' + Date.now(),
      durationMinutes: duration,
      taskTitle,
      date: new Date().toISOString().split('T')[0],
      type: mode
    };

    setAppData({
      ...appData,
      focusSessions: [session, ...appData.focusSessions]
    });
  }, [mode, taskTitle, appData, setAppData]);

  // Restore active session from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_SESSION_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.isActive && parsed.endTime) {
          const remainingMs = parsed.endTime - Date.now();
          if (remainingMs > 0) {
            setMode(parsed.mode);
            setTaskTitle(parsed.taskTitle);
            setEndTime(parsed.endTime);
            setIsActive(true);
            const totalSecs = Math.ceil(remainingMs / 1000);
            setMinutes(Math.floor(totalSecs / 60));
            setSeconds(totalSecs % 60);
          } else {
            localStorage.removeItem(STORAGE_SESSION_KEY);
          }
        }
      } catch (e) {
        console.error('Failed to restore focus session', e);
      }
    }
  }, []);

  // Active timer tick and tab visibility handler
  useEffect(() => {
    if (!isActive || !endTime) return;

    const checkTime = () => {
      const remainingMs = endTime - Date.now();
      if (remainingMs <= 0) {
        handleSessionComplete();
      } else {
        const totalSecs = Math.ceil(remainingMs / 1000);
        setMinutes(Math.floor(totalSecs / 60));
        setSeconds(totalSecs % 60);
      }
    };

    const timer = setInterval(checkTime, 500);

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && isActive && endTime) {
        checkTime();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [isActive, endTime, handleSessionComplete]);

  const setTimerMode = (m: 'pomodoro' | 'short-break' | 'long-break') => {
    setMode(m);
    setIsActive(false);
    setEndTime(null);
    localStorage.removeItem(STORAGE_SESSION_KEY);
    const mins = m === 'pomodoro' ? 25 : m === 'short-break' ? 5 : 15;
    setMinutes(mins);
    setSeconds(0);
  };

  const toggleTimer = () => {
    if (!isActive) {
      const totalSecs = minutes * 60 + seconds;
      const targetEndTime = Date.now() + totalSecs * 1000;
      setEndTime(targetEndTime);
      setIsActive(true);
      localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify({
        isActive: true,
        endTime: targetEndTime,
        mode,
        taskTitle
      }));
    } else {
      setIsActive(false);
      setEndTime(null);
      localStorage.removeItem(STORAGE_SESSION_KEY);
    }
  };

  const resetTimer = () => {
    setIsActive(false);
    setEndTime(null);
    localStorage.removeItem(STORAGE_SESSION_KEY);
    const mins = mode === 'pomodoro' ? 25 : mode === 'short-break' ? 5 : 15;
    setMinutes(mins);
    setSeconds(0);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-navy dark:text-white">Focus Room</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">Pomodoro timer with session tracking, background persistence, and ambient soundscapes</p>
      </div>

      <div className="bg-white dark:bg-navy glass-card rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-navy-light text-center space-y-8">
        <div className="flex justify-center gap-4">
          <button
            onClick={() => setTimerMode('pomodoro')}
            className={`px-4 py-2 rounded-xl text-sm font-medium ${mode === 'pomodoro' ? 'bg-royal text-white' : 'bg-gray-100 dark:bg-navy-light text-gray-700 dark:text-gray-300'}`}
          >
            Pomodoro (25m)
          </button>
          <button
            onClick={() => setTimerMode('short-break')}
            className={`px-4 py-2 rounded-xl text-sm font-medium ${mode === 'short-break' ? 'bg-royal text-white' : 'bg-gray-100 dark:bg-navy-light text-gray-700 dark:text-gray-300'}`}
          >
            Short Break (5m)
          </button>
          <button
            onClick={() => setTimerMode('long-break')}
            className={`px-4 py-2 rounded-xl text-sm font-medium ${mode === 'long-break' ? 'bg-royal text-white' : 'bg-gray-100 dark:bg-navy-light text-gray-700 dark:text-gray-300'}`}
          >
            Long Break (15m)
          </button>
        </div>

        <div className="my-8">
          <p className="text-8xl font-black text-navy dark:text-white tracking-wider">
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </p>
        </div>

        {/* Ambient Soundscape Controls */}
        <div className="p-4 bg-softwhite dark:bg-navy-dark rounded-2xl max-w-lg mx-auto space-y-3 border border-gray-100 dark:border-navy-light">
          <div className="flex items-center justify-between text-xs font-semibold text-gray-600 dark:text-gray-300">
            <span>🎧 Ambient Soundscapes</span>
            <div className="flex items-center gap-2">
              <Volume2 size={14} />
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={e => setVolume(parseFloat(e.target.value))}
                className="w-20 accent-royal cursor-pointer"
              />
            </div>
          </div>
          <div className="flex justify-center gap-2">
            {[
              { id: 'none', label: 'Off', icon: VolumeX },
              { id: 'rain', label: 'Rain', icon: CloudRain },
              { id: 'waves', label: 'Waves', icon: Waves },
              { id: 'cafe', label: 'Cafe', icon: Coffee }
            ].map(snd => {
              const Icon = snd.icon;
              return (
                <button
                  key={snd.id}
                  onClick={() => setAmbientSound(snd.id as any)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    ambientSound === snd.id
                      ? 'bg-royal text-white shadow-md'
                      : 'bg-white dark:bg-navy text-gray-600 dark:text-gray-300 hover:bg-gray-100'
                  }`}
                >
                  <Icon size={14} />
                  {snd.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="max-w-md mx-auto">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Current Focus Task</label>
          <input
            type="text"
            value={taskTitle}
            onChange={e => setTaskTitle(e.target.value)}
            className="w-full px-4 py-2 rounded-xl border border-gray-300 dark:border-navy-light bg-white dark:bg-navy-dark text-navy dark:text-white text-center"
          />
        </div>

        <div className="flex justify-center gap-4">
          <button
            onClick={toggleTimer}
            className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-royal to-royal-light text-white rounded-2xl text-lg font-bold shadow-lg hover:shadow-royal/30 transition-all"
          >
            {isActive ? <Pause size={24} /> : <Play size={24} />}
            {isActive ? 'Pause' : 'Start Focus'}
          </button>
          <button
            onClick={resetTimer}
            className="p-4 bg-gray-100 dark:bg-navy-light text-gray-700 dark:text-gray-300 rounded-2xl hover:bg-gray-200 transition-colors"
          >
            <RotateCcw size={24} />
          </button>
        </div>
      </div>
    </div>
  );
}
