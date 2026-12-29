import { siteConfig } from '../siteConfig';
import { QuoteForm } from '../components/QuoteForm';
import { useNavigation } from '../components/NavigationContext';
import { buildWhatsAppUrl, formatWhatsAppDisplay, isFilled } from '../utils/siteHelpers';
import { parseServiceFromSearch } from '../utils/router';

export function ContactPage() {
  const { search, selectedService } = useNavigation();
  const serviceFromUrl = parseServiceFromSearch(search);
  const effectiveService = serviceFromUrl ?? selectedService;

  const hasWhatsApp = isFilled(siteConfig.whatsapp);
  const hasEmail = isFilled(siteConfig.email);
  const hasCity = isFilled(siteConfig.city);
  const hasGstin = isFilled(siteConfig.gstin);
  const hasResponseTime = isFilled(siteConfig.policies.responseTimeHours);
  const hasDirectContact = hasWhatsApp || hasEmail || hasCity || hasGstin || hasResponseTime;

  const directWhatsAppUrl = buildWhatsAppUrl(
    siteConfig.whatsapp,
    `Hello ${siteConfig.brand}, I would like to ask for a quote.`,
  );

  return (
    <div>
      <section className="bg-white border-b border-[#D6DFE8]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-12 sm:py-14">
          <h1 className="font-serif text-[32px] sm:text-[40px] leading-[1.16] font-semibold text-[#14213D]">
            Contact &amp; Get a Quote
          </h1>
          <p className="mt-4 text-[17px] sm:text-[18px] leading-[1.65] text-[#3F4E69] prose-measure">
            Fill in the details below to prepare a structured quote request for WhatsApp or email.
            We reply with a fixed written scope, fee and delivery date before any work begins.
          </p>
        </div>
      </section>

      <section className="bg-[#F3F6F9]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className={hasDirectContact ? 'lg:col-span-8' : 'lg:col-span-9'}>
              <div className="border border-[#D6DFE8] bg-white p-5 sm:p-8">
                <h2 className="font-serif text-[26px] font-semibold text-[#14213D] mb-6">
                  Quote request
                </h2>
                <QuoteForm preselectedService={effectiveService} />
              </div>
            </div>

            {hasDirectContact && (
              <aside className="lg:col-span-4 border border-[#D6DFE8] bg-white p-6 space-y-4">
                <h2 className="font-serif text-[22px] font-semibold text-[#14213D]">
                  Direct details
                </h2>
                <dl className="space-y-3 text-[16px] text-[#3F4E69]">
                  {hasWhatsApp && (
                    <div>
                      <dt className="text-[13px] font-semibold text-[#14213D]">WhatsApp</dt>
                      <dd className="mt-0.5">
                        <a
                          href={directWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline underline-offset-4 hover:text-[#14213D] tabular-nums"
                        >
                          {formatWhatsAppDisplay(siteConfig.whatsapp)}
                        </a>
                      </dd>
                    </div>
                  )}
                  {hasEmail && (
                    <div>
                      <dt className="text-[13px] font-semibold text-[#14213D]">Email</dt>
                      <dd className="mt-0.5 break-all">
                        <a
                          href={`mailto:${siteConfig.email.trim()}`}
                          className="underline underline-offset-4 hover:text-[#14213D]"
                        >
                          {siteConfig.email.trim()}
                        </a>
                      </dd>
                    </div>
                  )}
                  {hasResponseTime && (
                    <div>
                      <dt className="text-[13px] font-semibold text-[#14213D]">Usual reply time</dt>
                      <dd className="mt-0.5">{siteConfig.policies.responseTimeHours.trim()}</dd>
                    </div>
                  )}
                  {hasCity && (
                    <div>
                      <dt className="text-[13px] font-semibold text-[#14213D]">Location</dt>
                      <dd className="mt-0.5">{siteConfig.city.trim()}, India</dd>
                    </div>
                  )}
                  {hasGstin && (
                    <div>
                      <dt className="text-[13px] font-semibold text-[#14213D]">GSTIN</dt>
                      <dd className="mt-0.5 tabular-nums">{siteConfig.gstin.trim()}</dd>
                    </div>
                  )}
                </dl>
              </aside>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
