// TaskDetailModal.tsx
import React from 'react';
import { X, Zap, Clock, Calendar } from 'lucide-react';

interface Task {
  id: string;
  title: string;
  priority: string;
  estimatedMinutes: number;
  dueDate: string | Date;
}

interface TaskDetailModalProps {
  selectedTask: Task;
  setShowTaskDetail: (show: boolean) => void;
  toggleTask: (id: string) => void;
  setFocusMode: (mode: boolean) => void;
  priorityColors: Record<string, string>;
  priorityLabels: Record<string, string>;
}

const TaskDetailModal: React.FC<TaskDetailModalProps> = ({
  selectedTask,
  setShowTaskDetail,
  toggleTask,
  setFocusMode,
  priorityColors,
  priorityLabels
}) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-8 z-50">
      <div className="bg-white rounded-2xl p-8 max-w-2xl w-full shadow-2xl">
        <div className="flex items-start justify-between mb-6">
          <div>
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-3 ${priorityColors[selectedTask.priority]}`}>
              {priorityLabels[selectedTask.priority]}
            </span>
            <h2 className="text-2xl font-bold text-gray-900">{selectedTask.title}</h2>
          </div>
          <button onClick={() => setShowTaskDetail(false)} className="p-2 hover:bg-gray-100 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="space-y-4 mb-8">
          <div className="flex items-center gap-3 text-gray-600">
            <Clock className="w-4 h-4" />
            <span>Estimated time: {selectedTask.estimatedMinutes} minutes</span>
          </div>
          <div className="flex items-center gap-3 text-gray-600">
            <Calendar className="w-4 h-4" />
            <span>Due: {new Date(selectedTask.dueDate).toLocaleDateString()}</span>
          </div>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => {
              setFocusMode(true);
              setShowTaskDetail(false);
            }}
            className="flex-1 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium flex items-center justify-center gap-2"
          >
            <Zap className="w-4 h-4" />
            Start Focus Mode
          </button>
          <button
            onClick={() => {
              toggleTask(selectedTask.id);
              setShowTaskDetail(false);
            }}
            className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium"
          >
            Mark Complete
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskDetailModal;