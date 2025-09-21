'use client';
import {useEffect, useState} from 'react';

export default function PriceSlider({min, max, value, onChange}: {
    min: number;
    max: number;
    value: [number, number];
    onChange: (v: [number, number]) => void
}) {
    const [v, setV] = useState<[number, number]>(value);
    useEffect(() => setV(value), [value[0], value[1]]);
    return (
        <div className="controls">
            <input className="input" type="number" value={v[0]} min={min} max={v[1]} onChange={e => {
                const x = Math.max(min, Math.min(+e.target.value, v[1]));
                setV([x, v[1]]);
                onChange([x, v[1]]);
            }}/>
            <span>–</span>
            <input className="input" type="number" value={v[1]} min={v[0]} max={max} onChange={e => {
                const x = Math.min(max, Math.max(+e.target.value, v[0]));
                setV([v[0], x]);
                onChange([v[0], x]);
            }}/>
            <span>₽</span>
        </div>
    );
}
