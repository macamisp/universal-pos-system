import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import Dashboard from './pages/Dashboard';
import POSTerminal from './pages/POSTerminal';
import Login from './pages/Login';
import Register from './pages/Register';
import authService from './services/authService';
import './App.css';

const ProtectedRoute = ({ children }) => {
  const user = authService.getCurrentUser();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

const AppLayout = () => {
  const [activeModule, setActiveModule] = useState('dashboard');
  const location = useLocation();

  // Sync activeModule with current path
  useEffect(() => {
    const path = location.pathname.substring(1) || 'dashboard';
    setActiveModule(path);
  }, [location]);

  const getModuleTitle = () => {
    const titles = {
      dashboard: 'Dashboard',
      pos: 'POS Terminal',
      products: 'Products',
      inventory: 'Inventory',
      customers: 'Customers',
      reports: 'Reports',
      plugins: 'Plugins',
      settings: 'Settings'
    };
    return titles[activeModule] || 'Dashboard';
  };

  const getModuleSubtitle = () => {
    const subtitles = {
      dashboard: 'Overview & Analytics',
      pos: 'Point of Sale System',
      products: 'Catalog Management',
      inventory: 'Stock Control',
      customers: 'CRM & Loyalty',
      reports: 'Analytics & Insights',
      plugins: 'Extensions & Templates',
      settings: 'System Configuration'
    };
    return subtitles[activeModule] || '';
  };

  return (
    <div className="app">
      <Sidebar activeModule={activeModule} onModuleChange={setActiveModule} />
      <div className="app-main">
        <Header
          title={getModuleTitle()}
          subtitle={getModuleSubtitle()}
        />
        <main className="app-content">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/pos" element={<POSTerminal />} />
            <Route path="/products" element={
              <div className="coming-soon">
                <span className="coming-soon-icon">📦</span>
                <h2>Products Module</h2>
                <p>Coming Soon...</p>
              </div>
            } />
            {/* Add other routes similarly */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/*" element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        } />
      </Routes>
    </Router>
  );
}

export default App;
