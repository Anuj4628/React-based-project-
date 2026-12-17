import React from 'react';
import { MapPin, Truck, Navigation, Globe2 } from 'lucide-react';
import { serviceAreasData } from '@/data/serviceAreasData';

export default function ServiceAreasSection() {
  const { eyebrow, headingLead, headingHighlight, description, maharashtra, panIndia } =
    serviceAreasData;

  return (
    <section
      id="service-areas"
      className="relative w-full bg-white text-[#0C0C0C] py-14 sm:py-16 lg:py-20 border-b border-red-100/80 overflow-hidden select-none"
      aria-label="Service Areas — Pan India Supply"
    >
      {/* Subtle architectural dot pattern consistent with homepage */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#C10A0E 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 z-10">
        {/* ============================================================== */}
        {/* 1. SECTION HEADER                                              */}
        {/* ============================================================== */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 lg:mb-14">
          {/* Eyebrow with brand-red flanking dashes */}
          <div className="flex items-center justify-center gap-2.5 mb-2.5">
            <span className="w-5 sm:w-7 h-[2px] bg-[#C10A0E] rounded-full" />
            <span className="text-[11px] sm:text-[12px] font-bold tracking-[0.24em] uppercase text-[#C10A0E]">
              {eyebrow}
            </span>
            <span className="w-5 sm:w-7 h-[2px] bg-[#C10A0E] rounded-full" />
          </div>

          {/* Large Bold Condensed Headline */}
          <h2 className="text-[#0C0C0C] font-condensed font-extrabold uppercase leading-[0.98] tracking-[-0.01em] text-[32px] sm:text-[40px] lg:text-[46px] xl:text-[50px] mb-3.5">
            {headingLead} <span className="text-[#C10A0E]">{headingHighlight}</span>
          </h2>

          {/* Section Introduction */}
          <p className="text-[#4A5568] text-[14px] sm:text-[15.5px] leading-relaxed max-w-2xl mx-auto font-normal">
            {description}
          </p>
        </div>

        {/* ============================================================== */}
        {/* 2. BALANCED TWO-COLUMN COVERAGE CARDS                          */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-7 xl:gap-8 items-stretch">
          {/* ------------------------------------------------------------ */}
          {/* CARD 1: MAHARASHTRA SERVICE AREAS (Light-Red Brand Surface)  */}
          {/* ------------------------------------------------------------ */}
          <div className="bg-[#FAF0F0]/75 rounded-3xl border border-red-100 hover:border-red-200 p-6 sm:p-8 lg:p-9 shadow-sm hover:shadow-xl hover:shadow-red-950/10 transition-all duration-300 flex flex-col justify-between h-full">
            <div>
              {/* Card Header Row */}
              <div className="flex items-start gap-4 mb-5">
                <div className="w-12 h-12 rounded-2xl bg-[#C10A0E] text-white flex items-center justify-center shrink-0 shadow-md shadow-red-950/15">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#C10A0E] block mb-1">
                    {maharashtra.badge}
                  </span>
                  <h3 className="text-[24px] sm:text-[28px] font-condensed font-extrabold uppercase tracking-tight text-[#0C0C0C] leading-[1.05]">
                    {maharashtra.heading}
                  </h3>
                </div>
              </div>

              {/* Card Description */}
              <p className="text-[#4A5568] text-[14px] sm:text-[15px] leading-relaxed mb-6">
                {maharashtra.description}
              </p>

              {/* Prominent Special Highlight Box — Ambernath MIDC Dispatch */}
              <div className="bg-[#C10A0E] text-white rounded-2xl p-4 sm:p-5 mb-6 shadow-md shadow-red-950/15 border border-[#A5080C] flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0 mt-0.5">
                  <Navigation className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-condensed font-extrabold uppercase tracking-wide text-[16px] sm:text-[18px] leading-snug text-white">
                    {maharashtra.dispatchHighlight.title}
                  </p>
                  <p className="text-white/90 text-[13px] sm:text-[13.5px] font-normal mt-0.5">
                    {maharashtra.dispatchHighlight.subtitle}
                  </p>
                </div>
              </div>

              {/* Industrial Location Chips Label */}
              <span className="text-[11.5px] font-bold tracking-[0.18em] uppercase text-neutral-500 block mb-3">
                REGULAR DELIVERY LOCATIONS ({maharashtra.locations.length})
              </span>

              {/* Location Pills / Chips */}
              <div className="flex flex-wrap gap-2.5">
                {maharashtra.locations.map((city) => (
                  <span
                    key={city}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-red-100 hover:border-[#C10A0E] text-[#0C0C0C] hover:text-[#C10A0E] text-[13.5px] sm:text-[14px] font-semibold shadow-sm transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C10A0E] shrink-0" />
                    <span>{city}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* ------------------------------------------------------------ */}
          {/* CARD 2: PAN INDIA SUPPLY (Clean White Industrial Surface)    */}
          {/* ------------------------------------------------------------ */}
          <div className="bg-white rounded-3xl border border-red-100 hover:border-red-200 p-6 sm:p-8 lg:p-9 shadow-sm hover:shadow-xl hover:shadow-red-950/10 transition-all duration-300 flex flex-col justify-between h-full">
            <div>
              {/* Card Header Row */}
              <div className="flex items-start gap-4 mb-5">
                <div className="w-12 h-12 rounded-2xl bg-[#FAF0F0] text-[#C10A0E] border border-red-200/80 flex items-center justify-center shrink-0 shadow-sm">
                  <Truck className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#C10A0E] block mb-1">
                    {panIndia.badge}
                  </span>
                  <h3 className="text-[24px] sm:text-[28px] font-condensed font-extrabold uppercase tracking-tight text-[#0C0C0C] leading-[1.05]">
                    {panIndia.heading}
                  </h3>
                </div>
              </div>

              {/* Card Description */}
              <p className="text-[#4A5568] text-[14px] sm:text-[15px] leading-relaxed mb-5">
                {panIndia.description}
              </p>

              {/* States & Regions Chips Label */}
              <span className="text-[11.5px] font-bold tracking-[0.18em] uppercase text-neutral-500 block mb-3">
                STATES &amp; REGIONS COVERED
              </span>

              {/* State & Region Pills + Subtle AND MORE Badge */}
              <div className="flex flex-wrap gap-2.5 mb-6">
                {panIndia.states.map((state) => (
                  <span
                    key={state}
                    className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FAF0F0]/70 border border-red-100 hover:bg-[#C10A0E] hover:border-[#C10A0E] text-[#0C0C0C] hover:text-white text-[13.5px] sm:text-[14px] font-semibold transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <Globe2 className="w-3.5 h-3.5 text-[#C10A0E] group-hover:text-white shrink-0 transition-colors" />
                    <span>{state}</span>
                  </span>
                ))}
                <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FFF5F5] border border-dashed border-[#C10A0E]/50 text-[#C10A0E] text-[13px] sm:text-[13.5px] font-bold uppercase tracking-wider">
                  <span>+ {panIndia.moreLabel}</span>
                </span>
              </div>
            </div>

            {/* Bottom Freight & Transport Logistics Box */}
            <div className="bg-[#FAF0F0]/80 rounded-2xl p-4 sm:p-5 border border-red-100 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-white border border-red-200/80 text-[#C10A0E] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#C10A0E] block mb-0.5">
                  ROAD TRANSPORT &amp; FREIGHT
                </span>
                <p className="text-[#0C0C0C] text-[13.5px] sm:text-[14.5px] font-semibold leading-snug">
                  {panIndia.transportNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
