
import React, { createContext, useState } from 'react';

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <CartContext.Provider value={{ cart, setCart, selectedProduct, setSelectedProduct }}>
      {children}
    </CartContext.Provider>
  );
}
