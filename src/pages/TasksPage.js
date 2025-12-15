import React from 'react';

const TasksPage = () => {
  return (
    <div className="flex-1 flex flex-col min-w-0 bg-background-light dark:bg-background-dark overflow-hidden">
      <div className="flex flex-col gap-4 px-6 pt-6 pb-2">
        <h2 className="text-3xl font-black tracking-tight text-[#111814] dark:text-white">Family Tasks</h2>
        <p className="text-[#618971] dark:text-gray-400 font-medium">You have <span className="text-primary font-bold">5 tasks</span> due today</p>
      </div>
      <div className="flex-1 overflow-y-auto px-6 pb-6">
        <div className="flex flex-col gap-2 mt-2">
          {/* Task items will go here */}
        </div>
      </div>
    </div>
  );
};

export default TasksPage;