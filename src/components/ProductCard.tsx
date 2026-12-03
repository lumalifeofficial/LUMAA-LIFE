import { useRef, useState } from 'react';
import { I18N } from '../data/i18n';
import { Language, Product } from '../types';
import { SmartImage } from './SmartImage';

interface ProductCardProps {
  product: Product;
  lang: Language;
  isWished: boolean;
  onToggleWish: (id: string) => void;
  onAddToCart: (id: string) => void;
  onInspectProduct?: (product: Product) => void;
  useCategorySub?: boolean;
}

export function ProductCard({
  product,
  lang,
  isWished,
  onToggleWish,
  onAddToCart,
  onInspectProduct,
  useCategorySub = false,
}: ProductCardProps) {
  const t = I18N[lang];
  const cardRef = useRef<HTMLElement | null>(null);
  const [tiltTransform, setTiltTransform] = useState(
    'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)'
  );

  const pName = lang === 'en' ? product.en : product.name;
  const pSub =
    lang === 'en'
      ? `${product.designer} · ${product.categoryEn}`
      : `${product.designer} · ${useCategorySub ? product.category : product.en}`;
  const pDesc = lang === 'en' ? product.descEn : product.desc;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    if (
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    const rotY = px * 16;
    const rotX = -py * 16;
    setTiltTransform(
      `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale(1.02)`
    );
  };

  const handleMouseLeave = () => {
    setTiltTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)');
  };

  return (
    <article
      ref={cardRef}
      style={{ transform: tiltTransform }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="tilt-card rounded-[16px] bg-light-surface-container-lowest border border-light-outline-variant/50 p-4 shadow-sm flex flex-col justify-between gap-4"
    >
      <div>
        <div className="blur-up-wrap relative rounded-[12px] overflow-hidden mb-3 aspect-square">
          <button
            type="button"
            onClick={() => onInspectProduct?.(product)}
            className="block w-full h-full cursor-pointer text-left"
            aria-label={pName}
          >
            <SmartImage
              src={product.img}
              alt={pName}
              blurUp
              className="w-full h-full object-cover"
              wrapClassName="w-full h-full"
            />
          </button>

          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-brand-butter text-light-on-tertiary-container font-label text-label-sm shadow-sm pointer-events-none">
            Pre-Order
          </span>

          <button
            type="button"
            onClick={() => onToggleWish(product.id)}
            aria-label="Toggle Wishlist"
            aria-pressed={isWished}
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-light-surface-container-lowest/90 inline-flex items-center justify-center shadow-sm cursor-pointer hover:scale-105 transition-transform"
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
        </div>

        <div className="flex items-start justify-between gap-2 mb-1">
          <button
            type="button"
            onClick={() => onInspectProduct?.(product)}
            className="text-left font-title text-title-lg text-light-on-surface hover:text-light-primary transition-colors cursor-pointer"
          >
            {pName}
          </button>
          <span className="font-title text-title-md text-light-primary tabular-nums shrink-0">
            RM {product.price.toFixed(2)}
          </span>
        </div>

        <p className="font-label text-label-sm text-light-secondary mb-2">{pSub}</p>
        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">{pDesc}</p>
      </div>

      <footer className="pt-2">
        <button
          type="button"
          onClick={() => onAddToCart(product.id)}
          className="lumaa-hover-btn w-full py-2.5 px-4 rounded-full lumaa-ribbon-gradient text-light-on-primary font-label text-label-lg inline-flex items-center justify-center gap-1.5"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            add_shopping_cart
          </span>
          <span>{t.add_to_cart}</span>
        </button>
      </footer>
    </article>
  );
}
