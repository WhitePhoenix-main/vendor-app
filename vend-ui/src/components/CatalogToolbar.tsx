'use client';

import BrandSelect from '../components/BrandSelect';
import PriceSliderSimple from '../components/PriceSlider';

type Props = {
    title?: string;
    brandId?: number;
    onBrandChange: (id: number | undefined) => void;

    minPrice: number;
    maxPrice: number;
    price: number;
    onPriceChange: (v: number) => void;

    selectedCount: number;
    onImport?: () => void;        // можно не передавать — тогда «Импорт» будет неактивен
    onProceed: () => void;        // переход к следующему шагу
};

export default function CatalogToolbar({
                                           title = 'Газированные напитки',
                                           brandId,
                                           onBrandChange,
                                           minPrice,
                                           maxPrice,
                                           price,
                                           onPriceChange,
                                           selectedCount,
                                           onImport,
                                           onProceed,
                                       }: Props) {
    const canProceed = selectedCount > 0;

    return (
        <div className="toolbar">
            {/* верхняя строка: заголовок + кнопки справа */}
            <div className="topRow">
                <h1 className="title">{title}</h1>

                <div className="actions">
                    <button
                        className="btn"
                        disabled={!onImport}
                        onClick={() => onImport?.()}
                        aria-disabled={!onImport}
                    >
                        Импорт
                    </button>

                    <button
                        className="btn success"
                        disabled={!canProceed}
                        onClick={onProceed}
                    >
                        Выбрано: {selectedCount}
                    </button>
                </div>
            </div>

            {/* нижняя строка: фильтры слева в две колонки */}
            <div className="filters">
                <div className="field">
                    <label className="caption">Выберите бренд</label>
                    <BrandSelect value={brandId} onChange={onBrandChange}/>
                </div>

                <PriceSliderSimple
                    min={minPrice}
                    max={maxPrice}
                    value={price}
                    onChange={onPriceChange}
                    label="Стоимость"
                />
            </div>

            <style jsx>{`
                .toolbar {
                    display: grid;
                    gap: 12px;
                    margin-bottom: 16px;
                }

                /* Заголовок слева, кнопки справа */
                .topRow {
                    display: grid;
                    grid-template-columns: 1fr 220px; /* правая колонка под две кнопки */
                    align-items: start;
                    gap: 16px;
                }

                .title {
                    margin: 0;
                    font-size: 1.5rem;
                    line-height: 1.2;
                }

                .actions {
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                }

                /* Фильтры слева: бренд + слайдер */
                .filters {
                    display: grid;
                    grid-template-columns: 320px 1fr; /* селект фикс., слайдер растягивается */
                    align-items: end; /* выравниваем по нижней линии */
                    gap: 24px;
                }

                .field .caption {
                    display: block;
                    font-weight: 600;
                    font-size: 0.95rem;
                    margin-bottom: 0.35rem;
                }

                /* Базовые стили под селект и кнопки (без Tailwind) */
                :global(.input) {
                    width: 100%;
                    padding: 8px 12px;
                    border-radius: 8px;
                    border: 1px solid #d1d5db;
                    background: #fff;
                    color: #111827;
                }

                .btn {
                    width: 100%;
                    padding: 10px 16px;
                    border-radius: 8px;
                    border: 1px solid #d1d5db;
                    background: #e5e7eb; /* серый как на примере */
                    color: #111827;
                    cursor: default;
                }

                .btn:disabled {
                    opacity: 0.7;
                    cursor: not-allowed;
                }

                .btn.success {
                    background: #4caf50; /* зелёная */
                    border-color: #4caf50;
                    color: #fff;
                    cursor: pointer;
                }

                .btn.success:disabled {
                    opacity: 0.5;
                    cursor: not-allowed;
                }
            `}</style>
        </div>
    );
}
