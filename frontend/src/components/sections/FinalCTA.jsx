import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function FinalCTA({ onOpenAuth }) {
  return (
    <section id="contact" className="w-full bg-navy py-14 md:py-16">
      <div className="section-container text-center">
        <h2 className="type-display text-white mb-3.5 text-3xl md:text-[2rem]">
          Start Making Data-Driven Export Decisions
        </h2>
        <p className="text-xs md:text-base text-line-dark mb-8 max-w-xl mx-auto leading-relaxed">
          Access official UN Comtrade export intelligence, commodity trade flows, and evidence-based buyer discovery for Indian businesses.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <button
            id="cta-primary-btn"
            onClick={onOpenAuth}
            className="btn-primary text-sm font-semibold py-3 px-6 rounded-lg flex items-center gap-2"
          >
            <span>Start Market Analysis</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </section>
  );
}
