// App.tsx
import  { useState, useEffect, useMemo } from 'react';
import AppLayout from './AppLayout';
import TaskInput from './TaskInput';
import TaskFilters from './TaskFilters';
import TaskList from './TaskList';
import GoalList from './GoalList';
import TaskDetailModal from './TaskDetailModal';
import FocusMode from './FocusMode';

export interface Task {
  id: string;
  title: string;
  priority: 'P1' | 'P2' | 'P3' | 'P4';
  dueDate: string;
  completed: boolean;
  estimatedMinutes: number;
  project?: string;
  tags?: string[];
}

export interface Goal {
  id: string;
  title: string;
  progress: number;
  targetDate: string;
  milestones?: number;
}

const ProTaskApp = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [view, setView] = useState<'today' | 'upcoming' | 'goals'>('today');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [focusMode, setFocusMode] = useState(false);
  const [filterPriority, setFilterPriority] = useState<'all' | 'P1' | 'P2' | 'P3' | 'P4'>('all');
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [showTaskDetail, setShowTaskDetail] = useState(false);

  const priorityColors = {
    P1: 'bg-red-100 text-red-700 border-red-200',
    P2: 'bg-orange-100 text-orange-700 border-orange-200',
    P3: 'bg-blue-100 text-blue-700 border-blue-200',
    P4: 'bg-gray-100 text-gray-600 border-gray-200'
  };

  const priorityLabels = {
    P1: 'Critical',
    P2: 'Important',
    P3: 'Normal',
    P4: 'Low'
  };

  // ✅ localStorage: Load on mount
  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks');
    const savedGoals = localStorage.getItem('goals');

    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks));
      } catch (e) {
        console.error('Failed to parse tasks from localStorage', e);
        setTasks([]);
      }
    } else {
      setTasks([
        { id: '1', title: 'Review Q4 marketing strategy', priority: 'P1', dueDate: new Date().toISOString(), completed: false, estimatedMinutes: 45, project: 'Marketing', tags: [] },
        { id: '2', title: 'Update documentation for API v2', priority: 'P2', dueDate: new Date(Date.now() + 86400000).toISOString(), completed: false, estimatedMinutes: 120, project: 'Engineering', tags: [] },
        { id: '3', title: 'Quick team standup prep', priority: 'P3', dueDate: new Date().toISOString(), completed: false, estimatedMinutes: 5, project: 'Management', tags: [] }
      ]);
    }

    if (savedGoals) {
      try {
        setGoals(JSON.parse(savedGoals));
      } catch (e) {
        console.error('Failed to parse goals from localStorage', e);
        setGoals([]);
      }
    } else {
      setGoals([{ id: 'g1', title: 'Launch new product line', progress: 65, targetDate: new Date(Date.now() + 30 * 86400000).toISOString(), milestones: 3 }]);
    }
  }, []);



// Save only when tasks/goals change — but NOT on initial mount with []
useEffect(() => {
  if (tasks.length > 0 || goals.length > 0) {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    localStorage.setItem('goals', JSON.stringify(goals));
  }
}, [tasks, goals]);

  // ✅ Enhanced addTask (called by TaskInput)
  const addTask = (title: string, priority: 'P1' | 'P2' | 'P3' | 'P4', project: string) => {
    const newTask: Task = {
      id: Date.now().toString(),
      title,
      priority,
      dueDate: new Date().toISOString(),
      completed: false,
      estimatedMinutes: 30,
      project,
      tags: []
    };
    setTasks(prev => [...prev, newTask]);
  };

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const getRandomTask = (): Task | null => {
    const incompleteTasks = tasks.filter(t => !t.completed);
    if (incompleteTasks.length === 0) return null;
    const highPriority = incompleteTasks.filter(t => t.priority === 'P1' || t.priority === 'P2');
    const taskPool = highPriority.length > 0 ? highPriority : incompleteTasks;
    return taskPool[Math.floor(Math.random() * taskPool.length)];
  };

  const handleRandomTask = () => {
    const randomTask = getRandomTask();
    if (randomTask) {
      setSelectedTask(randomTask);
      setShowTaskDetail(true);
    }
  };

  const taskGroups = useMemo(() => {
    let filtered = tasks;
    if (view === 'today') {
      const today = new Date().toDateString();
      filtered = tasks.filter(t => new Date(t.dueDate).toDateString() === today);
    } else if (view === 'upcoming') {
      const today = new Date();
      filtered = tasks.filter(t => new Date(t.dueDate) > today);
    }
    if (filterPriority !== 'all') {
      filtered = filtered.filter(t => t.priority === filterPriority);
    }
    return {
      todo: filtered.filter(t => !t.completed),
      completed: filtered.filter(t => t.completed)
    };
  }, [tasks, view, filterPriority]);

  if (focusMode && selectedTask) {
    return (
      <FocusMode
        selectedTask={selectedTask}
        toggleTask={toggleTask}
        setFocusMode={setFocusMode}
        priorityColors={priorityColors}
        priorityLabels={priorityLabels}
      />
    );
  }

  return (
    <AppLayout
      sidebarOpen={sidebarOpen}
      setSidebarOpen={setSidebarOpen}
      view={view}
      setView={setView} // ✅ Now matches type
      tasks={tasks}
      handleRandomTask={handleRandomTask}
    >
      <TaskInput onAddTask={addTask} /> {/* ✅ Only one prop */}
      {view !== 'goals' && (
        <TaskFilters
          filterPriority={filterPriority}
          setFilterPriority={setFilterPriority} // ✅ Now matches type
          priorityLabels={priorityLabels}
          priorityColors={priorityColors}
        />
      )}
      <div className="flex-1 overflow-auto p-8">
        {view === 'goals' ? (
          <GoalList goals={goals} />
        ) : (
          <TaskList
            taskGroups={taskGroups}
            toggleTask={toggleTask}
            priorityLabels={priorityLabels}
            priorityColors={priorityColors}
          />
        )}
      </div>

      {showTaskDetail && selectedTask && (
        <TaskDetailModal
          selectedTask={selectedTask}
          setShowTaskDetail={setShowTaskDetail}
          toggleTask={toggleTask}
          setFocusMode={setFocusMode}
          priorityColors={priorityColors}
          priorityLabels={priorityLabels}
        />
      )}
    </AppLayout>
  );
};

export default ProTaskApp;