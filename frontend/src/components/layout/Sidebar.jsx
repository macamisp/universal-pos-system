import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';
import './Sidebar.css';

const Sidebar = ({ activeModule, onModuleChange }) => {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const navigate = useNavigate();
    const user = authService.getCurrentUser();

    const modules = [
        { id: 'dashboard', name: 'Dashboard', icon: '📊', description: 'Overview & Analytics' },
        { id: 'pos', name: 'POS Terminal', icon: '🛒', description: 'Point of Sale' },
        { id: 'products', name: 'Products', icon: '📦', description: 'Catalog Management' },
        { id: 'inventory', name: 'Inventory', icon: '📋', description: 'Stock Control' },
        { id: 'customers', name: 'Customers', icon: '👥', description: 'CRM & Loyalty' },
        { id: 'reports', name: 'Reports', icon: '📈', description: 'Analytics & Insights' },
        { id: 'plugins', name: 'Plugins', icon: '🧩', description: 'Extensions & Templates' },
        { id: 'settings', name: 'Settings', icon: '⚙️', description: 'System Configuration' }
    ];

    const handleNavigation = (moduleId) => {
        onModuleChange(moduleId);
        navigate(`/${moduleId}`);
    };

    const handleLogout = () => {
        authService.logout();
    };

    return (
        <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
            <div className="sidebar-header">
                <div className="sidebar-logo">
                    <div className="logo-icon">🏪</div>
                    {!isCollapsed && (
                        <div className="logo-text">
                            <h1 className="logo-title">ProSystem</h1>
                            <p className="logo-subtitle">Universal POS</p>
                        </div>
                    )}
                </div>
                <button
                    className="sidebar-toggle"
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    title={isCollapsed ? 'Expand' : 'Collapse'}
                >
                    {isCollapsed ? '→' : '←'}
                </button>
            </div>

            <nav className="sidebar-nav">
                {modules.map((module) => (
                    <button
                        key={module.id}
                        className={`nav-item ${activeModule === module.id ? 'active' : ''}`}
                        onClick={() => handleNavigation(module.id)}
                        title={isCollapsed ? module.name : ''}
                    >
                        <span className="nav-icon">{module.icon}</span>
                        {!isCollapsed && (
                            <div className="nav-content">
                                <span className="nav-name">{module.name}</span>
                                <span className="nav-description">{module.description}</span>
                            </div>
                        )}
                    </button>
                ))}
            </nav>

            <div className="sidebar-footer">
                <div className="user-profile" onClick={handleLogout} title="Click to Logout">
                    <div className="user-avatar">
                        {user?.first_name ? user.first_name[0].toUpperCase() : 'U'}
                    </div>
                    {!isCollapsed && (
                        <div className="user-info">
                            <p className="user-name">{user?.first_name} {user?.last_name}</p>
                            <p className="user-role">{user?.role || 'User'}</p>
                        </div>
                    )}
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
