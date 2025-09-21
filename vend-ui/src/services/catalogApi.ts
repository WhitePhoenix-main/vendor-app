import {api} from './api';
import type {
    CatalogResponse,
    Brand,
    CartValidateRequest,
    CartValidateResponse,
    CheckoutRequest,
    CheckoutSuccess
} from '../types/api';

export const catalogApi = api.injectEndpoints({
    endpoints: (build) => ({
        getBrands: build.query<Brand[], void>({query: () => '/api/brands'}),
        getCatalog: build.query<CatalogResponse, {
            brandId?: number;
            priceMin?: number;
            priceMax?: number;
            page?: number;
            pageSize?: number
        }>({query: (p) => ({url: '/api/catalog', params: p})}),
        validateCart: build.mutation<CartValidateResponse, CartValidateRequest>({
            query: (body) => ({
                url: '/api/cart/validate',
                method: 'POST',
                body
            })
        }),
        checkout: build.mutation<CheckoutSuccess, CheckoutRequest>({
            query: (body) => ({
                url: '/api/payment/checkout',
                method: 'POST',
                body
            })
        })
    })
});
export const {useGetBrandsQuery, useGetCatalogQuery, useValidateCartMutation, useCheckoutMutation} = catalogApi;
