import {api} from './api';
import type {Coin, Brand} from '../types/api';

export const adminApi = api.injectEndpoints({
    endpoints: (b) => ({
        getCoins: b.query<Coin[], void>({query: () => '/api/admin/coins'}),
        setCoin: b.mutation<Coin, { denom: number; coin: Coin }>({
            query: (p) => ({
                url: `/api/admin/coins/${p.denom}`,
                method: 'PUT',
                body: p.coin
            })
        }),
        getBrands: b.query<Brand[], void>({query: () => '/api/admin/brands'})
    })
});
export const {useGetCoinsQuery, useSetCoinMutation} = adminApi;
