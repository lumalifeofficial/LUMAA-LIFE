import { useEffect } from 'react';
import { I18N } from '../data/i18n';
import { PRODUCTS, WHATSAPP_NUMBER } from '../data/products';
import { CartItem, Language } from '../types';
import { SmartImage } from './SmartImage';

interface CartDrawerProps {
  isOpen: boolean;
  lang: Language;
  cart: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onBrowseMerch: () => void;
}

export function CartDrawer({
  isOpen,
  lang,
  cart,
  onClose,
  onUpdateQty,
  onBrowseMerch,
}: CartDrawerProps) {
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

  const subtotal = cart.reduce((sum, item) => {
    const product = PRODUCTS.find((p) => p.id === item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);

  const orderLines = cart
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.id);
      if (!product) return null;
      const pName = lang === 'en' ? product.en : product.name;
      return `${pName} x${item.qty} (RM${(product.price * item.qty).toFixed(2)})`;
    })
    .filter(Boolean)
    .join('\n');

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `${t.wa_prefix}\n${orderLines}`
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-light-on-surface/40 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="h-full w-full max-w-md bg-light-surface-container-lowest text-light-on-surface p-6 shadow-2xl flex flex-col justify-between gap-4">
        <header className="flex items-center justify-between pb-4 border-b border-light-outline-variant/40">
          <div>
            <h2 id="cart-drawer-title" className="font-title text-title-lg">
              {t.cart_title}
            </h2>
            <p className="font-label text-label-sm text-light-secondary">{t.cart_sub}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Cart"
            className="w-9 h-9 rounded-full bg-light-surface-container-low inline-flex items-center justify-center cursor-pointer hover:bg-light-surface-container transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </header>

        <div className="flex-1 overflow-y-auto py-2 space-y-3">
          {cart.length === 0 ? (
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
              <p className="font-title text-title-md text-light-on-surface">{t.empty_cart_title}</p>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-xs">
                {t.empty_cart_desc}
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
            cart.map((item) => {
              const p = PRODUCTS.find((x) => x.id === item.id);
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
                      RM {(p.price * item.qty).toFixed(2)}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(p.id, -1)}
                      aria-label="Decrease quantity"
                      className="w-7 h-7 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/60 cursor-pointer hover:bg-light-surface-container"
                    >
                      -
                    </button>
                    <span className="font-mono text-mono-md w-5 text-center tabular-nums">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(p.id, 1)}
                      aria-label="Increase quantity"
                      className="w-7 h-7 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/60 cursor-pointer hover:bg-light-surface-container"
                    >
                      +
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {cart.length > 0 && (
          <footer className="pt-4 border-t border-light-outline-variant/40 flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <span className="font-body text-body-md text-light-on-surface-variant">
                {t.cart_subtotal_label}
              </span>
              <span className="font-title text-title-lg text-light-primary tabular-nums">
                RM {subtotal.toFixed(2)}
              </span>
            </div>
            <p className="font-label text-label-sm text-light-secondary">
              {subtotal >= 50 ? t.ship_unlocked : t.ship_more((50 - subtotal).toFixed(2))}
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="lumaa-hover-btn w-full py-3 px-4 rounded-full lumaa-ribbon-gradient text-light-on-primary font-label text-label-lg text-center inline-flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                send
              </span>
              <span>{t.cart_checkout}</span>
            </a>
          </footer>
        )}
      </div>
    </div>
  );
}
