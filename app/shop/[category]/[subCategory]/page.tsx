import { notFound } from 'next/navigation';
import { getProducts, getCategories, getSubCategories } from '@/lib/helpers';
import FilterList from '@/components/FilterList';
import Catalog from '@/components/Catalog';
import { Product } from '@/lib/types';
const categories = ['women', 'men', 'kids', 'all'];
export async function generateStaticParams() {
    const lists = await Promise.all(categories.map(async (category) => (await getSubCategories(category)).map(sub => ({ category, subCategory: sub.title }))));
    return lists.flat();
}
export default async function Page({ params }: {
    params: {
        category: string;
        subCategory: string;
    };
}) {
    if (!categories.includes(params.category))
        notFound();
    const products = await getProducts(params) as Product[];
    if (!products.length)
        notFound();
    return <main className="atelier-section"><div className="page-heading"><p className="eyebrow">THE LITTLE DETAILS THAT MAKE YOU</p><h1 style={{ textTransform: 'capitalize' }}>{params.subCategory}<em>, beautifully yours.</em></h1></div><FilterList categories={getCategories(params.category)} subCategories={await getSubCategories(params.category, params.subCategory)}/><Catalog products={products}/></main>;
}
