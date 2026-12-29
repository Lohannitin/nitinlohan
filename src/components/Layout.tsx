import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../siteConfig';
import { FOOTER_AFFILIATION_LINE } from '../data/content';
import { buildWhatsAppUrl, formatWhatsAppDisplay, isFilled } from '../utils/siteHelpers';
import { AppLink, useNavigation } from './NavigationContext';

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
    <div className="min-h-screen flex flex-col bg-white text-[#14213D] pb-[56px] md:pb-0">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-[#14213D] focus:text-white focus:px-4 focus:py-2 focus:text-sm"
      >
        Skip to main content
      </a>

      <header className="static md:sticky md:top-0 z-30 bg-white border-b border-[#D6DFE8]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <AppLink
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="font-serif text-xl font-semibold tracking-tight text-[#14213D] whitespace-nowrap shrink-0"
          >
            {siteConfig.brand}
          </AppLink>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-6 text-[15px] font-medium text-[#3F4E69]"
          >
            {PRIMARY_NAV.map((item) => {
              const isActive = pathname === item.href;
              return (
                <AppLink
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-1 whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                    isActive
                      ? 'text-[#14213D] border-[#14213D]'
                      : 'border-transparent hover:text-[#14213D] hover:border-[#D6DFE8]'
                  }`}
                >
                  {item.label}
                </AppLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <AppLink
              href={quoteHref}
              className="hidden md:inline-flex items-center justify-center px-4 py-2 text-[15px] font-semibold bg-[#14213D] text-white hover:bg-[#1E3158] transition-colors whitespace-nowrap shrink-0"
            >
              Get a quote
            </AppLink>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] text-[#14213D] border border-[#D6DFE8] px-2.5"
            >
              {mobileMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="md:hidden border-t border-[#D6DFE8] bg-white px-4 py-3"
          >
            <ul className="space-y-1">
              <li>
                <AppLink
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={pathname === '/' ? 'page' : undefined}
                  className={`block py-2.5 px-2 text-base font-medium ${
                    pathname === '/' ? 'bg-[#F3F6F9] text-[#14213D]' : 'text-[#14213D]'
                  }`}
                >
                  Home
                </AppLink>
              </li>
              {PRIMARY_NAV.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <li key={item.href}>
                    <AppLink
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`block py-2.5 px-2 text-base font-medium ${
                        isActive ? 'bg-[#F3F6F9] text-[#14213D]' : 'text-[#14213D]'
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

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <footer className="border-t border-[#D6DFE8] bg-white">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#D6DFE8]">
            <div className="md:col-span-5">
              <AppLink
                href="/"
                className="font-serif text-xl font-semibold text-[#14213D] inline-block"
              >
                {siteConfig.brand}
              </AppLink>
              <p className="mt-3 text-[15px] leading-relaxed text-[#3F4E69] max-w-[44ch]">
                Research support for PhD scholars, master&apos;s students and early-career
                researchers in India. Every change tracked and explained.
              </p>
              {hasAnyContactDetail && (
                <dl className="mt-4 space-y-1 text-[15px] text-[#3F4E69]">
                  {hasWhatsApp && (
                    <div className="flex gap-2">
                      <dt className="font-semibold text-[#14213D]">WhatsApp:</dt>
                      <dd>
                        <a
                          href={directWhatsAppHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline underline-offset-4 hover:text-[#14213D]"
                        >
                          {formatWhatsAppDisplay(siteConfig.whatsapp)}
                        </a>
                      </dd>
                    </div>
                  )}
                  {hasEmail && (
                    <div className="flex gap-2">
                      <dt className="font-semibold text-[#14213D]">Email:</dt>
                      <dd>
                        <a
                          href={`mailto:${siteConfig.email.trim()}`}
                          className="underline underline-offset-4 hover:text-[#14213D] break-all"
                        >
                          {siteConfig.email.trim()}
                        </a>
                      </dd>
                    </div>
                  )}
                  {hasCity && (
                    <div className="flex gap-2">
                      <dt className="font-semibold text-[#14213D]">City:</dt>
                      <dd>{siteConfig.city.trim()}</dd>
                    </div>
                  )}
                  {hasGstin && (
                    <div className="flex gap-2">
                      <dt className="font-semibold text-[#14213D]">GSTIN:</dt>
                      <dd className="tabular-nums">{siteConfig.gstin.trim()}</dd>
                    </div>
                  )}
                </dl>
              )}
            </div>

            <div className="md:col-span-4">
              <h2 className="font-sans text-sm font-semibold text-[#14213D] mb-3">Pages</h2>
              <ul className="space-y-2 text-[15px]">
                <li>
                  <AppLink href="/" className="text-[#3F4E69] hover:text-[#14213D] hover:underline underline-offset-4">
                    Home
                  </AppLink>
                </li>
                {PRIMARY_NAV.map((item) => (
                  <li key={item.href}>
                    <AppLink
                      href={item.href}
                      className="text-[#3F4E69] hover:text-[#14213D] hover:underline underline-offset-4"
                    >
                      {item.label}
                    </AppLink>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3">
              <h2 className="font-sans text-sm font-semibold text-[#14213D] mb-3">Policies</h2>
              <ul className="space-y-2 text-[15px]">
                {POLICY_NAV.map((item) => (
                  <li key={item.href}>
                    <AppLink
                      href={item.href}
                      className="text-[#3F4E69] hover:text-[#14213D] hover:underline underline-offset-4"
                    >
                      {item.label}
                    </AppLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-[14px] text-[#3F4E69]">
            <p>{FOOTER_AFFILIATION_LINE}</p>
            <p className="whitespace-nowrap shrink-0">&copy; {new Date().getFullYear()} {siteConfig.brand}</p>
          </div>
        </div>
      </footer>

      <nav
        aria-label="Quick actions"
        className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-white border-t border-[#D6DFE8] h-[54px] px-3 flex items-center gap-2"
      >
        {hasWhatsApp ? (
          <a
            href={directWhatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center h-[40px] border border-[#14213D] text-[#14213D] bg-white text-[15px] font-semibold whitespace-nowrap"
          >
            WhatsApp
          </a>
        ) : (
          <AppLink
            href={quoteHref}
            className="flex-1 inline-flex items-center justify-center h-[40px] border border-[#14213D] text-[#14213D] bg-white text-[15px] font-semibold whitespace-nowrap"
          >
            WhatsApp
          </AppLink>
        )}
        <AppLink
          href={quoteHref}
          className="flex-1 inline-flex items-center justify-center h-[40px] bg-[#14213D] text-white text-[15px] font-semibold whitespace-nowrap"
        >
          Get a quote
        </AppLink>
      </nav>
    </div>
  );
}
