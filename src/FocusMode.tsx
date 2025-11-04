// FocusMode.tsx
import React from 'react';


interface Task {
  id: string;
  title: string;
  priority: string;
  estimatedMinutes: number;
}

interface FocusModeProps {
  selectedTask: Task;
  toggleTask: (id: string) => void;
  setFocusMode: (mode: boolean) => void;
  priorityColors: Record<string, string>;
  priorityLabels: Record<string, string>;
}

const FocusMode: React.FC<FocusModeProps> = ({
  selectedTask,
  toggleTask,
  setFocusMode,
  priorityColors,
  priorityLabels
}) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-50 flex items-center justify-center p-8">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-12 text-center">
        <div className="mb-8">
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${priorityColors[selectedTask.priority]}`}>
            {priorityLabels[selectedTask.priority]}
          </span>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{selectedTask.title}</h1>
        <p className="text-gray-500 mb-8">Estimated time: {selectedTask.estimatedMinutes} minutes</p>
        <div className="flex gap-4 justify-center">
          <button
            onClick={() => {
              toggleTask(selectedTask.id);
              setFocusMode(false);
            }}
            className="px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium"
          >
            Complete Task
          </button>
          <button
            onClick={() => setFocusMode(false)}
            className="px-8 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-medium"
          >
            Exit Focus Mode
          </button>
        </div>
      </div>
    </div>
  );
};

export default FocusMode;