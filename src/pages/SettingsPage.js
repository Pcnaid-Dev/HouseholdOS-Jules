import React from 'react';

const SettingsPage = () => {
  return (
    <div className="flex-1 overflow-y-auto bg-background-light dark:bg-background-dark p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-black text-[#111814] dark:text-white">User Profile</h1>
        <p className="text-[#618971] dark:text-[#8AAFA0] mt-1">Manage your personal details, update your avatar, and customize your HouseholdOS experience.</p>
        <div className="mt-8 bg-white dark:bg-[#1A2E22] rounded-xl shadow-sm border border-[#e0e7e4] dark:border-[#2A4034] p-6">
          {/* Add settings form here */}
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;