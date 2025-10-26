import React, { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();
export function useCart(){
  return useContext(CartContext);
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const raw = localStorage.getItem("mini_store_cart");
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem("mini_store_cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart((prev) => {
      const copy = { ...prev };
      if (copy[product.id]) copy[product.id].qty += 1;
      else copy[product.id] = { product, qty: 1 };
      return copy;
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  };

  const updateQty = (id, qty) => {
    setCart((prev) => {
      const copy = { ...prev };
      if (!copy[id]) return prev;
      copy[id].qty = Math.max(1, qty);
      return copy;
    });
  };

  const clearCart = () => setCart({});

  const itemsCount = Object.values(cart).reduce((s, c) => s + c.qty, 0);
  const totalPrice = Object.values(cart).reduce(
    (s, c) => s + c.qty * c.product.price,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,
        itemsCount,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
