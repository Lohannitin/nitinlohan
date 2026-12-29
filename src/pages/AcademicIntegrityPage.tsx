import { WHAT_WE_DONT_DO_TEXT, WHAT_WE_DO_TEXT } from '../data/content';
import { AppLink } from '../components/NavigationContext';

export function AcademicIntegrityPage() {
  return (
    <div>
      <section className="bg-white border-b border-[#D6DFE8]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-12 sm:py-14">
          <h1 className="font-serif text-[32px] sm:text-[40px] leading-[1.16] font-semibold text-[#14213D]">
            Academic Integrity
          </h1>
          <p className="mt-4 text-[17px] sm:text-[18px] leading-[1.65] text-[#3F4E69] prose-measure">
            Your thesis and papers represent your scholarship. Our role is limited to editing,
            analysis support, formatting and teaching, with every change visible for your review.
          </p>
        </div>
      </section>

      <section className="bg-[#F3F6F9] border-b border-[#D6DFE8]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-[#D6DFE8] bg-white p-6 sm:p-7">
              <h2 className="font-serif text-[26px] font-semibold text-[#14213D]">What we do</h2>
              <p className="mt-4 text-[17px] leading-[1.7] text-[#14213D] prose-measure">
                {WHAT_WE_DO_TEXT}
              </p>
            </div>

            <div className="border border-[#D6DFE8] bg-white p-6 sm:p-7">
              <h2 className="font-serif text-[26px] font-semibold text-[#14213D]">
                What we don&apos;t do
              </h2>
              <p className="mt-4 text-[17px] leading-[1.7] text-[#14213D] prose-measure">
                {WHAT_WE_DONT_DO_TEXT}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white border-b border-[#D6DFE8]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 prose-measure space-y-4">
              <h2 className="font-serif text-[26px] font-semibold text-[#14213D]">
                Written note for acknowledgement
              </h2>
              <p className="text-[17px] leading-[1.65] text-[#3F4E69]">
                Many universities and journals ask authors to disclose language editing, formatting
                or statistical consultation in the Acknowledgements or cover letter. At the end of
                every project, we give you a short written statement describing exactly what we did.
              </p>
              <p className="text-[17px] leading-[1.65] text-[#3F4E69]">
                Check your university&apos;s thesis guidelines and your supervisor&apos;s instructions
                before commissioning external editorial or statistical support.
              </p>
            </div>

            <div className="lg:col-span-6">
              <figure className="border border-[#D6DFE8] bg-white">
                <figcaption className="px-4 py-2.5 border-b border-[#D6DFE8] bg-[#F3F6F9] flex flex-wrap items-center justify-between gap-2 text-[13px] text-[#3F4E69]">
                  <span className="font-semibold text-[#14213D]">Scope acknowledgement note</span>
                  <span>Illustrative example</span>
                </figcaption>
                <div className="p-5 font-serif text-[16px] leading-[1.7] text-[#14213D] space-y-3">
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

      <section className="bg-[#F3F6F9]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="prose-measure space-y-4">
            <h2 className="font-serif text-[26px] font-semibold text-[#14213D]">
              Similarity reports and UGC guidelines
            </h2>
            <p className="text-[17px] leading-[1.65] text-[#3F4E69]">
              UGC&apos;s 2018 regulations treat similarity up to 10% as Level 0, with no penalty,
              while individual universities may enforce stricter thresholds or exclude references
              and quotes differently.
            </p>
            <p className="text-[17px] leading-[1.65] text-[#3F4E69]">
              We inspect your report match by match, separate non-substantive overlaps (references,
              equations, standard method phrases) from real text overlap, and propose properly cited
              rewrites for your approval. We never disguise copied or AI-written text to evade
              checking tools, and we never promise a specific similarity score or journal
              acceptance.
            </p>

            <div className="pt-3">
              <AppLink
                href="/contact#quote"
                className="inline-flex items-center justify-center px-6 py-3 bg-[#14213D] text-white text-[16px] font-semibold hover:bg-[#1E3158] transition-colors"
              >
                Ask a question or request a quote
              </AppLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
