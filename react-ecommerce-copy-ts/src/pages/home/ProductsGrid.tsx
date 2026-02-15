import { useEffect, useState } from 'react';
import Product from './Product';
import type { ProductType } from '../../types/type';

const ProductsGrid = () => {
    const [products, setProducts] = useState<ProductType[]>([]);

    useEffect(() => {
        const fetchProducts = async (url: string) => {
            try {
                const response = await fetch(url);

                const data: ProductType[] = await response.json()
                setProducts(data);
            } catch (error) {
                console.error('Error fetching products:', error);
            }
        }

        fetchProducts('/api/products');
    }, []);

    return (
        <div className="products-grid">
            {
                products.map((product) => {
                    return (
                        <Product key={product.id} product={product} />
                    )
                })}
        </div>
    )
}

export default ProductsGrid;