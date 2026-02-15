export interface ProductType {
    id: string;
    image: string;
    name: string;
    priceCents: number;
    keywords: string[];
    rating: {
        stars: number;
        count: number;
    };
}

export interface CartItemType {
    productId: string;
    quantity: number;
    deliveryOptionId: string;
    estimatedDeliveryTimeMs: number;
}

export interface DeliveryOptionType {
    id: string;
    deliveryDays: number;
    priceCents: number;
}

export interface OrderType {
    id: string;
    orderTimeMs: number;
    totalCostCents: number;
    products?: ProductType[];
}

export interface PaymentType {
    totalItems: number;
    productCostCents: number;
    shippingCostCents: number;
    totalCostBeforeTaxCents: number;
    taxCents: number;
    totalCostCents: number;
}