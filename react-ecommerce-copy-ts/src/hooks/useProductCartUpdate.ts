import { useState, useContext } from "react";
import axios from "axios";

import { CartContext } from "./useContext/context";

const useProductCartUpdate = () => {
    const [isDeleted, setIsDeleted] = useState<boolean>(false);
    const [isUpdated, setIsUpdated] = useState<boolean>(false);

    const { loadCart } = useContext(CartContext);

    const handleDelete = async (productId: string) => {
        if(isDeleted) return;

        try {
            const response = await axios.delete(`/api/cart-items/${productId}`);
            console.log(`The item is deleted ${response}`)
            setIsDeleted(true);

            loadCart();
        } catch(error) {
            console.error(`The item is not deleted ${error}`)
        } finally {
            setIsDeleted(false);
        }
    }

    const handleUpdate = async (productId: string, quantity: number) => {
        if(isUpdated) return;

        try {
            const response = await axios.put(`/api/cart-items/${productId}`, {
                productId,
                quantity
            });
            console.log(`The item is deleted ${response}`)
            setIsUpdated(true);

            await loadCart();
        } catch(error) {
            console.error(`The item is not updated ${error}`)
        } finally {
            setIsDeleted(false);
        }
    }

    return { handleDelete, handleUpdate }

}

export default useProductCartUpdate;