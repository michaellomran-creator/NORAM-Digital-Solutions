import { useEffect } from 'react';
import { companyConfig } from '@/config/company';

interface SeoHeadProps {
  title: string;
  description: string;
  path?: string;
  schema?: Record<string, unknown>;
}

function upsertMeta(selector: string, attrName: string, attrValue: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attrName, attrValue);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

export function SeoHead({ title, description, path = '/', schema }: SeoHeadProps) {
  useEffect(() => {
    const fullTitle = title.includes(companyConfig.name)
      ? title
      : `${title} | ${companyConfig.name}`;
    document.title = fullTitle;

    const canonicalUrl = `${companyConfig.siteUrl.replace(/\/$/, '')}${path}`;

    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    const scriptId = 'noram-structured-data';
    let ldScript = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = scriptId;
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }

    const baseSchema: Record<string, unknown> = schema || {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: companyConfig.name,
      url: companyConfig.siteUrl,
      description: companyConfig.supportingStatement,
    };

    ldScript.textContent = JSON.stringify(baseSchema);
  }, [title, description, path, schema]);

  return null;
}
