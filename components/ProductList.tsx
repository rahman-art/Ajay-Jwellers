import React from 'react';

import ProductCard from './ProductCard';
import { Product } from '@/lib/types';

const ProductList = ({ products, className }: { products: Product[]; className?: string }): JSX.Element => {
  return (
    <ul className={`product-list${className ? ` ${className}` : ''}`}>
      {products.map(prod => (
        <li
          className="product-item"
          key={prod.slug}
        >
          <ProductCard product={prod} />
        </li>
      ))}
    </ul>
  );
};

export default ProductList;
