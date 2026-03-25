import React, { useState } from 'react';
import { Search, ShoppingCart, Star, Filter } from 'lucide-react';
import './ShopInterface.css';

const CATEGORIES = ['All', 'Supplements', 'Personal Care', 'Test Kits'];

const PRODUCTS = [
  {
    id: 1,
    name: 'Daily Multivitamin Essentials',
    category: 'Supplements',
    price: '₹1,999',
    rating: 4.8,
    reviews: 124,
    color: 'linear-gradient(135deg, #FFB75E 0%, #ED8F03 100%)',
    badge: 'Bestseller'
  },
  {
    id: 2,
    name: 'Advanced Skin Glow Serum',
    category: 'Personal Care',
    price: '₹3,199',
    rating: 4.9,
    reviews: 89,
    color: 'linear-gradient(135deg, #FF9A9E 0%, #FECFEF 99%, #FECFEF 100%)',
  },
  {
    id: 3,
    name: 'Hormone Balance Test Kit',
    category: 'Test Kits',
    price: '₹6,499',
    rating: 4.7,
    reviews: 56,
    color: 'linear-gradient(135deg, #A8EDE5 0%, #F8A5C2 100%)',
    badge: 'New'
  },
  {
    id: 4,
    name: 'Deep Sleep & Recovery Gummies',
    category: 'Supplements',
    price: '₹1,599',
    rating: 4.6,
    reviews: 210,
    color: 'linear-gradient(135deg, #A18CD1 0%, #FBC2EB 100%)',
  },
  {
    id: 5,
    name: 'Hydrating Facial Cleanser',
    category: 'Personal Care',
    price: '₹1,899',
    rating: 4.5,
    reviews: 78,
    color: 'linear-gradient(135deg, #84FAB0 0%, #8FD3F4 100%)',
  },
  {
    id: 6,
    name: 'Energy Boost Superpowder',
    category: 'Supplements',
    price: '₹2,699',
    rating: 4.8,
    reviews: 156,
    color: 'linear-gradient(135deg, #F6D365 0%, #FDA085 100%)',
  }
];

const ShopInterface = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  
  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="shop-container">
      {/* Header Area */}
      <div className="shop-header">
        <div className="search-bar">
          <Search size={20} className="search-icon" />
          <input type="text" placeholder="Search wellness products..." />
          <button className="filter-btn" aria-label="Filter products">
            <Filter size={18} />
          </button>
        </div>
      </div>

      {/* Categories */}
      <div className="categories-wrapper">
        <div className="categories-scroll">
          {CATEGORIES.map(cat => (
            <button 
              key={cat} 
              className={`category-pill ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <div className="product-grid">
        {filteredProducts.map(product => (
          <div key={product.id} className="product-card">
            <div className="product-image" style={{ background: product.color }}>
              {product.badge && <span className="product-badge">{product.badge}</span>}
              <button className="add-to-cart-quick" aria-label="Add to cart">
                <ShoppingCart size={18} />
              </button>
            </div>
            <div className="product-info">
              <span className="product-category">{product.category}</span>
              <h3 className="product-title">{product.name}</h3>
              <div className="product-rating">
                <Star size={14} fill="#FFB75E" color="#FFB75E" />
                <span>{product.rating}</span>
                <span className="reviews-count">({product.reviews})</span>
              </div>
              <div className="product-bottom">
                <span className="product-price">{product.price}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShopInterface;
