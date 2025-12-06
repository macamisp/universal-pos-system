import { useState } from 'react';
import './POSTerminal.css';

const POSTerminal = () => {
    const [cart, setCart] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCustomer, setSelectedCustomer] = useState(null);

    const products = [
        { id: 1, name: 'Premium T-Shirt', price: 29.99, sku: 'TS-001', category: 'Clothing', stock: 45 },
        { id: 2, name: 'Designer Jeans', price: 89.99, sku: 'JN-002', category: 'Clothing', stock: 32 },
        { id: 3, name: 'Sneakers Pro', price: 119.99, sku: 'SN-003', category: 'Footwear', stock: 28 },
        { id: 4, name: 'Leather Jacket', price: 149.99, sku: 'JK-004', category: 'Clothing', stock: 15 },
        { id: 5, name: 'Sports Watch', price: 199.99, sku: 'WT-005', category: 'Accessories', stock: 20 },
        { id: 6, name: 'Backpack', price: 59.99, sku: 'BP-006', category: 'Accessories', stock: 38 },
    ];

    const addToCart = (product) => {
        const existingItem = cart.find(item => item.id === product.id);
        if (existingItem) {
            setCart(cart.map(item =>
                item.id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            ));
        } else {
            setCart([...cart, { ...product, quantity: 1 }]);
        }
    };

    const updateQuantity = (id, newQuantity) => {
        if (newQuantity === 0) {
            setCart(cart.filter(item => item.id !== id));
        } else {
            setCart(cart.map(item =>
                item.id === id ? { ...item, quantity: newQuantity } : item
            ));
        }
    };

    const removeFromCart = (id) => {
        setCart(cart.filter(item => item.id !== id));
    };

    const clearCart = () => {
        setCart([]);
    };

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1; // 10% tax
    const total = subtotal + tax;

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.sku.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="pos-terminal">
            <div className="pos-products-section">
                <div className="products-header">
                    <div className="search-box">
                        <span className="search-icon">🔍</span>
                        <input
                            type="text"
                            placeholder="Search products by name or SKU..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="search-input"
                        />
                    </div>
                    <div className="category-filters">
                        <button className="filter-btn active">All</button>
                        <button className="filter-btn">Clothing</button>
                        <button className="filter-btn">Footwear</button>
                        <button className="filter-btn">Accessories</button>
                    </div>
                </div>

                <div className="products-grid">
                    {filteredProducts.map(product => (
                        <div key={product.id} className="product-card" onClick={() => addToCart(product)}>
                            <div className="product-image">
                                <span className="product-emoji">👕</span>
                            </div>
                            <div className="product-details">
                                <h4 className="product-name">{product.name}</h4>
                                <p className="product-sku">{product.sku}</p>
                                <div className="product-footer">
                                    <span className="product-price">${product.price}</span>
                                    <span className={`stock-badge ${product.stock < 20 ? 'low' : ''}`}>
                                        {product.stock} in stock
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="pos-cart-section">
                <div className="cart-header">
                    <h2 className="cart-title">Current Sale</h2>
                    {cart.length > 0 && (
                        <button className="btn btn-ghost btn-sm" onClick={clearCart}>
                            Clear All
                        </button>
                    )}
                </div>

                <div className="customer-select">
                    <button className="customer-btn">
                        <span className="customer-icon">👤</span>
                        <span className="customer-text">
                            {selectedCustomer ? selectedCustomer.name : 'Walk-in Customer'}
                        </span>
                        <span className="dropdown-icon">▼</span>
                    </button>
                </div>

                <div className="cart-items">
                    {cart.length === 0 ? (
                        <div className="empty-cart">
                            <span className="empty-icon">🛒</span>
                            <p className="empty-text">Cart is empty</p>
                            <p className="empty-subtext">Add products to start a sale</p>
                        </div>
                    ) : (
                        cart.map(item => (
                            <div key={item.id} className="cart-item">
                                <div className="item-info">
                                    <h4 className="item-name">{item.name}</h4>
                                    <p className="item-price">${item.price.toFixed(2)}</p>
                                </div>
                                <div className="item-controls">
                                    <div className="quantity-controls">
                                        <button
                                            className="qty-btn"
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                        >
                                            −
                                        </button>
                                        <span className="qty-value">{item.quantity}</span>
                                        <button
                                            className="qty-btn"
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                        >
                                            +
                                        </button>
                                    </div>
                                    <button
                                        className="remove-btn"
                                        onClick={() => removeFromCart(item.id)}
                                    >
                                        🗑️
                                    </button>
                                </div>
                                <div className="item-total">
                                    ${(item.price * item.quantity).toFixed(2)}
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div className="cart-summary">
                    <div className="summary-row">
                        <span className="summary-label">Subtotal</span>
                        <span className="summary-value">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="summary-row">
                        <span className="summary-label">Tax (10%)</span>
                        <span className="summary-value">${tax.toFixed(2)}</span>
                    </div>
                    <div className="summary-divider"></div>
                    <div className="summary-row total-row">
                        <span className="summary-label">Total</span>
                        <span className="summary-value total-value">${total.toFixed(2)}</span>
                    </div>
                </div>

                <div className="cart-actions">
                    <button className="btn btn-outline w-full">
                        <span>💾</span>
                        Hold Sale
                    </button>
                    <button
                        className="btn btn-primary btn-lg w-full"
                        disabled={cart.length === 0}
                    >
                        <span>💳</span>
                        Checkout (${total.toFixed(2)})
                    </button>
                </div>
            </div>
        </div>
    );
};

export default POSTerminal;
