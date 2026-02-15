import { useContext } from "react";
import dayjs from "dayjs";
import CartItem from "./CartItem";
import { CartContext } from "../../hooks/useContext/context";
import type { DeliveryOptionType, CartItemType } from "../../types/type";

interface PropsData {
    deliveryOptions: DeliveryOptionType[];
}

const OrderSummary = ({ deliveryOptions }: PropsData) => {
    const { cart } = useContext(CartContext);

    return (
        <div className="order-summary">
            {
                deliveryOptions.length > 0 && cart.map((each: CartItemType) => {
                    const selectedDeliveryOption = deliveryOptions.find((deliveryOption) => {
                        return deliveryOption.id === each.deliveryOptionId
                    })

                    return (
                        <div key={each.productId} className="cart-item-container">
                            <div className="delivery-date">
                                Delivery date: {dayjs(selectedDeliveryOption?.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
                            </div>

                            <CartItem deliveryOptions={deliveryOptions} eachCartItem={each} />                            
                        </div>
                    )
                })
            }
        </div>
    )
}

export default OrderSummary;