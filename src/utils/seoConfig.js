import { SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE } from './constants';
import { companyInfo } from '@/data/company';

/**
 * Route-by-route SEO Metadata Matrix (Supplier, Stockist & Trader Positioning)
 */
export const defaultSEO = {
  title: `Industrial Steel Products Supplier in Maharashtra | ${SITE_NAME}`,
  description:
    'MF Industrial Solutions Pvt. Ltd. is an industrial steel products supplier, stockist and trader dealing in hot-dip galvanized steel products, puddle flanges, brackets, gratings, pipes, angles, base plates, and earthing patti in Maharashtra.',
  canonical: SITE_URL,
  ogImage: DEFAULT_OG_IMAGE,
  keywords:
    'Industrial Steel Products Supplier in Maharashtra, Hot Dip Galvanized Steel Products Supplier India, Industrial Steel Stockist in Mumbai, Steel Products Trader in Maharashtra, Galvanized Steel Components Supplier, Puddle Flange and Base Plate Supplier, Industrial Steel Grating Supplier, Galvanized Earthing Products Supplier India',
};

export const seoRoutes = {
  home: {
    title: `Industrial Steel Products Supplier in Maharashtra | ${SITE_NAME}`,
    description:
      'MF Industrial Solutions Pvt. Ltd. is an industrial steel products supplier and stockist dealing in galvanized steel products, gratings, brackets, puddle flanges, base plates, earthing patti and industrial components in Maharashtra.',
    canonical: `${SITE_URL}/`,
    keywords:
      'Industrial Steel Products Supplier in Maharashtra, Hot Dip Galvanized Steel Products Supplier India, Industrial Steel Stockist in Mumbai, Steel Products Trader in Maharashtra, Galvanized Steel Components Supplier, Industrial Steel Supplier in Thane, Industrial Steel Products Trader in Pune',
  },
  about: {
    title: `About MF Industrial Solutions Pvt. Ltd. | Steel Supplier & Stockist`,
    description:
      'Learn about MF Industrial Solutions Pvt. Ltd., an industrial steel products supplier, stockist and trader serving industrial, infrastructure and EPC requirements across Maharashtra and India.',
    canonical: `${SITE_URL}/about`,
    keywords:
      'MF Industrial Solutions Pvt. Ltd., Industrial Steel Products Supplier, Steel Stockist in Maharashtra, Industrial Steel Trading Company, Galvanized Steel Products Supplier Mumbai Pune',
  },
  products: {
    title: `Industrial Steel Products Stockist & Supplier in Mumbai, Pune | MF Industrial`,
    description:
      'Explore puddle flanges, steel brackets, gratings, pipes, angles, base plates, earthing patti, steel frames and shot blasting from MF Industrial Solutions.',
    canonical: `${SITE_URL}/products`,
    keywords:
      'Puddle Flange and Base Plate Supplier, Industrial Steel Grating Supplier, Steel Bracket Supplier in India, GI Earthing Strip Supplier, Galvanized Steel Pipe Supplier, MS Angle Supplier Maharashtra',
  },
  quality: {
    title: `Steel Product Quality & Inspection | ${SITE_NAME}`,
    description:
      'Explore our approach to product quality, material verification, dimensional inspection and test certificate documentation for industrial steel products and galvanized components.',
    canonical: `${SITE_URL}/quality`,
    keywords:
      'Galvanized Steel Quality Documentation, Steel Product Inspection Maharashtra, Test Certificates Steel Supply, Industrial Steel Components Quality',
  },
  whyGalvanizing: {
    title: `Why Galvanizing Is Important | Hot-Dip Galvanizing Guide | ${SITE_NAME}`,
    description:
      'Educational guide on what is galvanizing, the hot-dip galvanizing process, benefits of zinc coating on steel, galvanizing vs painting, applications, and FAQs.',
    canonical: `${SITE_URL}/why-galvanizing`,
    keywords:
      'What is Galvanizing, What is Hot Dip Galvanizing, Hot Dip Galvanizing Process, Why is Galvanizing Important, Benefits of Hot Dip Galvanizing, Zinc Coating on Steel, Galvanizing vs Painting, Galvanized Steel Supplier India',
  },
  contact: {
    title: `Contact Industrial Steel Supplier in Ambernath & Pune | MF Industrial`,
    description:
      'Contact MF Industrial Solutions Pvt. Ltd. for industrial steel products and galvanized steel supply enquiries. Registered office in Anand Nagar MIDC, Ambernath and Pune facility in Chakan.',
    canonical: `${SITE_URL}/contact`,
    keywords:
      'Steel Supplier in Ambernath, Industrial Steel Stockist in Ambernath MIDC, Steel Products Supplier Anand Nagar MIDC, Steel Products Supplier in Chakan, Galvanized Steel Products Supplier in Pune, Industrial Steel Trader in Thane',
  },
  getQuote: {
    title: `Request a Quotation | Industrial Steel Products Supplier | ${SITE_NAME}`,
    description:
      'Share your drawing or bill of materials with MF Industrial Solutions Pvt. Ltd. for a clear, itemised quotation on galvanized steel products and industrial components.',
    canonical: `${SITE_URL}/get-a-quote`,
    keywords:
      'Industrial Steel Quotation Maharashtra, Galvanized Steel Products Enquiry, Puddle Flange Quotation, Steel Grating Supplier Quote',
  },
  notFound: {
    title: `404 - Page Not Found | ${SITE_NAME}`,
    description: 'The requested page could not be found.',
    canonical: `${SITE_URL}/404`,
    noIndex: true,
  },
};

/**
 * Organization JSON-LD Schema Generator
 */
export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: companyInfo.legalName,
    alternateName: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo/logo.png`,
    description: defaultSEO.description,
    email: companyInfo.contact.email,
    telephone: companyInfo.contact.phoneRaw,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: companyInfo.contact.phoneRaw,
      contactType: 'sales',
      areaServed: 'IN',
      availableLanguage: ['en', 'hi'],
    },
  };
}

/**
 * Eligible LocalBusiness JSON-LD Schemas for Verified Physical Locations (Ambernath & Chakan Pune)
 */
export function generateLocalBusinessSchemas() {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: `${companyInfo.legalName} — Registered Office (Ambernath)`,
      url: SITE_URL,
      image: DEFAULT_OG_IMAGE,
      telephone: companyInfo.contact.phoneRaw,
      email: companyInfo.contact.email,
      openingHours: 'Mo-Sa 09:00-19:00',
      address: {
        '@type': 'PostalAddress',
        streetAddress: companyInfo.primaryAddress.street,
        addressLocality: companyInfo.primaryAddress.city,
        addressRegion: 'MH',
        postalCode: companyInfo.primaryAddress.postalCode,
        addressCountry: 'IN',
      },
      areaServed: [
        'Ambernath',
        'Thane',
        'Navi Mumbai',
        'Mumbai',
        'Pune',
        'Maharashtra',
        'India',
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: companyInfo.puneAddress.name,
      url: `${SITE_URL}/contact`,
      image: DEFAULT_OG_IMAGE,
      telephone: companyInfo.contact.phoneRaw,
      email: companyInfo.contact.email,
      openingHours: 'Mo-Sa 09:00-19:00',
      address: {
        '@type': 'PostalAddress',
        streetAddress: `${companyInfo.puneAddress.street}, Taluka ${companyInfo.puneAddress.taluka}`,
        addressLocality: companyInfo.puneAddress.district,
        addressRegion: 'MH',
        postalCode: companyInfo.puneAddress.postalCode,
        addressCountry: 'IN',
      },
      areaServed: ['Chakan', 'Bhosari', 'Pimpri', 'Pune', 'Maharashtra', 'India'],
    },
  ];
}

/**
 * Product / Service JSON-LD Schema Generator (No fabricated prices, ratings, reviews, SKUs, or brand claims)
 */
export function generateProductSchema(product) {
  if (product.slug === 'shot-blasting') {
    return {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: product.name,
      description: product.shortDescription,
      serviceType: product.category,
      provider: {
        '@type': 'Organization',
        name: companyInfo.legalName,
        url: SITE_URL,
      },
      areaServed: ['Maharashtra', 'India'],
      url: `${SITE_URL}/products/${product.slug}`,
    };
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.shortDescription,
    image: `${SITE_URL}${product.image}`,
    category: product.category,
    url: `${SITE_URL}/products/${product.slug}`,
  };
}

/**
 * FAQPage JSON-LD Schema Generator
 */
export function generateFaqSchema(faqs) {
  if (!Array.isArray(faqs) || faqs.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

/**
 * BreadcrumbList JSON-LD Schema Generator
 */
export function generateBreadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${SITE_URL}${item.url}`,
    })),
  };
}
