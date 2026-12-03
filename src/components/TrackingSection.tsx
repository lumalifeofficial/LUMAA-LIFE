import { useState } from 'react';
import { I18N } from '../data/i18n';
import { useMagnetic } from '../hooks/useMagnetic';
import { Language, PageView } from '../types';

interface TrackingSectionProps {
  lang: Language;
  onNavigateView: (view: PageView) => void;
  onOpenAgreement: () => void;
}

export function TrackingSection({
  lang,
  onNavigateView,
  onOpenAgreement,
}: TrackingSectionProps) {
  const t = I18N[lang];
  const [trackingCode, setTrackingCode] = useState('');
  const trackMagnetic = useMagnetic<HTMLAnchorElement>();

  const trimmed = trackingCode.trim();
  const trackingHref = trimmed
    ? `https://www.tracking.my/track/${encodeURIComponent(trimmed)}`
    : 'https://www.tracking.my/';

  return (
    <section
      id="tracking"
      className="py-16 lg:py-20 bg-light-surface-container-low border-b border-light-outline-variant/30"
    >
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col gap-6">
        <div className="rounded-[28px] bg-gradient-to-br from-light-surface-container-lowest via-light-surface-container-low to-brand-butter/30 border border-light-outline-variant/60 p-6 lg:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-2">
            <div className="inline-flex items-center gap-2 text-light-primary">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                package_2
              </span>
              <span className="font-label text-label-lg">{t.track_eyebrow}</span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              {t.track_title}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">{t.track_desc}</p>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={trackingCode}
                onChange={(e) => setTrackingCode(e.target.value)}
                placeholder={t.track_placeholder}
                aria-label={t.track_placeholder}
                className="flex-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant px-4 py-3 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20"
              />
              <a
                ref={trackMagnetic.ref}
                style={trackMagnetic.style}
                href={trackingHref}
                target="_blank"
                rel="noopener noreferrer"
                className="lumaa-magnetic lumaa-hover-btn inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full lumaa-ribbon-gradient text-light-on-primary font-label text-label-lg whitespace-nowrap"
              >
                <span>{t.track_btn}</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  open_in_new
                </span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-body-md">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                {t.track_quick}
              </span>
              <a
                href="https://www.tracking.my/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/60 font-label text-label-sm text-light-on-surface hover:bg-light-surface-container transition-colors"
              >
                Tracking.my
              </a>
              <a
                href="https://www.jtexpress.my/tracking"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/60 font-label text-label-sm text-light-on-surface hover:bg-light-surface-container transition-colors"
              >
                J&amp;T Express
              </a>
              <a
                href="https://tracking.pos.com.my/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/60 font-label text-label-sm text-light-on-surface hover:bg-light-surface-container transition-colors"
              >
                PosLaju
              </a>
            </div>
          </div>
        </div>

        {/* Dedicated T&C & FAQ Entry Bar */}
        <div className="rounded-[16px] bg-light-surface-container-lowest border border-light-outline-variant/50 p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-body-md text-light-on-surface-variant">{t.entry_bar_desc}</p>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onNavigateView('policies')}
              className="px-5 py-2.5 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px] text-light-primary" aria-hidden="true">
                policy
              </span>
              <span>{t.entry_tc_btn}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateView('faq')}
              className="px-5 py-2.5 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px] text-light-primary" aria-hidden="true">
                help
              </span>
              <span>{t.entry_faq_btn}</span>
            </button>
            <button
              type="button"
              onClick={onOpenAgreement}
              className="px-4 py-2.5 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-sm hover:bg-light-surface-container cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[17px] text-light-secondary" aria-hidden="true">
                gavel
              </span>
              <span>{t.entry_agreement_btn}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
