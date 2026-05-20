import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  /**
   * Adds a product to the selection.
   * @param {Object} product - The product object from Supabase
   * @param {string} weight - The selected gram weight (e.g., '2g', '5g')
   * @param {number} finalPrice - The price based on the selected weight
   */
  const addToCart = (product, weight = null, finalPrice) => {
    setCart((prev) => {
      // Create a unique key for variants (e.g., "id123-5g")
      // This prevents 2g and 5g of the same flower from merging into one line
      const cartKey = weight ? `${product.id}-${weight}` : product.id;
      
      const exists = prev.find((item) => item.cartKey === cartKey);

      if (exists) {
        // If it exists, just bump the quantity
        return prev.map((item) =>
          item.cartKey === cartKey ? { ...item, qty: item.qty + 1 } : item
        );
      }

      // If new, add as a new line item with the specific price and weight
      return [
        ...prev,
        {
          ...product,
          cartKey,
          selectedWeight: weight,
          price: finalPrice,
          qty: 1,
        },
      ];
    });

    // Automatically open the drawer so the user sees the confirmation
    setIsCartOpen(true);
  };

  /**
   * Removes an item based on its unique cartKey
   */
  const removeFromCart = (cartKey) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  /**
   * Resets the selection (used after successful checkout)
   */
  const clearCart = () => {
    setCart([]);
  };

  // Real-time calculation of the subtotal
  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        totalAmount,
        isCartOpen,
        setIsCartOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// Custom hook for easy access in any component
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};