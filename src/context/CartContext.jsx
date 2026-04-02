import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { cartApi } from '../api/cart';

const CartContext = createContext(null);
const getToken = () => localStorage.getItem('oj_token');

export function CartProvider({ children }) {
  const [items,   setItems]   = useState([]);
  const [cartId,  setCartId]  = useState(null);
  const [syncing, setSyncing] = useState(false);

  useEffect(() => {
    const token = getToken();
    if (!token) return;
    cartApi.getAll(token)
      .then(data => {
        const carts = data?.data || data || [];
        const first = Array.isArray(carts) ? carts[0] : carts;
        if (first?.id) {
          setCartId(first.id);
          const serverItems = (first.items || []).map(i => ({
            id: i.productId || i.id,
            name: i.product?.name || i.name || 'Product',
            price: i.product?.price || i.price || 0,
            originalPrice: i.product?.originalPrice || null,
            image: i.product?.image || i.image || '',
            vendor: i.product?.vendor || '',
            vendorId: i.product?.vendorId || null,
            quantity: i.quantity || 1,
            inStock: true,
          }));
          if (serverItems.length) setItems(serverItems);
        }
      })
      .catch(() => {});
  }, []);

  const syncToBackend = useCallback(async (newItems) => {
    const token = getToken();
    if (!token || syncing) return;
    setSyncing(true);
    try {
      const payload = { items: newItems.map(i => ({ productId: i.id, quantity: i.quantity })) };
      if (cartId) {
        await cartApi.update(cartId, payload, token);
      } else {
        const res = await cartApi.create(payload, token);
        const id = res?.data?.id || res?.id;
        if (id) setCartId(id);
      }
    } catch { /* silent */ } finally { setSyncing(false); }
  }, [cartId, syncing]);

  const addToCart = useCallback((product, qty = 1) => {
    setItems(prev => {
      const existing = prev.find(i => i.id === product.id);
      const next = existing
        ? prev.map(i => i.id === product.id ? { ...i, quantity: i.quantity + qty } : i)
        : [...prev, { ...product, quantity: qty }];
      syncToBackend(next);
      return next;
    });
  }, [syncToBackend]);

  const removeFromCart = useCallback((id) => {
    setItems(prev => { const next = prev.filter(i => i.id !== id); syncToBackend(next); return next; });
  }, [syncToBackend]);

  const updateQty = useCallback((id, qty) => {
    if (qty < 1) return removeFromCart(id);
    setItems(prev => { const next = prev.map(i => i.id === id ? { ...i, quantity: qty } : i); syncToBackend(next); return next; });
  }, [removeFromCart, syncToBackend]);

  const clearCart = useCallback(() => {
    setItems([]);
    const token = getToken();
    if (token && cartId) { cartApi.remove(cartId, token).catch(() => {}); setCartId(null); }
  }, [cartId]);

  const cartCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const cartTotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, updateQty, clearCart, cartCount, cartTotal, syncing }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};
