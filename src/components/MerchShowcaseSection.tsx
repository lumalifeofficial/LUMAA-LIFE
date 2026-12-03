import { useEffect, useRef, useState } from 'react';
import { I18N } from '../data/i18n';
import { PRODUCTS } from '../data/products';
import { Language, Product, ProductCategory } from '../types';
import { ProductCard } from './ProductCard';

interface MerchShowcaseSectionProps {
  lang: Language;
  activeFilter: ProductCategory;
  onChangeFilter: (cat: ProductCategory) => void;
  wishlist: string[];
  onToggleWish: (id: string) => void;
  onAddToCart: (id: string) => void;
  onOpenCatalog: () => void;
  onInspectProduct: (product: Product) => void;
}

export function MerchShowcaseSection({
  lang,
  activeFilter,
  onChangeFilter,
  wishlist,
  onToggleWish,
  onAddToCart,
  onOpenCatalog,
  onInspectProduct,
}: MerchShowcaseSectionProps) {
  const t = I18N[lang];
  const [visibleCount, setVisibleCount] = useState(6);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  const filtered =
    activeFilter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === activeFilter);
  const displayed =
    activeFilter === 'all' ? filtered.slice(0, visibleCount) : filtered;

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisibleCount(filtered.length);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleCount((prev) => (prev < filtered.length ? filtered.length : prev));
        }
      },
      { rootMargin: `${typeof window !== 'undefined' ? window.innerHeight || 900 : 900}px 0px` }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [filtered.length]);

  const filterChips: { value: ProductCategory; label: string }[] = [
    { value: 'all', label: t.filter_all },
    { value: '饰品挂件', label: t.filter_acc },
    { value: '包袋收纳', label: t.filter_bag },
    { value: '桌面文具', label: t.filter_stat },
  ];

  return (
    <section
      id="merch"
      className="py-16 lg:py-20 lumaa-merch-gradient border-b border-light-outline-variant/30"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-label text-label-lg text-light-primary mb-1">{t.ch3_eyebrow}</p>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              {t.ch3_title}
            </h2>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-balance">
            {t.ch3_desc}
          </p>
        </div>

        {/* Category Filter Chips */}
        <div
          className="flex flex-wrap items-center gap-2.5 mb-8"
          role="group"
          aria-label="Category Filter"
        >
          {filterChips.map((chip) => {
            const active = activeFilter === chip.value;
            return (
              <button
                key={chip.value}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  onChangeFilter(chip.value);
                  setVisibleCount(chip.value === 'all' ? 6 : PRODUCTS.length);
                }}
                className={
                  active
                    ? 'px-4 py-2 rounded-full lumaa-ribbon-gradient text-light-on-primary font-label text-label-lg cursor-pointer transition-colors whitespace-nowrap'
                    : 'px-4 py-2 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant/60 hover:bg-light-surface-container font-label text-label-lg cursor-pointer transition-colors whitespace-nowrap'
                }
              >
                {chip.label}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {displayed.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              lang={lang}
              isWished={wishlist.includes(product.id)}
              onToggleWish={onToggleWish}
              onAddToCart={onAddToCart}
              onInspectProduct={onInspectProduct}
            />
          ))}
        </div>

        <div ref={sentinelRef} className="h-4 w-full" aria-hidden="true" />

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={onOpenCatalog}
            className="lumaa-hover-btn inline-flex items-center gap-2 px-6 py-3 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-lg shadow-sm cursor-pointer"
          >
            <span>{t.ch3_catalog_cta}</span>
            <span className="material-symbols-outlined text-[18px] text-light-primary" aria-hidden="true">
              tune
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
