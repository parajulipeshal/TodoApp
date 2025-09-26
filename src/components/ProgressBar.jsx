import React from 'react';


const ProgressBar = ({ completed, total }) => {
  const percentage = total === 0 ? 0 : (completed / total) * 100;
  
  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200">
      <div className="flex justify-between items-center mb-3">
        <h3 className="font-medium text-gray-900">Progress</h3>
        <span className="text-sm text-gray-600">{completed} of {total} tasks</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3">
        <div
          className="bg-gradient-to-r from-blue-500 to-green-500 h-3 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <p className="text-sm text-gray-600 mt-2">
        {percentage.toFixed(0)}% complete
      </p>
    </div>
  );
};

export default ProgressBar;
