// TaskInput.tsx
import React, { useState } from 'react';
import { Plus, Flag } from 'lucide-react';

interface TaskInputProps {
  onAddTask: (
    title: string,
    priority: 'P1' | 'P2' | 'P3' | 'P4',
    project: string
  ) => void;
}

const TaskInput: React.FC<TaskInputProps> = ({ onAddTask }) => {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<'P1' | 'P2' | 'P3' | 'P4'>('P3');
  const [project, setProject] = useState('Inbox');
  const [showAdvanced, setShowAdvanced] = useState(false);

  type Priority = 'P1' | 'P2' | 'P3' | 'P4';

  const handleSubmit = () => {
    if (!title.trim()) return;
    onAddTask(title, priority, project);
    setTitle('');
    setProject('Inbox');
    if (showAdvanced) setShowAdvanced(false);
  };

  return (
    <div className="bg-white border-b border-gray-200 px-8 py-4">
      <div className="flex gap-3 mb-2">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
          placeholder="Add a new task... (e.g., 'Review docs tomorrow')"
          className="flex-1 px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          onClick={handleSubmit}
          className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium text-sm flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add
        </button>
      </div>

      <div className="flex items-center gap-4 mt-2">
        <div className="flex items-center gap-2">
          <Flag className="w-4 h-4 text-gray-500" />
          <select
            value={priority}
           onChange={(e) => setPriority(e.target.value as Priority)}
            className="text-sm border border-gray-200 rounded px-2 py-1"
          >
            <option value="P1">Critical</option>
            <option value="P2">Important</option>
            <option value="P3">➖ Normal</option>
            <option value="P4">◽ Low</option>
          </select>
        </div>

        <input
          type="text"
          value={project}
          onChange={(e) => setProject(e.target.value)}
          placeholder="Project"
          className="text-sm border border-gray-200 rounded px-2 py-1 w-24"
        />

        {/* Optional: toggle for more fields later (e.g., estimatedMinutes, dueDate) */}
        {/* <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="text-xs text-indigo-600 hover:underline"
        >
          {showAdvanced ? 'Less' : 'More'}
        </button> */}
      </div>
    </div>
  );
};

export default TaskInput;