import aboutImage from '../assets/images/about.svg';
import { FounderProfile } from '../components/Founder';
import { AppLink } from '../components/NavigationContext';
import { ServicePicture } from '../components/ServicePicture';
import { BUTTON, PageHeader, WhatsAppIcon } from '../components/ui';
import { siteConfig } from '../siteConfig';

export function AboutPage() {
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

      <FounderProfile />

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
