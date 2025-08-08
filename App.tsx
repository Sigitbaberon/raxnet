import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { DashboardPage } from './pages/DashboardPage';
import { BalancePage } from './pages/BalancePage';
import { ProfilePage } from './pages/ProfilePage';
import { ToolsPage } from './pages/ToolsPage';
import { ProtectedLayout } from './components/ProtectedLayout';
import { ForgotPasswordPage } from './pages/ForgotPasswordPage';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        
        {/* Protected Routes */}
        <Route element={<ProtectedLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/balance" element={<BalancePage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/tools" element={<ToolsPage />} />
        </Route>

        {/* Fallback route if a user tries an old path */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </HashRouter>
  );
};

export default App;
