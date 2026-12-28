'use client';
import { useState } from 'react';
import Image from 'next/image';
export default function Slider({ images }: {
    images: {
        url: string;
        alt?: string;
    }[];
}) {
    const [active, setActive] = useState(0);
    const current = images[active] || { url: '/images/collection-1.jpg', alt: 'Jewellery' };
    return <div className="product-gallery"><div className="gallery-main"><Image key={current.url} src={current.url} alt={current.alt || 'Jewellery detail'} fill priority sizes="(max-width: 700px) 90vw, 45vw"/></div>{images.length > 1 && <div className="gallery-thumbs">{images.map((img, index) => <button key={img.url} aria-label={`View product image ${index + 1}`} aria-pressed={active === index} onClick={() => setActive(index)}><Image src={img.url} alt={img.alt || ''} width={70} height={80}/></button>)}</div>}</div>;
}
