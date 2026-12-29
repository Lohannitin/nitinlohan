import { useState } from 'react';
import {
  FAQ_ITEMS,
  HOW_IT_WORKS_STEPS,
  SERVICES,
  WHAT_WE_DONT_DO_TEXT,
  WHAT_WE_DO_TEXT,
} from '../data/content';
import { HeroManuscript, type ManuscriptMode } from '../components/HeroManuscript';
import { AppLink } from '../components/NavigationContext';

export function HomePage() {
  const [manuscriptMode, setManuscriptMode] = useState<ManuscriptMode>('marked');
  const [openFaqIndices, setOpenFaqIndices] = useState<number[]>([0]);

  const handleSeeEdit = () => {
    setManuscriptMode('marked');
    const el = document.getElementById('hero-manuscript');
    if (el) {
      el.scrollIntoView({ block: 'nearest' });
    }
    const markedTab = document.getElementById('manuscript-tab-marked');
    markedTab?.focus();
  };

  const toggleFaq = (idx: number) => {
    setOpenFaqIndices((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx],
    );
  };

  return (
    <div>
      {/* 1. Hero */}
      <section className="bg-white border-b border-[#D6DFE8]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-10 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-5">
              <h1 className="font-serif text-[32px] sm:text-[42px] leading-[1.16] font-semibold tracking-tight text-[#14213D]">
                Expert help with your thesis and papers. The research stays yours.
              </h1>

              <p className="mt-5 text-[17px] sm:text-[18px] leading-[1.65] text-[#3F4E69] prose-measure">
                Editing, data analysis, similarity report correction, journal submission and viva
                preparation, from a PhD researcher who explains every change.
              </p>

              <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3">
                <AppLink
                  href="/contact#quote"
                  className="inline-flex items-center justify-center w-full sm:w-auto px-5 py-3 bg-[#14213D] text-white text-[16px] font-semibold hover:bg-[#1E3158] transition-colors whitespace-nowrap"
                >
                  Get a quote on WhatsApp
                </AppLink>

                <button
                  type="button"
                  onClick={handleSeeEdit}
                  className="inline-flex items-center justify-center w-full sm:w-auto px-5 py-3 border border-[#14213D] bg-white text-[#14213D] text-[16px] font-semibold hover:bg-[#F3F6F9] transition-colors whitespace-nowrap"
                >
                  See an edit
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <HeroManuscript mode={manuscriptMode} onModeChange={setManuscriptMode} />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Where are you stuck? */}
      <section className="bg-[#F3F6F9] border-b border-[#D6DFE8]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-14 sm:py-16">
          <div className="max-w-[65ch]">
            <h2 className="font-serif text-[28px] sm:text-[32px] leading-[1.2] font-semibold text-[#14213D]">
              Where are you stuck?
            </h2>
            <p className="mt-2.5 text-[17px] text-[#3F4E69]">
              Choose the line that sounds closest to your situation. It opens the matching service
              and pre-selects it in the quote form.
            </p>
          </div>

          <ul className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            {SERVICES.map((service) => (
              <li key={service.id}>
                <AppLink
                  href={`/services?service=${service.id}#${service.id}`}
                  selectService={service.id}
                  className="group block h-full border border-[#D6DFE8] bg-white p-5 hover:border-[#14213D] transition-colors"
                >
                  <span className="block font-serif text-[20px] leading-[1.35] font-medium text-[#14213D] group-hover:underline underline-offset-4">
                    &ldquo;{service.stuckPrompt}&rdquo;
                  </span>
                  <span className="mt-3 flex items-center justify-between gap-2 text-[14px] text-[#3F4E69]">
                    <span>{service.title}</span>
                    <span aria-hidden="true" className="text-[#14213D] font-semibold">
                      &rarr;
                    </span>
                  </span>
                </AppLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. How it works */}
      <section className="bg-white border-b border-[#D6DFE8]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-14 sm:py-16">
          <h2 className="font-serif text-[28px] sm:text-[32px] leading-[1.2] font-semibold text-[#14213D]">
            How it works
          </h2>

          <ol className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <li key={step.number} className="border-t border-[#14213D] pt-4">
                <p className="font-mono text-[13px] font-medium text-[#3F4E69] tabular-nums">
                  {step.number}
                </p>
                <h3 className="mt-2 font-serif text-[20px] leading-[1.3] font-semibold text-[#14213D]">
                  {step.title}
                </h3>
                <p className="mt-2 text-[16px] leading-[1.6] text-[#3F4E69]">{step.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. What we do / What we don't do */}
      <section className="bg-[#F3F6F9] border-b border-[#D6DFE8]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-14 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-[#D6DFE8] bg-white p-6 sm:p-7">
              <h2 className="font-serif text-[26px] leading-[1.25] font-semibold text-[#14213D]">
                What we do
              </h2>
              <p className="mt-4 text-[17px] leading-[1.7] text-[#14213D] prose-measure">
                {WHAT_WE_DO_TEXT}
              </p>
            </div>

            <div className="border border-[#D6DFE8] bg-white p-6 sm:p-7">
              <h2 className="font-serif text-[26px] leading-[1.25] font-semibold text-[#14213D]">
                What we don&apos;t do
              </h2>
              <p className="mt-4 text-[17px] leading-[1.7] text-[#14213D] prose-measure">
                {WHAT_WE_DONT_DO_TEXT}
              </p>
            </div>
          </div>

          <p className="mt-6 text-[16px]">
            <AppLink
              href="/academic-integrity"
              className="font-semibold text-[#14213D] underline underline-offset-4 hover:text-[#3F4E69]"
            >
              Read our Academic Integrity policy &rarr;
            </AppLink>
          </p>
        </div>
      </section>

      {/* 5. FAQ */}
      <section className="bg-white border-b border-[#D6DFE8]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-14 sm:py-16">
          <h2 className="font-serif text-[28px] sm:text-[32px] leading-[1.2] font-semibold text-[#14213D]">
            Frequently asked questions
          </h2>

          <div className="mt-8 max-w-[72ch] divide-y divide-[#D6DFE8] border-t border-b border-[#D6DFE8]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndices.includes(idx);
              const panelId = `faq-panel-${idx}`;
              return (
                <div key={item.question}>
                  <h3 className="font-serif text-[19px] font-semibold text-[#14213D]">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleFaq(idx)}
                      className="w-full py-4 text-left flex items-center justify-between gap-4 hover:text-[#3F4E69]"
                    >
                      <span>{item.question}</span>
                      <span
                        aria-hidden="true"
                        className="font-mono text-[20px] leading-none text-[#14213D] shrink-0"
                      >
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                  </h3>
                  {isOpen && (
                    <div id={panelId} className="pb-5 pr-6">
                      <p className="text-[17px] leading-[1.65] text-[#3F4E69] prose-measure">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Short closing section */}
      <section className="bg-[#F3F6F9]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-14 sm:py-16">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="prose-measure">
              <h2 className="font-serif text-[26px] sm:text-[30px] leading-[1.2] font-semibold text-[#14213D]">
                Need a fixed written quote?
              </h2>
              <p className="mt-2.5 text-[17px] text-[#3F4E69]">
                Share your word count, service needed and target date. We reply with the exact scope
                and fee before any work starts.
              </p>
            </div>
            <div className="shrink-0">
              <AppLink
                href="/contact#quote"
                className="inline-flex items-center justify-center px-6 py-3 bg-[#14213D] text-white text-[16px] font-semibold hover:bg-[#1E3158] transition-colors whitespace-nowrap"
              >
                Get a quote on WhatsApp
              </AppLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
