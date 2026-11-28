import React, { createContext, useContext, useState } from 'react';
const CartContext = createContext();
export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  function addItem(product) {
    setCart(old => old.some(item => item.id === product.id)
      ? old.map(item => item.id === product.id ? {...item, quantity: item.quantity + 1} : item)
      : [...old, {...product, quantity: 1}]);
  }
  function changeQuantity(id, amount) {
    setCart(old => old.map(item => item.id === id ? {...item, quantity: item.quantity + amount} : item).filter(item => item.quantity > 0));
  }
  function removeItem(id) { setCart(old => old.filter(item => item.id !== id)); }
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  return <CartContext.Provider value={{cart, addItem, changeQuantity, removeItem, total, count, clearCart: () => setCart([])}}>{children}</CartContext.Provider>;
}
export function useCart() { return useContext(CartContext); }
