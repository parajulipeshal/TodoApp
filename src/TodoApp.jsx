import React, { useState } from 'react';
import TaskItem from './components/TaskItem';
import AddTaskForm from './components/AddTaskForm';
import TaskFilter from './components/TaskFilter';
import ProgressBar from './components/ProgressBar';

export default function TodoApp() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      text: 'Welcome to your new todo app!',
      description: 'You can edit, delete, and mark tasks as complete',
      completed: false,
      priority: 'medium',
      createdAt: new Date().toLocaleDateString()
    }
  ]);
  const [filter, setFilter] = useState('all');
  const [nextId, setNextId] = useState(2);

  const addTask = (taskData) => {
    const newTask = {
      id: nextId,
      ...taskData,
      completed: false,
      createdAt: new Date().toLocaleDateString()
    };
    setTasks([...tasks, newTask]);
    setNextId(nextId + 1);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter(task => !task.completed));
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const taskCounts = {
    all: tasks.length,
    active: tasks.filter(t => !t.completed).length,
    completed: tasks.filter(t => t.completed).length
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Todo List</h1>
          <p className="text-gray-600">Stay organized and get things done</p>
        </div>

        <div className="space-y-6">
          {/* Progress Bar */}
          <ProgressBar completed={taskCounts.completed} total={taskCounts.all} />
          
          {/* Add Task Form */}
          <AddTaskForm onAddTask={addTask} />
          
          {/* Filter and Actions */}
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <TaskFilter filter={filter} setFilter={setFilter} taskCounts={taskCounts} />
            {taskCounts.completed > 0 && (
              <button
                onClick={clearCompleted}
                className="text-sm text-red-600 hover:text-red-700 hover:bg-red-50 px-3 py-2 rounded-md transition-colors duration-200"
              >
                Clear completed ({taskCounts.completed})
              </button>
            )}
          </div>
          
          {/* Task List */}
          <div className="space-y-3">
            {filteredTasks.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-gray-400 text-6xl mb-4">📝</div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {filter === 'completed' ? 'No completed tasks' : 
                   filter === 'active' ? 'No active tasks' : 
                   'No tasks yet'}
                </h3>
                <p className="text-gray-600">
                  {filter === 'all' ? 'Add a task to get started!' : 
                   `Switch to "All Tasks" to see your ${filter === 'completed' ? 'active' : 'completed'} tasks`}
                </p>
              </div>
            ) : (
              filteredTasks
                .sort((a, b) => {
                  if (a.completed !== b.completed) return a.completed - b.completed;
                  const priorityOrder = { high: 0, medium: 1, low: 2 };
                  return priorityOrder[a.priority] - priorityOrder[b.priority];
                })
                .map(task => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onToggle={toggleTask}
                    onDelete={deleteTask}
                  />
                ))
            )}
          </div>
          
          {/* Footer Stats */}
          {tasks.length > 0 && (
            <div className="text-center text-sm text-gray-500 pt-4 border-t border-gray-200">
              {taskCounts.active} active, {taskCounts.completed} completed, {taskCounts.all} total tasks
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
