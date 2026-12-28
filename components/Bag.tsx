'use client';
import Link from 'next/link';
import Image from 'next/image';
import { FiArrowRight, FiGift, FiShoppingBag, FiTrash2, FiTruck } from 'react-icons/fi';
import { useStore } from './StoreProvider';
import { FREE_SHIPPING, money, totals } from '@/lib/checkout';

export default function Bag() {
  const { items, quantity, ready } = useStore();
  const summary = totals(items);
  const remaining = Math.max(0, FREE_SHIPPING - summary.subtotal);
  return <main className="atelier-section shop-page">
    <div className="page-heading"><p className="eyebrow">EXCELLENT TASTE, BEAUTIFULLY COLLECTED</p><h1>Your bag of <em>little joys.</em></h1><p>A few favourites, one step closer to yours.</p></div>
    {!ready ? <p className="empty-state" role="status">Finding your favourites…</p> : !items.length ? <div className="empty-state"><FiShoppingBag className="empty-icon" /><h2>Your next favourite is waiting.</h2><p>Find something that feels like you. We’ll keep it right here.</p><Link className="atelier-button" href="/shop">Discover the collection <FiArrowRight /></Link></div> : <div className="bag-layout">
      <div><div className="shipping-progress"><p><FiTruck />{remaining ? `You’re ${money(remaining)} away from complimentary delivery.` : 'A little treat: complimentary standard delivery unlocked.'}</p><div><span style={{ width: `${Math.min(100, summary.subtotal / FREE_SHIPPING * 100)}%` }} /></div></div>
        {items.map(({ product: p, quantity: n }) => <article className="bag-item" key={p.id}>
          <Link href={`/product/${p.slug}`}><Image src={p.images[0].url} alt={p.name} width={110} height={135} /></Link>
          <div><p className="eyebrow">{p.subCategory}</p><Link href={`/product/${p.slug}`}><h3>{p.name}</h3></Link><p>{money(p.salePrice || p.price)}</p><div className="quantity"><button aria-label={`Decrease ${p.name} quantity`} onClick={() => quantity(p.id, n - 1)}>−</button><span>{n}</span><button disabled={n >= 20} aria-label={`Increase ${p.name} quantity`} onClick={() => quantity(p.id, n + 1)}>+</button><button aria-label={`Remove ${p.name}`} onClick={() => quantity(p.id, 0)}><FiTrash2 /></button></div></div><strong>{money((p.salePrice || p.price) * n)}</strong>
        </article>)}
        <div className="gift-note"><FiGift /><div><strong>A thoughtful little touch</strong><p>Discover the gifting edit for something worth celebrating.</p></div><Link href="/shop">Explore ↗</Link></div>
      </div>
      <aside className="order-summary"><p className="eyebrow">THE BEAUTIFUL DETAILS</p><h2>Order summary</h2><div className="summary-line"><span>Subtotal</span><strong>{money(summary.subtotal)}</strong></div><div className="summary-line"><span>Standard delivery</span><strong>{summary.shipping ? money(summary.shipping) : 'Complimentary'}</strong></div><div className="summary-total"><span>Total</span><strong>{money(summary.total)}</strong></div><Link className="atelier-button" href="/checkout">Continue to checkout <FiArrowRight /></Link><p className="promo-hint">A little welcome gift: use <strong>SPARKLE10</strong> for 10% off.</p><div className="payment-logos"><span>UPI</span><span>VISA</span><span>Wallet</span><span>COD</span></div><small className="demo-caption">Demo checkout · no real charge or shipment</small></aside>
    </div>}
  </main>;
}
