import aboutImage from '../assets/images/about.svg';
import { AppLink } from '../components/NavigationContext';
import { ServicePicture } from '../components/ServicePicture';
import { BUTTON, PageHeader, WhatsAppIcon } from '../components/ui';
import { siteConfig } from '../siteConfig';
import { isFilled } from '../utils/siteHelpers';

export function AboutPage() {
  const hasFounderName = isFilled(siteConfig.founderName);
  const hasCredentials = isFilled(siteConfig.founderCredentials);
  const hasCity = isFilled(siteConfig.city);
  const hasFounderSection = hasFounderName || hasCredentials || hasCity;

  return (
    <div>
      <PageHeader
        title={`About ${siteConfig.brand}`}
        image={aboutImage}
        imageAlt="Illustration of a stone arch. The small keystone that holds it together is labelled lemma, and the whole arch is labelled your theorem."
      >
        <p className="max-w-[36ch] font-serif text-[21px] leading-[1.45] text-white sm:text-[25px]">
          In mathematics, a lemma is a smaller result that helps prove a bigger one. That is our job
          here. The theorem is yours.
        </p>
      </PageHeader>

      {hasFounderSection && (
        <section className="bg-peacock-tint">
          <div className="mx-auto max-w-[1160px] px-4 py-12 sm:px-6 sm:py-16">
            <h2 className="font-serif text-[26px] font-semibold text-ink">Founder</h2>
            <div className="mt-4 max-w-[65ch] space-y-2 rounded-2xl bg-white p-6 shadow-card">
              {hasFounderName && (
                <p className="font-serif text-[22px] font-semibold text-ink">
                  {siteConfig.founderName.trim()}
                </p>
              )}
              {hasCredentials && (
                <p className="text-[17px] text-ink-soft">{siteConfig.founderCredentials.trim()}</p>
              )}
              {hasCity && (
                <p className="text-[15px] text-ink-soft">Based in {siteConfig.city.trim()}, India</p>
              )}
            </div>
          </div>
        </section>
      )}

      <section className="bg-white">
        <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-x-14 gap-y-10 px-4 py-12 sm:px-6 sm:py-20 lg:grid-cols-12">
          <div className="space-y-5 text-[17px] leading-[1.7] lg:col-span-7">
            <h2 className="font-serif text-[26px] font-semibold text-ink">How we work</h2>
            <p className="text-ink-soft">
              {siteConfig.brand} supports PhD scholars, master&apos;s students and early-career
              researchers across India with clear editing, reproducible data analysis, similarity
              report review, journal preparation, LaTeX/Word formatting and viva practice.
            </p>
            <p className="text-ink-soft">
              Every edit is delivered with tracked changes and margin notes explaining why a change
              was suggested. Every statistical analysis comes with the Python code and a walkthrough
              so you can explain and defend your own methods in front of examiners and reviewers.
            </p>
            <p className="text-ink-soft">
              We cover mathematics, statistics, engineering, climate and environmental science, and
              other data-heavy work. In other fields we take editing and formatting.
            </p>

            <div className="pt-4 flex flex-wrap gap-3">
              <AppLink href="/services" className={BUTTON.outline}>
                See services and examples
              </AppLink>
              <AppLink href="/contact#quote" className={BUTTON.primary}>
                <WhatsAppIcon />
                Get a quote on WhatsApp
              </AppLink>
            </div>
          </div>
          <ServicePicture serviceId="guidance" className="lg:col-span-5" />
        </div>
      </section>
    </div>
  );
}
