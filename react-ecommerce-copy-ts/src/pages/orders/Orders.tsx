import { useState, useEffect, useContext, Fragment } from 'react';
import { Link } from 'react-router';
import dayjs from 'dayjs';

import useAddToCart from '../../hooks/useAddToCart';
import Header from '../../components/Header';
import OrderHeader from './OrderHeader';

import { CartContext } from '../../hooks/useContext/context';
import './Orders.css';

import type { OrderType } from '../../types/type';

const Orders = () => {
    const [orders, setOrders] = useState<OrderType[]>([]);

    useEffect(() => {
        const fetchData = async (url: string, setter: React.Dispatch<React.SetStateAction<OrderType[]>>) => {
            try {
                const response = await fetch(url);
                setter(await response.json());
            } catch (error) {
                console.error('Error fetching products:', error);
            }
        }

        fetchData('/api/orders?expand=products', setOrders)
    }, []);

    const { loadCart } = useContext(CartContext);
    const { handleAddToCart } = useAddToCart(loadCart);

    return (
        <>
            <title>Orders</title>
            <link rel="icon" type="image/svg+xml" href="orders-favicon.png" />

            <Header />
            <div className="orders-page">
                <div className="page-title">Your Orders</div>

                <div className="orders-grid">
                    {
                        orders.map((order) => {
                            return (
                                <div key={order.id} className="order-container">

                                    <OrderHeader order={order} />

                                    <div className="order-details-grid">
                                        {order?.products?.map((product) => {
                                            return (
                                                <Fragment key={product?.productId}>
                                                    <div className="product-image-container">
                                                        <img src={product.product.image} />
                                                    </div>

                                                    <div className="product-details">
                                                        <div className="product-name">
                                                            {product.product.name}
                                                        </div>
                                                        <div className="product-delivery-date">
                                                            Arriving on: {dayjs(product.estimatedDeliveryTimeMs).format('MMMM D')}
                                                        </div>
                                                        <div className="product-quantity">
                                                            Quantity: {product.quantity}
                                                        </div>
                                                        <button onClick={() => handleAddToCart(product.productId, 1)} className="buy-again-button button-primary">
                                                            <img className="buy-again-icon" src="images/icons/buy-again.png" />
                                                            <span className="buy-again-message">Add to Cart</span>
                                                        </button>
                                                    </div>

                                                    <div className="product-actions">
                                                        <Link to={`/tracking/${order.id}/${product.productId}`}>
                                                            <button className="track-package-button button-secondary">
                                                                Track package
                                                            </button>
                                                        </Link>
                                                    </div>
                                                </Fragment>
                                            )
                                        })}
                                    </div>
                                </div>
                            )
                        })
                    }
                </div>
            </div>
        </>
    );
}

export default Orders;