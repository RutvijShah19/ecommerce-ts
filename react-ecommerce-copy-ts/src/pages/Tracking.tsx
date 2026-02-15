import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router';
import dayjs from 'dayjs';
import Header from '../components/Header';
import './Tracking.css';
import type { OrderType } from '../types/type';

const Tracking: React.FC = () => {
    const { orderId, productId } = useParams();
    const [ orderData, setOrderData ] = useState<OrderType | null>(null);

    useEffect(() => {
        const fetchOrderData = async (url: string) => {
            try {
                const response = await fetch(url);
                setOrderData(await response.json());
            } catch(error) {
                console.error('Error fetching orders data:', error);
            }
        }

        fetchOrderData(`/api/orders/${orderId}?expand=products`)
    }, [orderId]);

    if(!orderData) return null;

    const selectedProduct = orderData.products?.find((product) => product.productId === productId);
    const totalDeliveryTimeMs = selectedProduct?.estimatedDeliveryTimeMs - orderData.orderTimeMs;
    const timePassedMs = dayjs().valueOf() - orderData.orderTimeMs;
    const deliveryPercent = (timePassedMs / totalDeliveryTimeMs);

    const progress = deliveryPercent > 100 ? 100 : 50;

    return (
        <>
            <title>Tracking</title>
            <link rel="icon" type="image/svg+xml" href="tracking-favicon.png" />

            <Header />
            <div className="tracking-page">
                <div className="order-tracking">
                    <Link className="back-to-orders-link link-primary" href="/orders">
                        View all orders
                    </Link>

                    <div className="delivery-date">
                        Arriving on {dayjs(orderData.orderTimeMs).format('dddd, MMMM D')}
                    </div>

                    <div className="product-info">
                        {selectedProduct.product.name}
                    </div>

                    <div className="product-info">
                        Quantity: {selectedProduct.quantity}
                    </div>

                    <img className="product-image" src={`/${selectedProduct.product.image}`} />

                    <div className="progress-labels-container">
                        <div className="progress-label">
                            Preparing
                        </div>
                        <div className="progress-label current-status">
                            Shipped
                        </div>
                        <div className="progress-label">
                            Delivered
                        </div>
                    </div>

                    <div className="progress-bar-container">
                        <div className="progress-bar" style={{ width: `${progress}`}}></div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Tracking;