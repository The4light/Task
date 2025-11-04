// TaskFilters.tsx
import React from 'react';

interface TaskFiltersProps {
  filterPriority: 'all' | 'P1' | 'P2' | 'P3' | 'P4';
  setFilterPriority: React.Dispatch<React.SetStateAction<'all' | 'P1' | 'P2' | 'P3' | 'P4'>>;
  priorityLabels: Record<string, string>;
  priorityColors: Record<string, string>;
}
const TaskFilters: React.FC<TaskFiltersProps> = ({
  filterPriority,
  setFilterPriority,
  priorityLabels,
  priorityColors
}) => {
  return (
    <div className="bg-white border-b border-gray-200 px-8 py-3">
      <div className="flex items-center gap-4">
        <span className="text-sm text-gray-600">Filter:</span>
        <div className="flex gap-2">
          <button
            onClick={() => setFilterPriority('all')}
            className={`px-3 py-1 rounded-lg text-xs font-medium ${
              filterPriority === 'all' ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            All
          </button>
          {Object.keys(priorityLabels).map(p => (
            <button
              key={p}
              onClick={() => setFilterPriority(p as 'P1' | 'P2' | 'P3' | 'P4')}
              className={`px-3 py-1 rounded-lg text-xs font-medium ${
                filterPriority === p ? priorityColors[p] : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {priorityLabels[p]}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TaskFilters;