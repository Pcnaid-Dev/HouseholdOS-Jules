import React from 'react';

const CreateHouseholdPage = ({ onHouseholdCreate }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    onHouseholdCreate();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background-dark text-white">
      <div className="w-full max-w-lg p-8 space-y-8 bg-surface-dark rounded-2xl shadow-lg">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight">Welcome to HouseholdOS</h1>
          <p className="text-lg text-text-secondary">First, let's give your digital home a name.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="household-name" className="text-sm font-bold text-gray-200">
              Household Name
            </label>
            <input
              id="household-name"
              type="text"
              placeholder="e.g. The Smith Family"
              className="w-full px-4 py-3 mt-2 bg-background-dark border border-border-dark rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="timezone" className="text-sm font-bold text-gray-200">
                Timezone
              </label>
              <select
                id="timezone"
                className="w-full px-4 py-3 mt-2 bg-background-dark border border-border-dark rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option>Auto-detect (GMT-5)</option>
                <option>UTC</option>
                <option>Pacific Time (US)</option>
                <option>Eastern Time (US)</option>
              </select>
            </div>
            <div>
              <label htmlFor="address" className="text-sm font-bold text-gray-200">
                Location <span className="text-xs font-normal text-gray-400">(Optional)</span>
              </label>
              <input
                id="address"
                type="text"
                placeholder="City or Zip"
                className="w-full px-4 py-3 mt-2 bg-background-dark border border-border-dark rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
          <div className="pt-4">
            <button
              type="submit"
              className="w-full py-3 px-6 bg-primary text-background-dark font-bold text-lg rounded-xl hover:bg-primary-dark transition-colors"
            >
              Create Household
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateHouseholdPage;