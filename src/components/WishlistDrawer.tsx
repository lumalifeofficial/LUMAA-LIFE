import { useEffect } from 'react';
import { I18N } from '../data/i18n';
import { PRODUCTS } from '../data/products';
import { Language } from '../types';
import { SmartImage } from './SmartImage';

interface WishlistDrawerProps {
  isOpen: boolean;
  lang: Language;
  wishlist: string[];
  onClose: () => void;
  onMoveToCart: (id: string) => void;
  onRemoveWish: (id: string) => void;
  onBrowseMerch: () => void;
}

export function WishlistDrawer({
  isOpen,
  lang,
  wishlist,
  onClose,
  onMoveToCart,
  onRemoveWish,
  onBrowseMerch,
}: WishlistDrawerProps) {
  const t = I18N[lang];

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-light-on-surface/40 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wishlist-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="h-full w-full max-w-md bg-light-surface-container-lowest text-light-on-surface p-6 shadow-2xl flex flex-col justify-between gap-4">
        <header className="flex items-center justify-between pb-4 border-b border-light-outline-variant/40">
          <div>
            <h2 id="wishlist-drawer-title" className="font-title text-title-lg">
              {t.wish_title}
            </h2>
            <p className="font-label text-label-sm text-light-secondary">{t.wish_sub}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Wishlist"
            className="w-9 h-9 rounded-full bg-light-surface-container-low inline-flex items-center justify-center cursor-pointer hover:bg-light-surface-container transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </header>

        <div className="flex-1 overflow-y-auto py-2 space-y-3">
          {wishlist.length === 0 ? (
            <div className="py-10 px-4 flex flex-col items-center text-center gap-3">
              <svg
                className="w-20 h-20 text-light-secondary opacity-80"
                viewBox="0 0 80 80"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <rect x="18" y="26" width="44" height="38" rx="10" fill="#FAF3E8" />
                <path d="M28 26v-4a12 12 0 0 1 24 0v4" strokeLinecap="round" />
                <circle cx="33" cy="43" r="2.2" fill="currentColor" />
                <circle cx="47" cy="43" r="2.2" fill="currentColor" />
                <path d="M36 49c2.5 2 5.5 2 8 0" strokeLinecap="round" />
              </svg>
              <p className="font-title text-title-md text-light-on-surface">{t.empty_wish_title}</p>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-xs">
                {t.empty_wish_desc}
              </p>
              <button
                type="button"
                onClick={onBrowseMerch}
                className="mt-1 px-5 py-2.5 rounded-full lumaa-ribbon-gradient text-light-on-primary font-label text-label-sm cursor-pointer"
              >
                {t.empty_browse}
              </button>
            </div>
          ) : (
            wishlist.map((id) => {
              const p = PRODUCTS.find((x) => x.id === id);
              if (!p) return null;
              const pName = lang === 'en' ? p.en : p.name;
              return (
                <div
                  key={p.id}
                  className="flex items-center gap-3 p-3 rounded-[12px] bg-light-surface-container-low border border-light-outline-variant/40"
                >
                  <SmartImage
                    src={p.img}
                    alt={pName}
                    className="w-14 h-14 rounded-[6px] object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-title text-title-md text-light-on-surface truncate">
                      {pName}
                    </p>
                    <p className="font-body text-body-md text-light-primary tabular-nums">
                      RM {p.price.toFixed(2)}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onMoveToCart(p.id)}
                      className="px-3 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm cursor-pointer hover:brightness-95"
                    >
                      {t.move_to_cart}
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveWish(p.id)}
                      aria-label="Remove from wishlist"
                      className="w-7 h-7 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/60 inline-flex items-center justify-center text-light-on-surface-variant hover:text-light-primary cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        close
                      </span>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
