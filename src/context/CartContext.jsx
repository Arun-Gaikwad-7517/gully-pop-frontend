
import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState({});

  // Add product to cart
  const addToCart = (productId, quantity = 1) => {
    setCart((prev) => ({
      ...prev,
      [productId]: (prev[productId] || 0) + quantity,
    }));
  };

  // Remove one quantity
  const decreaseQuantity = (productId) => {
    setCart((prev) => {
      const updated = { ...prev };

      if (updated[productId] > 1) {
        updated[productId] -= 1;
      } else {
        delete updated[productId];
      }

      return updated;
    });
  };

  // Remove product completely
  const removeFromCart = (productId) => {
    setCart((prev) => {
      const updated = { ...prev };
      delete updated[productId];
      return updated;
    });
  };

  // Update product quantity
  const updateQuantity = (productId, quantity) => {
    setCart((prev) => {
      const updated = { ...prev };

      if (quantity <= 0) {
        delete updated[productId];
      } else {
        updated[productId] = quantity;
      }

      return updated;
    });
  };

  // Empty cart
  const clearCart = () => {
    setCart({});
  };

  // Total number of cans
  const cartCount = Object.values(cart).reduce(
    (total, quantity) => total + quantity,
    0
  );

  // Total cart price (₹49 per can)
  const cartTotal = cartCount * 49;

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        decreaseQuantity,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}
