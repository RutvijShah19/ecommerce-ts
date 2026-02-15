import { useContext } from "react";
import dayjs from "dayjs";
import axios from "axios";
import { formatMoney } from "../../utils/money";
import { CartContext } from "../../hooks/useContext/context";
import type { DeliveryOptionType, CartItemType } from "../../types/type";

interface PropsData {
    deliveryOptions: DeliveryOptionType[];
    eachCartItem: CartItemType[];
}

const DeliveryOptions = ({ deliveryOptions, eachCartItem }: PropsData) => {
    const { loadCart } = useContext(CartContext);

    return (
        <div className="delivery-options">
            <div className="delivery-options-title">
                Choose a delivery option:
            </div>

            {
                deliveryOptions.map((deliveryOption) => {

                    const updateDeliveryOption = async () => {
                        try {
                            const response = await axios.put(`/api/cart-items/${eachCartItem.productId}`, {
                                deliveryOptionId: deliveryOption.id
                            })

                            loadCart()

                            console.log('The delivery option updated', response);
                        } catch(error) {
                            console.error('Can not update delivery option', error);
                        }
                    }

                    return (
                        <div onClick={updateDeliveryOption} key={deliveryOption.id} className="delivery-option">
                            <input type="radio" className="delivery-option-input"
                                checked={eachCartItem.deliveryOptionId === deliveryOption.id}
                                onChange={() => {}}
                                name={`delivery-option-${eachCartItem.productId}`} />
                            <div>
                                <div className="delivery-option-date">
                                    {dayjs(deliveryOption.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
                                </div>
                                <div className="delivery-option-price">
                                    {deliveryOption.priceCents === 0 ? "FREE Shipping" : formatMoney(deliveryOption.priceCents)}
                                </div>
                            </div>
                        </div>
                    )
                })
            }
        </div>
    )
}

export default DeliveryOptions;