export interface CatalogItemDto { id: number; name: string; brand: string; price: number; stock: number; isActive: boolean; }
export interface CatalogResponse { items: CatalogItemDto[]; total: number; minPrice: number; maxPrice: number; }
export interface Brand { id: number; name: string; }
export interface CartLineDto { productId: number; qty: number; }
export interface CartValidateRequest { lines: CartLineDto[]; }
export interface CartValidateResponse { ok: boolean; error?: string | null; total: number; errors: string[]; }
export interface CheckoutRequest { lines: CartLineDto[]; coins: Record<number, number>; }
export interface CheckoutSuccess { orderId: number; change: Record<number, number>; message: string; }
export interface CheckoutError { error: string; details: string; }
export interface Coin { denomination: number; quantity: number; }
