import { Filter } from 'lucide-react';
import React from 'react';


const TaskFilter = ({ filter, setFilter, taskCounts }) => {
  const filters = [
    { key: 'all', label: 'All Tasks', count: taskCounts.all },
    { key: 'active', label: 'Active', count: taskCounts.active },
    { key: 'completed', label: 'Completed', count: taskCounts.completed }
  ];

  return (
    <div className="flex gap-1 bg-gray-100 p-1 rounded-lg">
      {filters.map(f => (
        <button
          key={f.key}
          onClick={() => setFilter(f.key)}
          className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
            filter === f.key
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Filter size={14} />
          {f.label}
          <span className="bg-gray-200 text-gray-700 px-2 py-0.5 rounded-full text-xs">
            {f.count}
          </span>
        </button>
      ))}
    </div>
  );
};

export default TaskFilter;
