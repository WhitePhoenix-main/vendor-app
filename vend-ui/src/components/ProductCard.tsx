'use client';
import { CatalogItemDto } from '../types/api';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { addToCart } from '../features/cart/cartSlice';

export default function ProductCard({ p }: { p: CatalogItemDto }) {
    const dispatch = useAppDispatch();

    // есть ли позиция в корзине
    const line = useAppSelector(s => s.cart.lines.find(l => l.productId === p.id));
    const isSelected = !!line && line.qty > 0;

    const isOutOfStock = p.stock <= 0;
    const isDisabled = isOutOfStock || isSelected;

    return (
        <div className="card">
            <h4>{p.name}</h4>
            <div>{p.brand}</div>
            <div style={{ margin: '8px 0' }}>
                <b>{p.price} ₽</b>
            </div>

            <button
                disabled={isDisabled}
                aria-pressed={isSelected}
                className={isSelected ? 'selected' : isOutOfStock ? '' : 'primary'}
                onClick={() => {
                    if (!isSelected && !isOutOfStock) {
                        dispatch(
                            addToCart({
                                productId: p.id,
                                name: p.name,
                                brand: p.brand,
                                unitPrice: p.price,
                                stock: p.stock,
                                qty: 1,
                            })
                        );
                    }
                }}
            >
                {isOutOfStock ? 'Закончился' : isSelected ? 'Выбрано' : 'Выбрать'}
            </button>

            <style jsx>{`
        /* локальный стиль для состояния "Выбран" */
        .selected {
          background: #22c55e;   /* зелёная как в примере */
          border: 1px solid #22c55e;
          color: #fff;
          cursor: default;
        }
        .selected:disabled {
          opacity: 1;            /* не бледнить зелёную */
        }
      `}</style>
        </div>
    );
}

