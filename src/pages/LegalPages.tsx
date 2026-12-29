import React from 'react';
import { siteConfig } from '../siteConfig';
import { isFilled } from '../utils/siteHelpers';
import { AppLink } from '../components/NavigationContext';
import { PageHeader } from '../components/ui';

function LegalShell({ title, intro, children }: { title: string; intro: string; children: React.ReactNode }) {
  return (
    <div>
      <PageHeader title={title}>
        <p className="prose-measure">{intro}</p>
      </PageHeader>

      <section className="bg-peacock-tint">
        <div className="mx-auto max-w-[1160px] px-4 py-10 sm:px-6 sm:py-16">
          <div className="max-w-[74ch] space-y-8 rounded-2xl bg-white p-6 shadow-card sm:p-10">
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
        <h2 className="font-serif text-[22px] font-semibold text-ink">1. Website data</h2>
        <p className="text-[17px] leading-[1.65] text-ink-soft">
          This website does not use user accounts, logins, file uploads or server-side form storage.
          Details entered into the quote form stay in your browser only to prepare your WhatsApp or
          email message and are not stored on our servers.
        </p>
      </div>

      <div className="space-y-2.5">
        <h2 className="font-serif text-[22px] font-semibold text-ink">2. Your manuscripts and data</h2>
        <p className="text-[17px] leading-[1.65] text-ink-soft">
          Files you share after agreeing a project scope are used solely to deliver the requested
          service. We never share, publish, resell or upload your thesis, papers or datasets to
          public repositories.
        </p>
      </div>

      <div className="space-y-2.5">
        <h2 className="font-serif text-[22px] font-semibold text-ink">3. File retention and deletion</h2>
        <p className="text-[17px] leading-[1.65] text-ink-soft">
          {hasRetention
            ? `Project files are deleted automatically after ${siteConfig.policies.fileRetentionDays.trim()}, or earlier whenever you ask.`
            : 'Project files are deleted whenever you ask, and the default retention period is confirmed in writing with your quote.'}
        </p>
      </div>

      <div className="space-y-2.5">
        <h2 className="font-serif text-[22px] font-semibold text-ink">4. Privacy requests</h2>
        <p className="text-[17px] leading-[1.65] text-ink-soft">
          To request immediate deletion of any files or correspondence, reach out via our{' '}
          <AppLink href="/contact" className="text-ink font-semibold underline underline-offset-4">
            Contact page
          </AppLink>
          {hasEmail ? (
            <>
              {' '}
              or write to{' '}
              <a
                href={`mailto:${siteConfig.email.trim()}`}
                className="text-ink font-semibold underline underline-offset-4"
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
        <h2 className="font-serif text-[22px] font-semibold text-ink">1. Scope and written quotes</h2>
        <p className="text-[17px] leading-[1.65] text-ink-soft">
          Work begins only after you receive and confirm a written quote stating the exact service,
          fee and delivery date.
          {hasQuoteValidity
            ? ` Written quotes remain valid for ${siteConfig.policies.quoteValidityDays.trim()}.`
            : ''}
        </p>
      </div>

      <div className="space-y-2.5">
        <h2 className="font-serif text-[22px] font-semibold text-ink">2. Ownership and academic responsibility</h2>
        <p className="text-[17px] leading-[1.65] text-ink-soft">
          You retain full ownership and authorship of your thesis, manuscript, data and code. You
          review and decide whether to accept every tracked change or recommendation before
          submission. Checking and following your university&apos;s or journal&apos;s disclosure
          rules remains your responsibility.
        </p>
      </div>

      <div className="space-y-2.5">
        <h2 className="font-serif text-[22px] font-semibold text-ink">3. Follow-up questions and revisions</h2>
        <p className="text-[17px] leading-[1.65] text-ink-soft">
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
        <h2 className="font-serif text-[22px] font-semibold text-ink">4. No guaranteed outcomes</h2>
        <p className="text-[17px] leading-[1.65] text-ink-soft">
          {siteConfig.brand} does not promise journal acceptance, examiner approval, specific grades
          or a fixed similarity percentage. We refuse requests for ghostwriting, data fabrication,
          authorship sales or disguising copied or AI-generated text.
        </p>
      </div>

      {hasJurisdiction && (
        <div className="space-y-2.5">
          <h2 className="font-serif text-[22px] font-semibold text-ink">5. Governing law</h2>
          <p className="text-[17px] leading-[1.65] text-ink-soft">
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
        <h2 className="font-serif text-[22px] font-semibold text-ink">1. Before work starts</h2>
        <p className="text-[17px] leading-[1.65] text-ink-soft">
          If you cancel before work has started on your files, any advance payment is refunded in
          full.
        </p>
      </div>

      <div className="space-y-2.5">
        <h2 className="font-serif text-[22px] font-semibold text-ink">2. Once work is underway or delivered</h2>
        <p className="text-[17px] leading-[1.65] text-ink-soft">
          If you cancel after work has started, you receive the portion completed so far and any
          unused balance is refunded proportionately. If delivered work does not match the agreed
          written scope, we first correct the omission without extra charge.
          {hasRefundPeriod
            ? ` Refund requests for scope discrepancies must be raised within ${siteConfig.policies.refundPeriodDays.trim()} of delivery.`
            : ' Any applicable refund window is stated in writing in your project quote.'}
        </p>
      </div>

      <div className="space-y-2.5">
        <h2 className="font-serif text-[22px] font-semibold text-ink">3. One-to-one guidance sessions</h2>
        <p className="text-[17px] leading-[1.65] text-ink-soft">
          {hasCancelNotice
            ? `Booked one-to-one synopsis or mock viva sessions may be rescheduled or cancelled with at least ${siteConfig.policies.cancellationNoticeHours.trim()} notice.`
            : 'Rescheduling and cancellation notice terms for booked one-to-one sessions are confirmed in writing when the slot is scheduled.'}
        </p>
      </div>

      <div className="space-y-2.5">
        <h2 className="font-serif text-[22px] font-semibold text-ink">4. Outcomes outside our control</h2>
        <p className="text-[17px] leading-[1.65] text-ink-soft">
          Refunds are not based on journal editorial decisions, university grading or similarity
          software score thresholds, because those outcomes depend on independent reviewers and
          institutional rules.
        </p>
      </div>
    </LegalShell>
  );
}
