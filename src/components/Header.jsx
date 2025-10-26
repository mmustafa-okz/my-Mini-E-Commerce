import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../Context/CartContext';

export default function Header() {
  const { itemsCount } = useCart();

  return (
    <header className="main-header">
      <div className="header-container">
        <Link to="/" className="logo">
          <img src="../src/assets/mustafa e store.png" alt="e store" />
          <p>E store</p>
        </Link>
        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/cart">&#128722; ({itemsCount})</Link>
          <Link to="/checkout">Checkout</Link>
        </nav>
      </div>
    </header>
  );
}
