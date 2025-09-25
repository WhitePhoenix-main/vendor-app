'use client';
import {useId} from 'react';

type PriceSliderSimpleProps = {
    min: number;
    max: number;
    value: number;
    onChange: (v: number) => void;
    step?: number;
    label?: string;
};

export default function PriceSliderSimple({
                                              min,
                                              max,
                                              value,
                                              onChange,
                                              step = 1,
                                              label = 'Стоимость',
                                          }: PriceSliderSimpleProps) {
    const id = useId();

    return (
        <div className="slider-block">
            <label htmlFor={id} className="caption">{label}</label>

            <div className="limits">
                <span>{min} руб.</span>
                <span>{max} руб.</span>
            </div>

            <input
                id={id}
                type="range"
                className="slider"
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={(e) => onChange(+e.target.value)}
                aria-label={label}
            />

            <style jsx>{`
                .slider-block {
                    max-width: 320px;
                    color: #111827; /* neutral-900 */
                }

                .caption {
                    display: block;
                    font-weight: 600;
                    font-size: 0.95rem;
                    margin-bottom: 0.35rem;
                }

                .limits {
                    display: flex;
                    justify-content: space-between;
                    font-size: 0.9rem;
                    color: #4b5563; /* neutral-600 */
                    margin-bottom: 0.25rem;
                }

                .slider {
                    -webkit-appearance: none;
                    appearance: none;
                    width: 100%;
                    background: transparent;
                    outline: none;
                    margin: 0.25rem 0 0.4rem;
                }

                /* WebKit track */
                .slider::-webkit-slider-runnable-track {
                    height: 2px;
                    background: #4b5563; /* тонкая серая линия */
                    border-radius: 1px;
                }

                /* WebKit thumb (ромбик) */
                .slider::-webkit-slider-thumb {
                    -webkit-appearance: none;
                    appearance: none;
                    width: 14px;
                    height: 14px;
                    background: #6b7280; /* серый ползунок */
                    border: none;
                    border-radius: 2px;
                    transform: rotate(45deg);
                    margin-top: -6px; /* центрируем по треку */
                    cursor: pointer;
                }

                .slider:focus::-webkit-slider-thumb {
                    outline: 2px solid #9ca3af;
                    outline-offset: 2px;
                }

                /* Firefox track */
                .slider::-moz-range-track {
                    height: 2px;
                    background: #4b5563;
                    border-radius: 1px;
                }

                /* Firefox thumb */
                .slider::-moz-range-thumb {
                    width: 14px;
                    height: 14px;
                    background: #6b7280;
                    border: none;
                    border-radius: 2px;
                    transform: rotate(45deg);
                    cursor: pointer;
                }

                .slider:focus::-moz-range-thumb {
                    box-shadow: 0 0 0 2px #9ca3af;
                }
            `}</style>
        </div>
    );
}
