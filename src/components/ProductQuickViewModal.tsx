import { useEffect } from 'react';
import { I18N } from '../data/i18n';
import { Language, Product } from '../types';
import { SmartImage } from './SmartImage';

interface ProductQuickViewModalProps {
  product: Product | null;
  lang: Language;
  isWished: boolean;
  onClose: () => void;
  onToggleWish: (id: string) => void;
  onAddToCart: (id: string) => void;
}

export function ProductQuickViewModal({
  product,
  lang,
  isWished,
  onClose,
  onToggleWish,
  onAddToCart,
}: ProductQuickViewModalProps) {
  const t = I18N[lang];

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const pName = lang === 'en' ? product.en : product.name;
  const pSub =
    lang === 'en'
      ? `${product.designer} · ${product.categoryEn}`
      : `${product.designer} · ${product.category}`;
  const pDesc = lang === 'en' ? product.descEn : product.desc;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-light-on-surface/45 backdrop-blur-[3px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quickview-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl rounded-[24px] bg-light-surface-container-lowest border border-light-outline-variant/60 shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12">
        <div className="md:col-span-6 blur-up-wrap aspect-square md:aspect-auto">
          <SmartImage
            src={product.img}
            alt={pName}
            blurUp
            className="w-full h-full object-cover"
            wrapClassName="w-full h-full min-h-[260px]"
          />
        </div>

        <div className="md:col-span-6 p-6 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-start justify-between gap-2 mb-2">
              <span className="px-2.5 py-1 rounded-full bg-brand-butter text-light-on-tertiary-container font-label text-label-sm">
                Pre-Order
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="w-8 h-8 rounded-full bg-light-surface-container-low inline-flex items-center justify-center cursor-pointer hover:bg-light-surface-container"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <h2 id="quickview-title" className="font-headline text-headline-md text-light-on-surface mb-1">
              {pName}
            </h2>
            <p className="font-label text-label-sm text-light-secondary mb-3">{pSub}</p>
            <p className="font-title text-title-lg text-light-primary tabular-nums mb-4">
              RM {product.price.toFixed(2)}
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
              {pDesc}
            </p>
          </div>

          <div className="flex items-center gap-2 pt-3 border-t border-light-outline-variant/30">
            <button
              type="button"
              onClick={() => onToggleWish(product.id)}
              aria-label="Toggle Wishlist"
              className="w-11 h-11 rounded-full bg-light-surface-container-low border border-light-outline-variant/60 inline-flex items-center justify-center shrink-0 cursor-pointer hover:bg-light-surface-container"
            >
              <span
                className={`material-symbols-outlined text-[20px] ${
                  isWished ? 'text-light-primary' : 'text-light-on-surface-variant'
                }`}
                style={isWished ? { fontVariationSettings: "'FILL' 1" } : undefined}
                aria-hidden="true"
              >
                favorite
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                onAddToCart(product.id);
                onClose();
              }}
              className="lumaa-hover-btn flex-1 py-3 px-4 rounded-full lumaa-ribbon-gradient text-light-on-primary font-label text-label-lg inline-flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                add_shopping_cart
              </span>
              <span>{t.add_to_cart}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
