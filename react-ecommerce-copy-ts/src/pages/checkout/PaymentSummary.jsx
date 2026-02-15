import { formatMoney } from "../../utils/money";
import usePlaceOrder from "../../hooks/usePlaceOrder";

const PaymentSummary = ({ paymentSummary }) => {
    const { submitOrder, isOrderSubmitted } = usePlaceOrder();

    return (
        <div className="payment-summary">
            <div className="payment-summary-title">
                Payment Summary
            </div>

            {
                paymentSummary && (
                    <>
                        <div className="payment-summary-row">
                            <div>Items (totalItems):</div>
                            <div className="payment-summary-money">{formatMoney(paymentSummary?.productCostCents)}</div>
                        </div>

                        <div className="payment-summary-row">
                            <div>Shipping &amp; handling:</div>
                            <div className="payment-summary-money">{formatMoney(paymentSummary?.shippingCostCents)}</div>
                        </div>

                        <div className="payment-summary-row subtotal-row">
                            <div>Total before tax:</div>
                            <div className="payment-summary-money">{formatMoney(paymentSummary?.totalCostBeforeTaxCents)}</div>
                        </div>

                        <div className="payment-summary-row">
                            <div>Estimated tax (10%):</div>
                            <div className="payment-summary-money">{formatMoney(paymentSummary?.taxCents)}</div>
                        </div>

                        <div className="payment-summary-row total-row">
                            <div>Order total:</div>
                            <div className="payment-summary-money">{formatMoney(paymentSummary?.totalCostCents)}</div>
                        </div>

                        <button onClick={submitOrder} disabled={isOrderSubmitted} className="place-order-button button-primary">
                            {isOrderSubmitted ? 'Processing...' : 'Place your order'}
                        </button>
                    </>
                )
            }
        </div>
    )
}

export default PaymentSummary;