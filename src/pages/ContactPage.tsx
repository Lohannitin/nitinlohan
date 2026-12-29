import type { ReactNode } from 'react';
import { Clock, Mail, MapPin } from 'lucide-react';
import contactImage from '../assets/images/contact.svg';
import { useNavigation } from '../components/NavigationContext';
import { QuoteForm } from '../components/QuoteForm';
import { PageHeader, WhatsAppIcon } from '../components/ui';
import { siteConfig } from '../siteConfig';
import { buildWhatsAppUrl, formatWhatsAppDisplay, isFilled } from '../utils/siteHelpers';
import { parseServiceFromSearch } from '../utils/router';

interface DetailProps {
  label: string;
  icon: ReactNode;
  colour: string;
  children: ReactNode;
}

function Detail({ label, icon, colour, children }: DetailProps) {
  return (
    <div className="relative min-h-11 pl-[58px] leading-snug">
      <dt className="text-[14px] font-semibold text-ink">
        <span
          aria-hidden="true"
          className={`absolute top-0 left-0 inline-flex h-11 w-11 items-center justify-center rounded-xl ${colour}`}
        >
          {icon}
        </span>
        {label}
      </dt>
      <dd className="mt-0.5">{children}</dd>
    </div>
  );
}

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
      <PageHeader title="Contact &amp; Get a Quote" image={contactImage}>
        <p className="prose-measure">
          Fill in the details below to prepare a structured quote request for WhatsApp or email. We
          reply with a fixed written scope, fee and delivery date before any work begins.
        </p>
      </PageHeader>

      <section className="bg-peacock-tint">
        <div className="mx-auto max-w-[1160px] px-4 py-10 sm:px-6 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className={hasDirectContact ? 'lg:col-span-8' : 'lg:col-span-9'}>
              <div className="rounded-2xl bg-white p-5 shadow-card sm:p-8">
                <h2 className="font-serif text-[26px] font-semibold text-ink mb-6">
                  Quote request
                </h2>
                <QuoteForm preselectedService={effectiveService} />
              </div>
            </div>

            {hasDirectContact && (
              <aside className="space-y-5 rounded-2xl bg-white p-6 shadow-card lg:sticky lg:top-24 lg:col-span-4">
                <h2 className="font-serif text-[22px] font-semibold text-ink">
                  Direct details
                </h2>
                <dl className="space-y-4 text-[16px] text-ink-soft">
                  {hasWhatsApp && (
                    <Detail label="WhatsApp" icon={<WhatsAppIcon size={20} />} colour="bg-[#25D366] text-ink">
                      <a
                        href={directWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tabular-nums underline underline-offset-4 hover:text-ink"
                      >
                        {formatWhatsAppDisplay(siteConfig.whatsapp)}
                      </a>
                    </Detail>
                  )}
                  {hasEmail && (
                    <Detail label="Email" icon={<Mail size={20} />} colour="bg-[#CF2F66] text-white">
                      <a
                        href={`mailto:${siteConfig.email.trim()}`}
                        className="break-all underline underline-offset-4 hover:text-ink"
                      >
                        {siteConfig.email.trim()}
                      </a>
                    </Detail>
                  )}
                  {hasResponseTime && (
                    <Detail label="Usual reply time" icon={<Clock size={20} />} colour="bg-[#5A49D6] text-white">
                      {siteConfig.policies.responseTimeHours.trim()}
                    </Detail>
                  )}
                  {hasCity && (
                    <Detail label="Location" icon={<MapPin size={20} />} colour="bg-[#0F7F66] text-white">
                      {siteConfig.city.trim()}, India
                    </Detail>
                  )}
                  {hasGstin && (
                    <div>
                      <dt className="text-[14px] font-semibold text-ink">GSTIN</dt>
                      <dd className="tabular-nums">{siteConfig.gstin.trim()}</dd>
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
