'use client';
import Link from 'next/link';
import Image from 'next/image';
import { FiCheck, FiShoppingBag } from 'react-icons/fi';
import { useStore } from './StoreProvider';
import { money, paymentNames } from '@/lib/checkout';
export default function Orders() {
  const { orders, ready } = useStore();
  return <main className="atelier-section"><div className="page-heading"><p className="eyebrow">YOUR LITTLE COLLECTION OF MOMENTS</p><h1>Your demo <em>orders.</em></h1><p>Receipts on this device. These are simulated orders, with no charge or delivery.</p></div>
    {!ready ? <p role="status">Loading your receipts…</p> : !orders.length ? <div className="empty-state"><FiShoppingBag className="empty-icon" /><h2>A beautiful story starts here.</h2><p>Complete a demo checkout to see your receipt.</p><Link className="atelier-button" href="/shop">Explore the collection ↗</Link></div> : <div className="order-history">{orders.map(order => <article className="order-receipt" key={order.id}><header><div><p className="eyebrow">{order.id}</p><h2>{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</h2></div><span className="order-status"><FiCheck /> Demo complete</span></header>{order.items.map(({ product, quantity }) => <div className="receipt-item" key={product.id}><Image src={product.images[0].url} width={55} height={65} alt={product.name} /><div><Link href={`/product/${product.slug}`}>{product.name}</Link><small>Quantity {quantity}</small></div><strong>{money((product.salePrice || product.price) * quantity)}</strong></div>)}<footer><div><span>{paymentNames[order.payment]} · {order.express ? 'Express' : 'Standard'} delivery</span><small>No payment taken. No shipment scheduled.</small></div><strong>{money(order.totals.total)}</strong></footer></article>)}</div>}
  </main>;
}
