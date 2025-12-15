import React from 'react';

const WikiPage = () => {
  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-white dark:bg-[#0f1a15] relative">
      {/* Editor Toolbar / Header */}
      <div className="flex-none px-8 py-4 flex items-center justify-between border-b border-border-light dark:border-border-dark/50 bg-white dark:bg-[#0f1a15] z-10">
        <div className="flex items-center gap-2 text-sm text-text-secondary dark:text-gray-500">
          <span>Wiki</span>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <span>Shared Wiki</span>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <span className="text-text-main dark:text-white font-medium">House Rules & Wifi</span>
        </div>
      </div>
      {/* Editor Canvas */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-[800px] mx-auto py-12 px-8 pb-32">
          <h1 className="text-4xl font-bold text-text-main dark:text-white mb-4 tracking-tight">House Rules & Wifi</h1>
          <p className="text-text-main dark:text-gray-300 leading-relaxed mb-8 text-lg">
            Welcome to our digital home manual! This page contains the essential information for our network, basic house rules, and weekly maintenance schedules. Please update if anything changes.
          </p>
        </div>
      </div>
    </div>
  );
};

export default WikiPage;