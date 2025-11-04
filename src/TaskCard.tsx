// TaskCard.tsx
import React from 'react';
import { Circle, CheckCircle2, Clock, Calendar, MoreVertical } from 'lucide-react';

interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: string;
  estimatedMinutes: number;
  dueDate: string | Date;
  project?: string;
}

interface TaskCardProps {
  task: Task;
  toggleTask: (id: string) => void;
  priorityLabels: Record<string, string>;
  priorityColors: Record<string, string>;
}

const TaskCard: React.FC<TaskCardProps> = ({
  task,
  toggleTask,
  priorityLabels,
  priorityColors
}) => {
  const isCompleted = task.completed;

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200 hover:shadow-md transition-shadow group">
      <div className="flex items-start gap-4">
        <button
          onClick={() => toggleTask(task.id)}
          className="mt-0.5 text-gray-300 hover:text-indigo-600 transition-colors"
        >
          {isCompleted ? (
            <CheckCircle2 className="w-5 h-5 text-green-600" />
          ) : (
            <Circle className="w-5 h-5" />
          )}
        </button>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4 mb-2">
            <h3 className={`font-medium text-gray-900 ${isCompleted ? 'line-through' : ''}`}>
              {task.title}
            </h3>
            <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-gray-100 rounded">
              <MoreVertical className="w-4 h-4 text-gray-400" />
            </button>
          </div>
          {!isCompleted && (
            <div className="flex items-center gap-3 text-xs text-gray-500">
              <span className={`px-2 py-1 rounded-md font-medium ${priorityColors[task.priority]}`}>
                {priorityLabels[task.priority]}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {task.estimatedMinutes}m
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {new Date(task.dueDate).toLocaleDateString()}
              </span>
              {task.project && (
                <span className="px-2 py-1 bg-gray-100 rounded-md">{task.project}</span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskCard;