import React from 'react';
import { Link } from 'react-router-dom';

const Header = ({ cartCount, user }) => {
  return (
    <header>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
        <Link to="/" className="logo">GameSphere</Link>
        <nav style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <Link to="/">Каталог</Link>
          <Link to="/cart">Кошик <span className="cart-badge">{cartCount}</span></Link>
          {user ? (
            <Link to="/profile" style={{ color: 'var(--accent)' }}>👤 Профіль</Link>
          ) : (
            <Link to="/auth">🔑 Увійти</Link>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;