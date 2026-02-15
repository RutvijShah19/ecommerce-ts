import { createContext, useContext } from "react";
import type { CartItemType } from "../../types/type";

export interface CartContextType {
    cart: CartItemType[];
    loadCart: () => Promise<void>;
    isLoading: boolean;
    error: string | null;
}
export const CartContext = createContext<CartContextType | undefined>(undefined);


export const useCart = () => {
    const context = useContext(CartContext);

    if(!context) {
        throw new Error("useCart must be used within a CartProvider");
    }

    return context;
}