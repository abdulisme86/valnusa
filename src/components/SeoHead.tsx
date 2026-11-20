import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { usePlatform } from '../context/PlatformContext';

export interface SeoHeadProps {
  title: string;
  description: string;
  canonicalPath?: string;
  ogImage?: string;
  ogType?: 'website' | 'article' | 'product';
  noIndex?: boolean;
  schemas?: Record<string, unknown>[];
}

function upsertMeta(attrName: 'name' | 'property', attrValue: string, content: string) {
  let tag = document.head.querySelector(`meta[${attrName}="${attrValue}"]`) as HTMLMetaElement | null;
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function SeoHead({
  title,
  description,
  canonicalPath,
  ogImage = '/src/assets/images/hero_industrial_plant_1795148479451.jpg',
  ogType = 'website',
  noIndex = false,
  schemas = [],
}: SeoHeadProps) {
  const location = useLocation();
  const { seoEntries, settings } = usePlatform();

  const effectivePath = canonicalPath || location.pathname;
  const override = seoEntries.find((entry) => entry.routePath === effectivePath);

  const finalTitle = override?.seoTitle || title;
  const finalDesc = override?.metaDescription || description;
  const finalOgTitle = override?.ogTitle || finalTitle;
  const finalOgDesc = override?.ogDescription || finalDesc;
  const finalOgImage = override?.ogImage || ogImage;
  const finalRobots = noIndex || override?.robotsIndex === false ? 'noindex, nofollow' : 'index, follow';

  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const canonicalUrl = `${origin}${override?.canonicalUrl || effectivePath}`;
  const fullImageUrl = finalOgImage.startsWith('http') ? finalOgImage : `${origin}${finalOgImage}`;

  useEffect(() => {
    document.title = finalTitle;
    upsertMeta('name', 'description', finalDesc);
    upsertMeta('name', 'robots', finalRobots);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:site_name', settings.companyName);
    upsertMeta('property', 'og:title', finalOgTitle);
    upsertMeta('property', 'og:description', finalOgDesc);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', fullImageUrl);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', finalOgTitle);
    upsertMeta('name', 'twitter:description', finalOgDesc);
    upsertMeta('name', 'twitter:image', fullImageUrl);

    let linkCanonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute('href', canonicalUrl);
  }, [
    canonicalUrl,
    finalDesc,
    finalOgDesc,
    finalOgTitle,
    finalRobots,
    finalTitle,
    fullImageUrl,
    ogType,
    settings.companyName,
  ]);

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: settings.companyName,
    slogan: settings.tagline,
    description:
      'VALNUSA is an industrial maintenance, asset reliability, engineering services, Industrial IoT, and industrial technology solutions partner in Indonesia.',
    url: origin || 'https://valnusa.id',
    logo: `${origin}/assets/aistudio/20250124_103947_954e2a8a.jpg`,
    areaServed: 'Indonesia',
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: settings.companyName,
    url: origin || 'https://valnusa.id',
    potentialAction: {
      '@type': 'SearchAction',
      target: `${origin}/products?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };

  const allSchemas = noIndex ? [] : [organizationSchema, websiteSchema, ...schemas];

  if (allSchemas.length === 0) {
    return null;
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(allSchemas) }}
    />
  );
}
