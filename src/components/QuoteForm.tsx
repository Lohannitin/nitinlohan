import React, { useEffect, useRef, useState } from 'react';
import { siteConfig, type ServiceId } from '../siteConfig';
import { SERVICES } from '../data/content';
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
            <label htmlFor="quote-name" className="block text-[15px] font-semibold text-[#14213D] mb-1.5">
              Name <span className="text-[#C8243B]" aria-hidden="true">*</span>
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
              className={`w-full border px-3.5 py-2.5 text-[16px] text-[#14213D] bg-white ${
                errors.name ? 'border-[#C8243B]' : 'border-[#D6DFE8]'
              }`}
            />
            {errors.name && (
              <p id="quote-name-error" role="alert" className="mt-1.5 text-[14px] text-[#C8243B]">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="quote-whatsapp" className="block text-[15px] font-semibold text-[#14213D] mb-1.5">
              WhatsApp number <span className="text-[#C8243B]" aria-hidden="true">*</span>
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
              className={`w-full border px-3.5 py-2.5 text-[16px] text-[#14213D] bg-white ${
                errors.whatsapp ? 'border-[#C8243B]' : 'border-[#D6DFE8]'
              }`}
            />
            {errors.whatsapp && (
              <p id="quote-whatsapp-error" role="alert" className="mt-1.5 text-[14px] text-[#C8243B]">
                {errors.whatsapp}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="quote-email" className="block text-[15px] font-semibold text-[#14213D] mb-1.5">
              Email <span className="text-[#C8243B]" aria-hidden="true">*</span>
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
              className={`w-full border px-3.5 py-2.5 text-[16px] text-[#14213D] bg-white ${
                errors.email ? 'border-[#C8243B]' : 'border-[#D6DFE8]'
              }`}
            />
            {errors.email && (
              <p id="quote-email-error" role="alert" className="mt-1.5 text-[14px] text-[#C8243B]">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="quote-stage" className="block text-[15px] font-semibold text-[#14213D] mb-1.5">
              Academic stage <span className="text-[#C8243B]" aria-hidden="true">*</span>
            </label>
            <select
              id="quote-stage"
              name="stage"
              required
              value={values.stage}
              onChange={(e) => updateField('stage', e.target.value as ScholarStage | '')}
              aria-invalid={Boolean(errors.stage)}
              aria-describedby={errors.stage ? 'quote-stage-error' : undefined}
              className={`w-full border px-3.5 py-2.5 text-[16px] text-[#14213D] bg-white ${
                errors.stage ? 'border-[#C8243B]' : 'border-[#D6DFE8]'
              }`}
            >
              <option value="">Select your stage</option>
              {SCHOLAR_STAGES.map((stage) => (
                <option key={stage} value={stage}>
                  {stage}
                </option>
              ))}
            </select>
            {errors.stage && (
              <p id="quote-stage-error" role="alert" className="mt-1.5 text-[14px] text-[#C8243B]">
                {errors.stage}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="quote-subject" className="block text-[15px] font-semibold text-[#14213D] mb-1.5">
            Subject or discipline <span className="text-[#C8243B]" aria-hidden="true">*</span>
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
            className={`w-full border px-3.5 py-2.5 text-[16px] text-[#14213D] bg-white ${
              errors.subject ? 'border-[#C8243B]' : 'border-[#D6DFE8]'
            }`}
          />
          {errors.subject && (
            <p id="quote-subject-error" role="alert" className="mt-1.5 text-[14px] text-[#C8243B]">
              {errors.subject}
            </p>
          )}
        </div>

        <fieldset
          aria-invalid={Boolean(errors.services)}
          aria-describedby={errors.services ? 'quote-services-error' : undefined}
        >
          <legend className="text-[15px] font-semibold text-[#14213D] mb-2">
            Services needed (select one or more) <span className="text-[#C8243B]" aria-hidden="true">*</span>
          </legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {SERVICES.map((service) => {
              const checked = values.services.includes(service.id);
              return (
                <label
                  key={service.id}
                  htmlFor={`quote-service-${service.id}`}
                  className={`flex items-start gap-3 p-3 border cursor-pointer transition-colors ${
                    checked
                      ? 'border-[#14213D] bg-[#F3F6F9]'
                      : errors.services
                        ? 'border-[#C8243B] bg-white'
                        : 'border-[#D6DFE8] bg-white hover:bg-[#F3F6F9]'
                  }`}
                >
                  <input
                    id={`quote-service-${service.id}`}
                    type="checkbox"
                    name="services"
                    value={service.id}
                    checked={checked}
                    onChange={() => toggleService(service.id)}
                    className="mt-1 h-4 w-4 accent-[#14213D] shrink-0"
                  />
                  <span className="text-[15px] leading-snug text-[#14213D] font-medium">
                    {service.title}
                  </span>
                </label>
              );
            })}
          </div>
          {errors.services && (
            <p id="quote-services-error" role="alert" className="mt-1.5 text-[14px] text-[#C8243B]">
              {errors.services}
            </p>
          )}
        </fieldset>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div>
            <label htmlFor="quote-wordCount" className="block text-[15px] font-semibold text-[#14213D] mb-1.5">
              Word count <span className="text-[#C8243B]" aria-hidden="true">*</span>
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
              className={`w-full border px-3.5 py-2.5 text-[16px] text-[#14213D] bg-white tabular-nums ${
                errors.wordCount ? 'border-[#C8243B]' : 'border-[#D6DFE8]'
              }`}
            />
            {errors.wordCount && (
              <p id="quote-wordCount-error" role="alert" className="mt-1.5 text-[14px] text-[#C8243B]">
                {errors.wordCount}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="quote-deadline" className="block text-[15px] font-semibold text-[#14213D] mb-1.5">
              Target deadline <span className="text-[#C8243B]" aria-hidden="true">*</span>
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
              className={`w-full border px-3.5 py-2.5 text-[16px] text-[#14213D] bg-white tabular-nums ${
                errors.deadline ? 'border-[#C8243B]' : 'border-[#D6DFE8]'
              }`}
            />
            {errors.deadline && (
              <p id="quote-deadline-error" role="alert" className="mt-1.5 text-[14px] text-[#C8243B]">
                {errors.deadline}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="quote-similarity" className="block text-[15px] font-semibold text-[#14213D] mb-1.5">
              Current similarity % <span className="font-normal text-[#3F4E69]">(optional)</span>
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
              className={`w-full border px-3.5 py-2.5 text-[16px] text-[#14213D] bg-white tabular-nums ${
                errors.similarity ? 'border-[#C8243B]' : 'border-[#D6DFE8]'
              }`}
            />
            {errors.similarity && (
              <p id="quote-similarity-error" role="alert" className="mt-1.5 text-[14px] text-[#C8243B]">
                {errors.similarity}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="quote-message" className="block text-[15px] font-semibold text-[#14213D] mb-1.5">
            Message <span className="text-[#C8243B]" aria-hidden="true">*</span>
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
            className={`w-full border px-3.5 py-2.5 text-[16px] text-[#14213D] bg-white ${
              errors.message ? 'border-[#C8243B]' : 'border-[#D6DFE8]'
            }`}
          />
          {errors.message && (
            <p id="quote-message-error" role="alert" className="mt-1.5 text-[14px] text-[#C8243B]">
              {errors.message}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="submit"
            className="px-6 py-3 bg-[#14213D] text-white text-[16px] font-semibold hover:bg-[#1E3158] transition-colors whitespace-nowrap"
          >
            Get a quote on WhatsApp
          </button>

          <button
            type="button"
            onClick={() => runSubmission('email')}
            className="px-5 py-3 border border-[#14213D] bg-white text-[#14213D] text-[16px] font-semibold hover:bg-[#F3F6F9] transition-colors whitespace-nowrap"
          >
            Send by email instead
          </button>
        </div>

        <p className="text-[15px] text-[#3F4E69] prose-measure pt-1">
          Please don&apos;t send your thesis yet. We will share a private way to send files after we agree the scope.
        </p>
      </form>

      {submittedPayload && (
        <div
          ref={readyPanelRef}
          tabIndex={-1}
          role="region"
          aria-label="Prepared quote message"
          className="mt-8 border border-[#14213D] bg-[#F3F6F9] p-5 sm:p-6"
        >
          <h3 className="font-serif text-[22px] font-semibold text-[#14213D]">
            Your quote message is ready
          </h3>
          <p className="mt-2 text-[15px] text-[#3F4E69] prose-measure">
            Nothing has been stored on this site. Open WhatsApp below with your details already filled in, or send the same message by email.
          </p>

          <pre
            data-testid="quote-message-preview"
            className="mt-4 bg-white border border-[#D6DFE8] p-4 text-[14px] leading-[1.6] font-mono text-[#14213D] whitespace-pre-wrap break-words"
          >
            {submittedPayload.message}
          </pre>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href={submittedPayload.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`px-5 py-2.5 text-[15px] font-semibold whitespace-nowrap transition-colors ${
                submittedPayload.preferredChannel === 'whatsapp'
                  ? 'bg-[#14213D] text-white hover:bg-[#1E3158]'
                  : 'border border-[#14213D] bg-white text-[#14213D] hover:bg-[#E8EEF4]'
              }`}
            >
              Open WhatsApp
            </a>

            <a
              href={submittedPayload.mailtoUrl}
              className={`px-5 py-2.5 text-[15px] font-semibold whitespace-nowrap transition-colors ${
                submittedPayload.preferredChannel === 'email'
                  ? 'bg-[#14213D] text-white hover:bg-[#1E3158]'
                  : 'border border-[#14213D] bg-white text-[#14213D] hover:bg-[#E8EEF4]'
              }`}
            >
              Send by email instead
            </a>

            <button
              type="button"
              onClick={handleCopyMessage}
              className="px-4 py-2.5 border border-[#D6DFE8] bg-white text-[#14213D] text-[15px] font-medium hover:bg-[#E8EEF4] transition-colors whitespace-nowrap"
            >
              {copied ? 'Copied message' : 'Copy message'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
