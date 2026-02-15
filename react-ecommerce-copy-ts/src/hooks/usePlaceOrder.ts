import { useState, useContext } from "react";
import { useNavigate } from "react-router";
import axios from "axios";
import { CartContext } from "./useContext/context";

const usePlaceOrder = () => {
    const [ isOrderSubmitted, setIsOrderSubmitted ] = useState<boolean>(false);
    const navigate = useNavigate();
    const { loadCart } = useContext(CartContext)

    const submitOrder = async () => {
        if(isOrderSubmitted) return;

        try {
            await axios.post('/api/orders')
            setIsOrderSubmitted(true);

            loadCart();
            navigate('/orders');
        } catch(error) {
            console.error('The orde does not go trhough', error);
        } finally {
            setIsOrderSubmitted(false);
        }
    }

    return { submitOrder, isOrderSubmitted };
}

export default usePlaceOrder;