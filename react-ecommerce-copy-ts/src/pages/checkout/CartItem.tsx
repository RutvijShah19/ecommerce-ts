import DeliveryOptions from "./DeliveryOptions";
import ProductDetails from "./ProductDetails";
import type { DeliveryOptionType, CartItemType } from "../../types/type";

interface PropsData {
    deliveryOptions: DeliveryOptionType[];
    eachCartItem: CartItemType[];
}

const CartItem = ({ deliveryOptions, eachCartItem }: PropsData) => {
    return (
        <div className="cart-item-details-grid">
            <ProductDetails eachCartItem={eachCartItem} />

            <DeliveryOptions deliveryOptions={deliveryOptions} eachCartItem={eachCartItem} />
        </div>
    )
}

export default CartItem;