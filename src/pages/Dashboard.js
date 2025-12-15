import React from 'react';

const Dashboard = () => {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold text-white mb-6">Good Morning, Alex.</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Stat Card 1 */}
        <div className="bg-card-dark p-6 rounded-2xl border border-border-dark">
          <h3 className="text-sm font-medium text-text-secondary">Upcoming Tasks</h3>
          <p className="text-3xl font-bold text-white mt-2">4</p>
          <p className="text-sm text-text-secondary">pending today</p>
        </div>
        {/* Stat Card 2 */}
        <div className="bg-card-dark p-6 rounded-2xl border border-border-dark">
          <h3 className="text-sm font-medium text-text-secondary">Remaining Budget</h3>
          <p className="text-3xl font-bold text-white mt-2">$2,400</p>
          <p className="text-sm text-green-500 font-bold">▲ 12%</p>
        </div>
        {/* Stat Card 3 */}
        <div className="bg-card-dark p-6 rounded-2xl border border-border-dark">
          <h3 className="text-sm font-medium text-text-secondary">Home Health</h3>
          <p className="text-3xl font-bold text-white mt-2">Excellent</p>
        </div>
      </div>
      <div className="mt-8">
        <h2 className="text-xl font-bold text-white mb-4">Today's Schedule</h2>
        <div className="bg-card-dark rounded-xl p-6 border border-border-dark">
          {/* Timeline will go here */}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;