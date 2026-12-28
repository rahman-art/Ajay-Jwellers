import Catalog from '@/components/Catalog';
import { getProducts } from '@/lib/helpers';
import { Product } from '@/lib/types';
export const metadata = { title: 'All jewellery' };
export default async function Shop() { return <main className="atelier-section shop-page"><div className="page-heading"><p className="eyebrow">AJAY JEWELLERS COLLECTION</p><h1>Something beautifully <em>you.</em></h1><p>From subtle accents to statement pieces. Find your next forever favourite.</p></div><Catalog products={await getProducts() as Product[]}/></main>; }
