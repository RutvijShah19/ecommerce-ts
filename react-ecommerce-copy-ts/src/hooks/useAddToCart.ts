import { useState } from "react";
import axios from "axios";

const useAddToCart = (loadCart: () => Promise<void>) => {
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
    const [isAdded, setIsAdded] = useState<boolean>(false)

    const handleAddToCart = async (productId: string, quantity: number) => {
        if(isSubmitting) return;

        setIsSubmitting(true);

        try {
            const response = await axios.post('/api/cart-items', {
                productId,
                quantity
            })

            if(response.data) {
                setIsAdded(true);
                loadCart();
            }
            console.log(`Item added: ${response}`);
        } catch(error) {
            console.error('failed to add an item', error);
        } finally {
            setIsAdded(false)
            setIsSubmitting(false)
        }
    };

    return {
        handleAddToCart,
        isAdded,
        isSubmitting
    }
}

export default useAddToCart;
