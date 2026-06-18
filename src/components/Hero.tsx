/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowRight, Sparkles, Shield, Trophy } from 'lucide-react';
import { Language } from '../types';
import { generalTranslations } from '../data/translations';

interface HeroProps {
  language: Language;
  onCtaClick: (view: string) => void;
}

export default function Hero({ language, onCtaClick }: HeroProps) {
  const t = generalTranslations[language];
  const isRtl = language === 'ar';

  return (
    <section
      id="hero-section"
      className="relative min-h-[90vh] flex items-center pt-24 pb-16 bg-gradient-to-b from-ivory-warm/40 to-ivory overflow-hidden"
    >
      {/* Decorative vector overlays backing the slate elements */}
      <div className="absolute inset-0 z-0 opacity-2 overflow-hidden pointer-events-none">
        <svg className="absolute w-[800px] h-[800px] -right-40 -top-40 opacity-[0.03]" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" stroke="var(--color-slate-deep)" strokeWidth="0.5" fill="none" />
          <circle cx="50" cy="50" r="30" stroke="var(--color-slate-deep)" strokeWidth="0.5" fill="none" />
        </svg>
        <div className="absolute w-[100%] h-full bg-[radial-gradient(#C4956A_1.5px,transparent_1.5px)] [background-size:24px_24px] opacity-[0.05]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        {/* Asymmetric 12-column grid system */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Text Block - 7 Columns of pure typographical elegance */}
          <div className={`lg:col-span-7 flex flex-col justify-center ${isRtl ? 'lg:text-right' : 'lg:text-left'}`}>
            <div className={`flex items-center gap-2 mb-4 justify-start ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
              <Sparkles className="w-4 h-4 text-rose-gold animate-pulse" />
              <span className="font-sans font-semibold text-[11px] uppercase tracking-[0.2em] text-slate-light">
                {t.heroOverline}
              </span>
            </div>

            <h1 
              id="hero-heading"
              className="font-serif text-4xl sm:text-5xl lg:text-6xl text-slate-deep leading-[1.1] mb-6 font-light"
            >
              {isRtl ? (
                <>
                  ابتسامتك هي
                  <span className="font-serif italic font-normal text-rose-gold block py-1">دقة صنعتنا.</span>
                </>
              ) : (
                <>
                  Your smile is
                  <span className="font-serif italic font-normal text-rose-gold block py-1">our precision.</span>
                </>
              )}
            </h1>

            <p className="font-sans text-[16px] sm:text-[18px] leading-relaxed text-slate-light mb-8 max-w-[55ch]">
              {t.heroSubhead}
            </p>

            {/* Quick Actions Call to Actions */}
            <div className={`flex flex-wrap gap-4 items-center mb-12 ${isRtl ? 'justify-start lg:flex-row-reverse' : 'justify-start'}`}>
              <button
                id="hero-primary-cta"
                onClick={() => onCtaClick('book')}
                className="bg-rose-gold hover:bg-rose-gold-lt text-white font-sans font-semibold text-[14px] px-8 py-4 rounded-sm shadow-card hover:shadow-hover transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
              >
                {t.heroCTA1}
              </button>

              <button
                id="hero-secondary-cta"
                onClick={() => onCtaClick('results')}
                className={`border border-slate-mid hover:border-slate-deep hover:bg-slate-deep/5 text-slate-deep font-sans font-medium text-[14px] px-8 py-3.5 rounded-sm transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                  isRtl ? 'flex-row-reverse font-arabic' : 'flex-row'
                }`}
              >
                <span>{t.heroCTA2}</span>
                <ArrowRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
              </button>
            </div>

            {/* Micro Accreditations / Stats block using minimal borders */}
            <div className={`border-t border-ivory-border/60 pt-8 grid grid-cols-2 sm:grid-cols-4 gap-6 ${isRtl ? 'text-right' : 'text-left'}`}>
              <div>
                <span className="font-serif text-3xl text-slate-deep block font-light">2,400+</span>
                <span className="font-sans text-xs text-slate-light tracking-wide">{t.heroStatsPatients}</span>
              </div>
              <div>
                <span className="font-serif text-3xl text-slate-deep block font-light">15</span>
                <span className="font-sans text-xs text-slate-light tracking-wide">{t.heroStatsYears}</span>
              </div>
              <div>
                <span className="font-serif text-3xl text-slate-deep block font-light">4.9★</span>
                <span className="font-sans text-xs text-slate-light tracking-wide">{t.heroStatsRating}</span>
              </div>
              <div>
                <span className="font-serif text-3xl text-slate-deep block font-light">100%</span>
                <span className="font-sans text-xs text-slate-light tracking-wide">{t.heroStatsBoard}</span>
              </div>
            </div>
          </div>

          {/* Right Image Container - 5 Columns with offset frame signature accent */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-[420px] aspect-[4/5] z-10">
              
              {/* Outer offset layout border frame signature */}
              <div className="absolute inset-0 border border-rose-gold translate-x-4 translate-y-4 rounded-md z-0" />
              
              {/* Main Clinical Portrait Image */}
              <div className="relative w-full h-full rounded-md overflow-hidden shadow-card hover:shadow-hover transition-all duration-500 hover:scale-[1.01] z-10">
                <img
                  id="hero-brand-image"
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1200"
                  alt="Saad Dental Clinic Premium Operatory"
                  className="w-full h-full object-cover grayscale contrast-[1.04] saturate-[0.88] brightness-[1.01]"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating clinic badge overlay */}
                <div 
                  className={`absolute bottom-4 bg-white/90 backdrop-blur shadow-card p-4 rounded-sm flex items-center gap-3 z-20 ${
                    isRtl ? 'right-4 left-auto flex-row-reverse text-right' : 'left-4 right-auto text-left'
                  }`}
                >
                  <div className="w-10 h-10 bg-rose-gold-bg rounded-full flex items-center justify-center">
                    <Shield className="w-5 h-5 text-rose-gold" />
                  </div>
                  <div>
                    <span className="font-sans font-semibold text-xs text-slate-deep block uppercase tracking-wider">
                      {isRtl ? 'معايير تعقيم سويسرية' : 'Swiss Sterility Level'}
                    </span>
                    <span className="font-sans text-[11px] text-slate-light block mt-0.5">
                      Class-B Autoclave Certified
                    </span>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
