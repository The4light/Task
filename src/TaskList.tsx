// TaskList.tsx
import React from 'react';
import TaskCard from './TaskCard';
import { Target } from 'lucide-react';

interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: string;
  estimatedMinutes: number;
  dueDate: string;
  // Add other fields as needed
}

interface TaskListProps {
  taskGroups: { todo: Task[]; completed: Task[] };
  toggleTask: (id: string) => void;
  priorityLabels: Record<string, string>;
  priorityColors: Record<string, string>;
}

const TaskList: React.FC<TaskListProps> = ({
  taskGroups,
  toggleTask,
  priorityLabels,
  priorityColors
}) => {
  const { todo, completed } = taskGroups;

  if (todo.length === 0 && completed.length === 0) {
    return (
      <div className="text-center py-16">
        <Target className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No tasks yet</h3>
        <p className="text-gray-500">Add your first task to get started</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {todo.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
            To Do ({todo.length})
          </h2>
          <div className="space-y-2">
            {todo.map(task => (
              <TaskCard
                key={task.id}
                task={task}
                toggleTask={toggleTask}
                priorityLabels={priorityLabels}
                priorityColors={priorityColors}
              />
            ))}
          </div>
        </div>
      )}

      {completed.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
            Completed ({completed.length})
          </h2>
          <div className="space-y-2">
            {completed.map(task => (
              <TaskCard
                key={task.id}
                task={task}
                toggleTask={toggleTask}
                priorityLabels={priorityLabels}
                priorityColors={priorityColors}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskList;