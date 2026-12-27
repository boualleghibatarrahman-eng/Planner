import { useState, useEffect } from 'react';
import { ModuleType } from './types';
import { loadAppData, loadAppDataAsync, saveAppData } from './utils/storage';
import { parseTwemoji } from './utils/emojiParser';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Starfield from './components/Starfield';
import Dashboard from './components/Dashboard';
import TodayLife from './components/TodayLife';
import HabitTracker from './components/HabitTracker';
import LearningLibrary from './components/LearningLibrary';
import ResourceManager from './components/ResourceManager';
import AcademicVault from './components/AcademicVault';
import DeenSection from './components/DeenSection';
import WritingCorner from './components/WritingCorner';
import WritingAtelier from './components/WritingAtelier';
import IeltsAcademy from './components/IeltsAcademy';
import PersonalGrowth from './components/PersonalGrowth';
import FocusRoom from './components/FocusRoom';
import Journal from './components/Journal';
import GoalJournal from './components/GoalJournal';
import WeeklyReview from './components/WeeklyReview';
import DailyFrame from './components/DailyFrame';
import HibarraJournal from './components/HibarraJournal';
import LittleTreasures from './components/LittleTreasures';
import ReadingRoom from './components/ReadingRoom';
import IdeaVault from './components/IdeaVault';
import MemoryLane from './components/MemoryLane';
import HibarraYearbook from './components/HibarraYearbook';
import LifeTimeline from './components/LifeTimeline';
import SkillTree from './components/SkillTree';
import KnowledgeConnections from './components/KnowledgeConnections';
import ExperimentLab from './components/ExperimentLab';
import MyPortfolio from './components/MyPortfolio';
import DigitalWellness from './components/DigitalWellness';
import DailyDiscovery from './components/DailyDiscovery';
import TheQuietGood from './components/TheQuietGood';
import NewYearExperience from './components/NewYearExperience';
import { Plus } from 'lucide-react';

const validModules: ModuleType[] = [
  'dashboard', 'today', 'habits', 'learning', 'resources', 'academic',
  'deen', 'writing', 'writing-atelier', 'ielts-academy', 'growth', 'focus', 'journal', 'goals', 'review', 'daily-frame', 'hibarra-journal', 'little-treasures', 'reading-room', 'idea-vault', 'memory-lane',
  'yearbook', 'timeline', 'skills', 'knowledge', 'experiments', 'portfolio', 'wellness', 'discovery', 'quiet-good'
];

function App() {
  const [appData, setAppData] = useState(() => loadAppData());
  const [activeModule, setActiveModuleState] = useState<ModuleType>(() => {
    const hash = window.location.hash.replace('#', '') as ModuleType;
    return validModules.includes(hash) ? hash : 'dashboard';
  });

  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('hibarra_space_theme');
    if (savedTheme) {
      return savedTheme === 'dark';
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [sidebarOpen, setSidebarOpen] = useState(() => window.innerWidth >= 1024);
  const [showNewYearModal, setShowNewYearModal] = useState(false);

  useEffect(() => {
    loadAppDataAsync().then(data => {
      if (data) {
        setAppData(data);
      }
    }).catch(e => console.warn('Async load failed:', e));
  }, []);

  useEffect(() => {
    parseTwemoji();
  }, [activeModule, appData]);

  useEffect(() => {
    const now = new Date();
    const isJan1 = (now.getFullYear() === 2027 && now.getMonth() === 0 && now.getDate() === 1) || localStorage.getItem('hibarra_force_new_year') === 'true';
    const seen = localStorage.getItem('hibarra_seen_new_year_2027');
    if (isJan1 && !seen) {
      setShowNewYearModal(true);
    }
  }, []);

  const handleCloseNewYear = () => {
    localStorage.setItem('hibarra_seen_new_year_2027', 'true');
    setShowNewYearModal(false);
  };

  const setActiveModule = (module: ModuleType) => {
    setActiveModuleState(module);
    window.location.hash = module;
  };

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as ModuleType;
      if (validModules.includes(hash)) {
        setActiveModuleState(hash);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    saveAppData(appData);
  }, [appData]);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      root.classList.remove('light');
      localStorage.setItem('hibarra_space_theme', 'dark');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
      localStorage.setItem('hibarra_space_theme', 'light');
    }
  }, [darkMode]);

  const renderModule = () => {
    switch (activeModule) {
      case 'dashboard':
        return <Dashboard appData={appData} setAppData={setAppData} setActiveModule={setActiveModule} />;
      case 'today':
        return <TodayLife appData={appData} setAppData={setAppData} />;
      case 'yearbook':
        return <HibarraYearbook appData={appData} setAppData={setAppData} />;
      case 'timeline':
        return <LifeTimeline appData={appData} setAppData={setAppData} />;
      case 'skills':
        return <SkillTree appData={appData} setAppData={setAppData} />;
      case 'knowledge':
        return <KnowledgeConnections appData={appData} setAppData={setAppData} />;
      case 'experiments':
        return <ExperimentLab appData={appData} setAppData={setAppData} />;
      case 'portfolio':
        return <MyPortfolio appData={appData} setAppData={setAppData} />;
      case 'wellness':
        return <DigitalWellness appData={appData} setAppData={setAppData} />;
      case 'discovery':
        return <DailyDiscovery appData={appData} setAppData={setAppData} />;
      case 'quiet-good':
        return <TheQuietGood appData={appData} setAppData={setAppData} />;
      case 'habits':
        return <HabitTracker appData={appData} setAppData={setAppData} />;
      case 'learning':
        return <LearningLibrary appData={appData} setAppData={setAppData} />;
      case 'resources':
        return <ResourceManager appData={appData} setAppData={setAppData} />;
      case 'academic':
        return <AcademicVault appData={appData} setAppData={setAppData} />;
      case 'deen':
        return <DeenSection appData={appData} setAppData={setAppData} />;
      case 'writing':
        return <WritingCorner appData={appData} setAppData={setAppData} />;
      case 'writing-atelier':
        return <WritingAtelier appData={appData} setAppData={setAppData} />;
      case 'ielts-academy':
        return <IeltsAcademy appData={appData} setAppData={setAppData} />;
      case 'growth':
        return <PersonalGrowth appData={appData} setAppData={setAppData} />;
      case 'focus':
        return <FocusRoom appData={appData} setAppData={setAppData} />;
      case 'journal':
        return <Journal appData={appData} setAppData={setAppData} />;
      case 'goals':
        return <GoalJournal appData={appData} setAppData={setAppData} />;
      case 'review':
        return <WeeklyReview appData={appData} setAppData={setAppData} />;
      case 'daily-frame':
        return <DailyFrame appData={appData} setAppData={setAppData} />;
      case 'hibarra-journal':
        return <HibarraJournal appData={appData} setAppData={setAppData} />;
      case 'little-treasures':
        return <LittleTreasures appData={appData} setAppData={setAppData} />;
      case 'reading-room':
        return <ReadingRoom appData={appData} setAppData={setAppData} />;
      case 'idea-vault':
        return <IdeaVault appData={appData} setAppData={setAppData} />;
      case 'memory-lane':
        return <MemoryLane appData={appData} setAppData={setAppData} />;
      default:
        return <Dashboard appData={appData} setAppData={setAppData} setActiveModule={setActiveModule} />;
    }
  };

  const handleQuickAdd = () => {
    if (activeModule === 'today' || activeModule === 'dashboard') {
      setActiveModule('today');
    } else if (activeModule === 'habits') {
      setActiveModule('habits');
    } else if (activeModule === 'learning') {
      setActiveModule('learning');
    } else if (activeModule === 'resources') {
      setActiveModule('resources');
    } else if (activeModule === 'deen') {
      setActiveModule('deen');
    } else if (activeModule === 'writing') {
      setActiveModule('writing');
    } else if (activeModule === 'goals') {
      setActiveModule('goals');
    } else if (activeModule === 'journal') {
      setActiveModule('journal');
    } else {
      setActiveModule('today');
    }
  };

  const isAr = appData.language === 'ar';

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="flex h-screen overflow-hidden bg-softwhite dark:bg-navy-dark text-navy dark:text-softwhite transition-colors duration-300 relative"
    >
      <Starfield />
      <NewYearExperience isOpen={showNewYearModal} onClose={handleCloseNewYear} />
      <Sidebar
        activeModule={activeModule}
        setActiveModule={setActiveModule}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
        appData={appData}
      />
      <div className="flex-1 flex flex-col overflow-hidden relative z-10">
        <Header
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          appData={appData}
          setAppData={setAppData}
        />
        <main className="flex-1 overflow-y-auto p-6 bg-transparent relative z-10">
          <div key={activeModule} className="page-transition">
            {renderModule()}
          </div>
        </main>

        {/* Floating Quick-Add Button */}
        <button
          onClick={handleQuickAdd}
          className="fixed bottom-6 right-6 z-50 p-4 bg-gradient-to-r from-royal to-royal-light text-white rounded-full shadow-2xl hover:scale-105 transition-transform flex items-center justify-center group"
          title="Quick Action / Navigate"
        >
          <Plus size={24} className="group-hover:rotate-90 transition-transform duration-300" />
        </button>
      </div>
    </div>
  );
}

export default App;
