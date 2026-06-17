import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiShoppingCart, FiShoppingBag } from 'react-icons/fi';
import { useCart } from '../context/CartContext';

const Header = () => {
  const { itemsCount } = useCart();
  const location = useLocation();

  return (
    <header className="header">
      <div className="container">
        <Link to="/" className="logo">
          <FiShoppingBag />
          <span>VibeShop</span>
        </Link>
        <nav className="nav-links">
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
            Home
          </Link>
          <Link to="/cart" className={`nav-link ${location.pathname === '/cart' ? 'active' : ''}`}>
            <div className="cart-icon-container">
              <FiShoppingCart size={24} />
              {itemsCount > 0 && <span className="cart-badge">{itemsCount}</span>}
            </div>
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
