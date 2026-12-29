import { ArrowUpRight, Check } from 'lucide-react';
import photoLarge from '../assets/images/nitin-lohan-960.webp';
import photoSmall from '../assets/images/nitin-lohan-480.webp';
import { FOUNDER } from '../data/founder';
import { siteConfig } from '../siteConfig';
import { isFilled } from '../utils/siteHelpers';
import { AppLink } from './NavigationContext';
import { BUTTON } from './ui';

function Photo({ className }: { className: string }) {
  return (
    <div className={`relative ${className}`}>
      <span aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl bg-marigold" />
      <img
        src={photoSmall}
        srcSet={`${photoSmall} 480w, ${photoLarge} 960w`}
        sizes="(min-width: 1024px) 350px, 260px"
        alt={`Portrait of ${siteConfig.founderName.trim()}`}
        width={480}
        height={496}
        loading="lazy"
        className="relative w-full rounded-2xl"
      />
    </div>
  );
}

function Credentials({ className }: { className: string }) {
  return (
    <p className={`mt-2 text-[17px] font-semibold ${className}`}>
      Founder{isFilled(siteConfig.founderCredentials) && `, ${siteConfig.founderCredentials.trim()}`}
    </p>
  );
}

const H2 = 'font-serif text-[30px] leading-[1.15] font-semibold tracking-tight sm:text-[38px]';

/** Short introduction on Home. Hidden while founderName is FILL. */
export function FounderBand() {
  if (!isFilled(siteConfig.founderName)) return null;

  return (
    <section className="on-dark overflow-hidden bg-peacock text-white">
      <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-x-14 gap-y-10 px-4 py-14 sm:px-6 sm:py-20 md:grid-cols-12">
        <Photo className="w-[240px] md:col-span-4 md:w-full" />
        <div className="md:col-span-8">
          <h2 className={`${H2} text-white`}>Meet {siteConfig.founderName.trim()}</h2>
          <Credentials className="text-marigold" />
          <p className="mt-4 max-w-[62ch] text-[17px] leading-[1.65] text-white/85 sm:text-[18px]">{FOUNDER.bio}</p>
          <ul className="mt-5 grid max-w-[560px] grid-cols-1 gap-x-8 gap-y-2 text-[16px] font-semibold sm:grid-cols-2">
            {FOUNDER.facts.map((fact) => (
              <li key={fact.title} className="flex items-center gap-2.5">
                <Check size={19} strokeWidth={3} aria-hidden="true" className="shrink-0 text-marigold" />
                {fact.title}
              </li>
            ))}
          </ul>
          <AppLink href="/about" className={`mt-7 ${BUTTON.outlineOnDark}`}>
            See full profile
          </AppLink>
        </div>
      </div>
    </section>
  );
}

/** Full profile on About. Hidden while founderName is FILL. */
export function FounderProfile() {
  if (!isFilled(siteConfig.founderName)) return null;

  return (
    <section className="bg-peacock-tint">
      <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-start gap-x-14 gap-y-10 px-4 py-12 sm:px-6 sm:py-20 md:grid-cols-12">
        <Photo className="w-[240px] md:col-span-4 md:w-full" />
        <div className="md:col-span-8">
          <h2 className={H2}>Meet {siteConfig.founderName.trim()}</h2>
          <Credentials className="text-peacock" />
          {isFilled(siteConfig.city) && (
            <p className="mt-1 text-[16px] text-ink-soft">Based in {siteConfig.city.trim()}, India</p>
          )}
          <p className="prose-measure mt-4 text-[17px] leading-[1.65] text-ink-soft">{FOUNDER.bio}</p>

          <ul className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {FOUNDER.facts.map(({ icon: Icon, colour, title, detail }) => (
              <li key={title} className="flex gap-4 rounded-2xl bg-white p-5 shadow-card">
                <span
                  aria-hidden="true"
                  className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white ${colour}`}
                >
                  <Icon size={22} />
                </span>
                <div>
                  <h3 className="font-serif text-[18px] leading-[1.3] font-semibold">{title}</h3>
                  <p className="mt-1 text-[15px] leading-[1.5] text-ink-soft">{detail}</p>
                </div>
              </li>
            ))}
          </ul>

          <h3 className="mt-8 font-serif text-[20px] font-semibold">Published as first author in</h3>
          <ul className="mt-2 space-y-1.5 text-[16px]">
            {FOUNDER.papers.map((paper) => (
              <li key={paper.href}>
                <a
                  href={paper.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-peacock italic underline underline-offset-4 hover:text-peacock-bright"
                >
                  {paper.journal}
                </a>{' '}
                <span className="text-ink-soft tabular-nums">({paper.year})</span>
              </li>
            ))}
          </ul>

          <ul className="mt-7 flex flex-wrap gap-2.5 text-[15px] font-semibold">
            {FOUNDER.profiles.map((profile) => (
              <li key={profile.href}>
                <a
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border-2 border-peacock bg-white px-4 py-1.5 text-peacock transition-colors hover:bg-marigold-tint"
                >
                  {profile.label}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
