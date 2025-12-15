import React from 'react';
import { NavLink } from 'react-router-dom';

const Layout = ({ children }) => {
  return (
    <div className="flex h-screen bg-background-light dark:bg-background-dark">
      <aside className="w-80 flex-none flex flex-col border-r border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark overflow-hidden">
        <div className="p-4">
          <h2 className="text-lg font-bold text-text-main dark:text-white">HouseholdOS</h2>
        </div>
        <nav className="flex-1 px-3 py-2 space-y-6">
          <div>
            <h3 className="px-3 text-xs font-semibold text-text-secondary dark:text-gray-500 uppercase tracking-wider mb-2">Library</h3>
            <div className="space-y-0.5">
              <NavLink to="/" className="flex items-center gap-3 px-3 py-2 rounded-lg text-text-main dark:text-gray-200 hover:bg-background-light dark:hover:bg-white/5 group">
                <span className="material-symbols-outlined text-text-secondary dark:text-gray-500 group-hover:text-primary text-[20px]">description</span>
                <span className="text-sm font-medium">Dashboard</span>
              </NavLink>
               <NavLink to="/calendar" className="flex items-center gap-3 px-3 py-2 rounded-lg text-text-main dark:text-gray-200 hover:bg-background-light dark:hover:bg-white/5 group">
                <span className="material-symbols-outlined text-text-secondary dark:text-gray-500 group-hover:text-primary text-[20px]">calendar_month</span>
                <span className="text-sm font-medium">Calendar</span>
              </NavLink>
              <NavLink to="/tasks" className="flex items-center gap-3 px-3 py-2 rounded-lg text-text-main dark:text-gray-200 hover:bg-background-light dark:hover:bg-white/5 group">
                <span className="material-symbols-outlined text-text-secondary dark:text-gray-500 group-hover:text-primary text-[20px]">check_circle</span>
                <span className="text-sm font-medium">Tasks</span>
              </NavLink>
              <NavLink to="/finance" className="flex items-center gap-3 px-3 py-2 rounded-lg text-text-main dark:text-gray-200 hover:bg-background-light dark:hover:bg-white/5 group">
                <span className="material-symbols-outlined text-text-secondary dark:text-gray-500 group-hover:text-primary text-[20px]">attach_money</span>
                <span className="text-sm font-medium">Finance</span>
              </NavLink>
              <NavLink to="/inventory" className="flex items-center gap-3 px-3 py-2 rounded-lg text-text-main dark:text-gray-200 hover:bg-background-light dark:hover:bg-white/5 group">
                <span className="material-symbols-outlined text-text-secondary dark:text-gray-500 group-hover:text-primary text-[20px]">inventory_2</span>
                <span className="text-sm font-medium">Inventory</span>
              </NavLink>
              <NavLink to="/settings" className="flex items-center gap-3 px-3 py-2 rounded-lg text-text-main dark:text-gray-200 hover:bg-background-light dark:hover:bg-white/5 group">
                <span className="material-symbols-outlined text-text-secondary dark:text-gray-500 group-hover:text-primary text-[20px]">settings</span>
                <span className="text-sm font-medium">Settings</span>
              </NavLink>
            </div>
          </div>
          <div>
            <h3 className="px-3 text-xs font-semibold text-text-secondary dark:text-gray-500 uppercase tracking-wider mb-2">Shared Wiki</h3>
            <div className="space-y-0.5">
              <NavLink to="/wiki" className="flex items-center gap-3 px-3 py-2 rounded-lg text-text-main dark:text-gray-200 hover:bg-background-light dark:hover:bg-white/5 group">
                <span className="material-symbols-outlined text-text-secondary dark:text-gray-500 group-hover:text-primary text-[20px]">folder</span>
                <span className="text-sm font-medium">House Maintenance</span>
              </NavLink>
            </div>
          </div>
        </nav>
      </aside>
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  );
};

export default Layout;