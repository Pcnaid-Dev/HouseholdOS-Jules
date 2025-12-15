import React from 'react';

const InventoryPage = () => {
  return (
    <div className="flex-1 overflow-y-auto p-8">
      <div className="max-w-[1400px] mx-auto flex flex-col gap-8">
        <header className="flex flex-wrap justify-between items-end gap-4">
          <div className="flex flex-col gap-2">
            <h2 className="text-slate-900 dark:text-white text-3xl md:text-4xl font-black tracking-tight">Home Inventory</h2>
            <p className="text-slate-500 dark:text-slate-400 text-base font-normal">Manage your assets, track warranties, and organize insurance records.</p>
          </div>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Add stats cards here */}
        </div>
      </div>
    </div>
  );
};

export default InventoryPage;