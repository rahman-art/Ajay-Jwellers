import Link from 'next/link';
import Image from 'next/image';
import { sampleProducts } from '@/lib/catalog';
import ProductList from '@/components/ProductList';
import { FadeIn, FadeInStagger } from '@/components/FadeIn';
import { FiTruck, FiAward, FiShield, FiGift } from 'react-icons/fi';

const categories = [
  { name: 'Necklaces', image: 'golden-necklace', note: 'Layered moments, close to your heart' },
  { name: 'Earrings', image: 'earrings', note: 'A little face-framing magic' },
  { name: 'Rings', image: 'statement-ring', note: 'Small circles. Big feelings.' },
  { name: 'Bracelets', image: 'bracelet', note: 'The finishing touch' },
];

export default function Home() {
  return <main>
    <section className="stage-hero">
      <div className="stage-bg"><Image src="/images/jewels/golden-necklace.jpg" alt="" fill priority sizes="100vw" /></div>
      <div className="stage-veil" aria-hidden="true" />
      <span className="stage-spark s1" aria-hidden="true">✦</span>
      <span className="stage-spark s2" aria-hidden="true">✧</span>
      <span className="stage-spark s3" aria-hidden="true">✦</span>
      <div className="stage-content">
        <FadeIn>
          <p className="stage-eyebrow"><span className="stage-star">✦</span> AJAY JEWELLERS — THE NEW ROMANTICS COLLECTION</p>
          <h1 className="stage-title">Not just worn.<br />Felt. Loved.<br /><em>Remembered.</em></h1>
          <p className="stage-sub">Little luxuries for the moments that are yours alone. A curated edit of everyday pieces, made to be kept.</p>
          <div className="stage-actions">
            <Link className="stage-btn stage-btn-solid" href="/shop">Shop the collection <span>↗</span></Link>
            <Link className="stage-btn stage-btn-ghost" href="/about">Our little story</Link>
          </div>
          <div className="stage-stats">
            <div><strong>16</strong><span>curated pieces</span></div>
            <div><strong>4</strong><span>everyday collections</span></div>
            <div><strong>100%</strong><span>made to be kept</span></div>
          </div>
        </FadeIn>
      </div>
      <div className="stage-cue" aria-hidden="true"><span>SCROLL</span><i /></div>
    </section>

    <div className="sparkle-ribbon"><div aria-hidden="true">{Array.from({ length: 4 }, (_, i) => <span key={i}>EVERYDAY, EXTRAORDINARY <b>✦</b> A LITTLE MORE YOU <b>✦</b> MADE FOR YOUR MOMENTS <b>✦</b></span>)}</div><span className="sr-only">Everyday, extraordinary. A little more you. Made for your moments.</span></div>

    <FadeIn><section className="atelier-section">
      <div className="section-heading"><div><p className="eyebrow">A JEWELLERY BOX FULL OF POSSIBILITY</p><h2>What speaks to <em>you?</em></h2></div><Link className="text-link" href="/shop">Explore every little thing ↗</Link></div>
      <div className="cat-bento">
        <Link href="/shop/all/necklaces" className="cat-tile large tall"><Image src="/images/jewels/golden-necklace.jpg" alt="Necklaces" fill sizes="(max-width: 600px) 100vw, 50vw" /><span className="cat-no">01</span><span className="cat-arrow">↗</span><span className="cat-label"><h3>Necklaces</h3><p>{categories[0].note}</p></span></Link>
        <Link href="/shop/all/earrings" className="cat-tile"><Image src="/images/jewels/earrings.jpg" alt="Earrings" fill sizes="(max-width: 600px) 50vw, 25vw" /><span className="cat-no">02</span><span className="cat-arrow">↗</span><span className="cat-label"><h3>Earrings</h3><p>{categories[1].note}</p></span></Link>
        <Link href="/shop/all/rings" className="cat-tile"><Image src="/images/jewels/statement-ring.jpg" alt="Rings" fill sizes="(max-width: 600px) 50vw, 25vw" /><span className="cat-no">03</span><span className="cat-arrow">↗</span><span className="cat-label"><h3>Rings</h3><p>{categories[2].note}</p></span></Link>
        <Link href="/shop/all/bracelets" className="cat-tile"><Image src="/images/jewels/bracelet.jpg" alt="Bracelets" fill sizes="(max-width: 600px) 50vw, 25vw" /><span className="cat-no">04</span><span className="cat-arrow">↗</span><span className="cat-label"><h3>Bracelets</h3><p>{categories[3].note}</p></span></Link>
      </div>
    </section></FadeIn>

    <FadeIn><section className="atelier-section best-edit">
      <div className="section-heading"><div><p className="eyebrow">THE LOVE-AT-FIRST-SIGHT LINEUP</p><h2>Meet your new <em>favourites.</em></h2></div><Link href="/shop" className="text-link">Shop the whole edit ↗</Link></div>
      <ProductList products={sampleProducts.slice(0, 8)} />
      <div className="collection-bottom"><span>Something lovely is always around the corner.</span><Link href="/shop" className="outline-button">Discover all 16 pieces ↗</Link></div>
    </section></FadeIn>

    <FadeIn><section className="atelier-section" style={{ paddingTop: 0 }}>
      <div className="section-heading"><div><p className="eyebrow">FRESH OFF THE VITRINE</p><h2>The new <em>arrivals.</em></h2></div><span className="strip-note">← DRAG / SCROLL →</span></div>
      <ProductList products={sampleProducts.slice(4, 12)} className="strip" />
    </section></FadeIn>

    <FadeIn><section className="promise-band">
      <div className="promise"><FiTruck /><h3>Free delivery</h3><p>On product subtotals of Rs. 3,500 or more.</p></div>
      <div className="promise"><FiAward /><h3>Everyday &amp; occasion</h3><p>Quiet classics to statement moments.</p></div>
      <div className="promise"><FiGift /><h3>Gift-ready</h3><p>Beautifully packaged, thoughtfully delivered.</p></div>
      <div className="promise"><FiShield /><h3>Made to be kept</h3><p>Little luxuries, lasting feelings.</p></div>
    </section></FadeIn>

    <FadeIn><section className="quote-band">
      <span className="quote-star" aria-hidden="true">✦</span>
      <blockquote>Life is in the details. <em>Make yours beautiful.</em></blockquote>
      <cite>— THE AJAY JEWELLERS HOUSE</cite>
    </section></FadeIn>

    <FadeIn><section className="gifting-editorial">
      <div className="gift-editorial-image"><Image src="/images/jewels/statement-ring.jpg" alt="A delicate ring, a thoughtful jewellery gift" fill sizes="(max-width: 700px) 100vw, 50vw" /><span>LOVE, IN THE LITTLE THINGS.</span></div>
      <div className="gift-editorial-copy"><span className="gift-flower" aria-hidden="true">✳</span><p className="eyebrow">FOR THEM. FOR YOU. JUST BECAUSE.</p><h2>Some feelings<br />deserve a little<br /><em>sparkle.</em></h2><p>A birthday. A new beginning. A very ordinary Tuesday. Find the piece that says what words can’t.</p><Link className="atelier-button" href="/shop">Find a thoughtful little gift ↗</Link><div className="gift-signature">With love, Ajay Jewellers.</div></div>
    </section></FadeIn>

    <FadeIn><section className="atelier-section boutique-notes"><div><span>01</span><h3>Your style, your story.</h3><p>Layer your favourites and make every combination your own.</p></div><div><span>02</span><h3>The joy of a little detail.</h3><p>From quiet classics to statement moments, there’s a piece for you.</p></div><div><span>03</span><h3>Try the whole experience.</h3><p>Explore our demo checkout, from your first favourite to your final receipt.</p><Link href="/bag">Take a look at your bag ↗</Link></div></section></FadeIn>
  </main>;
}
