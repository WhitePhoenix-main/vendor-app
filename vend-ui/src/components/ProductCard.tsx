'use client';
import { useMemo, useState } from 'react';
import { CatalogItemDto } from '../types/api';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { addToCart } from '../features/cart/cartSlice';

export default function ProductCard({ p }: { p: CatalogItemDto }) {
    const dispatch = useAppDispatch();

    // корзина / стейты
    const line = useAppSelector(s => s.cart.lines.find(l => l.productId === p.id));
    const isSelected = !!line && line.qty > 0;
    const isOutOfStock = p.stock <= 0;
    const isDisabled = isOutOfStock || isSelected;

    // картинка + graceful fallback
    const [imgError, setImgError] = useState(false);
    const src = `/images/products/${p.id}.jpg`; // положи изображения сюда

    // инициалы для плейсхолдера
    const initials = useMemo(() => {
        const a = (p.brand ?? '').trim();
        const b = (p.name ?? '').trim();
        const ch1 = a ? a[0] : '';
        const ch2 = b ? b[0] : '';
        return (ch1 + ch2).toUpperCase().slice(0, 2) || '🧃';
    }, [p.brand, p.name]);

    // цвет фона плейсхолдера (детерминированно по id)
    const hue = (p.id * 47) % 360;

    return (
        <div className="card">
            <div className="thumb" aria-label={p.name}>
                {!imgError ? (
                    <img
                        src={src}
                        alt={p.name}
                        loading="lazy"
                        onError={() => setImgError(true)}
                    />
                ) : (
                    <div
                        className="placeholder"
                        style={{
                            background: `linear-gradient(135deg, hsl(${hue} 70% 92%), hsl(${(hue + 25) % 360} 70% 85%))`,
                        }}
                    >
                        <span>{initials}</span>
                    </div>
                )}
            </div>

            <h4 className="name">{p.name}</h4>
            <div className="brand">{p.brand}</div>
            <div className="price"><b>{p.price} ₽</b></div>

            <button
                disabled={isDisabled}
                aria-pressed={isSelected}
                className={isSelected ? 'selected' : isOutOfStock ? '' : 'primary'}
                onClick={() => {
                    if (!isSelected && !isOutOfStock) {
                        dispatch(addToCart({
                            productId: p.id,
                            name: p.name,
                            brand: p.brand,
                            unitPrice: p.price,
                            stock: p.stock,
                            qty: 1,
                        }));
                    }
                }}
            >
                {isOutOfStock ? 'Закончился' : isSelected ? 'Выбрано' : 'Выбрать'}
            </button>

            <style jsx>{`
        .thumb {
          width: 100%;
          aspect-ratio: 4 / 3;      /* как в каталожных карточках */
          border-radius: 12px;
          overflow: hidden;
          background: #f3f4f6;
          margin-bottom: 10px;
        }
        .thumb img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;       /* заполняем без искажений */
        }
        .placeholder {
          width: 100%;
          height: 100%;
          display: grid;
          place-items: center;
        }
        .placeholder span {
          font-weight: 700;
          font-size: 1.25rem;
          color: #1f2937; /* neutral-800 */
          letter-spacing: 1px;
          text-shadow: 0 1px 0 rgba(255,255,255,.4);
        }

        .name { margin: 0 0 4px; }
        .brand { color: #6b7280; font-size: .9rem; }
        .price { margin: 8px 0 12px; }

        .selected {
          background: #22c55e;
          border: 1px solid #22c55e;
          color: #fff;
          cursor: default;
        }
        .selected:disabled { opacity: 1; }

        /* предполагается, что у тебя есть глобальные .card, button, .primary */
      `}</style>
        </div>
    );
}
