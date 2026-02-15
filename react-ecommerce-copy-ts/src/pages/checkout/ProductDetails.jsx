import { Fragment, useState } from "react";
import axios from "axios";
import { formatMoney } from "../../utils/money";
import useProductCartUpdate from "../../hooks/useProductCartUpdate";

const ProductDetails = ({ eachCartItem }) => {
    const [isUpdatedClicked, setIsUpdatedClicked] = useState(false);

    const { handleDelete, handleUpdate } = useProductCartUpdate();

    const updateClicked = () => {
        setIsUpdatedClicked(true);
    }
 

    return (
        <Fragment>
            <img className="product-image"
                src={eachCartItem.product.image} />


            <div className="cart-item-details">
                <div className="product-name">
                    {eachCartItem.product.name}
                </div>
                <div className="product-price">
                    {formatMoney(eachCartItem.product.priceCents)}
                </div>
                <div className="product-quantity">
                    <span>
                        Quantity: {
                            isUpdatedClicked && <textarea rows="1" cols="1" onChange={(e) => handleUpdate(eachCartItem?.product?.id, Number(e.target.value))}></textarea>
                        } <span className="quantity-label">{eachCartItem.quantity}</span>
                    </span>
                    <span onClick={updateClicked} className="update-quantity-link link-primary">
                        Update
                    </span>
                    <span onClick={() => handleDelete(eachCartItem?.product?.id)} className="delete-quantity-link link-primary">
                        Delete
                    </span>
                </div>
            </div>
        </Fragment>
    )
}

export default ProductDetails;