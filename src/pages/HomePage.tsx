import { useState } from 'react';
import {
  ArrowRight,
  Check,
  FilePenLine,
  ListChecks,
  MessageCircleMore,
  Minus,
  Plus,
  ReceiptIndianRupee,
} from 'lucide-react';
import faqImage from '../assets/images/faq.svg';
import heroImage from '../assets/images/hero.svg';
import quoteImage from '../assets/images/quote.svg';
import { DoDontPanels } from '../components/DoDontPanels';
import { FounderBand } from '../components/Founder';
import { HeroManuscript, type ManuscriptMode } from '../components/HeroManuscript';
import { AppLink } from '../components/NavigationContext';
import { BUTTON, WhatsAppIcon } from '../components/ui';
import { FAQ_ITEMS, HOW_IT_WORKS_STEPS, SERVICES, TRUST_POINTS } from '../data/content';
import { SERVICE_VISUALS } from '../data/serviceVisuals';

const STEP_STYLES = [
  { Icon: MessageCircleMore, colour: 'bg-[#CF2F66]' },
  { Icon: ReceiptIndianRupee, colour: 'bg-[#B86E00]' },
  { Icon: FilePenLine, colour: 'bg-[#5A49D6]' },
  { Icon: ListChecks, colour: 'bg-[#0F7F66]' },
];

const H2 = 'font-serif text-[30px] sm:text-[38px] leading-[1.15] font-semibold tracking-tight';

export function HomePage() {
  const [manuscriptMode, setManuscriptMode] = useState<ManuscriptMode>('marked');
  const [openFaqIndices, setOpenFaqIndices] = useState<number[]>([0]);

  const handleSeeEdit = () => {
    setManuscriptMode('marked');
    document.getElementById('see-an-edit')?.scrollIntoView({ block: 'start' });
    document.getElementById('manuscript-tab-marked')?.focus({ preventScroll: true });
  };

  const toggleFaq = (idx: number) => {
    setOpenFaqIndices((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx],
    );
  };

  return (
    <div>
      {/* 1. Hero: the illustration stands on the marigold strip as if it were the desk */}
      <section className="on-dark overflow-hidden bg-peacock text-white">
        <div className="mx-auto grid max-w-[1160px] grid-cols-1 gap-x-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-end">
          <div className="pt-10 pb-8 sm:pt-14 lg:col-span-5 lg:self-center lg:py-16">
            <h1 className="font-serif text-[36px] leading-[1.1] font-semibold tracking-tight text-white sm:text-[48px]">
              Expert help with your thesis and papers. The research stays yours.
            </h1>

            <p className="mt-5 max-w-[54ch] text-[17px] leading-[1.65] text-white/85 sm:text-[18px]">
              Editing, data analysis, similarity report correction, journal submission and viva
              preparation, from a PhD researcher who explains every change.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <AppLink href="/contact#quote" className={BUTTON.primary}>
                <WhatsAppIcon />
                Get a quote on WhatsApp
              </AppLink>

              <button type="button" onClick={handleSeeEdit} className={BUTTON.outlineOnDark}>
                See an edit
              </button>
            </div>
          </div>

          <img
            src={heroImage}
            alt="Illustration of a scholar at her desk holding up a thesis page marked with red deletions and green insertions, with a laptop, a glass of chai and a stack of bound theses."
            width={720}
            height={600}
            fetchPriority="high"
            className="mx-auto w-full max-w-[620px] lg:col-span-7 lg:max-w-none"
          />
        </div>

        <div className="border-t-[6px] border-[#FFD071] bg-marigold text-ink">
          <ul className="mx-auto grid max-w-[1160px] grid-cols-1 gap-x-8 gap-y-2.5 px-4 py-5 text-[16px] font-semibold sm:px-6 md:grid-cols-3">
            {TRUST_POINTS.map((point) => (
              <li key={point} className="flex items-center gap-2.5 md:justify-center md:first:justify-start md:last:justify-end">
                <Check size={20} strokeWidth={3} aria-hidden="true" className="shrink-0" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2. See an edit */}
      <section id="see-an-edit" className="scroll-mt-16 bg-white">
        <div className="mx-auto grid max-w-[1160px] grid-cols-1 gap-x-10 gap-y-8 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <h2 className={H2}>See what an edit looks like</h2>
            <p className="mt-3 max-w-[54ch] text-[17px] text-ink-soft">
              Switch between the draft, the marked-up copy and the final text. You see every change,
              and the reason for it is in the margin.
            </p>
          </div>
          <div className="lg:col-span-8">
            <HeroManuscript mode={manuscriptMode} onModeChange={setManuscriptMode} />
          </div>
        </div>
      </section>

      {/* 3. Where are you stuck? */}
      <section className="bg-peacock-tint">
        <div className="mx-auto max-w-[1160px] px-4 py-14 sm:px-6 sm:py-20">
          <h2 className={H2}>Where are you stuck?</h2>
          <p className="mt-3 max-w-[60ch] text-[17px] text-ink-soft">
            Choose the line that sounds closest to your situation. It opens the matching service and
            pre-selects it in the quote form.
          </p>

          <ul className="mt-9 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
            {SERVICES.map((service) => {
              const { image, tint } = SERVICE_VISUALS[service.id];
              return (
                <li key={service.id}>
                  <AppLink
                    href={`/services?service=${service.id}#${service.id}`}
                    selectService={service.id}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-card transition duration-200 hover:-translate-y-1 hover:shadow-lift"
                  >
                    <span className={`block ${tint}`}>
                      <img src={image} alt="" width={400} height={230} loading="lazy" className="w-full" />
                    </span>
                    <span className="flex flex-1 flex-col p-3.5 sm:p-5">
                      <span className="font-serif text-[16px] leading-[1.35] font-semibold sm:text-[20px]">
                        &ldquo;{service.stuckPrompt}&rdquo;
                      </span>
                      <span className="mt-auto flex items-end justify-between gap-2 pt-3 text-[14px] leading-[1.35] text-ink-soft sm:pt-4 sm:text-[15px]">
                        <span>{service.title}</span>
                        <ArrowRight
                          size={20}
                          aria-hidden="true"
                          className="hidden shrink-0 text-peacock transition-transform group-hover:translate-x-1 sm:block"
                        />
                      </span>
                    </span>
                  </AppLink>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 4. Founder */}
      <FounderBand />

      {/* 5. How it works */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1160px] px-4 py-14 sm:px-6 sm:py-20">
          <h2 className={H2}>How it works</h2>

          <ol className="mt-10 grid grid-cols-1 gap-x-8 gap-y-8 lg:grid-cols-4">
            {HOW_IT_WORKS_STEPS.map((step, index) => {
              const { Icon, colour } = STEP_STYLES[index % STEP_STYLES.length];
              const isLast = index === HOW_IT_WORKS_STEPS.length - 1;
              return (
                <li key={step.title} className="relative flex gap-5 lg:block">
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className="absolute top-[76px] -bottom-6 left-8 border-l-2 border-dashed border-[#9DBCC9] lg:top-8 lg:-right-5 lg:bottom-auto lg:left-[78px] lg:border-t-2 lg:border-l-0"
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full text-white ${colour}`}
                  >
                    <Icon size={28} />
                  </span>
                  <div className="lg:mt-5">
                    <h3 className="font-serif text-[20px] leading-[1.3] font-semibold">
                      {index + 1}. {step.title}
                    </h3>
                    <p className="mt-2 text-[16px] leading-[1.6] text-ink-soft">{step.detail}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 6. What we do / What we don't do */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1160px] px-4 pb-14 sm:px-6 sm:pb-20">
          <DoDontPanels />
          <p className="mt-6 text-[16px]">
            <AppLink
              href="/academic-integrity"
              className="font-semibold text-peacock underline underline-offset-4 hover:text-peacock-bright"
            >
              Read our Academic Integrity policy &rarr;
            </AppLink>
          </p>
        </div>
      </section>

      {/* 7. FAQ: on wide screens he sits behind the marigold section below */}
      <section className="overflow-hidden bg-marigold-tint">
        <div className="mx-auto grid max-w-[1160px] grid-cols-1 gap-x-12 px-4 pt-14 sm:px-6 sm:pt-20 lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
          <h2 className={`${H2} lg:col-span-5`}>Frequently asked questions</h2>

          <div className="mt-8 space-y-3 pb-10 sm:pb-20 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:mt-0">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndices.includes(idx);
              const panelId = `faq-panel-${idx}`;
              const ToggleIcon = isOpen ? Minus : Plus;
              return (
                <div key={item.question} className="rounded-2xl bg-white shadow-card">
                  <h3 className="font-serif text-[19px] font-semibold">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleFaq(idx)}
                      className="flex w-full items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left hover:text-peacock-bright"
                    >
                      <span>{item.question}</span>
                      <span
                        aria-hidden="true"
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-marigold text-ink"
                      >
                        <ToggleIcon size={18} strokeWidth={2.5} />
                      </span>
                    </button>
                  </h3>
                  {isOpen && (
                    <div id={panelId} className="px-5 pb-5">
                      <p className="prose-measure text-[17px] leading-[1.65] text-ink-soft">{item.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <img
            src={faqImage}
            alt=""
            width={440}
            height={420}
            loading="lazy"
            className="mx-auto w-full max-w-[290px] sm:max-w-[360px] lg:col-span-5 lg:row-start-2 lg:mx-0 lg:mt-8 lg:max-w-[440px] lg:self-end"
          />
        </div>
      </section>

      {/* 8. Closing call to action */}
      <section className="overflow-hidden bg-marigold">
        <div className="mx-auto grid max-w-[1160px] grid-cols-1 gap-x-10 px-4 sm:px-6 md:grid-cols-12 md:items-end">
          <div className="pt-12 pb-8 md:col-span-7 md:self-center md:pb-12">
            <h2 className={H2}>Need a fixed written quote?</h2>
            <p className="mt-3 max-w-[54ch] text-[17px] text-ink">
              Share your word count, service needed and target date. We reply with the exact scope and
              fee before any work starts.
            </p>
            <AppLink href="/contact#quote" className={`mt-6 ${BUTTON.dark}`}>
              <WhatsAppIcon />
              Get a quote on WhatsApp
            </AppLink>
          </div>
          <img
            src={quoteImage}
            alt=""
            width={440}
            height={260}
            loading="lazy"
            className="mx-auto w-full max-w-[320px] md:col-span-5 md:max-w-[440px]"
          />
        </div>
      </section>
    </div>
  );
}
