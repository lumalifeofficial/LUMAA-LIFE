import { BRAND_LOGO_URL } from '../data/products';
import { I18N } from '../data/i18n';
import { useMagnetic } from '../hooks/useMagnetic';
import { Language } from '../types';
import { SmartImage } from './SmartImage';

interface HeroSectionProps {
  lang: Language;
  onScrollToSection: (sectionId: string) => void;
}

export function HeroSection({ lang, onScrollToSection }: HeroSectionProps) {
  const t = I18N[lang];
  const ctaMagnetic = useMagnetic<HTMLAnchorElement>();

  return (
    <section
      id="hero"
      className="lumaa-hero-gradient border-b border-light-outline-variant/30 py-14 lg:py-20"
    >
      <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Copy */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-light-surface-container-lowest/90 border border-light-outline-variant/60 shadow-sm">
            <span className="material-symbols-outlined text-[16px] text-light-primary" aria-hidden="true">
              auto_awesome
            </span>
            <span className="font-label text-label-sm text-light-secondary">{t.hero_badge}</span>
          </div>

          <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
            {t.hero_title_prefix}
            <br className="hidden sm:inline" />
            <span className="text-light-primary">{t.hero_title_brand}</span>
            {t.hero_title_suffix}
          </h1>

          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
            {t.hero_desc_prefix}
            <strong>{t.hero_desc_strong}</strong>
            {t.hero_desc_suffix}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              ref={ctaMagnetic.ref}
              style={ctaMagnetic.style}
              href="#merch"
              onClick={(e) => {
                e.preventDefault();
                onScrollToSection('merch');
              }}
              className="lumaa-magnetic lumaa-hover-btn inline-flex items-center gap-2 px-7 py-3.5 rounded-full lumaa-ribbon-gradient text-light-on-primary shadow-md"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                storefront
              </span>
              <span className="font-label text-label-lg whitespace-nowrap">{t.hero_cta_merch}</span>
            </a>

            <a
              href="#tracking"
              onClick={(e) => {
                e.preventDefault();
                onScrollToSection('tracking');
              }}
              className="lumaa-hover-btn inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant shadow-sm"
            >
              <span
                className="material-symbols-outlined text-[20px] text-light-secondary"
                aria-hidden="true"
              >
                local_shipping
              </span>
              <span className="font-label text-label-lg whitespace-nowrap">{t.hero_cta_track}</span>
            </a>
          </div>

          {/* Key Brand Promises */}
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-light-outline-variant/40 max-w-xl">
            <div>
              <p className="font-title text-title-lg text-light-primary tabular-nums">
                {t.promise_1_title}
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {t.promise_1_desc}
              </p>
            </div>
            <div>
              <p className="font-title text-title-lg text-light-primary tabular-nums">
                {t.promise_2_title}
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {t.promise_2_desc}
              </p>
            </div>
            <div>
              <p className="font-title text-title-lg text-light-primary tabular-nums">
                {t.promise_3_title}
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {t.promise_3_desc}
              </p>
            </div>
          </div>
        </div>

        {/* Right Brand Showcase Card */}
        <div className="lg:col-span-5">
          <div className="relative rounded-[28px] lumaa-butter-gradient p-6 shadow-lg border border-light-outline-variant/50">
            <div className="rounded-[20px] bg-brand-cream p-6 flex flex-col items-center text-center gap-4 border border-light-outline-variant/30">
              <SmartImage
                src={BRAND_LOGO_URL}
                alt="LUMAA LIFE Official Brand Mark"
                className="w-full max-w-[320px] aspect-square rounded-[16px] object-contain shadow-sm"
              />
              <div className="flex flex-wrap items-center justify-center gap-2">
                <span className="px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm">
                  CARRY A SMILE ♡
                </span>
                <span className="px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-mono text-mono-md">
                  LUMAA GROUP
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
