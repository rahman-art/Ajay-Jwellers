import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProducts } from '@/lib/helpers';
import { Product } from '@/lib/types';
import Slider from './components/slider';
import ProductPurchase from '@/components/ProductPurchase';
import ProductList from '@/components/ProductList';
export async function generateStaticParams() { return (await getProducts() as Product[]).map(p => ({ slug: p.slug })); }
export default async function ProductDetails({ params }: {
    params: {
        slug: string;
    };
}) { const p = await getProducts({ slug: params.slug }) as Product | undefined; if (!p)
    notFound(); const related = (await getProducts() as Product[]).filter(x => x.id !== p.id && x.subCategory === p.subCategory).slice(0, 4); return <main className="atelier-section"><div className="breadcrumbs"><Link href="/shop">All jewellery</Link> / {p.name}</div><div className="detail-grid"><div className="detail-gallery"><Slider images={p.images}/></div><div className="detail-copy"><p className="eyebrow">{p.subCategory} / AJAY JEWELLERS EDIT</p><h1>{p.name}</h1><div className="detail-price">Rs. {(p.salePrice || p.price).toLocaleString('en-IN')}{!!p.salePrice && <del>Rs. {p.price.toLocaleString('en-IN')}</del>}</div><p>{p.description}</p><ProductPurchase product={p}/><details open><summary>The details</summary><p>A piece for {p.category === 'unisex' ? 'everyone' : p.category}. Part of our static demonstration catalog. Product imagery, prices and descriptions are illustrative.</p></details><details><summary>Care for your jewellery</summary><p>Store separately in a dry pouch. Avoid perfumes, water and harsh chemicals. Gently wipe with a soft cloth after wearing.</p></details><details><summary>Ordering & delivery</summary><p>Explore our three-step demo checkout with UPI, card, wallet and cash-on-delivery options. No payment is taken. Standard demo delivery is free on product subtotals of Rs. 3,500 or more.</p></details></div></div>{!!related.length && <section className="related"><div className="section-heading"><h2>A beautiful <em>pairing.</em></h2></div><ProductList products={related}/></section>}</main>; }
