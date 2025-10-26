import React from 'react';
import { useCart } from '../Context/CartContext';
import './CartItem.css';

export default function CartItem({ item }) {
  const { updateQty, removeFromCart } = useCart();
  const { product, qty } = item;

  return (
    <div className="cart-item">
      <img src={product.image} alt={product.title} />
      <div className="cart-item-info">
        <div className="title">{product.title}</div>
        <div className="price">${product.price.toFixed(2)}</div>
        <p>Total items: {item.qty}</p>
        <p>Total: ${(product.price * item.qty).toFixed(2)}</p>
      </div>

      <div className="cart-item-controls">
        <button onClick={() => updateQty(product.id, qty - 1)}>-</button>
        <div className="qty">{qty}</div>
        <button onClick={() => updateQty(product.id, qty + 1)}>+</button>
      </div>

      <button onClick={() => removeFromCart(product.id)} className="remove-btn">&#128465;</button>
    </div>
  );
}
