import React from 'react';

const CalendarPage = () => {
  return (
    <div className="flex flex-col flex-1 min-w-0 bg-background-light dark:bg-background-dark relative">
      <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-b-[#28392f] px-6 py-3 shrink-0 z-20 bg-background-light dark:bg-background-dark">
        <div className="flex items-center gap-6 w-full max-w-2xl">
          <div className="flex items-center gap-4 text-slate-900 dark:text-white shrink-0">
            <h2 className="text-lg font-bold leading-tight tracking-[-0.015em]">Calendar</h2>
          </div>
        </div>
      </header>
      <div className="flex flex-col gap-4 p-6 shrink-0 z-10 bg-background-light dark:bg-background-dark">
        <h1 className="text-slate-900 dark:text-white text-3xl font-bold tracking-tight">October 2023</h1>
      </div>
    </div>
  );
};

export default CalendarPage;