import { useEffect } from 'react';
import { I18N } from '../data/i18n';
import { BRAND_LOGO_URL } from '../data/products';
import { Language } from '../types';
import { SmartImage } from './SmartImage';

interface TermsModalProps {
  isOpen: boolean;
  lang: Language;
  onAccept: () => void;
  onViewFull: () => void;
}

export function TermsModal({ isOpen, lang, onAccept, onViewFull }: TermsModalProps) {
  const t = I18N[lang];

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onAccept();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onAccept]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="terms-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-light-on-surface/45 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onAccept();
      }}
    >
      <div className="w-full max-w-lg rounded-[28px] bg-light-surface-container-lowest border border-light-outline-variant/60 p-6 shadow-2xl">
        <div className="flex items-center gap-3 mb-3">
          <SmartImage
            src={BRAND_LOGO_URL}
            alt="LUMAA LIFE"
            className="w-10 h-10 rounded-[12px] object-cover border border-light-outline-variant/40"
          />
          <div>
            <p className="font-label text-label-sm text-light-primary">USER AGREEMENT</p>
            <h2 id="terms-modal-title" className="font-title text-title-lg text-light-on-surface">
              {t.terms_title}
            </h2>
          </div>
        </div>
        <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed mb-5">
          {t.terms_body}
        </p>
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onViewFull}
            className="px-4 py-2.5 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-sm cursor-pointer hover:bg-light-surface-container"
          >
            {t.terms_view}
          </button>
          <button
            type="button"
            onClick={onAccept}
            className="px-5 py-2.5 rounded-full lumaa-ribbon-gradient text-light-on-primary font-label text-label-sm shadow-sm cursor-pointer hover:brightness-95"
          >
            {t.terms_accept}
          </button>
        </div>
      </div>
    </div>
  );
}
