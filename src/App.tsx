import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import Dashboard from './pages/Dashboard';
// import AssetRegistry from './pages/AssetRegistry';
// import RiskAssessment from './pages/RiskAssessment';
// import MaintenancePlanner from './pages/MaintenancePlanner';
// import Reports from './pages/Reports';
// import AssetDetail from './pages/AssetDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import Landing from './pages/Landing';

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected App Routes */}
        <Route path="/app" element={<Layout />}>
          <Route index element={<Dashboard />} />
          {/* <Route path="registry" element={<AssetRegistry />} />
          <Route path="risk" element={<RiskAssessment />} />
          <Route path="maintenance" element={<MaintenancePlanner />} />
          <Route path="reports" element={<Reports />} />
          <Route path="asset/:id" element={<AssetDetail />} /> */}
          <Route path="settings" element={<div className="p-lg">Settings (Placeholder)</div>} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

