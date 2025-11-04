// GoalList.tsx
import React from 'react';

interface Goal {
  id: string | number;
  title: string;
  targetDate: string;
  progress: number;
}

interface GoalListProps {
  goals: Goal[];
}

const GoalList: React.FC<GoalListProps> = ({ goals }) => {
  return (
    <div className="max-w-4xl">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Active Goals</h2>
      {goals.map(goal => (
        <div key={goal.id} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-4">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="font-semibold text-gray-900">{goal.title}</h3>
              <p className="text-sm text-gray-500 mt-1">
                Target: {new Date(goal.targetDate).toLocaleDateString()}
              </p>
            </div>
            <span className="text-2xl font-bold text-indigo-600">{goal.progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-indigo-600 to-blue-600 h-2 rounded-full transition-all"
              style={{ width: `${goal.progress}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default GoalList;