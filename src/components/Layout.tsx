import React, { useState } from 'react';
import { Mail, MapPin, Menu, X } from 'lucide-react';
import { siteConfig } from '../siteConfig';
import { FOOTER_AFFILIATION_LINE, SERVICES } from '../data/content';
import { buildWhatsAppUrl, formatWhatsAppDisplay, isFilled } from '../utils/siteHelpers';
import { AppLink, useNavigation } from './NavigationContext';
import { WhatsAppIcon } from './ui';

const PRIMARY_NAV = [
  { label: 'Services', href: '/services' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Academic Integrity', href: '/academic-integrity' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

const POLICY_NAV = [
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
  { label: 'Refunds', href: '/refunds' },
];

const footerLinkClass = 'underline-offset-4 hover:text-white hover:underline';

function Brand({ onClick, className }: { onClick?: () => void; className: string }) {
  return (
    <AppLink
      href="/"
      onClick={onClick}
      className={`inline-flex shrink-0 items-center gap-2.5 font-serif text-[21px] font-semibold tracking-tight whitespace-nowrap ${className}`}
    >
      <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" width={36} height={36} />
      {siteConfig.brand}
    </AppLink>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname, selectedService } = useNavigation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const quoteHref = selectedService ? `/contact?service=${selectedService}#quote` : '/contact#quote';
  const hasWhatsApp = isFilled(siteConfig.whatsapp);
  const hasEmail = isFilled(siteConfig.email);
  const hasCity = isFilled(siteConfig.city);
  const hasGstin = isFilled(siteConfig.gstin);
  const hasAnyContactDetail = hasWhatsApp || hasEmail || hasCity || hasGstin;

  const directWhatsAppHref = buildWhatsAppUrl(
    siteConfig.whatsapp,
    `Hello ${siteConfig.brand}, I would like to ask about research support.`,
  );

  return (
    <div className="flex min-h-screen flex-col bg-white pb-[58px] text-ink md:pb-0">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-peacock focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to main content
      </a>

      {(hasWhatsApp || hasEmail) && (
        <aside aria-label="Contact details" className="on-dark hidden bg-peacock-deep text-[14px] text-white md:block">
          <div className="mx-auto flex h-9 max-w-[1160px] items-center justify-between gap-6 px-6">
            <div className="flex items-center gap-6">
              {hasWhatsApp && (
                <a
                  href={directWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 underline-offset-4 hover:underline"
                >
                  <WhatsAppIcon size={15} />
                  {formatWhatsAppDisplay(siteConfig.whatsapp)}
                </a>
              )}
              {hasEmail && (
                <a
                  href={`mailto:${siteConfig.email.trim()}`}
                  className="inline-flex items-center gap-2 underline-offset-4 hover:underline"
                >
                  <Mail size={15} aria-hidden="true" />
                  {siteConfig.email.trim()}
                </a>
              )}
            </div>
            <p className="hidden text-white/85 lg:block">For PhD scholars and master&apos;s students across India</p>
          </div>
        </aside>
      )}

      <header className="static z-30 border-b border-rule bg-white md:sticky md:top-0">
        <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-4 px-4 sm:px-6 lg:gap-6">
          <Brand onClick={() => setMobileMenuOpen(false)} className="text-ink" />

          <nav
            aria-label="Primary"
            className="hidden items-center gap-4 text-[15px] font-medium text-ink-soft md:flex lg:gap-7"
          >
            {PRIMARY_NAV.map((item) => {
              const isActive = pathname === item.href;
              return (
                <AppLink
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`shrink-0 border-b-[3px] pt-[7px] pb-1 whitespace-nowrap transition-colors ${
                    isActive
                      ? 'border-marigold text-ink'
                      : 'border-transparent hover:border-marigold/50 hover:text-ink'
                  }`}
                >
                  {item.label}
                </AppLink>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <AppLink
              href={quoteHref}
              className="hidden shrink-0 items-center justify-center rounded-xl bg-marigold px-4 py-2 text-[15px] font-semibold whitespace-nowrap text-ink transition-colors hover:bg-marigold-deep md:inline-flex lg:px-5"
            >
              Get a quote
            </AppLink>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl bg-peacock-tint px-2.5 text-peacock md:hidden"
            >
              {mobileMenuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="border-t border-rule bg-white px-4 py-3 md:hidden"
          >
            <ul className="space-y-1">
              {[{ label: 'Home', href: '/' }, ...PRIMARY_NAV].map((item) => {
                const isActive = pathname === item.href;
                return (
                  <li key={item.href}>
                    <AppLink
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`block rounded-lg px-3 py-2.5 text-base font-medium text-ink ${
                        isActive ? 'bg-marigold-tint' : ''
                      }`}
                    >
                      {item.label}
                    </AppLink>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </header>

      <main id="main-content" className="flex flex-1 flex-col">
        {children}
      </main>

      <footer className="on-dark bg-peacock-deep text-white/80">
        <div className="mx-auto max-w-[1160px] px-4 py-12 sm:px-6 sm:py-14">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 pb-10 md:grid-cols-12">
            <div className="col-span-2 md:col-span-5">
              <Brand className="text-white" />
              <p className="mt-4 max-w-[44ch] text-[15px] leading-relaxed">
                Research support for PhD scholars, master&apos;s students and early-career
                researchers in India. Every change tracked and explained.
              </p>
              {hasAnyContactDetail && (
                <dl className="mt-5 space-y-2.5 text-[15px]">
                  {hasWhatsApp && (
                    <div className="flex items-center gap-3">
                      <dt>
                        <WhatsAppIcon size={18} />
                        <span className="sr-only">WhatsApp</span>
                      </dt>
                      <dd>
                        <a
                          href={directWhatsAppHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-white underline-offset-4 hover:underline"
                        >
                          {formatWhatsAppDisplay(siteConfig.whatsapp)}
                        </a>
                      </dd>
                    </div>
                  )}
                  {hasEmail && (
                    <div className="flex items-center gap-3">
                      <dt>
                        <Mail size={18} aria-hidden="true" />
                        <span className="sr-only">Email</span>
                      </dt>
                      <dd>
                        <a
                          href={`mailto:${siteConfig.email.trim()}`}
                          className="break-all text-white underline-offset-4 hover:underline"
                        >
                          {siteConfig.email.trim()}
                        </a>
                      </dd>
                    </div>
                  )}
                  {hasCity && (
                    <div className="flex items-center gap-3">
                      <dt>
                        <MapPin size={18} aria-hidden="true" />
                        <span className="sr-only">City</span>
                      </dt>
                      <dd>{siteConfig.city.trim()}</dd>
                    </div>
                  )}
                  {hasGstin && (
                    <div className="flex gap-2">
                      <dt className="font-semibold text-white">GSTIN:</dt>
                      <dd className="tabular-nums">{siteConfig.gstin.trim()}</dd>
                    </div>
                  )}
                </dl>
              )}
            </div>

            <div className="col-span-2 sm:col-span-1 md:col-span-3">
              <h2 className="mb-3 font-sans text-[15px] font-semibold text-white">Services</h2>
              <ul className="space-y-2 text-[15px]">
                {SERVICES.map((service) => (
                  <li key={service.id}>
                    <AppLink
                      href={`/services?service=${service.id}#${service.id}`}
                      selectService={service.id}
                      className={footerLinkClass}
                    >
                      {service.shortTitle}
                    </AppLink>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2">
              <h2 className="mb-3 font-sans text-[15px] font-semibold text-white">Pages</h2>
              <ul className="space-y-2 text-[15px]">
                {[{ label: 'Home', href: '/' }, ...PRIMARY_NAV].map((item) => (
                  <li key={item.href}>
                    <AppLink href={item.href} className={footerLinkClass}>
                      {item.label}
                    </AppLink>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2">
              <h2 className="mb-3 font-sans text-[15px] font-semibold text-white">Policies</h2>
              <ul className="space-y-2 text-[15px]">
                {POLICY_NAV.map((item) => (
                  <li key={item.href}>
                    <AppLink href={item.href} className={footerLinkClass}>
                      {item.label}
                    </AppLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-white/20 pt-6 text-[14px] sm:flex-row sm:items-center sm:justify-between">
            <p>{FOOTER_AFFILIATION_LINE}</p>
            <p className="shrink-0 whitespace-nowrap">&copy; {new Date().getFullYear()} {siteConfig.brand}</p>
          </div>
        </div>
      </footer>

      <nav
        aria-label="Quick actions"
        className="fixed inset-x-0 bottom-0 z-40 flex h-[58px] items-center gap-2 border-t border-rule bg-white px-3 md:hidden"
      >
        {hasWhatsApp ? (
          <a
            href={directWhatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] text-[15px] font-semibold whitespace-nowrap text-ink"
          >
            <WhatsAppIcon size={19} />
            WhatsApp
          </a>
        ) : (
          <AppLink
            href={quoteHref}
            className="inline-flex h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] text-[15px] font-semibold whitespace-nowrap text-ink"
          >
            <WhatsAppIcon size={19} />
            WhatsApp
          </AppLink>
        )}
        <AppLink
          href={quoteHref}
          className="inline-flex h-[44px] flex-1 items-center justify-center rounded-xl bg-marigold text-[15px] font-semibold whitespace-nowrap text-ink"
        >
          Get a quote
        </AppLink>
      </nav>
    </div>
  );
}
