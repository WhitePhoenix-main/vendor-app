'use client';
import { useState } from 'react';
import { useGetBrandsQuery, useGetCatalogQuery } from '../services/catalogApi';
import BrandSelect from '../components/BrandSelect';
import PriceSlider from '../components/PriceSlider';
import ProductCard from '../components/ProductCard';
import BusyBanner from '../components/BusyBanner';
import { useAppSelector } from '../store/hooks';
import Link from 'next/link';
export default function CatalogPage() {
  const [brandId, setBrandId] = useState<number | undefined>(undefined);
  const [page, setPage] = useState(1);
  const { data } = useGetCatalogQuery({ brandId, page, pageSize: 12 });
  const [price, setPrice] = useState<[number, number]>([data?.minPrice ?? 0, data?.maxPrice ?? 999]);
  const cartCount = useAppSelector(s => s.cart.lines.reduce((a, b) => a + b.qty, 0));
  const minPrice = data?.minPrice ?? 0;
  const maxPrice = data?.maxPrice ?? 0;
  const { data: filtered } = useGetCatalogQuery({ brandId, priceMin: price[0], priceMax: price[1], page, pageSize: 12 });
  return (
    <>
      <header>
        <h2>Газированные напитки</h2>
        <Link href="/checkout"><button className="badge" disabled={cartCount === 0}>Выбрано ({cartCount})</button></Link>
      </header>
      <BusyBanner />
      <div className="controls" style={{ marginBottom: 12 }}>
        <BrandSelect value={brandId} onChange={(id) => { setBrandId(id); setPage(1); }} />
        <PriceSlider min={minPrice} max={maxPrice} value={price} onChange={setPrice} />
      </div>
      <div className="grid">
        {filtered?.items.map(p => <ProductCard key={p.id} p={p} />)}
      </div>
    </>
  );
}
