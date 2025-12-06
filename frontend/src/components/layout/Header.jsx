import './Header.css';

const Header = ({ title, subtitle, actions }) => {
    return (
        <header className="app-header">
            <div className="header-content">
                <div className="header-info">
                    <h1 className="header-title">{title}</h1>
                    {subtitle && <p className="header-subtitle">{subtitle}</p>}
                </div>

                <div className="header-actions">
                    <div className="search-bar">
                        <span className="search-icon">🔍</span>
                        <input
                            type="text"
                            placeholder="Search products, customers..."
                            className="search-input"
                        />
                    </div>

                    <button className="header-btn" title="Notifications">
                        <span className="btn-icon">🔔</span>
                        <span className="notification-badge">3</span>
                    </button>

                    <button className="header-btn" title="Help">
                        <span className="btn-icon">❓</span>
                    </button>

                    {actions}
                </div>
            </div>
        </header>
    );
};

export default Header;
