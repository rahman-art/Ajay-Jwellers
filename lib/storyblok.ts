// Compatibility exports: the storefront now uses only the bundled static catalog.
import { sampleProducts } from './catalog';
import { InstagramPost } from './types';

export async function getAllProducts() {
  return sampleProducts;
}

export async function getAllInstagramPosts(): Promise<InstagramPost[]> {
  return sampleProducts.slice(0, 6).map(product => product.images[0]);
}
