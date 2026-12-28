import { notFound } from 'next/navigation';
import { getProducts, getCategories, getSubCategories } from '@/lib/helpers';
import FilterList from '@/components/FilterList';
import Catalog from '@/components/Catalog';
import { Product } from '@/lib/types';
const categories = ['women', 'men', 'kids', 'all'];
export function generateStaticParams() { return categories.map(category => ({ category })); }
export default async function Page({ params }: {
    params: {
        category: string;
    };
}) {
    if (!categories.includes(params.category))
        notFound();
    const products = await getProducts({ category: params.category }) as Product[];
    return <main className="atelier-section"><div className="page-heading"><p className="eyebrow">AJAY JEWELLERS COLLECTION</p><h1>{params.category === 'all' ? 'All jewellery' : `Jewellery for ${params.category}`}<em>.</em></h1></div><FilterList categories={getCategories(params.category)}/><Catalog products={products}/></main>;
}
