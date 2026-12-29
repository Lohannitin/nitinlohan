import { siteConfig } from '../siteConfig';
import { isFilled } from '../utils/siteHelpers';
import { AppLink } from '../components/NavigationContext';

export function AboutPage() {
  const hasFounderName = isFilled(siteConfig.founderName);
  const hasCredentials = isFilled(siteConfig.founderCredentials);
  const hasCity = isFilled(siteConfig.city);
  const hasFounderSection = hasFounderName || hasCredentials || hasCity;

  return (
    <div>
      <section className="bg-white border-b border-[#D6DFE8]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <h1 className="font-serif text-[32px] sm:text-[40px] leading-[1.16] font-semibold text-[#14213D]">
            About {siteConfig.brand}
          </h1>

          <p className="mt-6 font-serif text-[22px] sm:text-[26px] leading-[1.45] text-[#14213D] max-w-[42ch]">
            In mathematics, a lemma is a smaller result that helps prove a bigger one. That is our
            job here. The theorem is yours.
          </p>
        </div>
      </section>

      {hasFounderSection && (
        <section className="bg-[#F3F6F9] border-b border-[#D6DFE8]">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-12 sm:py-14">
            <h2 className="font-serif text-[26px] font-semibold text-[#14213D]">Founder</h2>
            <div className="mt-4 border border-[#D6DFE8] bg-white p-6 max-w-[65ch] space-y-2">
              {hasFounderName && (
                <p className="font-serif text-[22px] font-semibold text-[#14213D]">
                  {siteConfig.founderName.trim()}
                </p>
              )}
              {hasCredentials && (
                <p className="text-[17px] text-[#3F4E69]">{siteConfig.founderCredentials.trim()}</p>
              )}
              {hasCity && (
                <p className="text-[15px] text-[#3F4E69]">Based in {siteConfig.city.trim()}, India</p>
              )}
            </div>
          </div>
        </section>
      )}

      <section className={`${hasFounderSection ? 'bg-white' : 'bg-[#F3F6F9]'} border-b border-[#D6DFE8]`}>
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="prose-measure space-y-5 text-[17px] leading-[1.7] text-[#14213D]">
            <h2 className="font-serif text-[26px] font-semibold text-[#14213D]">How we work</h2>
            <p className="text-[#3F4E69]">
              {siteConfig.brand} supports PhD scholars, master&apos;s students and early-career
              researchers across India with clear editing, reproducible data analysis, similarity
              report review, journal preparation, LaTeX/Word formatting and viva practice.
            </p>
            <p className="text-[#3F4E69]">
              Every edit is delivered with tracked changes and margin notes explaining why a change
              was suggested. Every statistical analysis comes with the Python code and a walkthrough
              so you can explain and defend your own methods in front of examiners and reviewers.
            </p>
            <p className="text-[#3F4E69]">
              We cover mathematics, statistics, engineering, climate and environmental science, and
              other data-heavy work. In other fields we take editing and formatting.
            </p>

            <div className="pt-4 flex flex-wrap gap-3">
              <AppLink
                href="/services"
                className="inline-flex items-center justify-center px-5 py-2.5 border border-[#14213D] bg-white text-[#14213D] text-[15px] font-semibold hover:bg-[#F3F6F9] transition-colors"
              >
                See services and examples
              </AppLink>
              <AppLink
                href="/contact#quote"
                className="inline-flex items-center justify-center px-5 py-2.5 bg-[#14213D] text-white text-[15px] font-semibold hover:bg-[#1E3158] transition-colors"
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
