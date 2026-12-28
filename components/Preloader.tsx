'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function Preloader() {
  const [gone, setGone] = useState(false);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setFading(true), 1250);
    const t2 = setTimeout(() => setGone(true), 1900);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  if (gone) return null;

  return (
    <div className={`ajay-preloader${fading ? ' is-fading' : ''}`} aria-hidden={fading}>
      <div className="preloader-mark"><Image src="/images/ajay-logo.png" alt="Ajay Jewellers" width={190} height={232} priority /></div>
      <div className="preloader-line"><i /></div>
    </div>
  );
}
