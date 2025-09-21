'use client';
import {useState, useMemo} from 'react';
import {useAppDispatch, useAppSelector} from '../../store/hooks';
import MoneyInput from '../../components/MoneyInput';
import {useCheckoutMutation} from '../../services/catalogApi';
import Link from 'next/link';
import {clear} from '../../features/cart/cartSlice';

const DENOMS = [1, 2, 5, 10] as const;
type Coins = Partial<Record<(typeof DENOMS)[number], number>>;
export default function PayPage() {
    const cart = useAppSelector(s => s.cart.lines);
    const dispatch = useAppDispatch();
    const [coins, setCoins] = useState<Coins>({1: 0, 2: 0, 5: 0, 10: 0});
    const total = cart.reduce((a, b) => a + b.unitPrice * b.qty, 0);
    const inserted = useMemo(() => DENOMS.reduce((a, d) => a + d * (coins[d] ?? 0), 0), [coins]);
    const enough = inserted >= total;
    const [checkout, {data, error}] = useCheckoutMutation();
    if (data) {
        return (
            <div className="card">
                <h3>Спасибо за вашу покупку, пожалуйста, возьмите вашу сдачу</h3>
                <p>Сдача:</p>
                <ul>{Object.entries(data.change).map(([d, q]) => <li key={d}>{d} ₽ × {q}</li>)}</ul>
                <Link href="/">
                    <button className="primary" onClick={() => dispatch(clear())}>Каталог напитков</button>
                </Link>
            </div>
        );
    }
    return (
        <div>
            <h3>Оплата</h3>
            {DENOMS.map(d => (
                <MoneyInput key={d} denom={d} value={coins[d] ?? 0} onChange={(v) => setCoins({...coins, [d]: v})}/>))}
            <div style={{marginTop: 12}}>
                <div>Итоговая сумма товаров: <b>{total} ₽</b></div>
                <div>Внесено: <b className={enough ? 'ok' : 'err'}>{inserted} ₽</b></div>
            </div>
            <div style={{marginTop: 12}}>
                <button className="primary" disabled={!enough} onClick={() => checkout({
                    lines: cart.map(l => ({productId: l.productId, qty: l.qty})),
                    coins: (coins as Record<number, number>)
                })}>Оплатить
                </button>
                <Link href="/checkout">
                    <button style={{marginLeft: 8}}>Вернуться</button>
                </Link>
            </div>
            {error && <div className="alert">Не удалось совершить покупку</div>}
        </div>
    );
}
