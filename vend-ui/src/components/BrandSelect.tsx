'use client';
import {useGetBrandsQuery} from '../services/catalogApi';

type Props = { value?: number; onChange: (id: number | undefined) => void };
export default function BrandSelect({value, onChange}: Props) {
    const {data} = useGetBrandsQuery();
    return (
        <select className="input" value={value ?? 0} onChange={(e) => onChange(+e.target.value || undefined)}>
            <option value={0}>Все бренды</option>
            {data?.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
        </select>
    );
}
