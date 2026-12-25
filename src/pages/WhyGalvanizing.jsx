import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, CheckCircle2, ArrowRight, HelpCircle, Info } from 'lucide-react';
import SEO from '@/components/common/SEO';
import WhyGalvanizingSection from '@/components/home/WhyGalvanizingSection';
import CTASection from '@/components/common/CTASection';
import { seoRoutes, generateBreadcrumbSchema, generateFaqSchema } from '@/utils/seoConfig';
import { galvanizingGuideData } from '@/data/galvanizingGuideData';

export default function WhyGalvanizing() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Why Galvanizing', url: '/why-galvanizing' },
  ];

  const {
    keywords,
    whatIsGalvanizing,
    whatIsHotDip,
    whyImportant,
    benefitsCards,
    comparison,
    applications,
    faqs,
  } = galvanizingGuideData;

  return (
    <div className="w-full bg-white text-[#0C0C0C] select-none">
      <SEO
        title={seoRoutes.whyGalvanizing.title}
        description={seoRoutes.whyGalvanizing.description}
        keywords={keywords}
        canonical={seoRoutes.whyGalvanizing.canonical}
        schema={[
          generateBreadcrumbSchema(breadcrumbs),
          generateFaqSchema(faqs),
        ]}
      />

      {/* Infographic Hero Section */}
      <div className="pt-2">
        <WhyGalvanizingSection />
      </div>

      {/* ============================================================== */}
      {/* A. WHAT IS GALVANIZING? & B. WHAT IS HOT-DIP GALVANIZING?       */}
      {/* ============================================================== */}
      <section
        aria-label="What is Galvanizing and Hot-Dip Galvanizing"
        className="w-full bg-[#FAF0F0] py-14 sm:py-18 lg:py-20 border-b border-red-100"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* A. What is Galvanizing */}
          <div className="bg-white rounded-3xl border border-red-100 p-6 sm:p-9 lg:p-10 shadow-sm">
            <span className="text-[11.5px] font-bold tracking-[0.2em] uppercase text-[#C10A0E] block mb-2">
              {whatIsGalvanizing.eyebrow}
            </span>
            <h1 className="font-condensed font-extrabold uppercase text-[32px] sm:text-[40px] lg:text-[44px] text-[#0C0C0C] leading-tight mb-4">
              {whatIsGalvanizing.heading}
            </h1>
            <div className="space-y-4 text-[15px] sm:text-[16.5px] text-[#4A5568] leading-relaxed max-w-4xl">
              {whatIsGalvanizing.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>

          {/* B. What is Hot-Dip Galvanizing */}
          <div className="bg-white rounded-3xl border border-red-100 p-6 sm:p-9 lg:p-10 shadow-sm">
            <span className="text-[11.5px] font-bold tracking-[0.2em] uppercase text-[#C10A0E] block mb-2">
              {whatIsHotDip.eyebrow}
            </span>
            <h2 className="font-condensed font-extrabold uppercase text-[30px] sm:text-[38px] lg:text-[42px] text-[#0C0C0C] leading-tight mb-3">
              {whatIsHotDip.heading}
            </h2>
            <p className="text-[15px] sm:text-[16px] text-[#4A5568] leading-relaxed mb-6 max-w-4xl">
              {whatIsHotDip.intro}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
              {whatIsHotDip.stages.map((stage) => (
                <div
                  key={stage.step}
                  className="bg-[#FAF0F0]/70 rounded-2xl p-4 sm:p-5 border border-red-100 flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-md bg-[#C10A0E] text-white text-[11px] font-bold mb-2.5">
                      STAGE {stage.step}
                    </span>
                    <h3 className="font-bold text-[15px] text-[#0C0C0C] mb-1.5 leading-snug">
                      {stage.title}
                    </h3>
                    <p className="text-[13px] text-[#4A5568] leading-relaxed">
                      {stage.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[#FFF5F5] border border-red-200 rounded-2xl p-4 sm:p-5 flex items-start gap-3">
              <Info className="w-5 h-5 text-[#C10A0E] shrink-0 mt-0.5" />
              <p className="text-[13.5px] sm:text-[14px] text-[#374151] leading-relaxed">
                {whatIsHotDip.note}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* C. WHY IS GALVANIZING IMPORTANT? & D. 6 BENEFITS CARDS         */}
      {/* ============================================================== */}
      <section
        aria-label="Benefits of Hot-Dip Galvanizing"
        className="w-full bg-white py-14 sm:py-18 lg:py-20 border-b border-slate-100"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mb-10 sm:mb-12">
            <span className="text-[11.5px] font-bold tracking-[0.2em] uppercase text-[#C10A0E] block mb-2">
              {whyImportant.eyebrow}
            </span>
            <h2 className="font-condensed font-extrabold uppercase text-[30px] sm:text-[38px] lg:text-[44px] text-[#0C0C0C] leading-tight mb-3">
              {whyImportant.heading}
            </h2>
            <p className="text-[15px] sm:text-[16.5px] text-[#4A5568] leading-relaxed mb-5">
              {whyImportant.intro}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {whyImportant.points.map((pt, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#C10A0E] shrink-0 mt-0.5" />
                  <span className="text-[14.5px] text-[#0C0C0C] font-medium leading-snug">
                    {pt}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <h3 className="font-condensed font-extrabold uppercase text-[26px] sm:text-[32px] text-[#0C0C0C] mb-6">
            BENEFITS OF <span className="text-[#C10A0E]">HOT-DIP GALVANIZING</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {benefitsCards.map((card) => (
              <div
                key={card.title}
                className="bg-[#FAF0F0]/60 hover:bg-[#FAF0F0] rounded-2xl p-6 border border-red-100 hover:border-red-300 transition-all duration-200 shadow-xs"
              >
                <div className="w-10 h-10 rounded-xl bg-white border border-red-200 text-[#C10A0E] flex items-center justify-center mb-4 shadow-xs">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-[17px] text-[#0C0C0C] mb-2">
                  {card.title}
                </h4>
                <p className="text-[14px] text-[#4A5568] leading-relaxed">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* E. GALVANIZING VS PAINTING & F. APPLICATIONS INTERNAL LINKS    */}
      {/* ============================================================== */}
      <section
        aria-label="Galvanizing vs Painting and Applications"
        className="w-full bg-[#FAF0F0] py-14 sm:py-18 lg:py-20 border-b border-red-100"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* E. Comparison Table */}
          <div>
            <span className="text-[11.5px] font-bold tracking-[0.2em] uppercase text-[#C10A0E] block mb-2">
              04 — PROTECTION COMPARISON
            </span>
            <h2 className="font-condensed font-extrabold uppercase text-[30px] sm:text-[38px] lg:text-[42px] text-[#0C0C0C] mb-6">
              GALVANIZING <span className="text-[#C10A0E]">VS</span> PAINTING
            </h2>

            <div className="bg-white rounded-3xl border border-red-100 shadow-sm overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-3 bg-[#C10A0E] text-white font-bold text-[13px] uppercase tracking-wider p-4 sm:px-6">
                <div>Comparison Factor</div>
                <div className="hidden md:block">Hot-Dip Galvanizing (Zinc)</div>
                <div className="hidden md:block">Conventional Painting</div>
              </div>
              <div className="divide-y divide-red-100">
                {comparison.map((row) => (
                  <div
                    key={row.aspect}
                    className="grid grid-cols-1 md:grid-cols-3 gap-3 p-4 sm:px-6 sm:py-5 items-start"
                  >
                    <div className="font-bold text-[#0C0C0C] text-[14.5px]">
                      {row.aspect}
                    </div>
                    <div className="text-[14px] text-[#374151]">
                      <span className="md:hidden font-bold text-[#C10A0E] block text-[11px] uppercase mb-0.5">
                        Hot-Dip Galvanizing
                      </span>
                      {row.galvanizing}
                    </div>
                    <div className="text-[14px] text-[#4A5568]">
                      <span className="md:hidden font-bold text-slate-500 block text-[11px] uppercase mb-0.5">
                        Painting
                      </span>
                      {row.painting}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* F. Applications with Internal Links to Product Pages */}
          <div>
            <span className="text-[11.5px] font-bold tracking-[0.2em] uppercase text-[#C10A0E] block mb-2">
              05 — PRODUCT APPLICATIONS
            </span>
            <h2 className="font-condensed font-extrabold uppercase text-[30px] sm:text-[38px] lg:text-[42px] text-[#0C0C0C] mb-6">
              APPLICATIONS OF <span className="text-[#C10A0E]">GALVANIZED STEEL</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {applications.map((item) => (
                <Link
                  key={item.label}
                  to={`/products/${item.slug}`}
                  className="group bg-white hover:bg-[#C10A0E] rounded-2xl p-5 border border-red-100 hover:border-[#C10A0E] shadow-xs transition-all duration-200 flex items-center justify-between gap-3"
                >
                  <span className="font-bold text-[15px] text-[#0C0C0C] group-hover:text-white transition-colors">
                    {item.label}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#C10A0E] group-hover:text-white shrink-0 transition-transform group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* G. FREQUENTLY ASKED QUESTIONS                                  */}
      {/* ============================================================== */}
      <section
        aria-label="Galvanizing Frequently Asked Questions"
        className="w-full bg-white py-14 sm:py-18 lg:py-20 border-b border-slate-100"
      >
        <div className="max-w-[1080px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-[11.5px] font-bold tracking-[0.2em] uppercase text-[#C10A0E] block mb-2">
              06 — KNOWLEDGE BASE
            </span>
            <h2 className="font-condensed font-extrabold uppercase text-[30px] sm:text-[38px] lg:text-[42px] text-[#0C0C0C]">
              FREQUENTLY ASKED <span className="text-[#C10A0E]">QUESTIONS</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="bg-[#FAF0F0]/60 rounded-2xl p-6 border border-red-100"
              >
                <div className="flex items-start gap-3">
                  <HelpCircle className="w-5 h-5 text-[#C10A0E] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-[15.5px] text-[#0C0C0C] mb-2">
                      {faq.question}
                    </h3>
                    <p className="text-[14px] text-[#4A5568] leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
