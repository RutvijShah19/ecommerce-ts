import { useState } from "react";
import { formatMoney } from "../../utils/money";
import AddToCartBtn from "./AddToCartBtn";

import type { ProductType } from "../../types/type";

export const QUANTITY = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

interface ProductProps {
    product: ProductType;
}

const Product = ({ product }: ProductProps) => {
    const [quantity, setQuantity] = useState<number>(1);

    const changeQuantity = (event: React.ChangeEvent<HTMLSelectElement>) => {
        const updatedQuantity = Number(event.target.value);
        setQuantity(updatedQuantity);
    }

    return (
        <div className="product-container">
            <div className="product-image-container">
                <img className="product-image"
                    src={product.image}
                    alt="Product image" />
            </div>

            <div className="product-name limit-text-to-2-lines">
                {product.name}
            </div>

            <div className="product-rating-container">
                <img className="product-rating-stars"
                    src={`/images/ratings/rating-${product.rating.stars * 10}.png`} 
                    alt="Product rating image" />
                <div className="product-rating-count link-primary">
                    {product.rating.count}
                </div>
            </div>

            <div className="product-price">
                {formatMoney(product.priceCents)}
            </div>

            <div className="product-quantity-container">
                <select value={quantity} onChange={(event) => changeQuantity(event)}>
                    {
                        QUANTITY.map((el) => {
                            return (
                                <option key={el} value={el}>{el}</option>
                            );
                        })
                    }
                </select>
            </div>

            <div className="product-spacer"></div>

            <AddToCartBtn key={product.id} productId={product.id} quantity={quantity} />
        </div>
    );
}

export default Product;