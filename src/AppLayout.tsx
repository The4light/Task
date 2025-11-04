// AppLayout.tsx
import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

interface Task {
  id: string;
  title: string;
  completed: boolean;
  dueDate: string;
  priority: 'P1' | 'P2' | 'P3' | 'P4';
  estimatedMinutes: number;
  project?: string;
  tags?: string[];
}

interface AppLayoutProps {
  children: React.ReactNode;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  view: 'today' | 'upcoming' | 'goals';
  setView: React.Dispatch<React.SetStateAction<'today' | 'upcoming' | 'goals'>>;
  tasks: Task[];
  handleRandomTask: () => void;
}

const AppLayout: React.FC<AppLayoutProps> = ({
  children,
  sidebarOpen,
  setSidebarOpen,
  view,
  setView,
  tasks,
  handleRandomTask
}) => {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <Sidebar
        view={view}
        setView={setView}
        handleRandomTask={handleRandomTask}
        tasks={tasks}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen} // ✅ Now passed
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col w-full">
        <Header view={view} sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        <main className="flex-1 overflow-auto">{children}</main>
      </div>

      {/* ✅ Transparent Overlay: subtle white with opacity */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-white/70 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default AppLayout;