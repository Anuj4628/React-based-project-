import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { productsData } from '@/data/productsData';

export default function ProductsSection() {
  return (
    <section
      id="products"
      className="relative w-full bg-[#BA0A0E] text-[#0C0C0C] py-14 sm:py-16 lg:py-20 overflow-hidden select-none"
      aria-label="Our Products - Galvanized Steel & Solutions"
    >
      {/* Subtle industrial texture grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 z-10">
        
        {/* ============================================================== */}
        {/* SECTION HEADER: Centered Eyebrow, Main Headline, & Subtitle   */}
        {/* ============================================================== */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 lg:mb-14">
          {/* Eyebrow with white dashes flanking */}
          <div className="flex items-center justify-center gap-2.5 mb-2.5">
            <span className="w-5 sm:w-7 h-[1.5px] bg-white/75" />
            <span className="text-[11px] sm:text-[12px] font-bold tracking-[0.24em] uppercase text-white">
              OUR PRODUCTS
            </span>
            <span className="w-5 sm:w-7 h-[1.5px] bg-white/75" />
          </div>

          {/* Large Bold Condensed Headline */}
          <h2 className="text-white font-condensed font-extrabold uppercase leading-[0.98] tracking-[-0.01em] text-[32px] sm:text-[40px] lg:text-[46px] xl:text-[50px] mb-3">
            PRECISION PRODUCTS. BUILT FOR INDUSTRY.
          </h2>

          {/* Subtitle Description */}
          <p className="text-white/90 text-[13.5px] sm:text-[15px] leading-relaxed max-w-2xl mx-auto font-normal">
            Precision-engineered hot-dip galvanized fabricated puddle flanges, mounting brackets, industrial gratings, structural angles, hollow section pipes, and custom steel frames built to industry standards.
          </p>
        </div>

        {/* ============================================================== */}
        {/* BALANCED 6-PRODUCT GRID (3x2 Desktop, 2x3 Tablet, 1x6 Mobile)  */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 xl:gap-7 items-stretch">
          {productsData.map((prod) => (
            <Link
              key={prod.slug}
              to={`/products/${prod.slug}`}
              aria-label={`View ${prod.title} details`}
              className="group bg-white rounded-2xl p-4 sm:p-5 flex flex-col justify-between shadow-xl shadow-red-950/15 hover:shadow-2xl hover:shadow-red-950/30 border border-white/25 transition-all duration-300 hover:-translate-y-1.5 h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#BA0A0E]"
            >
              <div>
                {/* Consistent 4:3 Image Container */}
                <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-[#F5F5F5] border border-neutral-200/70 p-2 flex items-center justify-center shadow-inner mb-4">
                  <img
                    src={prod.image}
                    alt={prod.imageAlt}
                    className="max-h-full max-w-full object-contain transform transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  {/* Subtle category badge */}
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-md bg-white/95 backdrop-blur-sm text-[#C10A0E] text-[10px] font-bold uppercase tracking-wider shadow-sm border border-red-100">
                    {prod.category}
                  </span>
                </div>

                {/* Product Title */}
                <h3 className="text-[20px] sm:text-[22px] font-condensed font-extrabold uppercase text-[#0C0C0C] group-hover:text-[#C10A0E] transition-colors tracking-tight leading-snug mb-1.5">
                  {prod.title}
                </h3>

                {/* Concise Uniform Description */}
                <p className="text-[#555555] text-[13px] sm:text-[13.5px] leading-relaxed line-clamp-2 mb-4 font-normal">
                  {prod.description}
                </p>
              </div>

              {/* Bottom Red Pill CTA Row */}
              <div className="pt-3.5 border-t border-neutral-100 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#C10A0E] group-hover:bg-[#A5080C] text-white font-bold text-[11.5px] uppercase tracking-wider shadow-sm transition-all duration-200">
                  <span>View Product</span>
                  <ArrowRight className="w-3.5 h-3.5 transform transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
                <span className="text-[11px] font-bold tracking-wider uppercase text-neutral-400 group-hover:text-[#C10A0E] transition-colors">
                  #{prod.number}
                </span>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
