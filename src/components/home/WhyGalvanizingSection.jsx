import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/**
 * Homepage Section: Why Galvanizing Is Important
 * Full-width, minimal, centered editorial + Galvanizing Process infographic section.
 */
export default function WhyGalvanizingSection() {
  return (
    <section
      id="why-galvanizing"
      className="relative w-full bg-white text-[#0C0C0C] py-14 sm:py-20 lg:py-24 overflow-x-hidden select-none border-t border-b border-slate-200/80"
      aria-labelledby="why-galvanizing-heading"
    >
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ============================================================== */}
        {/* TOP CENTER — SECTION LABEL, MAIN HEADING & SUBTITLE            */}
        {/* ============================================================== */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 lg:mb-14">
          {/* Small Red Section Label */}
          <div className="flex items-center justify-center gap-2.5 mb-3">
            <span className="w-6 h-[2px] bg-[#C10A0E]" />
            <span className="text-[11.5px] sm:text-[12.5px] font-bold tracking-[0.24em] uppercase text-[#C10A0E]">
              UNDERSTANDING THE PROCESS
            </span>
            <span className="w-6 h-[2px] bg-[#C10A0E]" />
          </div>

          {/* Large Centered Heading with "GALVANIZING" in Brand Red */}
          <h2
            id="why-galvanizing-heading"
            className="text-[32px] sm:text-[42px] lg:text-[48px] xl:text-[54px] font-condensed font-extrabold uppercase leading-[1.02] tracking-tight text-[#0C0C0C] mb-4"
          >
            WHY <span className="text-[#C10A0E]">GALVANIZING</span> IS IMPORTANT
          </h2>

          {/* Short Explanatory Subtitle */}
          <p className="text-[15px] sm:text-[16.5px] lg:text-[17px] text-[#4A5568] leading-relaxed max-w-2xl mx-auto font-normal">
            From surface preparation to final inspection, every stage helps create a durable zinc coating that protects steel against corrosion.
          </p>
        </div>

        {/* ============================================================== */}
        {/* WIDE HORIZONTAL GALVANIZING PROCESS INFOGRAPHIC                */}
        {/* Proportional scale on desktop/tablet; smooth scroll on mobile  */}
        {/* ============================================================== */}
        <div className="w-full">
          <div className="w-full overflow-x-auto pb-2 md:pb-0">
            <div className="min-w-[760px] md:min-w-0 w-full mx-auto">
              <picture>
                <source
                  srcSet="/images/why-galvanizing/galvanizing-process-infographic.webp"
                  type="image/webp"
                />
                <img
                  src="/images/why-galvanizing/galvanizing-process-infographic.jpg"
                  alt="Hot-Dip Galvanizing Process Infographic: Surface Preparation (Degreasing, Rinsing, Pickling, Rinsing, Fluxing, Pre-Heating), Galvanizing (Hot-Dip Galvanizing), Post-Galvanizing (Quenching, Passivation), and Inspection (Finishing)"
                  width={2560}
                  height={862}
                  className="w-full h-auto object-contain mx-auto block"
                  loading="eager"
                  decoding="async"
                />
              </picture>
            </div>
          </div>

          {/* Subtle mobile horizontal scroll cue (hidden on tablet/desktop) */}
          <p className="md:hidden text-center text-[11.5px] font-medium text-slate-400 mt-2 tracking-wide">
            Swipe horizontally to view all process stages &rarr;
          </p>

          {/* Link to Complete Educational Galvanizing Guide */}
          <div className="mt-8 text-center">
            <Link
              to="/why-galvanizing"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FAF0F0] hover:bg-[#C10A0E] text-[#C10A0E] hover:text-white border border-red-200 font-bold text-[13px] sm:text-[13.5px] uppercase tracking-wider transition-all duration-200 shadow-xs"
            >
              <span>Read Complete Hot-Dip Galvanizing Guide &amp; FAQs</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
