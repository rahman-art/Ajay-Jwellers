'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { FiSearch, FiHeart, FiShoppingBag, FiMenu, FiX, FiHome, FiGrid } from 'react-icons/fi';
import { useStore } from './StoreProvider';

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [pop, setPop] = useState(false);
  const { items } = useStore();
  const count = items.reduce((n, i) => n + i.quantity, 0);

  useEffect(() => setOpen(false), [path]);

  // hide on scroll down, show on scroll up
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > lastY && y > 160) setHidden(true);
      else setHidden(false);
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!count) return;
    setPop(true);
    const t = setTimeout(() => setPop(false), 550);
    return () => clearTimeout(t);
  }, [count]);

  const links: [string, string][] = [
    ['/', 'Home'],
    ['/shop', 'All jewellery'],
    ['/shop/women/necklaces', 'Necklaces'],
    ['/shop/women/earrings', 'Earrings'],
    ['/about', 'Our story'],
  ];

  return (
    <header className={`atelier-header${hidden ? ' is-hidden' : ''}`}>
      <div className="announcement">Ajay Jewellers — a little sparkle, a lasting impression. <span>Discover your everyday favourites →</span></div>
      <div className="atelier-nav">
        <Link className="wordmark" href="/"><Image className="wordmark-logo" src="/images/ajay-emblem.png" alt="Ajay Jewellers" width={44} height={65} priority /></Link>
        <nav aria-label="Main navigation" className={open ? 'nav-links is-open' : 'nav-links'}>
          {links.map(([url, label]) => (
            <Link className={path === url ? 'selected' : ''} href={url} key={url}>{label}</Link>
          ))}
        </nav>
        <div className="nav-tools">
          <Link className="tool" href="/shop" aria-label="Search jewellery"><FiSearch /></Link>
          <Link className="tool" href="/wishlist" aria-label="Wishlist"><FiHeart /></Link>
          <Link className="tool has-badge" href="/bag" aria-label={`Shopping bag, ${count} items`}><FiShoppingBag /><small className={pop ? 'pop' : ''}>{count}</small></Link>
          <button className="tool mobile-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <FiX /> : <FiMenu />}</button>
        </div>
      </div>
      <nav className="mobile-dock" aria-label="Quick navigation">
        <Link href="/" className={path === '/' ? 'active' : ''}><FiHome /><span>Home</span></Link>
        <Link href="/shop" className={path.startsWith('/shop') ? 'active' : ''}><FiGrid /><span>Shop</span></Link>
        <Link href="/wishlist" className={path.startsWith('/wishlist') ? 'active' : ''}><FiHeart /><span>Saved</span></Link>
        <Link href="/bag" className={path.startsWith('/bag') ? 'active' : ''}><FiShoppingBag /><span>Bag{count ? ` (${count})` : ''}</span></Link>
      </nav>
    </header>
  );
}
