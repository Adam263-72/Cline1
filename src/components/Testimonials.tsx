/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, MessageSquare, Quote } from 'lucide-react';
import { Language } from '../types';
import { testimonialsData, generalTranslations } from '../data/translations';

interface TestimonialsProps {
  language: Language;
}

export default function Testimonials({ language }: TestimonialsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const t = generalTranslations[language];
  const isRtl = language === 'ar';

  const list = testimonialsData[language];

  // Auto-advance slideshow timer
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % list.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [list.length]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + list.length) % list.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % list.length);
  };

  const activeTest = list[activeIndex];

  return (
    <section id="patient-testimonials" className="py-20 bg-ivory-warm/30 border-y border-ivory-border/30">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Visual Header Grid split with Overall ratings summary */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center mb-16">
          {/* Main Title Headers (7 columns) */}
          <div className={`md:col-span-7 ${isRtl ? 'text-right' : 'text-left'}`}>
            <span className="font-sans font-semibold text-[11px] uppercase tracking-[0.2em] text-rose-gold block mb-3">
              {t.testOverline}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-slate-deep font-light">
              {t.testHeading}
            </h2>
            <p className="font-sans text-slate-light text-sm mt-3">
              {t.testSubtext}
            </p>
          </div>

          {/* Social proof ratings tally (5 columns) */}
          <div className="md:col-span-5 flex flex-col justify-center bg-white border border-ivory-border/40 rounded-lg p-6 shadow-subtle min-w-[240px]">
            <div className={`flex items-center gap-3 mb-2 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
              <span className="font-serif text-4xl text-slate-deep font-semibold">4.9</span>
              <div className="flex gap-1 text-[#E2B755]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current shrink-0" />
                ))}
              </div>
            </div>
            
            <p className={`text-xs text-slate-light leading-normal ${isRtl ? 'text-right' : 'text-left'}`}>
              {isRtl ? (
                <>
                  أكثر من
                  <strong className="text-slate-deep"> ٣٤٠ تقييماً ثنائياً معتمداً </strong>
                  على جوجل وفيس بوك.
                </>
              ) : (
                <>
                  Based on over
                  <strong className="text-slate-deep"> 340 verified patient reviews </strong>
                  across Google & Facebook.
                </>
              )}
            </p>
          </div>
        </div>

        {/* Large Editorial Slideshow Pullquote Box */}
        <div className="relative bg-white border-t-4 border-rose-gold rounded-lg p-8 sm:p-12 shadow-card overflow-hidden">
          
          {/* Faded Large decorative Quote marks background */}
          <div className={`absolute top-6 opacity-[0.04] pointer-events-none text-rose-gold ${isRtl ? 'left-8' : 'right-8'}`}>
            <Quote className="w-24 h-24 stroke-[1.5px]" />
          </div>

          {/* Core content wrapper */}
          <div className="relative z-10 min-h-[160px] flex flex-col justify-center">
            <p 
              className={`font-serif text-lg sm:text-2xl text-slate-deep leading-relaxed font-light italic mb-8 max-w-[760px] ${
                isRtl ? 'text-right mr-0 ml-auto' : 'text-left'
              }`}
            >
              &ldquo; {activeTest.quote} &rdquo;
            </p>

            {/* Author Attribution metadata */}
            <div className={`flex justify-between items-end border-t border-ivory-border/30 pt-6 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`flex items-center gap-3 ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}>
                {/* Custom Avatar circles with initials fallback */}
                <div className="w-10 h-10 bg-rose-gold-bg text-rose-gold rounded-full flex items-center justify-center font-serif font-semibold text-sm">
                  {activeTest.authorName.charAt(0)}
                </div>
                <div>
                  <span className="font-sans font-semibold text-slate-deep block text-sm">
                    {activeTest.authorName}
                  </span>
                  <span className="font-sans text-xs text-slate-light">
                    {activeTest.treatment} &middot; {activeTest.year}
                  </span>
                </div>
              </div>

              {/* Source verification badge badge */}
              <div className="bg-ivory px-3 py-1 rounded text-[10px] uppercase font-semibold text-slate-light tracking-wider shadow-subtle">
                {activeTest.source} Verified
              </div>
            </div>
          </div>

          {/* Left / Right Navigation control buttons */}
          <div className={`absolute bottom-6 right-8 flex gap-2 ${isRtl ? 'right-auto left-8' : ''}`}>
            <button
              onClick={handlePrev}
              className="w-8 h-8 rounded-full border border-ivory-border hover:bg-ivory-warm text-slate-deep flex items-center justify-center cursor-pointer transition-colors duration-200"
              aria-label="Previous Testimonial"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              className="w-8 h-8 rounded-full border border-ivory-border hover:bg-ivory-warm text-slate-deep flex items-center justify-center cursor-pointer transition-colors duration-200"
              aria-label="Next Testimonial"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Bullet Progress Indicators underneath */}
        <div className="flex justify-center gap-1.5 mt-8">
          {list.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`w-2 h-2 rounded-full cursor-pointer transition-all duration-300 ${
                activeIndex === idx ? 'bg-rose-gold w-6' : 'bg-ivory-border'
              }`}
              aria-label={`Go to slide ${idx+1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
