import Wishlist from '@/components/Wishlist';
import { getProducts } from '@/lib/helpers';
import { Product } from '@/lib/types';
export default async function Page() { return <Wishlist products={await getProducts() as Product[]}/>; }
