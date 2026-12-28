'use client';
import Link from 'next/link';
import { Product } from '@/lib/types';
import { useStore } from './StoreProvider';
import ProductList from './ProductList';
export default function Wishlist({ products }: {
    products: Product[];
}) { const { wishes } = useStore(); const saved = products.filter(p => wishes.includes(p.id)); return <main className="atelier-section shop-page"><div className="page-heading"><p className="eyebrow">KEEP THE ONES YOU LOVE CLOSE</p><h1>Your <em>wishlist.</em></h1></div>{saved.length ? <ProductList products={saved}/> : <div className="empty-state"><h2>Love it? Save it.</h2><p>Tap the heart on any piece to keep it here.</p><Link className="atelier-button" href="/shop">Discover your favourites ↗</Link></div>}</main>; }
