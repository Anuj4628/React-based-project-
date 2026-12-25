import React from 'react';
import SEO from '@/components/common/SEO';
import {
  seoRoutes,
  generateOrganizationSchema,
  generateLocalBusinessSchemas,
} from '@/utils/seoConfig';
import HomeHero from '@/components/home/HomeHero';
import CompanyIntro from '@/components/home/CompanyIntro';
import ProductsSection from '@/components/home/ProductsSection';
import ServiceAreasSection from '@/components/home/ServiceAreasSection';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import WhyGalvanizingSection from '@/components/home/WhyGalvanizingSection';
import IndustriesSection from '@/components/home/IndustriesSection';
import CountriesExportSection from '@/components/home/CountriesExportSection';
import CTASection from '@/components/common/CTASection';

export default function Home() {
  return (
    <>
      <SEO
        title={seoRoutes.home.title}
        description={seoRoutes.home.description}
        keywords={seoRoutes.home.keywords}
        canonical={seoRoutes.home.canonical}
        schema={[
          generateOrganizationSchema(),
          ...generateLocalBusinessSchemas(),
        ]}
      />
      <HomeHero />
      <CompanyIntro />
      <ProductsSection />
      <ServiceAreasSection />
      <WhyChooseUs />
      <WhyGalvanizingSection />
      <IndustriesSection />
      <CountriesExportSection />
      <CTASection />
    </>
  );
}
