import "./Cart.css";
import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../Context/CartContext";
import CartItem from "../components/CartIteam";

export default function Cart() {
  const { cart, itemsCount, totalPrice } = useCart();
  const entries = Object.values(cart);

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>
      {entries.length === 0 ? (
        <div className="empty-cart">
          Cart is empty. <Link to="/">Go shopping</Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {entries.map(item => (
              <CartItem key={item.product.id} item={item} />
            ))}
          </div>
          <div className="order-summary">
            <h3>Order Summary</h3>
            <p>Total items: {itemsCount}</p>
            <p>Total: ${totalPrice.toFixed(2)}</p>
            <Link to="/checkout" className="checkout-btn">Proceed to Checkout</Link>
          </div>
        </div>
      )}
    </div>
  );
}
