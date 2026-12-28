'use client';
import { useRouter } from 'next/navigation';
import { FiShoppingBag, FiArrowRight, FiHeart } from 'react-icons/fi';
import { Product } from '@/lib/types';
import { useStore } from './StoreProvider';
export default function ProductPurchase({ product }: { product: Product }) {
  const { add, wish, wishes } = useStore();
  const router = useRouter();
  return <div className="purchase-actions"><button className="atelier-button" onClick={() => add(product)}>Add to your bag <FiShoppingBag /></button><button className="buy-now-button" onClick={() => { add(product); router.push('/checkout'); }}>Buy now <FiArrowRight /></button><button className="outline-button" aria-pressed={wishes.includes(product.id)} onClick={() => wish(product.id)}><FiHeart /> {wishes.includes(product.id) ? 'Saved to your wishlist' : 'Save for a little later'}</button></div>;
}
