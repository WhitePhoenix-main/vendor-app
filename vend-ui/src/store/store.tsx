'use client';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import cartReducer from '../features/cart/cartSlice';
import { api } from '../services/api';
export const store = configureStore(
    { reducer: { cart: cartReducer, [api.reducerPath]: api.reducer },
        middleware: (gDM) => gDM().concat(api.middleware) });
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export function Providers({ children }: { children: React.ReactNode }) { return <Provider store={store}>{children}</Provider>; }
