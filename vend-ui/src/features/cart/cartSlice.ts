import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import type {CartLine, CartState} from './types';

const initialState: CartState = {lines: []};
const slice = createSlice({
    name: 'cart', initialState,
    reducers: {
        addToCart(state, action: PayloadAction<CartLine>) {
            const i = state.lines.findIndex(l => l.productId === action.payload.productId);
            if (i >= 0) {
                const nextQty = Math.min(state.lines[i].qty + 1, state.lines[i].stock);
                state.lines[i].qty = nextQty;
            } else {
                state.lines.push({...action.payload, qty: 1});
            }
        },
        setQty(state, action: PayloadAction<{ productId: number; qty: number }>) {
            const l = state.lines.find(x => x.productId === action.payload.productId);
            if (!l) return;
            l.qty = Math.max(1, Math.min(action.payload.qty, l.stock));
        },
        removeLine(state, action: PayloadAction<number>) {
            state.lines = state.lines.filter(l => l.productId !== action.payload);
        },
        clear(state) {
            state.lines = [];
        }
    }
});
export const {addToCart, setQty, removeLine, clear} = slice.actions;
export default slice.reducer;
