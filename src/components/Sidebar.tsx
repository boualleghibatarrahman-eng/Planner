import {
  LayoutDashboard,
  CheckSquare,
  BookOpen,
  Bookmark,
  GraduationCap,
  Moon as Crescent,
  Heart,
  Timer,
  BookMarked,
  Target,
  FileText,
  Sparkles,
  Calendar,
  Camera,
  Coins,
  Lightbulb,
  History,
  GitBranch,
  Award,
  Network,
  FlaskConical,
  Briefcase,
  Smartphone,
  PenTool,
  X
} from 'lucide-react';
import { AppData, ModuleType } from '../types';

interface SidebarProps {
  activeModule: ModuleType;
  setActiveModule: (module: ModuleType) => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  appData: AppData;
}

export default function Sidebar({ activeModule, setActiveModule, isOpen, setIsOpen, appData }: SidebarProps) {
  const isAr = appData.language === 'ar';

  const modules = [
    { id: 'dashboard' as ModuleType, label: isAr ? 'لوحة القيادة' : 'Dashboard', icon: LayoutDashboard },
    { id: 'today' as ModuleType, label: isAr ? 'حياة اليوم' : "Today's Life", icon: Calendar },
    { id: 'yearbook' as ModuleType, label: isAr ? 'كتاب السنة' : 'Hibarra Yearbook', icon: Award },
    { id: 'timeline' as ModuleType, label: isAr ? 'جدول الحياة' : 'Life Timeline', icon: History },
    { id: 'skills' as ModuleType, label: isAr ? 'شجرة المهارات' : 'Skill Tree', icon: GitBranch },
    { id: 'knowledge' as ModuleType, label: isAr ? 'روابط المعرفة' : 'Knowledge Connections', icon: Network },
    { id: 'experiments' as ModuleType, label: isAr ? 'مختبر التجارب' : 'Experiment Lab', icon: FlaskConical },
    { id: 'portfolio' as ModuleType, label: isAr ? 'معرض أعمالي' : 'My Portfolio', icon: Briefcase },
    { id: 'wellness' as ModuleType, label: isAr ? 'العافية الرقمية' : 'Digital Wellness', icon: Smartphone },
    { id: 'discovery' as ModuleType, label: isAr ? 'الاكتشاف اليومي' : 'Daily Discovery', icon: Lightbulb },
    { id: 'quiet-good' as ModuleType, label: isAr ? 'العمل الصامت' : 'The Quiet Good', icon: Heart },
    { id: 'daily-frame' as ModuleType, label: isAr ? 'الإطار اليومي' : 'Daily Frame', icon: Camera },
    { id: 'hibarra-journal' as ModuleType, label: isAr ? 'مجلة هبارة' : 'Hibarra Journal', icon: BookOpen },
    { id: 'little-treasures' as ModuleType, label: isAr ? 'الكنوز الصغيرة' : 'Little Treasures', icon: Coins },
    { id: 'reading-room' as ModuleType, label: isAr ? 'غرفة القراءة' : 'Reading Room', icon: BookMarked },
    { id: 'idea-vault' as ModuleType, label: isAr ? 'خزنة الأفكار' : 'Idea Vault', icon: Lightbulb },
    { id: 'memory-lane' as ModuleType, label: isAr ? 'ممر الذكريات' : 'Memory Lane', icon: History },
    { id: 'habits' as ModuleType, label: isAr ? 'متعقب العادات' : 'Habit Tracker', icon: CheckSquare },
    { id: 'academic' as ModuleType, label: isAr ? 'خزنة الدراسات' : 'Academic Vault', icon: GraduationCap },
    { id: 'learning' as ModuleType, label: isAr ? 'مكتبة التعلم' : 'Learning Library', icon: BookOpen },
    { id: 'resources' as ModuleType, label: isAr ? 'الموارد' : 'Resources', icon: Bookmark },
    { id: 'deen' as ModuleType, label: isAr ? 'الدين والتدبر' : 'Deen & Reflection', icon: Crescent },
    { id: 'writing' as ModuleType, label: isAr ? 'ركن الكتابة' : 'Writing Corner', icon: Sparkles },
    { id: 'writing-atelier' as ModuleType, label: isAr ? 'ورشة الكتابة' : 'Writing Atelier', icon: PenTool },
    { id: 'ielts-academy' as ModuleType, label: isAr ? 'أكاديمية إيلتس' : 'IELTS Academy', icon: GraduationCap },
    { id: 'goals' as ModuleType, label: isAr ? 'سجل الأهداف' : 'Goal Journal', icon: Target },
    { id: 'growth' as ModuleType, label: isAr ? 'النمو الشخصي' : 'Personal Growth', icon: Heart },
    { id: 'focus' as ModuleType, label: isAr ? 'غرفة التركيز' : 'Focus Room', icon: Timer },
    { id: 'journal' as ModuleType, label: isAr ? 'المجلة الرقمية' : 'Digital Journal', icon: BookMarked },
    { id: 'review' as ModuleType, label: isAr ? 'المراجعة الأسبوعية' : 'Weekly Review', icon: FileText },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-navy/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-50
          w-72 bg-white dark:bg-navy border-r border-gray-100 dark:border-navy-light
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          flex flex-col shadow-sm
        `}
      >
        {/* Header */}
        <div className="p-6 border-b border-gray-100 dark:border-navy-light flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-royal to-pink bg-clip-text text-transparent">
              HIBARRA SPACE
            </h1>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {isAr ? 'ابنِ الحياة التي تتخيلها.' : 'Build the life you envision.'}
            </p>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="lg:hidden p-2 hover:bg-baby/20 dark:hover:bg-navy-light rounded-xl"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-1.5">
          {modules.map((module) => {
            const Icon = module.icon;
            const isActive = activeModule === module.id;

            return (
              <button
                key={module.id}
                onClick={() => {
                  setActiveModule(module.id);
                  if (window.innerWidth < 1024) setIsOpen(false);
                }}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-2xl
                  transition-all duration-200 text-sm font-medium
                  ${isActive
                    ? 'bg-gradient-to-r from-royal to-pink text-white shadow-md shadow-royal/20'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-baby/20 dark:hover:bg-navy-light'
                  }
                `}
              >
                <Icon size={18} />
                <span>{module.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-gray-100 dark:border-navy-light">
          <div className="text-xs text-gray-400 dark:text-gray-500 text-center font-medium">
            {isAr ? 'الملاذ الرقمي الشخصي 2027' : 'Personal Digital Sanctuary 2027'}
          </div>
        </div>
      </aside>
    </>
  );
}
