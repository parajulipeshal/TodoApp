import { X, Check, Calendar } from 'lucide-react';
import React from 'react';

const TaskItem = ({ task, onToggle, onDelete }) => {
  return (
    <div className={`group flex items-center gap-3 p-4 rounded-xl border transition-all duration-200 hover:shadow-md ${
      task.completed 
        ? 'bg-green-50 border-green-200 opacity-75' 
        : 'bg-white border-gray-200 hover:border-gray-300'
    }`}>
      {/* Toggle Button */}
      <button
        onClick={() => onToggle(task.id)}
        className={`flex items-center justify-center w-6 h-6 rounded-full border-2 transition-all duration-200 ${
          task.completed
            ? 'bg-green-500 border-green-500 text-white'
            : 'border-gray-300 hover:border-green-400 hover:bg-green-50'
        }`}
      >
        {task.completed && <Check size={14} />}
      </button>
      
      {/* Task Content */}
      <div className="flex-1">
        <h3 className={`font-medium transition-all duration-200 ${
          task.completed ? 'text-gray-500 line-through' : 'text-gray-900'
        }`}>
          {task.text}
        </h3>
        {task.description && (
          <p className={`text-sm mt-1 ${
            task.completed ? 'text-gray-400' : 'text-gray-600'
          }`}>
            {task.description}
          </p>
        )}
        <div className="flex items-center gap-2 mt-2">
          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
            task.priority === 'high' ? 'bg-red-100 text-red-800' :
            task.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
            'bg-gray-100 text-gray-800'
          }`}>
            {task.priority} priority
          </span>
          <span className="text-xs text-gray-500 flex items-center gap-1">
            <Calendar size={12} />
            {task.createdAt}
          </span>
        </div>
      </div>
      
      {/* Delete Button */}
      <button
        onClick={() => onDelete(task.id)}
        className="opacity-0 group-hover:opacity-100 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200"
      >
        <X size={16} />
      </button>
    </div>
  );
};

export default TaskItem;
