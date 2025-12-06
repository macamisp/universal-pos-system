import { useState, useEffect } from 'react';
import StatCard from '../components/common/StatCard';
import transactionService from '../services/transactionService';
import './Dashboard.css';

const Dashboard = () => {
    const [timeRange, setTimeRange] = useState('today');
    const [recentTransactions, setRecentTransactions] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTransactions = async () => {
            try {
                const data = await transactionService.getTransactions({ limit: 5 });
                setRecentTransactions(data.transactions);
            } catch (error) {
                console.error('Failed to fetch transactions', error);
            } finally {
                setLoading(false);
            }
        };

        fetchTransactions();
    }, []);

    const stats = [
        // ... (keep existing stats mock for now)
        {
            title: 'Total Sales',
            value: '$12,450',
            change: '+12.5%',
            icon: '💰',
            trend: 'up',
            color: 'primary'
        },
        {
            title: 'Transactions',
            value: '156',
            change: '+8.2%',
            icon: '🛒',
            trend: 'up',
            color: 'success'
        },
        {
            title: 'Customers',
            value: '89',
            change: '+15.3%',
            icon: '👥',
            trend: 'up',
            color: 'secondary'
        },
        {
            title: 'Avg. Ticket',
            value: '$79.81',
            change: '+4.1%',
            icon: '📊',
            trend: 'up',
            color: 'primary'
        }
    ];

    // ... (keep other mock data)
    const topProducts = [
        { name: 'Premium T-Shirt', sold: 45, revenue: '$1,350', trend: 'up' },
        { name: 'Designer Jeans', sold: 32, revenue: '$2,880', trend: 'up' },
        { name: 'Sneakers Pro', sold: 28, revenue: '$3,360', trend: 'down' },
        { name: 'Leather Jacket', sold: 15, revenue: '$2,250', trend: 'up' },
    ];

    const lowStockItems = [
        { name: 'White T-Shirt (M)', stock: 5, threshold: 20 },
        { name: 'Blue Jeans (32)', stock: 3, threshold: 15 },
        { name: 'Red Hoodie (L)', stock: 8, threshold: 25 },
    ];

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                {/* ... (keep time range selector) */}
                <div className="time-range-selector">
                    <button
                        className={`time-btn ${timeRange === 'today' ? 'active' : ''}`}
                        onClick={() => setTimeRange('today')}
                    >
                        Today
                    </button>
                    <button
                        className={`time-btn ${timeRange === 'week' ? 'active' : ''}`}
                        onClick={() => setTimeRange('week')}
                    >
                        This Week
                    </button>
                    <button
                        className={`time-btn ${timeRange === 'month' ? 'active' : ''}`}
                        onClick={() => setTimeRange('month')}
                    >
                        This Month
                    </button>
                </div>
            </div>

            <div className="stats-grid">
                {stats.map((stat, index) => (
                    <StatCard key={index} {...stat} />
                ))}
            </div>

            <div className="dashboard-grid">
                {/* Recent Transactions */}
                <div className="card dashboard-card">
                    <div className="card-header">
                        <h3 className="card-title">Recent Transactions</h3>
                        <button className="btn btn-ghost btn-sm">View All</button>
                    </div>
                    <div className="transactions-list">
                        {loading ? (
                            <p>Loading transactions...</p>
                        ) : recentTransactions.length === 0 ? (
                            <p>No transactions found.</p>
                        ) : (
                            recentTransactions.map((txn) => (
                                <div key={txn.transaction_id} className="transaction-item">
                                    <div className="transaction-info">
                                        <p className="transaction-id">{txn.transaction_number}</p>
                                        <p className="transaction-customer">{txn.Customer?.name || 'Walk-in Customer'}</p>
                                    </div>
                                    <div className="transaction-details">
                                        <p className="transaction-amount">${parseFloat(txn.total).toFixed(2)}</p>
                                        <p className="transaction-time">{new Date(txn.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                                    </div>
                                    <span className={`badge badge-${txn.status === 'completed' ? 'success' : 'warning'}`}>
                                        {txn.status}
                                    </span>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Top Products */}
                <div className="card dashboard-card">
                    <div className="card-header">
                        <h3 className="card-title">Top Selling Products</h3>
                        <button className="btn btn-ghost btn-sm">View All</button>
                    </div>
                    <div className="products-list">
                        {topProducts.map((product, index) => (
                            <div key={index} className="product-item">
                                <div className="product-rank">{index + 1}</div>
                                <div className="product-info">
                                    <p className="product-name">{product.name}</p>
                                    <p className="product-sold">{product.sold} sold</p>
                                </div>
                                <div className="product-revenue">
                                    <p className="revenue-amount">{product.revenue}</p>
                                    <span className={`trend-indicator ${product.trend}`}>
                                        {product.trend === 'up' ? '↗' : '↘'}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Low Stock Alert */}
                <div className="card dashboard-card alert-card">
                    <div className="card-header">
                        <h3 className="card-title">⚠️ Low Stock Alert</h3>
                        <span className="badge badge-danger">{lowStockItems.length}</span>
                    </div>
                    <div className="stock-list">
                        {lowStockItems.map((item, index) => (
                            <div key={index} className="stock-item">
                                <div className="stock-info">
                                    <p className="stock-name">{item.name}</p>
                                    <div className="stock-bar">
                                        <div
                                            className="stock-fill"
                                            style={{ width: `${(item.stock / item.threshold) * 100}%` }}
                                        ></div>
                                    </div>
                                </div>
                                <div className="stock-count">
                                    <span className="current-stock">{item.stock}</span>
                                    <span className="stock-separator">/</span>
                                    <span className="threshold-stock">{item.threshold}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="btn btn-primary w-full">Reorder Stock</button>
                </div>

                {/* Quick Actions */}
                <div className="card dashboard-card">
                    <div className="card-header">
                        <h3 className="card-title">Quick Actions</h3>
                    </div>
                    <div className="quick-actions">
                        <button className="action-btn">
                            <span className="action-icon">🛒</span>
                            <span className="action-label">New Sale</span>
                        </button>
                        <button className="action-btn">
                            <span className="action-icon">📦</span>
                            <span className="action-label">Add Product</span>
                        </button>
                        <button className="action-btn">
                            <span className="action-icon">👤</span>
                            <span className="action-label">New Customer</span>
                        </button>
                        <button className="action-btn">
                            <span className="action-icon">📊</span>
                            <span className="action-label">View Reports</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
