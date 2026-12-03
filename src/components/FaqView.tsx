import { I18N } from '../data/i18n';
import { Language } from '../types';

interface FaqViewProps {
  lang: Language;
  onBackHome: () => void;
}

export function FaqView({ lang, onBackHome }: FaqViewProps) {
  const t = I18N[lang];

  return (
    <section
      id="faq"
      className="py-14 lg:py-16 bg-light-surface-container-low border-t border-light-outline-variant/30 min-h-[70vh]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="mb-8">
          <button
            type="button"
            onClick={onBackHome}
            className="mb-5 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_back
            </span>
            <span>{t.back_home}</span>
          </button>
          <p className="font-label text-label-lg text-light-primary mb-1">
            FREQUENTLY ASKED QUESTIONS
          </p>
          <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface mb-2">
            {t.faq_title}
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">{t.faq_desc}</p>
        </div>

        <div className="flex flex-col gap-2.5">
          {t.faqs.map((faq, idx) => (
            <details
              key={faq.question}
              open={idx === 0}
              className="group rounded-[16px] bg-light-surface-container-lowest border border-light-outline-variant/50 p-4"
            >
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none">
                <span className="font-title text-title-md text-light-on-surface">
                  {faq.question}
                </span>
                <span
                  className="material-symbols-outlined text-light-on-surface-variant group-open:rotate-180 transition-transform duration-200 shrink-0"
                  aria-hidden="true"
                >
                  expand_more
                </span>
              </summary>
              <div className="pt-3 mt-3 border-t border-light-outline-variant/30 font-body text-body-md text-light-on-surface-variant space-y-1.5">
                {faq.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </details>
          ))}
        </div>

        {/* Legal Basis Notice */}
        <div className="mt-8 rounded-[16px] bg-light-surface-container-lowest border border-light-outline-variant/50 p-4">
          <p className="font-label text-label-lg text-light-on-surface mb-1">{t.faq_legal_title}</p>
          <p className="font-body text-body-md text-light-on-surface-variant">
            {t.faq_legal_body}
          </p>
        </div>
      </div>
    </section>
  );
}
