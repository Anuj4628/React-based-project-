import React from 'react';
import { Helmet } from 'react-helmet-async';
import { SITE_NAME, SITE_URL, DEFAULT_OG_IMAGE } from '@/utils/constants';

/**
 * Reusable SEO Component using React Helmet Async
 * Avoids duplicate brand suffixes and supports single or multiple JSON-LD schemas.
 */
export default function SEO({
  title,
  description = 'MF Industrial Solutions Pvt. Ltd. is an industrial steel products supplier, stockist and trader dealing in hot-dip galvanized steel products, gratings, brackets, puddle flanges, base plates, and earthing patti in Maharashtra.',
  canonical,
  ogImage = DEFAULT_OG_IMAGE,
  keywords,
  schema,
  noIndex = false,
}) {
  const hasBrandSuffix =
    title && (title.includes(SITE_NAME) || title.includes('MF Industrial'));
  const fullTitle = title
    ? hasBrandSuffix
      ? title
      : `${title} | ${SITE_NAME}`
    : `${SITE_NAME} | Industrial Steel Products Supplier & Stockist`;
  const canonicalUrl = canonical || SITE_URL;
  const schemas = Array.isArray(schema) ? schema.filter(Boolean) : schema ? [schema] : [];

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={canonicalUrl} />

      {/* Robots */}
      {noIndex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <meta name="robots" content="index, follow" />
      )}

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content={SITE_NAME} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={canonicalUrl} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* JSON-LD Structured Data */}
      {schemas.map((item, idx) => (
        <script key={idx} type="application/ld+json">
          {JSON.stringify(item)}
        </script>
      ))}
    </Helmet>
  );
}
