'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { FiHeart, FiArrowUpRight, FiEye, FiShoppingBag, FiX, FiCheck } from 'react-icons/fi';
import { Product } from '@/lib/types';
import { money } from '@/lib/checkout';
import { useStore } from '../StoreProvider';

export default function ProductCard({ product: p }: { product: Product }) {
  const { add, wish, wishes, items } = useStore();
  const [opened, setOpened] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const saved = wishes.includes(p.id);
  const inBag = items.some(item => item.product.id === p.id);
  const discount = p.salePrice ? Math.round((1 - p.salePrice / p.price) * 100) : 0;
  const image = p.images[0]?.url || '/images/collection-1.jpg';

  function preview() { setOpened(true); dialog.current?.showModal(); }
  function close() { dialog.current?.close(); setOpened(false); }

  return <>
    <article className="lux-card">
      <div className="lux-card-visual">
        <Link href={`/product/${p.slug}`} className="lux-image-link" aria-label={`Explore ${p.name}`}>
          <Image src={image} alt={p.images[0]?.alt || p.name} fill sizes="(max-width: 600px) 48vw, (max-width: 1000px) 32vw, 24vw" />
        </Link>
        <div className="lux-label"><span>✦</span> {p.bestseller ? 'THE MOST LOVED' : p.featured ? 'EDITOR’S PICK' : 'THE SIGNATURE EDIT'}</div>
        <div className="lux-card-tools">
          <button className={saved ? 'is-saved' : ''} onClick={() => wish(p.id)} aria-label={`${saved ? 'Unsave' : 'Save'} ${p.name}`} aria-pressed={saved}><FiHeart /></button>
          <button onClick={preview} aria-label={`Quick view ${p.name}`}><FiEye /></button>
        </div>
        <button className="lux-preview" onClick={preview}>Take a closer look <FiArrowUpRight /></button>
        {discount > 0 && <span className="lux-discount">{discount}%<small>OFF</small></span>}
        <span className="lux-image-caption">THE ART OF EVERYDAY ADORNMENT</span>
      </div>
      <div className="lux-card-content">
        <div className="lux-card-meta"><span>{p.subCategory}</span><span className="mini-sparkle">✧</span></div>
        <Link href={`/product/${p.slug}`}><h3>{p.name}</h3></Link>
        <p className="lux-card-description">A little detail. A signature feeling.</p>
        <div className="lux-card-pricing"><strong>{money(p.salePrice || p.price)}</strong>{!!p.salePrice && <del>{money(p.price)}</del>}</div>
        <div className="lux-card-bottom"><span className="finish-dot" aria-hidden="true" /><span>Curated with love</span><button onClick={() => add(p)} aria-label={`Add ${p.name} to bag`}>{inBag ? <FiCheck /> : <FiShoppingBag />}<span>{inBag ? 'Add another' : 'Add to bag'}</span></button></div>
      </div>
    </article>
    <dialog ref={dialog} className="quick-dialog" aria-label={`Quick view: ${p.name}`} onClose={() => setOpened(false)} onClick={event => { if (event.target === event.currentTarget) close(); }}>
      {opened && <div className="quick-dialog-grid">
        <button className="dialog-close" onClick={close} aria-label="Close quick view"><FiX /></button>
        <div className="quick-dialog-image"><Image src={image} alt={p.name} fill sizes="(max-width: 650px) 90vw, 40vw" /></div>
        <div className="quick-dialog-copy"><p className="eyebrow">A CLOSER LOOK / {p.subCategory}</p><h2>{p.name}</h2><div className="lux-card-pricing"><strong>{money(p.salePrice || p.price)}</strong>{!!p.salePrice && <del>{money(p.price)}</del>}</div><p>{p.description}</p><button className="atelier-button" onClick={() => { add(p); close(); }}>Add to your bag <FiShoppingBag /></button><Link className="text-link" href={`/product/${p.slug}`} onClick={close}>Explore all the details ↗</Link></div>
      </div>}
    </dialog>
  </>;
}
