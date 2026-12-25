import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Home, Package, PhoneCall } from 'lucide-react';
import SEO from '@/components/common/SEO';
import { seoRoutes } from '@/utils/seoConfig';

export default function NotFound() {
  return (
    <section
      aria-label="Page Not Found"
      className="w-full bg-[#FAF0F0] text-[#0C0C0C] py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 border-b border-red-100"
    >
      <SEO
        title={seoRoutes.notFound.title}
        description={seoRoutes.notFound.description}
        canonical={seoRoutes.notFound.canonical}
        noIndex={true}
      />

      <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-red-100 shadow-xl shadow-red-950/10 p-8 sm:p-12 text-center">
        <span className="inline-block px-3.5 py-1 rounded-full bg-[#FAF0F0] border border-red-200 text-[#C10A0E] text-[12px] font-bold tracking-[0.2em] uppercase mb-4">
          ERROR 404
        </span>

        <h1 className="font-condensed font-extrabold uppercase text-[38px] sm:text-[50px] leading-[0.98] tracking-tight text-[#0C0C0C] mb-4">
          PAGE NOT <span className="text-[#C10A0E]">FOUND</span>
        </h1>

        <p className="text-[15px] sm:text-[16.5px] text-[#4A5568] leading-relaxed mb-8">
          The page or product URL you requested could not be found or may have moved. Browse our industrial steel products catalogue or contact our team directly.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <Link
            to="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#C10A0E] hover:bg-[#A5080C] text-white font-bold text-[14px] uppercase tracking-wider shadow-md transition-all"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <Link
            to="/products"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#FAF0F0] hover:bg-red-100 text-[#C10A0E] border border-red-200 font-bold text-[14px] uppercase tracking-wider transition-all"
          >
            <Package className="w-4 h-4" />
            <span>View Products</span>
          </Link>

          <Link
            to="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-neutral-50 text-[#0C0C0C] border border-slate-200 font-bold text-[14px] uppercase tracking-wider transition-all"
          >
            <PhoneCall className="w-4 h-4 text-[#C10A0E]" />
            <span>Contact Us</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
