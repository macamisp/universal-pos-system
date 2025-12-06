import { useState } from 'react';
import './Products.css';

const Products = () => {
    const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
    const [searchQuery, setSearchQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState('All');

    // Mock Data
    const products = [
        { id: 1, name: 'Premium T-Shirt', sku: 'TS-001', category: 'Clothing', price: 29.99, stock: 45, status: 'Active', image: '👕' },
        { id: 2, name: 'Designer Jeans', sku: 'JN-002', category: 'Clothing', price: 89.99, stock: 32, status: 'Active', image: '👖' },
        { id: 3, name: 'Sneakers Pro', sku: 'SN-003', category: 'Footwear', price: 119.99, stock: 28, status: 'Active', image: '👟' },
        { id: 4, name: 'Leather Jacket', sku: 'JK-004', category: 'Clothing', price: 149.99, stock: 15, status: 'Active', image: '🧥' },
        { id: 5, name: 'Sports Watch', sku: 'WT-005', category: 'Accessories', price: 199.99, stock: 5, status: 'Low Stock', image: '⌚' },
        { id: 6, name: 'Backpack', sku: 'BP-006', category: 'Accessories', price: 59.99, stock: 38, status: 'Active', image: '🎒' },
        { id: 7, name: 'Sunglasses', sku: 'SG-007', category: 'Accessories', price: 24.99, stock: 0, status: 'Out of Stock', image: '🕶️' },
        { id: 8, name: 'Running Shoes', sku: 'RS-008', category: 'Footwear', price: 79.99, stock: 12, status: 'Active', image: '👟' },
    ];

    const categories = ['All', 'Clothing', 'Footwear', 'Accessories', 'Electronics'];

    const getStatusColor = (status) => {
        switch (status) {
            case 'Active': return 'success';
            case 'Low Stock': return 'warning';
            case 'Out of Stock': return 'danger';
            default: return 'secondary';
        }
    };

    return (
        <div className="products-page">
            {/* Toolbar */}
            <div className="products-toolbar">
                <div className="toolbar-left">
                    <div className="search-bar">
                        <span className="search-icon">🔍</span>
                        <input
                            type="text"
                            placeholder="Search products..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <div className="view-toggles">
                        <button
                            className={`toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
                            onClick={() => setViewMode('grid')}
                            title="Grid View"
                        >
                            ⊞
                        </button>
                        <button
                            className={`toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
                            onClick={() => setViewMode('list')}
                            title="List View"
                        >
                            ☰
                        </button>
                    </div>
                </div>

                <div className="toolbar-right">
                    <button className="btn btn-outline">
                        <span>⬇️</span> Import
                    </button>
                    <button className="btn btn-outline">
                        <span>⬆️</span> Export
                    </button>
                    <button className="btn btn-primary">
                        <span>＋</span> Add Product
                    </button>
                </div>
            </div>

            {/* Categories */}
            <div className="category-tabs">
                {categories.map(cat => (
                    <button
                        key={cat}
                        className={`tab-btn ${activeCategory === cat ? 'active' : ''}`}
                        onClick={() => setActiveCategory(cat)}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Product Grid View */}
            {viewMode === 'grid' && (
                <div className="product-grid-view">
                    {products.map(product => (
                        <div key={product.id} className="product-card-item">
                            <div className="card-image">
                                <span className="emoji-img">{product.image}</span>
                                <span className={`status-tag ${getStatusColor(product.status)}`}>
                                    {product.status}
                                </span>
                            </div>
                            <div className="card-content">
                                <h3 className="prod-name">{product.name}</h3>
                                <p className="prod-sku">SKU: {product.sku}</p>
                                <div className="prod-meta">
                                    <span className="prod-price">${product.price}</span>
                                    <span className="prod-stock">{product.stock} in stock</span>
                                </div>
                            </div>
                            <div className="card-actions">
                                <button className="action-icon-btn edit" title="Edit">✏️</button>
                                <button className="action-icon-btn delete" title="Delete">🗑️</button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Product List View */}
            {viewMode === 'list' && (
                <div className="product-list-view card">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Product</th>
                                <th>SKU</th>
                                <th>Category</th>
                                <th>Price</th>
                                <th>Stock</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map(product => (
                                <tr key={product.id}>
                                    <td>
                                        <div className="product-cell">
                                            <span className="cell-emoji">{product.image}</span>
                                            <span className="cell-name">{product.name}</span>
                                        </div>
                                    </td>
                                    <td>{product.sku}</td>
                                    <td>{product.category}</td>
                                    <td className="font-bold">${product.price}</td>
                                    <td>{product.stock}</td>
                                    <td>
                                        <span className={`badge badge-${getStatusColor(product.status)}`}>
                                            {product.status}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="table-actions">
                                            <button className="btn-icon-sm">✏️</button>
                                            <button className="btn-icon-sm danger">🗑️</button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default Products;
