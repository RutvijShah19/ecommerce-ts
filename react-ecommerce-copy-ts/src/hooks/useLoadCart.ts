import { useState, useEffect } from "react";
import type { CartItemType } from "../types/type";

const useLoadCart = () => {
    const [cart, setCart] = useState<CartItemType[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const loadCart = async (): Promise<void> => {
        setIsLoading(true)
        setError(null);
        try {
            const response = await fetch('/api/cart-items?expand=product');
            setCart(await response.json());
        } catch(err) {
            const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
            setError(errorMessage);
            console.error('Error fetching products:', error);
        } finally {
            setIsLoading(false)
        }
    };

    useEffect(() => {
        loadCart();
    })

    return {
        cart,
        loadCart,
        isLoading,
        error
    };
}

export default useLoadCart;