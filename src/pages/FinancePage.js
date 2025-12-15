import React from 'react';

const FinancePage = () => {
  return (
    <div className="flex-1 overflow-y-auto p-8">
      <div className="max-w-[1200px] mx-auto flex flex-col gap-8">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-black text-text-main dark:text-white tracking-tight">Budget Overview</h2>
            <p className="text-text-muted text-sm mt-1">Manage your monthly household expenses</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-[#111814] px-5 py-2.5 rounded-lg text-sm font-bold transition-all shadow-sm shadow-primary/20">
              <span className="material-symbols-outlined text-lg">add</span>
              <span>Add Transaction</span>
            </button>
          </div>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Add stats cards here */}
        </div>
      </div>
    </div>
  );
};

export default FinancePage;