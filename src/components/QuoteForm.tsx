import React, { useEffect, useRef, useState } from 'react';
import { siteConfig, type ServiceId } from '../siteConfig';
import { SERVICES } from '../data/content';
import { SERVICE_VISUALS, serviceTileClass } from '../data/serviceVisuals';
import {
  SCHOLAR_STAGES,
  buildQuoteEmailSubject,
  buildQuoteMessage,
  createInitialQuoteValues,
  todayIsoDate,
  validateQuoteForm,
  type QuoteFormErrors,
  type QuoteFormValues,
  type ScholarStage,
} from '../utils/quoteForm';
import { buildMailtoUrl, buildWhatsAppUrl } from '../utils/siteHelpers';
import { BUTTON, WhatsAppIcon } from './ui';

function fieldClass(error?: string): string {
  return `min-h-[50px] w-full rounded-lg border bg-white px-3.5 py-2.5 text-[16px] text-ink ${
    error ? 'border-edit-del' : 'border-[#7F95A2]'
  }`;
}

interface QuoteFormProps {
  preselectedService?: ServiceId | null;
}

export function QuoteForm({ preselectedService }: QuoteFormProps) {
  const [values, setValues] = useState<QuoteFormValues>(() =>
    createInitialQuoteValues(preselectedService),
  );
  const [errors, setErrors] = useState<QuoteFormErrors>({});
  const [submittedPayload, setSubmittedPayload] = useState<{
    message: string;
    whatsappUrl: string;
    mailtoUrl: string;
    preferredChannel: 'whatsapp' | 'email';
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const readyPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!preselectedService) return;
    setValues((prev) => {
      if (prev.services.includes(preselectedService)) return prev;
      return {
        ...prev,
        services: [...prev.services, preselectedService],
      };
    });
  }, [preselectedService]);

  const updateField = <K extends keyof QuoteFormValues>(key: K, value: QuoteFormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const toggleService = (serviceId: ServiceId) => {
    setValues((prev) => {
      const exists = prev.services.includes(serviceId);
      const nextServices = exists
        ? prev.services.filter((id) => id !== serviceId)
        : [...prev.services, serviceId];
      return { ...prev, services: nextServices };
    });
    if (errors.services) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.services;
        return next;
      });
    }
  };

  const runSubmission = (channel: 'whatsapp' | 'email') => {
    const nextErrors = validateQuoteForm(values);
    setErrors(nextErrors);

    const errorKeys = Object.keys(nextErrors) as (keyof QuoteFormValues)[];
    if (errorKeys.length > 0) {
      setSubmittedPayload(null);
      const firstKey = errorKeys[0];
      const fieldId = firstKey === 'services' ? 'quote-service-editing' : `quote-${firstKey}`;
      const el = document.getElementById(fieldId);
      el?.focus();
      return;
    }

    const message = buildQuoteMessage(values, siteConfig.brand);
    const whatsappUrl = buildWhatsAppUrl(siteConfig.whatsapp, message);
    const emailSubject = buildQuoteEmailSubject(values, siteConfig.brand);
    const mailtoUrl = buildMailtoUrl(siteConfig.email, emailSubject, message);

    setCopied(false);
    setSubmittedPayload({
      message,
      whatsappUrl,
      mailtoUrl,
      preferredChannel: channel,
    });

    requestAnimationFrame(() => {
      readyPanelRef.current?.scrollIntoView({ block: 'nearest' });
      readyPanelRef.current?.focus();
    });
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    runSubmission('whatsapp');
  };

  const handleCopyMessage = async () => {
    if (!submittedPayload) return;
    try {
      await navigator.clipboard.writeText(submittedPayload.message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div id="quote" className="scroll-mt-24">
      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="quote-name" className="block text-[15px] font-semibold text-ink mb-1.5">
              Name <span className="text-edit-del" aria-hidden="true">*</span>
            </label>
            <input
              id="quote-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={values.name}
              onChange={(e) => updateField('name', e.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'quote-name-error' : undefined}
              className={fieldClass(errors.name)}
            />
            {errors.name && (
              <p id="quote-name-error" role="alert" className="mt-1.5 text-[14px] text-edit-del">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="quote-whatsapp" className="block text-[15px] font-semibold text-ink mb-1.5">
              WhatsApp number <span className="text-edit-del" aria-hidden="true">*</span>
            </label>
            <input
              id="quote-whatsapp"
              name="whatsapp"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              placeholder="e.g. 919876543210"
              required
              value={values.whatsapp}
              onChange={(e) => updateField('whatsapp', e.target.value)}
              aria-invalid={Boolean(errors.whatsapp)}
              aria-describedby={errors.whatsapp ? 'quote-whatsapp-error' : undefined}
              className={fieldClass(errors.whatsapp)}
            />
            {errors.whatsapp && (
              <p id="quote-whatsapp-error" role="alert" className="mt-1.5 text-[14px] text-edit-del">
                {errors.whatsapp}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="quote-email" className="block text-[15px] font-semibold text-ink mb-1.5">
              Email <span className="text-edit-del" aria-hidden="true">*</span>
            </label>
            <input
              id="quote-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={values.email}
              onChange={(e) => updateField('email', e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'quote-email-error' : undefined}
              className={fieldClass(errors.email)}
            />
            {errors.email && (
              <p id="quote-email-error" role="alert" className="mt-1.5 text-[14px] text-edit-del">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="quote-stage" className="block text-[15px] font-semibold text-ink mb-1.5">
              Academic stage <span className="text-edit-del" aria-hidden="true">*</span>
            </label>
            <select
              id="quote-stage"
              name="stage"
              required
              value={values.stage}
              onChange={(e) => updateField('stage', e.target.value as ScholarStage | '')}
              aria-invalid={Boolean(errors.stage)}
              aria-describedby={errors.stage ? 'quote-stage-error' : undefined}
              className={fieldClass(errors.stage)}
            >
              <option value="">Select your stage</option>
              {SCHOLAR_STAGES.map((stage) => (
                <option key={stage} value={stage}>
                  {stage}
                </option>
              ))}
            </select>
            {errors.stage && (
              <p id="quote-stage-error" role="alert" className="mt-1.5 text-[14px] text-edit-del">
                {errors.stage}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="quote-subject" className="block text-[15px] font-semibold text-ink mb-1.5">
            Subject or discipline <span className="text-edit-del" aria-hidden="true">*</span>
          </label>
          <input
            id="quote-subject"
            name="subject"
            type="text"
            placeholder="e.g. Statistics, Civil Engineering, Climate Science"
            required
            value={values.subject}
            onChange={(e) => updateField('subject', e.target.value)}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? 'quote-subject-error' : undefined}
            className={fieldClass(errors.subject)}
          />
          {errors.subject && (
            <p id="quote-subject-error" role="alert" className="mt-1.5 text-[14px] text-edit-del">
              {errors.subject}
            </p>
          )}
        </div>

        <fieldset
          aria-invalid={Boolean(errors.services)}
          aria-describedby={errors.services ? 'quote-services-error' : undefined}
        >
          <legend className="text-[15px] font-semibold text-ink mb-2">
            Services needed (select one or more) <span className="text-edit-del" aria-hidden="true">*</span>
          </legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {SERVICES.map((service) => {
              const checked = values.services.includes(service.id);
              const { icon: Icon } = SERVICE_VISUALS[service.id];
              return (
                <label
                  key={service.id}
                  htmlFor={`quote-service-${service.id}`}
                  className={`flex items-center gap-3 rounded-xl border p-3 cursor-pointer transition-colors ${
                    checked
                      ? 'border-peacock bg-peacock-tint'
                      : errors.services
                        ? 'border-edit-del bg-white'
                        : 'border-rule bg-white hover:bg-peacock-tint'
                  }`}
                >
                  <input
                    id={`quote-service-${service.id}`}
                    type="checkbox"
                    name="services"
                    value={service.id}
                    checked={checked}
                    onChange={() => toggleService(service.id)}
                    className="h-4 w-4 shrink-0 accent-peacock"
                  />
                  <span aria-hidden="true" className={`h-8 w-8 ${serviceTileClass(service.id)}`}>
                    <Icon size={17} />
                  </span>
                  <span className="text-[15px] leading-snug text-ink font-medium">
                    {service.title}
                  </span>
                </label>
              );
            })}
          </div>
          {errors.services && (
            <p id="quote-services-error" role="alert" className="mt-1.5 text-[14px] text-edit-del">
              {errors.services}
            </p>
          )}
        </fieldset>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div>
            <label htmlFor="quote-wordCount" className="block text-[15px] font-semibold text-ink mb-1.5">
              Word count <span className="text-edit-del" aria-hidden="true">*</span>
            </label>
            <input
              id="quote-wordCount"
              name="wordCount"
              type="text"
              inputMode="numeric"
              placeholder="e.g. 12000"
              required
              value={values.wordCount}
              onChange={(e) => updateField('wordCount', e.target.value)}
              aria-invalid={Boolean(errors.wordCount)}
              aria-describedby={errors.wordCount ? 'quote-wordCount-error' : undefined}
              className={`${fieldClass(errors.wordCount)} tabular-nums`}
            />
            {errors.wordCount && (
              <p id="quote-wordCount-error" role="alert" className="mt-1.5 text-[14px] text-edit-del">
                {errors.wordCount}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="quote-deadline" className="block text-[15px] font-semibold text-ink mb-1.5">
              Target deadline <span className="text-edit-del" aria-hidden="true">*</span>
            </label>
            <input
              id="quote-deadline"
              name="deadline"
              type="date"
              min={todayIsoDate()}
              required
              value={values.deadline}
              onChange={(e) => updateField('deadline', e.target.value)}
              aria-invalid={Boolean(errors.deadline)}
              aria-describedby={errors.deadline ? 'quote-deadline-error' : undefined}
              className={`${fieldClass(errors.deadline)} tabular-nums`}
            />
            {errors.deadline && (
              <p id="quote-deadline-error" role="alert" className="mt-1.5 text-[14px] text-edit-del">
                {errors.deadline}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="quote-similarity" className="block text-[15px] font-semibold text-ink mb-1.5">
              Current similarity % <span className="font-normal text-ink-soft">(optional)</span>
            </label>
            <input
              id="quote-similarity"
              name="similarity"
              type="text"
              inputMode="decimal"
              placeholder="e.g. 18"
              value={values.similarity}
              onChange={(e) => updateField('similarity', e.target.value)}
              aria-invalid={Boolean(errors.similarity)}
              aria-describedby={errors.similarity ? 'quote-similarity-error' : undefined}
              className={`${fieldClass(errors.similarity)} tabular-nums`}
            />
            {errors.similarity && (
              <p id="quote-similarity-error" role="alert" className="mt-1.5 text-[14px] text-edit-del">
                {errors.similarity}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="quote-message" className="block text-[15px] font-semibold text-ink mb-1.5">
            Message <span className="text-edit-del" aria-hidden="true">*</span>
          </label>
          <textarea
            id="quote-message"
            name="message"
            rows={4}
            required
            placeholder="Tell us which chapters, journal, software or university guidelines are involved."
            value={values.message}
            onChange={(e) => updateField('message', e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'quote-message-error' : undefined}
            className={fieldClass(errors.message)}
          />
          {errors.message && (
            <p id="quote-message-error" role="alert" className="mt-1.5 text-[14px] text-edit-del">
              {errors.message}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="submit"
            className={BUTTON.primary}
          >
            <WhatsAppIcon />
            Get a quote on WhatsApp
          </button>

          <button
            type="button"
            onClick={() => runSubmission('email')}
            className={BUTTON.outline}
          >
            Send by email instead
          </button>
        </div>

        <p className="text-[15px] text-ink-soft prose-measure pt-1">
          Please don&apos;t send your thesis yet. We will share a private way to send files after we agree the scope.
        </p>
      </form>

      {submittedPayload && (
        <div
          ref={readyPanelRef}
          tabIndex={-1}
          role="region"
          aria-label="Prepared quote message"
          className="mt-8 rounded-2xl border-2 border-peacock bg-peacock-tint p-5 sm:p-6"
        >
          <h3 className="font-serif text-[22px] font-semibold text-ink">
            Your quote message is ready
          </h3>
          <p className="mt-2 text-[15px] text-ink-soft prose-measure">
            Nothing has been stored on this site. Open WhatsApp below with your details already filled in, or send the same message by email.
          </p>

          <pre
            data-testid="quote-message-preview"
            className="mt-4 rounded-lg bg-white border border-rule p-4 text-[14px] leading-[1.6] font-mono text-ink whitespace-pre-wrap break-words"
          >
            {submittedPayload.message}
          </pre>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href={submittedPayload.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={submittedPayload.preferredChannel === 'whatsapp' ? BUTTON.primary : BUTTON.outline}
            >
              <WhatsAppIcon />
              Open WhatsApp
            </a>

            <a
              href={submittedPayload.mailtoUrl}
              className={submittedPayload.preferredChannel === 'email' ? BUTTON.primary : BUTTON.outline}
            >
              Send by email instead
            </a>

            <button
              type="button"
              onClick={handleCopyMessage}
              className={BUTTON.outline}
            >
              {copied ? 'Copied message' : 'Copy message'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
