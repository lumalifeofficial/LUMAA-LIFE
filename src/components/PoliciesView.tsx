import { I18N } from '../data/i18n';
import { Language } from '../types';

interface PoliciesViewProps {
  lang: Language;
  onBackHome: () => void;
  onOpenAgreement: () => void;
}

export function PoliciesView({ lang, onBackHome, onOpenAgreement }: PoliciesViewProps) {
  const t = I18N[lang];

  return (
    <section id="policies" className="py-14 lg:py-16 bg-light-surface min-h-[70vh]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="mb-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_back
              </span>
              <span>{t.back_home}</span>
            </button>

            <button
              type="button"
              onClick={onOpenAgreement}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-primary font-label text-label-sm hover:bg-light-surface-container cursor-pointer"
            >
              <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                gavel
              </span>
              <span>{t.entry_agreement_btn}</span>
            </button>
          </div>

          <p className="font-label text-label-lg text-light-primary mb-1">TERMS &amp; CONDITIONS</p>
          <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface mb-2">
            {t.tc_title}
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
            {t.tc_desc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {t.policies.map((policy) => (
            <article
              key={policy.title}
              className={`lumaa-hover-card rounded-[16px] border border-light-outline-variant/50 p-6 ${
                policy.spanFull
                  ? 'md:col-span-2 bg-light-surface-container-low'
                  : 'bg-light-surface-container-lowest'
              }`}
            >
              <h2 className="font-title text-title-md text-light-primary mb-2">{policy.title}</h2>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                {policy.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
