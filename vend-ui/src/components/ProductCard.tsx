'use client';
import {CatalogItemDto} from '../types/api';
import {useAppDispatch} from '../store/hooks';
import {addToCart} from '../features/cart/cartSlice';

export default function ProductCard({p}: { p: CatalogItemDto }) {
    const dispatch = useAppDispatch();
    const disabled = p.stock <= 0;
    return (
        <div className="card">
            <h4>{p.name}</h4>
            <div>{p.brand}</div>
            <div style={{margin: '8px 0'}}><b>{p.price} ₽</b></div>
            <button disabled={disabled} className={disabled ? '' : 'primary'} onClick={() => dispatch(addToCart({
                productId: p.id,
                name: p.name,
                brand: p.brand,
                unitPrice: p.price,
                stock: p.stock,
                qty: 1
            }))}>
                {disabled ? 'Закончился' : 'Выбрать'}
            </button>
        </div>
    );
}
