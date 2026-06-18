/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, ArrowRight, Layers, Clock, HelpCircle, Activity } from 'lucide-react';
import { Language, BeforeAfterItem } from '../types';
import { beforeAfterData, generalTranslations } from '../data/translations';

interface BeforeAfterProps {
  language: Language;
  onBookTreatment: (serviceId: string) => void;
  isTeaser?: boolean;
}

export default function BeforeAfter({ language, onBookTreatment, isTeaser = false }: BeforeAfterProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const t = generalTranslations[language];
  const isRtl = language === 'ar';

  const fullList = beforeAfterData[language];
  const filteredList = isTeaser 
    ? fullList.slice(0, 2) 
    : activeCategory === 'all'
      ? fullList
      : fullList.filter(item => item.category === activeCategory);

  const categories = [
    { id: 'all', label: t.allCategories },
    { id: 'veneers', label: t.cosmetic },
    { id: 'implants', label: t.restorative },
  ];

  return (
    <section 
      id="before-after-gallery"
      className={`py-20 ${isTeaser ? 'bg-white' : 'bg-ivory'}`}
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Block with high-end editorial subtitle */}
        <div className={`max-w-3xl mb-12 ${isRtl ? 'text-right' : 'text-left'}`}>
          <span className="font-sans font-semibold text-[11px] uppercase tracking-[0.2em] text-rose-gold block mb-3">
            {t.baOverline}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-slate-deep font-light mb-4">
            {t.baTitle}
          </h2>
          <p className="font-sans text-slate-light text-[15px] sm:text-[16px]">
            {t.baSlogan}
          </p>
        </div>

        {/* Filter Navigation - Tabs appear as minimal custom pill buttons */}
        {!isTeaser && (
          <div className={`flex flex-wrap gap-3 mb-12 border-b border-ivory-border/40 pb-6 ${isRtl ? 'justify-start flex-row-reverse' : 'justify-start'}`}>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-rose-gold text-white shadow-subtle'
                    : 'bg-white border border-ivory-border text-slate-mid hover:bg-ivory-warm'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        )}

        {/* Interactive Sliders Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {filteredList.map((item) => (
            <div 
              key={item.id} 
              className="bg-white rounded-lg overflow-hidden border border-ivory-border/45 shadow-card hover:shadow-hover transition-shadow duration-300 flex flex-col"
            >
              {/* Custom Drag Slider element (No library) */}
              <SliderContainer item={item} language={language} />

              {/* Patient Diagnosis and treatment summary */}
              <div className={`p-6 sm:p-8 flex-grow flex flex-col justify-between ${isRtl ? 'text-right' : 'text-left'}`}>
                <div>
                  <div className={`flex items-center justify-between mb-4 border-b border-ivory-border/40 pb-4 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                    <h3 className="font-serif text-xl sm:text-2xl text-slate-deep font-semibold">
                      {item.title}
                    </h3>
                    <span className="bg-rose-gold-bg text-rose-gold text-[10px] uppercase font-semibold tracking-wider px-3 py-1 rounded-full">
                      {item.category === 'veneers' ? t.cosmetic : t.restorative}
                    </span>
                  </div>

                  <div className="space-y-4 mb-6">
                    <div className="row">
                      <span className="text-[11px] font-semibold text-slate-mid uppercase tracking-wide block mb-1">
                        {t.patientNotes}
                      </span>
                      <p className="text-sm text-slate-light leading-relaxed">
                        {item.patientBackground}
                      </p>
                    </div>

                    <div className="row">
                      <span className="text-[11px] font-semibold text-slate-mid uppercase tracking-wide block mb-1">
                        {t.clinicalApproach}
                      </span>
                      <p className="text-sm text-slate-light leading-relaxed">
                        {item.treatmentPlan}
                      </p>
                    </div>

                    <div className={`grid grid-cols-2 gap-4 border-t border-ivory-border/20 pt-4 ${isRtl ? 'text-right' : 'text-left'}`}>
                      <div>
                        <div className={`flex items-center gap-1.5 text-slate-light mb-1 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                          <Layers className="w-3.5 h-3.5 text-rose-gold" />
                          <span className="text-[10px] font-semibold uppercase tracking-wide">
                            {isRtl ? 'الخامة المستخدمة' : 'Materials'}
                          </span>
                        </div>
                        <span className="text-xs text-slate-deep font-medium block">
                          {item.materials}
                        </span>
                      </div>
                      <div>
                        <div className={`flex items-center gap-1.5 text-slate-light mb-1 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                          <Clock className="w-3.5 h-3.5 text-rose-gold" />
                          <span className="text-[10px] font-semibold uppercase tracking-wide">
                            {t.durationLabel}
                          </span>
                        </div>
                        <span className="text-xs text-slate-deep font-medium block">
                          {item.duration}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className={`border-t border-ivory-border/45 pt-6 flex items-center justify-between mt-auto ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                  <span className="text-xs text-slate-light">
                    {isRtl ? 'الطبيب المعالج: ' : 'Physician: '}
                    <strong className="text-slate-deep font-medium">{item.doctorName}</strong>
                  </span>

                  <button
                    onClick={() => onBookTreatment(item.category === 'veneers' ? 'veneers' : 'implants')}
                    className="text-rose-gold hover:text-rose-gold-lt text-xs font-semibold tracking-wider uppercase flex items-center gap-1.5 hover:underline cursor-pointer"
                  >
                    <span>{t.bookNow}</span>
                    <ArrowRight className={`w-3.5 h-3.5 ${isRtl ? 'rotate-180' : ''}`} />
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

/* 
 * Slider Container - Handles high-fidelity custom drag-reveal mechanics 
 * compatible with fast desktop pointer movements and fluid mobile dragging.
 */
function SliderContainer({ item, language }: { item: BeforeAfterItem; language: Language }) {
  const [sliderPosition, setSliderPosition] = useState<number>(50); // percentage (0-100)
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef<boolean>(false);
  const isRtl = language === 'ar';

  const updatePosition = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging.current) return;
    // Prevent page scrolling on mobile devices during active sliding
    if (e.cancelable) {
      e.preventDefault();
    }
    if (e.touches[0]) {
      updatePosition(e.touches[0].clientX);
    }
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    isDragging.current = true;
    updatePosition(e.clientX);
    containerRef.current?.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging.current) return;
    updatePosition(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    isDragging.current = false;
    containerRef.current?.releasePointerCapture(e.pointerId);
  };

  // Safe side effects mapping touch listener safely avoiding React synthetic constraints
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onTouchMove = (e: TouchEvent) => {
      if (isDragging.current) {
        if (e.cancelable) e.preventDefault();
        if (e.touches[0]) updatePosition(e.touches[0].clientX);
      }
    };

    el.addEventListener('touchmove', onTouchMove, { passive: false });
    return () => {
      el.removeEventListener('touchmove', onTouchMove);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      className="relative aspect-[4/3] w-full select-none overflow-hidden cursor-ew-resize bg-slate-deep border-b border-ivory-border"
    >
      {/* Before Image (Bottom Layer) */}
      <img
        src={item.beforeImg}
        alt="Clinical State Before Treatment"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        referrerPolicy="no-referrer"
      />
      <div 
        className={`absolute top-4 bg-slate-deep/50 backdrop-blur-sm text-white text-[10px] font-semibold uppercase tracking-wider px-3 py-1.5 rounded-sm pointer-events-none z-20 ${
          isRtl ? 'right-4' : 'left-4'
        }`}
      >
        {isRtl ? 'قبل العلاج' : 'Before'}
      </div>

      {/* After Image (Top Sliding Layer with clip-path) */}
      <div
        className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden"
        style={{
          clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`
        }}
      >
        <img
          src={item.afterImg}
          alt="Refined Smile After Luxury Treatment"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          style={{ width: containerRef.current?.getBoundingClientRect().width }}
          referrerPolicy="no-referrer"
        />
      </div>
      <div 
        className={`absolute top-4 bg-rose-gold backdrop-blur-sm text-white text-[10px] font-semibold uppercase tracking-wider px-3 py-1.5 rounded-sm pointer-events-none z-20 transition-opacity duration-300 ${
          isRtl ? 'left-4' : 'right-4'
        }`}
        style={{ opacity: sliderPosition < 85 ? 1 : 0 }}
      >
        {isRtl ? 'بعد العلاج' : 'After'}
      </div>

      {/* Center Drag Divider bar */}
      <div
        className="absolute top-0 bottom-0 w-[2px] bg-white pointer-events-none z-30 shadow-[0_0_10px_rgba(0,0,0,0.5)]"
        style={{ left: `${sliderPosition}%` }}
      />

      {/* Slider Interactive Circular Handle */}
      <div
        className="absolute w-12 h-12 bg-white rounded-full z-30 shadow-hover flex items-center justify-center border border-ivory-border/40 pointer-events-none select-none transition-transform duration-200"
        style={{
          left: `calc(${sliderPosition}% - 24px)`,
          top: 'calc(50% - 24px)',
          transform: isDragging.current ? 'scale(1.15)' : 'scale(1)'
        }}
      >
        <svg
          className="w-5 h-5 text-slate-deep animate-pulse"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l-4 4 4 4m8-8l4 4-4 4" />
        </svg>
      </div>
    </div>
  );
}
