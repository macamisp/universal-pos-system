import './StatCard.css';

const StatCard = ({ title, value, change, icon, trend = 'up', color = 'primary' }) => {
    const trendIcon = trend === 'up' ? '📈' : '📉';
    const trendClass = trend === 'up' ? 'positive' : 'negative';

    return (
        <div className={`stat-card stat-card-${color}`}>
            <div className="stat-header">
                <div className="stat-icon-wrapper">
                    <span className="stat-icon">{icon}</span>
                </div>
                <span className={`stat-trend ${trendClass}`}>
                    <span className="trend-icon">{trendIcon}</span>
                    <span className="trend-value">{change}</span>
                </span>
            </div>

            <div className="stat-body">
                <h3 className="stat-value">{value}</h3>
                <p className="stat-title">{title}</p>
            </div>
        </div>
    );
};

export default StatCard;
