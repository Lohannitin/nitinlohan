import integrityImage from '../assets/images/integrity.svg';
import { DoDontPanels } from '../components/DoDontPanels';
import { AppLink } from '../components/NavigationContext';
import { ServicePicture } from '../components/ServicePicture';
import { BUTTON, PageHeader } from '../components/ui';

export function AcademicIntegrityPage() {
  return (
    <div>
      <PageHeader title="Academic Integrity" image={integrityImage}>
        <p className="prose-measure">
          Your thesis and papers represent your scholarship. Our role is limited to editing, analysis
          support, formatting and teaching, with every change visible for your review.
        </p>
      </PageHeader>

      <section className="bg-white">
        <div className="mx-auto max-w-[1160px] px-4 py-12 sm:px-6 sm:py-20">
          <DoDontPanels />
        </div>
      </section>

      <section className="bg-peacock-tint">
        <div className="mx-auto max-w-[1160px] px-4 py-12 sm:px-6 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 prose-measure space-y-4">
              <h2 className="font-serif text-[26px] font-semibold text-ink">
                Written note for acknowledgement
              </h2>
              <p className="text-[17px] leading-[1.65] text-ink-soft">
                Many universities and journals ask authors to disclose language editing, formatting
                or statistical consultation in the Acknowledgements or cover letter. At the end of
                every project, we give you a short written statement describing exactly what we did.
              </p>
              <p className="text-[17px] leading-[1.65] text-ink-soft">
                Check your university&apos;s thesis guidelines and your supervisor&apos;s instructions
                before commissioning external editorial or statistical support.
              </p>
            </div>

            <div className="lg:col-span-6">
              <figure className="overflow-hidden rounded-2xl bg-white shadow-card">
                <figcaption className="px-5 py-3 border-b border-rule bg-marigold-tint flex flex-wrap items-center justify-between gap-2 text-[13px] text-ink-soft">
                  <span className="font-semibold text-ink">Scope acknowledgement note</span>
                  <span>Illustrative example</span>
                </figcaption>
                <div className="p-5 font-serif text-[16px] leading-[1.7] text-ink space-y-3">
                  <p>
                    &ldquo;Language copy-editing and LaTeX formatting for Chapters 2&ndash;5 were
                    provided by LemmaScholar. All edits were delivered as tracked changes and
                    reviewed by the author. Research design, data collection, interpretation and
                    final text remain solely the author&apos;s work.&rdquo;
                  </p>
                </div>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-x-14 gap-y-10 px-4 py-12 sm:px-6 sm:py-20 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <h2 className="font-serif text-[26px] font-semibold text-ink">
              Similarity reports and UGC guidelines
            </h2>
            <p className="text-[17px] leading-[1.65] text-ink-soft">
              UGC&apos;s 2018 regulations treat similarity up to 10% as Level 0, with no penalty,
              while individual universities may enforce stricter thresholds or exclude references
              and quotes differently.
            </p>
            <p className="text-[17px] leading-[1.65] text-ink-soft">
              We inspect your report match by match, separate non-substantive overlaps (references,
              equations, standard method phrases) from real text overlap, and propose properly cited
              rewrites for your approval. We never disguise copied or AI-written text to evade
              checking tools, and we never promise a specific similarity score or journal
              acceptance.
            </p>

            <div className="pt-3">
              <AppLink href="/contact#quote" className={BUTTON.primary}>
                Ask a question or request a quote
              </AppLink>
            </div>
          </div>
          <ServicePicture serviceId="similarity" className="lg:col-span-5" />
        </div>
      </section>
    </div>
  );
}
