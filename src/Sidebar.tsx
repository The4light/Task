// Sidebar.tsx
import React from 'react';
import { Calendar, ChevronRight, Target, Sparkles, CheckCircle2 } from 'lucide-react';

interface Task {
  id: string;
  title: string;
  completed: boolean;
  dueDate: string;
}

interface SidebarProps {
  view: 'today' | 'upcoming' | 'goals';
  setView: React.Dispatch<React.SetStateAction<'today' | 'upcoming' | 'goals'>>;
  handleRandomTask: () => void;
  tasks: Task[];
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void; // ✅ Added
}

const Sidebar: React.FC<SidebarProps> = ({
  view,
  setView,
  handleRandomTask,
  tasks,
  sidebarOpen,
  setSidebarOpen // ✅ Destructure
}) => {
  const todayTasksCount = tasks.filter(
    t => !t.completed && new Date(t.dueDate).toDateString() === new Date().toDateString()
  ).length;

  const closeOnMobile = () => {
    if (window.innerWidth < 768) {
      setSidebarOpen(false);
    }
  };

  return (
    <div
      className={`fixed md:static z-50 h-full bg-white border-r border-gray-200 transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0 md:w-64 md:z-0 overflow-hidden`}
    >
      <div className="p-6 h-full">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-blue-600 rounded-lg flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl text-gray-900">ProTask</span>
        </div>

        <nav className="space-y-1">
          <button
            onClick={() => {
              setView('today');
              closeOnMobile();
            }}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              view === 'today' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Calendar className="w-4 h-4" />
            Today
            <span className="ml-auto text-xs bg-gray-100 px-2 py-0.5 rounded-full">
              {todayTasksCount}
            </span>
          </button>

          <button
            onClick={() => {
              setView('upcoming');
              closeOnMobile();
            }}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              view === 'upcoming' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <ChevronRight className="w-4 h-4" />
            Upcoming
          </button>

          <button
            onClick={() => {
              setView('goals');
              closeOnMobile();
            }}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              view === 'goals' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Target className="w-4 h-4" />
            Goals
          </button>
        </nav>

        <div className="mt-8 pt-8 border-t border-gray-200">
          <button
            onClick={handleRandomTask}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:from-purple-700 hover:to-indigo-700 transition-all"
          >
            <Sparkles className="w-4 h-4" />
            Task Roulette
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;