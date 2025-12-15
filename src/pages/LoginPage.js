import React from 'react';

const LoginPage = ({ onLogin }) => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-background-dark">
      <div className="w-full max-w-md p-8 space-y-8 bg-surface-dark rounded-2xl shadow-lg">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white">Welcome Back</h1>
          <p className="text-text-secondary">Sign in to your HouseholdOS</p>
        </div>
        <button
          onClick={onLogin}
          className="w-full flex items-center justify-center gap-3 py-3 px-4 bg-primary text-background-dark font-bold rounded-full hover:bg-primary-dark transition-colors"
        >
          <span>Sign in with GitHub</span>
        </button>
        <div className="relative flex items-center">
          <div className="flex-grow border-t border-border-dark"></div>
          <span className="flex-shrink mx-4 text-sm text-text-secondary">Or join via Magic Link</span>
          <div className="flex-grow border-t border-border-dark"></div>
        </div>
        <div className="space-y-4">
          <input
            type="email"
            placeholder="name@example.com"
            className="w-full px-4 py-3 bg-background-dark border border-border-dark rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button className="w-full py-3 px-4 bg-gray-700 text-white font-semibold rounded-lg hover:bg-gray-600 transition-colors">
            Send Magic Link
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;