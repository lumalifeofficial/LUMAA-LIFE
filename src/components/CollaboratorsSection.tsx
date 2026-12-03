import { useRef } from 'react';
import { I18N } from '../data/i18n';
import { Language } from '../types';

interface CollaboratorsSectionProps {
  lang: Language;
}

export function CollaboratorsSection({ lang }: CollaboratorsSectionProps) {
  const t = I18N[lang];
  const gridRef = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const grid = gridRef.current;
    if (!grid) return;
    const cards = grid.querySelectorAll<HTMLElement>('.spotlight-card');
    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--card-mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--card-mouse-y', `${e.clientY - rect.top}px`);
    });
  };

  const handleMouseLeave = () => {
    const grid = gridRef.current;
    if (!grid) return;
    const cards = grid.querySelectorAll<HTMLElement>('.spotlight-card');
    cards.forEach((card) => {
      card.style.setProperty('--card-mouse-x', '-500px');
      card.style.setProperty('--card-mouse-y', '-500px');
    });
  };

  return (
    <section id="collaborators" className="py-16 lg:py-20 lumaa-dark-gradient text-dark-on-surface">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-label text-label-lg text-dark-tertiary mb-1">{t.ch2_eyebrow}</p>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface">
              {t.ch2_title}
            </h2>
          </div>
          <p className="font-body text-body-md text-dark-on-surface-variant max-w-md">
            {t.ch2_desc}
          </p>
        </div>

        {/* Dark Spotlight Card Grid */}
        <div
          ref={gridRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <article className="spotlight-card rounded-[16px] p-6 border border-dark-outline-variant/40 flex flex-col justify-between gap-4">
            <div>
              <div className="w-11 h-11 rounded-[12px] bg-dark-surface-container-high flex items-center justify-center mb-4">
                <span className="material-symbols-outlined text-[24px] text-dark-tertiary" aria-hidden="true">
                  palette
                </span>
              </div>
              <h3 className="font-title text-title-lg text-dark-on-surface mb-2">{t.ip1_title}</h3>
              <p className="font-body text-body-md text-dark-on-surface-variant">{t.ip1_desc}</p>
            </div>
            <span className="font-mono text-mono-md text-dark-secondary">IP SERIES · 01</span>
          </article>

          <article className="spotlight-card rounded-[16px] p-6 border border-dark-outline-variant/40 flex flex-col justify-between gap-4">
            <div>
              <div className="w-11 h-11 rounded-[12px] bg-dark-surface-container-high flex items-center justify-center mb-4">
                <span className="material-symbols-outlined text-[24px] text-dark-primary" aria-hidden="true">
                  auto_stories
                </span>
              </div>
              <h3 className="font-title text-title-lg text-dark-on-surface mb-2">{t.ip2_title}</h3>
              <p className="font-body text-body-md text-dark-on-surface-variant">{t.ip2_desc}</p>
            </div>
            <span className="font-mono text-mono-md text-dark-secondary">IP SERIES · 02</span>
          </article>

          <article className="spotlight-card rounded-[16px] p-6 border border-dark-outline-variant/40 flex flex-col justify-between gap-4">
            <div>
              <div className="w-11 h-11 rounded-[12px] bg-dark-surface-container-high flex items-center justify-center mb-4">
                <span className="material-symbols-outlined text-[24px] text-dark-secondary" aria-hidden="true">
                  verified_user
                </span>
              </div>
              <h3 className="font-title text-title-lg text-dark-on-surface mb-2">{t.ip3_title}</h3>
              <p className="font-body text-body-md text-dark-on-surface-variant">{t.ip3_desc}</p>
            </div>
            <span className="font-mono text-mono-md text-dark-secondary">TRUST · LUMAA GROUP</span>
          </article>
        </div>

        {/* 3-Step Pre-Order Flow */}
        <div className="mt-10 pt-8 border-t border-dark-outline-variant/30 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-[16px] bg-dark-surface-container-low/90 border border-dark-outline-variant/30 p-4">
            <p className="font-mono text-mono-md text-dark-tertiary mb-1">{t.step1_eyebrow}</p>
            <p className="font-title text-title-md text-dark-on-surface mb-1">{t.step1_title}</p>
            <p className="font-body text-body-md text-dark-on-surface-variant text-balance">
              {t.step1_desc}
            </p>
          </div>
          <div className="rounded-[16px] bg-dark-surface-container-low/90 border border-dark-outline-variant/30 p-4">
            <p className="font-mono text-mono-md text-dark-tertiary mb-1">{t.step2_eyebrow}</p>
            <p className="font-title text-title-md text-dark-on-surface mb-1">{t.step2_title}</p>
            <p className="font-body text-body-md text-dark-on-surface-variant text-balance">
              {t.step2_desc}
            </p>
          </div>
          <div className="rounded-[16px] bg-dark-surface-container-low/90 border border-dark-outline-variant/30 p-4">
            <p className="font-mono text-mono-md text-dark-tertiary mb-1">{t.step3_eyebrow}</p>
            <p className="font-title text-title-md text-dark-on-surface mb-1">{t.step3_title}</p>
            <p className="font-body text-body-md text-dark-on-surface-variant text-balance">
              {t.step3_desc}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
