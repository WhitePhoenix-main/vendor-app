export interface CartLine {
    productId: number;
    name: string;
    brand: string;
    unitPrice: number;
    stock: number;
    qty: number;
}

export interface CartState {
    lines: CartLine[];
}