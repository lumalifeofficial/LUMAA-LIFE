import { useMemo, useState } from 'react';
import { I18N } from '../data/i18n';
import { PRODUCTS } from '../data/products';
import { IpSeries, Language, Product, ProductCategory, SortOrder } from '../types';
import { ProductCard } from './ProductCard';

interface CatalogViewProps {
  lang: Language;
  wishlist: string[];
  onToggleWish: (id: string) => void;
  onAddToCart: (id: string) => void;
  onBackHome: () => void;
  onInspectProduct: (product: Product) => void;
}

type PricePreset = 'all' | '0-15' | '15-25' | '25-999' | 'custom';

export function CatalogView({
  lang,
  wishlist,
  onToggleWish,
  onAddToCart,
  onBackHome,
  onInspectProduct,
}: CatalogViewProps) {
  const t = I18N[lang];
  const [ipFilter, setIpFilter] = useState<IpSeries>('all');
  const [catFilter, setCatFilter] = useState<ProductCategory>('all');
  const [pricePreset, setPricePreset] = useState<PricePreset>('all');
  const [minInput, setMinInput] = useState('');
  const [maxInput, setMaxInput] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('default');

  const minPrice = minInput.trim() === '' ? null : Number(minInput);
  const maxPrice = maxInput.trim() === '' ? null : Number(maxInput);

  const filteredProducts = useMemo(() => {
    let list = PRODUCTS.filter((p) => {
      if (ipFilter !== 'all' && p.designer !== ipFilter) return false;
      if (catFilter !== 'all' && p.category !== catFilter) return false;
      if (minPrice !== null && !Number.isNaN(minPrice) && p.price < minPrice) return false;
      if (maxPrice !== null && !Number.isNaN(maxPrice) && p.price > maxPrice) return false;
      return true;
    });
    if (sortOrder === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [ipFilter, catFilter, minPrice, maxPrice, sortOrder]);

  const handleSelectPricePreset = (preset: Exclude<PricePreset, 'custom'>) => {
    setPricePreset(preset);
    if (preset === 'all') {
      setMinInput('');
      setMaxInput('');
    } else if (preset === '0-15') {
      setMinInput('');
      setMaxInput('15');
    } else if (preset === '15-25') {
      setMinInput('15');
      setMaxInput('25');
    } else if (preset === '25-999') {
      setMinInput('25');
      setMaxInput('');
    }
  };

  const resetAll = () => {
    setIpFilter('all');
    setCatFilter('all');
    setPricePreset('all');
    setMinInput('');
    setMaxInput('');
    setSortOrder('default');
  };

  const ipOptions: { value: IpSeries; label: string }[] = [
    { value: 'all', label: t.cat_ip_all },
    { value: 'Mochi Bear IP', label: 'Mochi Bear IP' },
    { value: 'Studio Butter', label: 'Studio Butter' },
    { value: 'LUMAA Studio', label: 'LUMAA Studio' },
    { value: 'LUMAA & Friends', label: 'LUMAA & Friends' },
  ];

  const pricePresets: { value: Exclude<PricePreset, 'custom'>; label: string }[] = [
    { value: 'all', label: t.cat_price_all },
    { value: '0-15', label: t.cat_price_1 },
    { value: '15-25', label: t.cat_price_2 },
    { value: '25-999', label: t.cat_price_3 },
  ];

  const catOptions: { value: ProductCategory; label: string }[] = [
    { value: 'all', label: t.cat_cat_all },
    { value: '饰品挂件', label: t.filter_acc },
    { value: '包袋收纳', label: t.filter_bag },
    { value: '桌面文具', label: t.filter_stat },
  ];

  const chipClass = (active: boolean, smallPad = false) =>
    `${smallPad ? 'px-3.5 py-1.5' : 'px-3.5 py-2'} rounded-full font-label text-label-sm cursor-pointer transition-colors whitespace-nowrap ${
      active
        ? 'lumaa-ribbon-gradient text-light-on-primary'
        : 'bg-light-surface-container-low text-light-on-surface border border-light-outline-variant/60 hover:bg-light-surface-container'
    }`;

  return (
    <section id="catalog" className="py-14 lg:py-16 lumaa-merch-gradient min-h-[70vh]">
      <div className="max-w-[1200px] mx-auto px-6">
        <button
          type="button"
          onClick={onBackHome}
          className="mb-5 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            arrow_back
          </span>
          <span>{t.back_home}</span>
        </button>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-light-outline-variant/40 mb-8">
          <div>
            <p className="font-label text-label-lg text-light-primary mb-1">
              CHAPTER 03 · ALL MERCHANDISE CATALOG
            </p>
            <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              {t.cat_title}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-mono-md text-light-secondary tabular-nums">
              {t.cat_count(filteredProducts.length)}
            </span>
            <button
              type="button"
              onClick={resetAll}
              className="px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant font-label text-label-sm hover:bg-light-surface-container cursor-pointer"
            >
              {t.cat_reset}
            </button>
          </div>
        </div>

        {/* Filter Control Panel */}
        <div className="rounded-[20px] bg-light-surface-container-lowest border border-light-outline-variant/50 p-6 mb-8 flex flex-col gap-5 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-6 flex flex-col gap-2.5">
              <p className="font-label text-label-sm text-light-secondary">{t.cat_ip_label}</p>
              <div className="flex flex-wrap gap-2" role="group" aria-label={t.cat_ip_label}>
                {ipOptions.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={ipFilter === opt.value}
                    onClick={() => setIpFilter(opt.value)}
                    className={chipClass(ipFilter === opt.value)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-2.5">
              <p className="font-label text-label-sm text-light-secondary">{t.cat_price_label}</p>
              <div className="flex flex-wrap gap-2" role="group" aria-label={t.cat_price_label}>
                {pricePresets.map((preset) => (
                  <button
                    key={preset.value}
                    type="button"
                    aria-pressed={pricePreset === preset.value}
                    onClick={() => handleSelectPricePreset(preset.value)}
                    className={chipClass(pricePreset === preset.value)}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2 pt-1">
                <label
                  htmlFor="price-min-input"
                  className="font-label text-label-sm text-light-on-surface-variant"
                >
                  {t.cat_price_custom}
                </label>
                <input
                  id="price-min-input"
                  type="number"
                  min={0}
                  max={500}
                  value={minInput}
                  onChange={(e) => {
                    setMinInput(e.target.value);
                    setPricePreset('custom');
                  }}
                  placeholder={t.cat_min_ph}
                  className="w-28 rounded-full bg-light-surface-container-low border border-light-outline-variant px-3.5 py-1.5 font-mono text-mono-md text-light-on-surface"
                />
                <span className="font-mono text-mono-md text-light-on-surface-variant">—</span>
                <input
                  id="price-max-input"
                  type="number"
                  min={0}
                  max={500}
                  value={maxInput}
                  onChange={(e) => {
                    setMaxInput(e.target.value);
                    setPricePreset('custom');
                  }}
                  placeholder={t.cat_max_ph}
                  className="w-28 rounded-full bg-light-surface-container-low border border-light-outline-variant px-3.5 py-1.5 font-mono text-mono-md text-light-on-surface"
                />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-light-outline-variant/30 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t.cat_cat_label}>
              <span className="font-label text-label-sm text-light-on-surface-variant mr-1">
                {t.cat_cat_label}
              </span>
              {catOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={catFilter === opt.value}
                  onClick={() => setCatFilter(opt.value)}
                  className={chipClass(catFilter === opt.value, true)}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <label
                htmlFor="catalog-sort-select"
                className="font-label text-label-sm text-light-on-surface-variant"
              >
                {t.cat_sort_label}
              </label>
              <select
                id="catalog-sort-select"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as SortOrder)}
                className="rounded-full bg-light-surface-container-low border border-light-outline-variant px-4 py-1.5 font-label text-label-sm text-light-on-surface cursor-pointer"
              >
                <option value="default">{t.sort_default}</option>
                <option value="price-asc">{t.sort_asc}</option>
                <option value="price-desc">{t.sort_desc}</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid or Empty State */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-[20px] bg-light-surface-container-lowest border border-light-outline-variant/50 py-14 px-6 flex flex-col items-center text-center gap-3">
            <span className="material-symbols-outlined text-[40px] text-light-secondary" aria-hidden="true">
              search_off
            </span>
            <p className="font-title text-title-lg text-light-on-surface">{t.cat_empty_title}</p>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {t.cat_empty_desc}
            </p>
            <button
              type="button"
              onClick={resetAll}
              className="lumaa-hover-btn mt-2 px-5 py-2.5 rounded-full lumaa-ribbon-gradient text-light-on-primary font-label text-label-sm cursor-pointer"
            >
              {t.cat_empty_reset}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                lang={lang}
                isWished={wishlist.includes(product.id)}
                onToggleWish={onToggleWish}
                onAddToCart={onAddToCart}
                onInspectProduct={onInspectProduct}
                useCategorySub
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
