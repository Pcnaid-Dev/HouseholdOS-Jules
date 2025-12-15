import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import LoginPage from './pages/LoginPage';
import CreateHouseholdPage from './pages/CreateHouseholdPage';
import WikiPage from './pages/WikiPage';
import CalendarPage from './pages/CalendarPage';
import TasksPage from './pages/TasksPage';
import FinancePage from './pages/FinancePage';
import InventoryPage from './pages/InventoryPage';
import SettingsPage from './pages/SettingsPage';

const SharedLayout = () => (
  <Layout>
    <Outlet />
  </Layout>
);

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [hasHousehold, setHasHousehold] = useState(false);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleHouseholdCreate = () => {
    setHasHousehold(true);
  };

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
        <Route
          path="/create-household"
          element={
            isAuthenticated ? (
              <CreateHouseholdPage onHouseholdCreate={handleHouseholdCreate} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        <Route
          path="/"
          element={
            isAuthenticated ? (
              hasHousehold ? (
                <SharedLayout />
              ) : (
                <Navigate to="/create-household" />
              )
            ) : (
              <Navigate to="/login" />
            )
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="wiki" element={<WikiPage />} />
          <Route path="calendar" element={<CalendarPage />} />
          <Route path="tasks" element={<TasksPage />} />
          <Route path="finance" element={<FinancePage />} />
          <Route path="inventory" element={<InventoryPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;