'use client';
export default function MoneyInput({denom, value, onChange}: {
    denom: number;
    value: number;
    onChange: (v: number) => void
}) {
    return (
        <div className="controls">
            <button onClick={() => onChange(Math.max(0, value - 1))}>–</button>
            <input className="input" type="number" value={value} min={0}
                   onChange={(e) => onChange(Math.max(0, +e.target.value))}/>
            <button onClick={() => onChange(value + 1)}>+</button>
            <span>{denom} ₽</span>
        </div>
    );
}
