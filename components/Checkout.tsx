'use client';
import { FormEvent, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FiArrowLeft, FiArrowRight, FiCheck, FiCreditCard, FiGift, FiLock, FiSmartphone, FiTruck } from 'react-icons/fi';
import { useStore } from './StoreProvider';
import { DemoOrder, PaymentMethod, money, paymentNames, PROMO_CODE, totals } from '@/lib/checkout';

const methods: { id: PaymentMethod; description: string; icon: typeof FiCreditCard }[] = [
  { id: 'upi', description: 'Google Pay, PhonePe & other UPI apps', icon: FiSmartphone },
  { id: 'card', description: 'Visa, Mastercard & RuPay', icon: FiCreditCard },
  { id: 'wallet', description: 'Your favourite digital wallet', icon: FiGift },
  { id: 'cod', description: 'Pay when your little treasures arrive', icon: FiTruck },
];
const emptyAddress = { name: '', email: '', phone: '', address: '', city: '', state: '', pin: '' };

export default function Checkout() {
  const { items, ready, completeOrder } = useStore();
  const [step, setStep] = useState(1);
  const [address, setAddress] = useState(emptyAddress);
  const [express, setExpress] = useState(false);
  const [payment, setPayment] = useState<PaymentMethod>('upi');
  const [coupon, setCoupon] = useState('');
  const [promo, setPromo] = useState('');
  const [couponMessage, setCouponMessage] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [order, setOrder] = useState<DemoOrder | null>(null);
  const submitting = useRef(false);
  const title = useRef<HTMLHeadingElement>(null);
  const summary = totals(items, promo, express);

  function advance(next: number) { setStep(next); requestAnimationFrame(() => title.current?.focus()); }
  function submitAddress(event: FormEvent<HTMLFormElement>) { event.preventDefault(); advance(2); }
  function applyCoupon(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (coupon.trim().toUpperCase() === PROMO_CODE) {
      setPromo(PROMO_CODE); setCouponMessage('A little gift: 10% off your pieces, applied.');
    } else { setPromo(''); setCouponMessage('That code isn’t valid. Try SPARKLE10.'); }
  }
  function placeOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!agreed || !items.length || submitting.current) return;
    submitting.current = true;
    const receipt: DemoOrder = {
      id: `BJ-${Date.now().toString(36).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      items: items.map(item => ({ ...item })), payment, express, totals: summary,
    };
    completeOrder(receipt);
    setOrder(receipt);
    setAddress(emptyAddress);
    requestAnimationFrame(() => title.current?.focus());
  }

  if (order) return <main className="atelier-section"><div className="order-success">
    <div className="success-orbit"><FiCheck /><span>✧</span><span>✦</span></div><p className="eyebrow">A BEAUTIFUL CHOICE</p><h1 ref={title} tabIndex={-1}>A little joy,<br/><em>on the horizon.</em></h1><p>Your demo order is complete. No payment was taken and no items will be shipped.</p><div className="success-receipt"><span>DEMO ORDER {order.id}</span><strong>{money(order.totals.total)}</strong><small>{paymentNames[order.payment]} · simulated checkout</small></div><Link href="/orders" className="atelier-button">View your receipt <FiArrowRight /></Link><Link href="/shop" className="text-link">Find your next favourite</Link>
  </div></main>;

  if (!ready) return <main className="atelier-section empty-state" role="status">Preparing your bag…</main>;
  if (!items.length) return <main className="atelier-section empty-state"><h1>A little sparkle first?</h1><p>Add your favourite pieces to the bag before checking out.</p><Link href="/shop" className="atelier-button">Explore jewellery <FiArrowRight /></Link></main>;

  return <main className="atelier-section checkout-page">
    <div className="checkout-heading"><div><p className="eyebrow">THE FINAL LITTLE DETAILS</p><h1>Make them <em>yours.</em></h1></div><Link href="/bag" className="text-link"><FiArrowLeft /> Back to your bag</Link></div>
    <div className="demo-banner"><FiLock /><p><strong>You’re exploring our demo boutique.</strong> Use sample details. Payment options are simulated; no money is charged.</p></div>
    <ol className="checkout-steps" aria-label="Checkout progress">{['Your details', 'Payment', 'Review & confirm'].map((label, index) => <li key={label} className={step >= index + 1 ? 'step-active' : ''} aria-current={step === index + 1 ? 'step' : undefined}><span>{step > index + 1 ? <FiCheck /> : `0${index + 1}`}</span>{label}</li>)}</ol>
    <div className="checkout-layout"><section className="checkout-panel" key={step}>
      <h2 ref={title} tabIndex={-1}>{step === 1 ? 'Where shall we send your sparkle?' : step === 2 ? 'Your preferred way to pay.' : 'One last lovely look.'}</h2>
      {step === 1 && <form onSubmit={submitAddress}>
        <div className="form-heading"><p>Delivery details · India</p><button type="button" className="text-link" onClick={() => setAddress({ name: 'Aanya Sharma', email: 'aanya@example.com', phone: '9999999999', address: '12, Demo Garden, Sample Road', city: 'New Delhi', state: 'Delhi', pin: '110001' })}>Use demo details ↗</button></div>
        <div className="checkout-fields">
          <label>Full name<input required minLength={2} autoComplete="name" value={address.name} onChange={e => setAddress({ ...address, name: e.target.value })} placeholder="Your full name" /></label>
          <label>Email address<input required type="email" autoComplete="email" value={address.email} onChange={e => setAddress({ ...address, email: e.target.value })} placeholder="you@example.com" /></label>
          <label>Phone number<input required type="tel" inputMode="tel" pattern="[6-9][0-9]{9}" title="Enter a 10-digit Indian mobile number" autoComplete="tel-national" value={address.phone} onChange={e => setAddress({ ...address, phone: e.target.value })} placeholder="10-digit mobile number" /></label>
          <label>PIN code<input required inputMode="numeric" pattern="[1-9][0-9]{5}" title="Enter a 6-digit PIN code" autoComplete="postal-code" value={address.pin} onChange={e => setAddress({ ...address, pin: e.target.value })} placeholder="110001" /></label>
          <label className="full-field">Street address<input required minLength={5} autoComplete="street-address" value={address.address} onChange={e => setAddress({ ...address, address: e.target.value })} placeholder="House number, street, area" /></label>
          <label>City<input required minLength={2} autoComplete="address-level2" value={address.city} onChange={e => setAddress({ ...address, city: e.target.value })} placeholder="Your city" /></label>
          <label>State<input required minLength={2} autoComplete="address-level1" value={address.state} onChange={e => setAddress({ ...address, state: e.target.value })} placeholder="Your state" /></label>
        </div>
        <fieldset className="delivery-options"><legend>Choose your delivery</legend><label className={!express ? 'option-selected' : ''}><input type="radio" name="delivery" checked={!express} onChange={() => setExpress(false)} /><FiTruck /><span><strong>Standard delivery</strong><small>Illustrative estimate: 5–7 working days</small></span><b>{summary.subtotal >= 3500 ? 'Free' : money(149)}</b></label><label className={express ? 'option-selected' : ''}><input type="radio" name="delivery" checked={express} onChange={() => setExpress(true)} /><FiGift /><span><strong>Express delivery</strong><small>Illustrative estimate: 2–3 working days</small></span><b>{money(249)}</b></label></fieldset>
        <button className="atelier-button" type="submit">Continue to payment <FiArrowRight /></button>
      </form>}
      {step === 2 && <div><p className="panel-description">All the ways to make it yours. Choose a method to preview the checkout experience.</p><fieldset className="payment-options"><legend className="sr-only">Payment method</legend>{methods.map(({ id, description, icon: Icon }) => <label key={id} className={payment === id ? 'option-selected' : ''}><input type="radio" name="payment" value={id} checked={payment === id} onChange={() => setPayment(id)} /><Icon /><span><strong>{paymentNames[id]}</strong><small>{description}</small></span>{payment === id && <FiCheck className="method-check" />}</label>)}</fieldset>
        <div className={`payment-preview payment-${payment}`}><div className="preview-topline"><span>ajay ✦ jewellers</span><small>DEMO PREVIEW</small></div>{payment === 'card' ? <><FiCreditCard className="card-chip" /><p className="demo-card-number">•••• &nbsp; •••• &nbsp; •••• &nbsp; 4242</p><div className="preview-topline"><small>DEMO CARDHOLDER</small><strong>VISA</strong></div></> : <><div className="payment-preview-symbol">{payment === 'upi' ? 'UPI ↗' : payment === 'wallet' ? 'Wallet ◇' : 'Pay on arrival'}</div><p>{payment === 'cod' ? 'A preview of paying at your doorstep.' : 'A preview of your selected payment experience.'}</p></>}</div>
        <p className="demo-caption">No card number, CVV, PIN, UPI ID or bank details are requested.</p><div className="checkout-actions"><button className="outline-button" onClick={() => advance(1)}>Back</button><button className="atelier-button" onClick={() => advance(3)}>Review your order <FiArrowRight /></button></div>
      </div>}
      {step === 3 && <form onSubmit={placeOrder}><div className="review-block"><div><p className="eyebrow">DELIVER TO</p><button type="button" className="text-link" onClick={() => advance(1)}>Edit</button></div><h3>{address.name}</h3><p>{address.address}<br />{address.city}, {address.state} — {address.pin}<br />{address.email} · {address.phone}</p></div><div className="review-block"><div><p className="eyebrow">PAYMENT & DELIVERY</p><button type="button" className="text-link" onClick={() => advance(2)}>Edit</button></div><h3>{paymentNames[payment]}</h3><p>{express ? 'Express delivery' : 'Standard delivery'} · Demo transaction</p></div><label className="demo-consent"><input type="checkbox" required checked={agreed} onChange={e => setAgreed(e.target.checked)} /><span>I understand this is a demo order. No payment will be collected and nothing will be shipped.</span></label><button className="atelier-button place-order" type="submit">Place demo order · {money(summary.total)} <FiArrowRight /></button><p className="demo-caption">Address and contact details stay in this page only and are cleared after confirmation.</p></form>}
    </section>
    <aside className="order-summary checkout-summary"><p className="eyebrow">YOUR BEAUTIFUL CHOICES</p><h2>In your bag <span>({items.reduce((sum, item) => sum + item.quantity, 0)})</span></h2><div className="checkout-items">{items.map(({ product: p, quantity }) => <div key={p.id}><Image src={p.images[0].url} alt={p.name} width={55} height={65} /><div><h3>{p.name}</h3><p>Qty {quantity} · {money(p.salePrice || p.price)}</p></div><strong>{money((p.salePrice || p.price) * quantity)}</strong></div>)}</div>
      <form className="coupon-form" onSubmit={applyCoupon}><label className="sr-only" htmlFor="coupon">Gift or discount code</label><input id="coupon" placeholder="Try SPARKLE10" value={coupon} onChange={e => setCoupon(e.target.value)} /><button type="submit">Apply</button></form><p className="coupon-message" role="status">{couponMessage}</p>{promo && <button className="remove-promo" onClick={() => { setPromo(''); setCoupon(''); setCouponMessage('Discount removed.'); }}>Remove {promo} ×</button>}
      <div className="summary-line"><span>Subtotal</span><strong>{money(summary.subtotal)}</strong></div>{summary.discount > 0 && <div className="summary-line discount-line"><span>Your little gift (10%)</span><strong>−{money(summary.discount)}</strong></div>}<div className="summary-line"><span>{express ? 'Express' : 'Standard'} delivery</span><strong>{summary.shipping ? money(summary.shipping) : 'Complimentary'}</strong></div><div className="summary-total"><span>Total</span><strong>{money(summary.total)}</strong></div><p className="demo-caption"><FiLock /> Demo boutique · no real transactions</p>
    </aside></div>
  </main>;
}
