'use client';
import Link from 'next/link';
import {useAppDispatch, useAppSelector} from '../../store/hooks';
import {removeLine, setQty} from '../../features/cart/cartSlice';
import {useValidateCartMutation} from '../../services/catalogApi';

export default function CheckoutPage() {
    const cart = useAppSelector(s => s.cart.lines);
    const dispatch = useAppDispatch();
    const [validate, {data}] = useValidateCartMutation();
    const total = cart.reduce((a, b) => a + b.unitPrice * b.qty, 0);
    return (
        <div>
            <h3>Оформление заказа</h3>
            {cart.length === 0 && <p>У вас нет ни одного товара, вернитесь на страницу каталога</p>}
            {cart.map(l => (
                <div key={l.productId} className="card"
                     style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                    <div><b>{l.name}</b> ({l.brand}) • {l.unitPrice} ₽</div>
                    <div className="controls">
                        <button
                            onClick={() => dispatch(setQty({productId: l.productId, qty: Math.max(1, l.qty - 1)}))}>–
                        </button>
                        <input className="input" type="number" min={1} max={l.stock} value={l.qty}
                               onChange={e => dispatch(setQty({productId: l.productId, qty: +e.target.value}))}/>
                        <button onClick={() => dispatch(setQty({
                            productId: l.productId,
                            qty: Math.min(l.stock, l.qty + 1)
                        }))}>+
                        </button>
                        <button onClick={() => dispatch(removeLine(l.productId))}>Удалить</button>
                    </div>
                </div>
            ))}
            <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 12}}>
                <Link href="/">
                    <button>Вернуться</button>
                </Link>
                <div>Итого: <b>{total} ₽</b></div>
                <Link href="/pay">
                    <button className="primary" disabled={cart.length === 0} onClick={() => validate({
                        lines: cart.map(l => ({
                            productId: l.productId,
                            qty: l.qty
                        }))
                    })}>Оплата
                    </button>
                </Link>
            </div>
            {data && !data.ok && (<div className="alert">{data.errors.join('; ')}</div>)}
        </div>
    );
}
