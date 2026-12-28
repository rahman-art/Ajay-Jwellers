'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { Product } from '@/lib/types';
import { sampleProducts } from '@/lib/catalog';
import { BagItem, DemoOrder } from '@/lib/checkout';

type StoreState = {
  items: BagItem[]; wishes: number[]; orders: DemoOrder[]; ready: boolean;
  add: (product: Product) => void;
  quantity: (id: number, quantity: number) => void;
  wish: (id: number) => void;
  completeOrder: (order: DemoOrder) => void;
};
const Store = createContext<StoreState>({
  items: [], wishes: [], orders: [], ready: false,
  add: () => {}, quantity: () => {}, wish: () => {}, completeOrder: () => {},
});
export const useStore = () => useContext(Store);

export default function StoreProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<BagItem[]>([]);
  const [wishes, setWishes] = useState<number[]>([]);
  const [orders, setOrders] = useState<DemoOrder[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('ajay-jewellers-store') || '{}');
      if (Array.isArray(saved.items)) {
        // Always resolve persisted products against the current static catalog.
        setItems(saved.items.flatMap((item: BagItem | null) => {
          const product = sampleProducts.find(p => p.id === item?.product?.id);
          return product && item && Number.isInteger(item.quantity) && item.quantity > 0
            ? [{ product, quantity: Math.min(item.quantity, 20) }] : [];
        }));
      }
      if (Array.isArray(saved.wishes)) setWishes(saved.wishes.filter((id: number) => sampleProducts.some(p => p.id === id)));
      if (Array.isArray(saved.orders)) {
        setOrders(saved.orders.filter((order: DemoOrder | null) => order && typeof order.id === 'string'
          && typeof order.createdAt === 'string' && Number.isFinite(Date.parse(order.createdAt))
          && ['upi', 'card', 'wallet', 'cod'].includes(order.payment)
          && Array.isArray(order.items) && order.items.every(i => i?.product?.name && i.quantity > 0)
          && Number.isFinite(order.totals?.total)).slice(0, 20));
      }
    } catch { /* A fresh session also works if storage is unavailable. */ }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem('ajay-jewellers-store', JSON.stringify({ items, wishes, orders })); }
    catch { /* The current in-memory session remains usable. */ }
  }, [items, wishes, orders, ready]);

  function add(product: Product) {
    setItems(old => old.some(item => item.product.id === product.id)
      ? old.map(item => item.product.id === product.id ? { ...item, quantity: Math.min(20, item.quantity + 1) } : item)
      : [...old, { product, quantity: 1 }]);
    toast.success('A little sparkle, added to your bag.');
  }

  return <Store.Provider value={{
    items, wishes, orders, ready, add,
    quantity: (id, amount) => setItems(old => old.map(item => item.product.id === id
      ? { ...item, quantity: Math.max(0, Math.min(20, amount)) } : item).filter(item => item.quantity > 0)),
    wish: id => setWishes(old => old.includes(id) ? old.filter(value => value !== id) : [...old, id]),
    completeOrder: order => { setOrders(old => [order, ...old].slice(0, 20)); setItems([]); },
  }}>{children}</Store.Provider>;
}
