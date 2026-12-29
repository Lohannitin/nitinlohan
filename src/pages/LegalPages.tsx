import React from 'react';
import { siteConfig } from '../siteConfig';
import { isFilled } from '../utils/siteHelpers';
import { AppLink } from '../components/NavigationContext';

function LegalShell({ title, intro, children }: { title: string; intro: string; children: React.ReactNode }) {
  return (
    <div>
      <section className="bg-white border-b border-[#D6DFE8]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-12 sm:py-14">
          <h1 className="font-serif text-[32px] sm:text-[40px] leading-[1.16] font-semibold text-[#14213D]">
            {title}
          </h1>
          <p className="mt-4 text-[17px] leading-[1.65] text-[#3F4E69] prose-measure">{intro}</p>
        </div>
      </section>

      <section className="bg-[#F3F6F9]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="border border-[#D6DFE8] bg-white p-6 sm:p-10 max-w-[74ch] space-y-8">
            {children}
          </div>
        </div>
      </section>
    </div>
  );
}

export function PrivacyPage() {
  const hasRetention = isFilled(siteConfig.policies.fileRetentionDays);
  const hasEmail = isFilled(siteConfig.email);

  return (
    <LegalShell
      title="Privacy Policy"
      intro={`How ${siteConfig.brand} handles your enquiry information and research files.`}
    >
      <div className="space-y-2.5">
        <h2 className="font-serif text-[22px] font-semibold text-[#14213D]">1. Website data</h2>
        <p className="text-[17px] leading-[1.65] text-[#3F4E69]">
          This website does not use user accounts, logins, file uploads or server-side form storage.
          Details entered into the quote form stay in your browser only to prepare your WhatsApp or
          email message and are not stored on our servers.
        </p>
      </div>

      <div className="space-y-2.5">
        <h2 className="font-serif text-[22px] font-semibold text-[#14213D]">2. Your manuscripts and data</h2>
        <p className="text-[17px] leading-[1.65] text-[#3F4E69]">
          Files you share after agreeing a project scope are used solely to deliver the requested
          service. We never share, publish, resell or upload your thesis, papers or datasets to
          public repositories.
        </p>
      </div>

      <div className="space-y-2.5">
        <h2 className="font-serif text-[22px] font-semibold text-[#14213D]">3. File retention and deletion</h2>
        <p className="text-[17px] leading-[1.65] text-[#3F4E69]">
          {hasRetention
            ? `Project files are deleted automatically after ${siteConfig.policies.fileRetentionDays.trim()}, or earlier whenever you ask.`
            : 'Project files are deleted whenever you ask, and the default retention period is confirmed in writing with your quote.'}
        </p>
      </div>

      <div className="space-y-2.5">
        <h2 className="font-serif text-[22px] font-semibold text-[#14213D]">4. Privacy requests</h2>
        <p className="text-[17px] leading-[1.65] text-[#3F4E69]">
          To request immediate deletion of any files or correspondence, reach out via our{' '}
          <AppLink href="/contact" className="text-[#14213D] font-semibold underline underline-offset-4">
            Contact page
          </AppLink>
          {hasEmail ? (
            <>
              {' '}
              or write to{' '}
              <a
                href={`mailto:${siteConfig.email.trim()}`}
                className="text-[#14213D] font-semibold underline underline-offset-4"
              >
                {siteConfig.email.trim()}
              </a>
              .
            </>
          ) : (
            '.'
          )}
        </p>
      </div>
    </LegalShell>
  );
}

export function TermsPage() {
  const hasQuoteValidity = isFilled(siteConfig.policies.quoteValidityDays);
  const hasRevisionRounds = isFilled(siteConfig.policies.revisionRoundsIncluded);
  const hasRevisionWindow = isFilled(siteConfig.policies.revisionWindowDays);
  const hasJurisdiction = isFilled(siteConfig.policies.governingJurisdiction);

  return (
    <LegalShell
      title="Terms of Service"
      intro={`Plain terms governing quotes, deliverables and academic ownership at ${siteConfig.brand}.`}
    >
      <div className="space-y-2.5">
        <h2 className="font-serif text-[22px] font-semibold text-[#14213D]">1. Scope and written quotes</h2>
        <p className="text-[17px] leading-[1.65] text-[#3F4E69]">
          Work begins only after you receive and confirm a written quote stating the exact service,
          fee and delivery date.
          {hasQuoteValidity
            ? ` Written quotes remain valid for ${siteConfig.policies.quoteValidityDays.trim()}.`
            : ''}
        </p>
      </div>

      <div className="space-y-2.5">
        <h2 className="font-serif text-[22px] font-semibold text-[#14213D]">2. Ownership and academic responsibility</h2>
        <p className="text-[17px] leading-[1.65] text-[#3F4E69]">
          You retain full ownership and authorship of your thesis, manuscript, data and code. You
          review and decide whether to accept every tracked change or recommendation before
          submission. Checking and following your university&apos;s or journal&apos;s disclosure
          rules remains your responsibility.
        </p>
      </div>

      <div className="space-y-2.5">
        <h2 className="font-serif text-[22px] font-semibold text-[#14213D]">3. Follow-up questions and revisions</h2>
        <p className="text-[17px] leading-[1.65] text-[#3F4E69]">
          {hasRevisionRounds && hasRevisionWindow
            ? `Each project includes ${siteConfig.policies.revisionRoundsIncluded.trim()} of clarification or follow-up revision within ${siteConfig.policies.revisionWindowDays.trim()} of delivery, within the agreed original scope.`
            : hasRevisionRounds
              ? `Each project includes ${siteConfig.policies.revisionRoundsIncluded.trim()} of clarification or follow-up revision within the agreed original scope.`
              : hasRevisionWindow
                ? `You may ask follow-up questions on the delivered work within ${siteConfig.policies.revisionWindowDays.trim()} of delivery.`
                : 'Follow-up questions and any included revision rounds within the agreed scope are stated clearly in your written quote before work begins.'}
        </p>
      </div>

      <div className="space-y-2.5">
        <h2 className="font-serif text-[22px] font-semibold text-[#14213D]">4. No guaranteed outcomes</h2>
        <p className="text-[17px] leading-[1.65] text-[#3F4E69]">
          {siteConfig.brand} does not promise journal acceptance, examiner approval, specific grades
          or a fixed similarity percentage. We refuse requests for ghostwriting, data fabrication,
          authorship sales or disguising copied or AI-generated text.
        </p>
      </div>

      {hasJurisdiction && (
        <div className="space-y-2.5">
          <h2 className="font-serif text-[22px] font-semibold text-[#14213D]">5. Governing law</h2>
          <p className="text-[17px] leading-[1.65] text-[#3F4E69]">
            These terms are governed by the laws of India, with jurisdiction in{' '}
            {siteConfig.policies.governingJurisdiction.trim()}.
          </p>
        </div>
      )}
    </LegalShell>
  );
}

export function RefundsPage() {
  const hasRefundPeriod = isFilled(siteConfig.policies.refundPeriodDays);
  const hasCancelNotice = isFilled(siteConfig.policies.cancellationNoticeHours);

  return (
    <LegalShell
      title="Refund Policy"
      intro={`Clear cancellation and refund rules for projects and guidance sessions at ${siteConfig.brand}.`}
    >
      <div className="space-y-2.5">
        <h2 className="font-serif text-[22px] font-semibold text-[#14213D]">1. Before work starts</h2>
        <p className="text-[17px] leading-[1.65] text-[#3F4E69]">
          If you cancel before work has started on your files, any advance payment is refunded in
          full.
        </p>
      </div>

      <div className="space-y-2.5">
        <h2 className="font-serif text-[22px] font-semibold text-[#14213D]">2. Once work is underway or delivered</h2>
        <p className="text-[17px] leading-[1.65] text-[#3F4E69]">
          If you cancel after work has started, you receive the portion completed so far and any
          unused balance is refunded proportionately. If delivered work does not match the agreed
          written scope, we first correct the omission without extra charge.
          {hasRefundPeriod
            ? ` Refund requests for scope discrepancies must be raised within ${siteConfig.policies.refundPeriodDays.trim()} of delivery.`
            : ' Any applicable refund window is stated in writing in your project quote.'}
        </p>
      </div>

      <div className="space-y-2.5">
        <h2 className="font-serif text-[22px] font-semibold text-[#14213D]">3. One-to-one guidance sessions</h2>
        <p className="text-[17px] leading-[1.65] text-[#3F4E69]">
          {hasCancelNotice
            ? `Booked one-to-one synopsis or mock viva sessions may be rescheduled or cancelled with at least ${siteConfig.policies.cancellationNoticeHours.trim()} notice.`
            : 'Rescheduling and cancellation notice terms for booked one-to-one sessions are confirmed in writing when the slot is scheduled.'}
        </p>
      </div>

      <div className="space-y-2.5">
        <h2 className="font-serif text-[22px] font-semibold text-[#14213D]">4. Outcomes outside our control</h2>
        <p className="text-[17px] leading-[1.65] text-[#3F4E69]">
          Refunds are not based on journal editorial decisions, university grading or similarity
          software score thresholds, because those outcomes depend on independent reviewers and
          institutional rules.
        </p>
      </div>
    </LegalShell>
  );
}
