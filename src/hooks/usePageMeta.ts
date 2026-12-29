import { useEffect } from 'react';
import { siteConfig } from '../siteConfig';
import { isFilled, sanitizeWhatsAppDigits } from '../utils/siteHelpers';
import { addBase, type PageMeta } from '../utils/router';

function upsertMeta(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    document.head.appendChild(el);
  }
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, v);
  }
}

export function usePageMeta(meta: PageMeta) {
  useEffect(() => {
    document.title = meta.title;

    const siteUrl = (path: string) =>
      `${window.location.origin}${addBase(path, import.meta.env.BASE_URL)}`;
    const canonicalUrl = siteUrl(meta.path);

    upsertMeta('meta[name="description"]', {
      name: 'description',
      content: meta.description,
    });
    upsertMeta('meta[property="og:title"]', {
      property: 'og:title',
      content: meta.title,
    });
    upsertMeta('meta[property="og:description"]', {
      property: 'og:description',
      content: meta.description,
    });
    upsertMeta('meta[property="og:url"]', {
      property: 'og:url',
      content: canonicalUrl,
    });
    upsertMeta('meta[name="twitter:title"]', {
      name: 'twitter:title',
      content: meta.title,
    });
    upsertMeta('meta[name="twitter:description"]', {
      name: 'twitter:description',
      content: meta.description,
    });

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    const ldScript = document.getElementById('structured-data-professional-service');
    if (ldScript) {
      const schema: Record<string, unknown> = {
        '@context': 'https://schema.org',
        '@type': 'ProfessionalService',
        name: siteConfig.brand,
        url: siteUrl('/'),
        description:
          "Independent research support service for PhD scholars, master's students and early-career researchers in India. Editing, data analysis, similarity report correction, journal submission, formatting and viva guidance.",
        areaServed: {
          '@type': 'Country',
          name: 'India',
        },
        serviceType: [
          'Thesis and paper editing',
          'Similarity report correction',
          'Data analysis and figures',
          'Journal selection and submission',
          'Formatting and LaTeX',
          'Topic, synopsis and viva guidance',
        ],
      };

      if (isFilled(siteConfig.email)) {
        schema.email = siteConfig.email.trim();
      }
      if (isFilled(siteConfig.whatsapp)) {
        schema.telephone = `+${sanitizeWhatsAppDigits(siteConfig.whatsapp)}`;
      }
      if (isFilled(siteConfig.city)) {
        schema.address = {
          '@type': 'PostalAddress',
          addressLocality: siteConfig.city.trim(),
          addressCountry: 'IN',
        };
      }
      if (isFilled(siteConfig.founderName)) {
        schema.founder = {
          '@type': 'Person',
          name: siteConfig.founderName.trim(),
          ...(isFilled(siteConfig.founderCredentials)
            ? { description: siteConfig.founderCredentials.trim() }
            : {}),
        };
      }

      ldScript.textContent = JSON.stringify(schema);
    }
  }, [meta.title, meta.description, meta.path]);
}
