import { useContext } from "react";
import useAddToCart from '../../hooks/useAddToCart';
import { CartContext } from '../../hooks/useContext/context';

interface PropsData {
    productId: string;
    quantity: number;
}

const AddToCartBtn = ({ productId, quantity }: PropsData) => {
    const { loadCart } = useContext(CartContext);
    const { handleAddToCart, isAdded, isSubmitting } = useAddToCart(loadCart);

    return (
        <>
            {isAdded && 
                <>
                    <div className="added-to-cart">
                        <img src="images/icons/checkmark.png" />
                        Added
                    </div>
                </>
            }
            <button className="add-to-cart-button button-primary"
                onClick={() => handleAddToCart(productId, quantity)}
                disabled={isSubmitting}>
                {isSubmitting ? 'Adding..' : 'Add to Cart'}
            </button>
        </>
    );
}

export default AddToCartBtn;