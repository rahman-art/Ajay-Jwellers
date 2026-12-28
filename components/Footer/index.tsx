import Link from 'next/link';
import Image from 'next/image';
import { FiMapPin, FiClock, FiMail } from 'react-icons/fi';
export default function Footer() {
  return (
    <footer className="atelier-footer">
      <div className="foot-top">
        <div className="foot-brand">
          <Link className="wordmark" href="/"><Image src="/images/ajay-emblem.png" alt="Ajay Jewellers" width={58} height={86} /></Link>
          <p>Little luxuries. Lasting feelings.<br />A little sparkle for every chapter.</p>
          <div className="payment-logos"><span>UPI</span><span>VISA</span><span>Wallet</span><span>COD</span></div>
          <small>Payment methods shown for demo checkout.</small>
        </div>
        <div>
          <h3>The collection</h3>
          <Link href="/shop">All jewellery</Link>
          <Link href="/shop/all/necklaces">Necklaces</Link>
          <Link href="/shop/all/earrings">Earrings</Link>
          <Link href="/shop/all/rings">Rings</Link>
          <Link href="/shop/all/bracelets">Bracelets</Link>
        </div>
        <div>
          <h3>The boutique</h3>
          <Link href="/wishlist">Saved favourites</Link>
          <Link href="/bag">Your shopping bag</Link>
          <Link href="/orders">Demo orders</Link>
          <Link href="/about">Our story</Link>
          <Link href="/contact">Help &amp; care</Link>
        </div>
        <div className="foot-contact">
          <h3>Visit us</h3>
          <p><FiMapPin /> Ajay Jewellers, main bazaar road<br />Mon – Sat · 11 am – 8 pm</p>
          <p><FiMail /> hello@ajayjewellers.shop</p>
          <Link className="foot-visit-btn" href="/contact"><FiClock /> Plan your visit</Link>
        </div>
      </div>
      <div className="footer-signoff"><span className="signoff-star" aria-hidden="true">✦</span>Wear what makes you feel like <em>you.</em></div>
      <div className="footer-base"><span>© 2026 Ajay Jewellers. A demonstration boutique.</span><span>Thoughtfully styled. Beautifully you.</span></div>
    </footer>
  );
}
