import React, { createContext, useState, useEffect, useMemo, useCallback } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = useCallback((product, quantity = 1) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.product._id === product._id);
      if (existing) {
        return prev.map(item => 
          item.product._id === product._id 
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
  }, []);

  const removeFromCart = useCallback((productId) => {
    setCartItems(prev => prev.filter(item => item.product._id !== productId));
  }, []);

  const updateQuantity = useCallback((productId, quantity) => {
    if (quantity < 1) return;
    setCartItems(prev => prev.map(item => 
      item.product._id === productId ? { ...item, quantity } : item
    ));
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const calculations = useMemo(() => {
    // Use newPrice from backend (fallback to oldPrice, then 0)
    const subtotal = cartItems.reduce((acc, item) => {
      const price = item.product.newPrice ?? item.product.oldPrice ?? 0;
      return acc + (price * item.quantity);
    }, 0);
    const gst = subtotal * 0.18; // 18% GST
    const shipping = subtotal > 500 ? 0 : 50; // Free shipping over 500
    const total = subtotal + gst + shipping;

    return {
      subtotal,
      gst,
      shipping,
      total,
      itemCount: cartItems.reduce((acc, item) => acc + item.quantity, 0)
    };
  }, [cartItems]);

  const value = useMemo(() => ({
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    ...calculations
  }), [cartItems, addToCart, removeFromCart, updateQuantity, clearCart, calculations]);

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};