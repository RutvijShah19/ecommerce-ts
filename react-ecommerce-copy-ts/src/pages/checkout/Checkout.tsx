import { useState, useEffect, useContext } from 'react';
import Header from '../../components/Header';
import './Checkout.css';
import './Checkout-header.css';
import OrderSummary from './OrderSummary';
import PaymentSummary from './PaymentSummary';
import { CartContext } from '../../hooks/useContext/context';

import type { DeliveryOptionType, PaymentType } from '../../types/type';

const Checkout: React.FC = () => {
    const [deliveryOptions, setDeliveryOptions] = useState<DeliveryOptionType[]>([]);
    const [paymentSummary, setPaymentSummary] = useState<PaymentType | null>(null);
    const { cart } = useContext(CartContext);

    useEffect(() => {
        const fetchData = async (url: string, setter: React.Dispatch<React.SetStateAction<DeliveryOptionType[]>>) => {
            try {
                const response = await fetch(url);
                const data = await response.json();
                setter(data);
            } catch (error) {
                console.error('Error fetching products:', error);
            }
        }

        fetchData('/api/delivery-options?expand=estimatedDeliveryTime', setDeliveryOptions);
    }, []);

    useEffect(() => {
        const fetchData = async (url: string, setter: React.Dispatch<React.SetStateAction<PaymentType>>) => {
            try {
                const response = await fetch(url);
                const data = await response.json();
                setter(data);
            } catch (error) {
                console.error('Error fetching products:', error);
            }
        }

        fetchData('/api/payment-summary', setPaymentSummary);
    }, [cart]);

    return (
        <>
            <title>Checkout</title>
            <link rel="icon" type="image/svg+xml" href="cart-favicon.png" />

            <Header />

            <div className="checkout-page">
                <div className="page-title">Review your order</div>

                <div className="checkout-grid">
                    <OrderSummary deliveryOptions={deliveryOptions} />

                    <PaymentSummary paymentSummary={paymentSummary} />
                </div>
            </div>
        </>
    );
}

export default Checkout;