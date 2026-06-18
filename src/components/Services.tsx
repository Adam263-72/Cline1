/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Heart, LayoutGrid, Clock, Check, HelpCircle, X, DollarSign } from 'lucide-react';
import { Language, Service } from '../types';
import { servicesData, generalTranslations } from '../data/translations';

interface ServicesProps {
  language: Language;
  onBookNow: (serviceId: string) => void;
  isTeaser?: boolean;
}

export default function Services({ language, onBookNow, isTeaser = false }: ServicesProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const t = generalTranslations[language];
  const isRtl = language === 'ar';

  const fullList = servicesData[language];
  const filteredList = isTeaser 
    ? fullList.slice(0, 3) 
    : activeCategory === 'all'
      ? fullList
      : fullList.filter(item => item.category === activeCategory);

  const categories = [
    { id: 'all', label: t.allCategories, icon: LayoutGrid },
    { id: 'cosmetic', label: t.cosmetic, icon: Sparkles },
    { id: 'restorative', label: t.restorative, icon: ShieldCheck },
    { id: 'preventive', label: t.preventive, icon: Heart },
  ];

  const getServiceIcon = (id: string) => {
    switch(id) {
      case 'veneers': return <Sparkles className="w-6 h-6 text-rose-gold" />;
      case 'implants': return <ShieldCheck className="w-6 h-6 text-rose-gold" />;
      case 'orthodontics': return <Heart className="w-6 h-6 text-rose-gold" />;
      case 'whitening': return <Sparkles className="w-6 h-6 text-rose-gold" />;
      case 'preventive': return <Heart className="w-6 h-6 text-rose-gold" />;
      case 'emergency': return <ShieldCheck className="w-6 h-6 text-rose-gold" />;
      default: return <Sparkles className="w-6 h-6 text-rose-gold" />;
    }
  };

  return (
    <section id="services-grid" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Content */}
        <div className={`max-w-3xl mb-12 ${isRtl ? 'text-right' : 'text-left'}`}>
          <span className="font-sans font-semibold text-[11px] uppercase tracking-[0.2em] text-rose-gold block mb-3">
            {t.servicesOverline}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-slate-deep font-light mb-4">
            {t.servicesTitle}
          </h2>
          <p className="font-sans text-slate-light text-[15px] sm:text-[16px]">
            {t.servicesSubtext}
          </p>
        </div>

        {/* Categories Tab Navigation */}
        {!isTeaser && (
          <div className={`flex flex-wrap gap-2.5 mb-12 border-b border-ivory-border/30 pb-6 ${isRtl ? 'flex-row-reverse justify-start' : 'justify-start'}`}>
            {categories.map((cat) => {
              const CatIcon = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center gap-2 px-5 py-3 rounded-md text-[12px] font-semibold tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                    activeCategory === cat.id
                      ? 'bg-slate-deep text-white shadow-subtle'
                      : 'bg-ivory hover:bg-ivory-warm text-slate-mid'
                  }`}
                >
                  <CatIcon className="w-4 h-4" />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Core Services Card Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredList.map((service) => (
            <div
              key={service.id}
              className={`bg-ivory-warm/40 border border-ivory-border/40 rounded-lg p-8 shadow-subtle hover:shadow-hover hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between ${
                isRtl ? 'text-right' : 'text-left'
              }`}
            >
              <div>
                {/* Float Category Icon */}
                <div className={`w-12 h-12 bg-white rounded-md flex items-center justify-center mb-6 shadow-subtle ${isRtl ? 'mr-0 ml-auto' : ''}`}>
                  {getServiceIcon(service.id)}
                </div>

                <h3 className="font-serif text-2xl text-slate-deep font-light mb-4">
                  {service.name}
                </h3>

                <p className="font-sans text-[14px] text-slate-light leading-relaxed mb-6 h-[4.8rem] overflow-hidden line-clamp-3">
                  {service.shortDescription}
                </p>

                {/* Key Checklist Benefits mini summary */}
                <ul className="space-y-2 mb-6 border-t border-ivory-border/40 pt-4 max-h-[140px] overflow-hidden">
                  {service.benefits.slice(0, 3).map((benefit, i) => (
                    <li key={i} className={`flex gap-2.5 items-start text-xs text-slate-light ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                      <Check className="w-4 h-4 text-rose-gold shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card CTA & Price Row */}
              <div className={`border-t border-ivory-border/45 pt-4 flex items-center justify-between mt-6 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                <div>
                  <span className="text-[10px] uppercase font-semibold text-slate-light tracking-wider block mb-0.5">
                    {isRtl ? 'يبدأ من' : 'Starting From'}
                  </span>
                  <span className="font-mono text-sm font-semibold text-slate-deep">
                    {service.startingPrice}
                  </span>
                </div>

                <div className={`flex items-center gap-4 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                  <button
                    onClick={() => setSelectedService(service)}
                    className="text-slate-deep hover:text-rose-gold text-xs font-semibold tracking-wider uppercase cursor-pointer"
                  >
                    {t.learnMore}
                  </button>
                  <button
                    onClick={() => onBookNow(service.id)}
                    className="bg-slate-deep hover:bg-slate-mid text-white text-xs font-semibold px-4 py-2 rounded-sm cursor-pointer shadow-subtle"
                  >
                    {isRtl ? 'حجز' : 'Book'}
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Dynamic Service Breakdown Detail Overlay Modal Dialog */}
        {selectedService && (
          <div className="fixed inset-0 z-50 bg-slate-deep/70 backdrop-blur-sm flex items-center justify-center p-4">
            <div 
              className={`bg-white rounded-lg shadow-modal max-w-4xl w-full max-h-[90vh] overflow-y-auto relative animate-slide-in p-6 sm:p-10 ${
                isRtl ? 'text-right' : 'text-left'
              }`}
              dir={isRtl ? 'rtl' : 'ltr'}
            >
              {/* Close Button top corner */}
              <button
                onClick={() => setSelectedService(null)}
                className={`absolute top-6 hover:bg-ivory-warm p-2 rounded-full cursor-pointer transition-colors duration-200 z-10 ${
                  isRtl ? 'left-6' : 'right-6'
                }`}
                aria-label="Close Modal"
              >
                <X className="w-5 h-5 text-slate-deep" />
              </button>

              <div className="mb-8">
                <span className="bg-rose-gold-bg text-rose-gold text-[10px] font-semibold uppercase tracking-wider px-3.5 py-1.5 rounded-full inline-block mb-3">
                  {selectedService.category === 'cosmetic' ? t.cosmetic : t.restorative}
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl text-slate-deep font-light">
                  {selectedService.name}
                </h3>
              </div>

              {/* Layout Content Detail Section */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-10">
                {/* Left Description columns (7 cols) */}
                <div className="lg:col-span-7">
                  <h4 className="font-serif text-lg font-semibold text-slate-deep mb-3">
                    {isRtl ? 'حول العلاج والبروتوكول' : 'Clinical Overview'}
                  </h4>
                  <p className="font-sans text-[15px] leading-relaxed text-slate-light mb-6">
                    {selectedService.fullDescription}
                  </p>

                  <h4 className="font-serif text-lg font-semibold text-slate-deep mb-4">
                    {t.benefitsLabel}
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedService.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex gap-3 items-start text-[14px] text-slate-light">
                        <Check className="w-5 h-5 text-success shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right Timing, Steps and specifics details (5 cols) */}
                <div className="lg:col-span-5 bg-ivory p-6 rounded-md border border-ivory-border/40">
                  <div className="mb-6">
                    <span className="text-[10px] uppercase font-semibold text-slate-light tracking-wider block mb-1">
                      {t.pricingNote}
                    </span>
                    <span className="font-mono text-2xl font-bold text-rose-gold block mb-1">
                      {selectedService.startingPrice}
                    </span>
                    <p className="text-[11px] text-slate-light leading-normal italic">
                      {t.pricingDetail}
                    </p>
                  </div>

                  <div className="border-t border-ivory-border/50 pt-4 mb-4">
                    <span className="text-[10px] uppercase font-semibold text-slate-light tracking-wider block mb-1">
                      {t.avgDuration}
                    </span>
                    <span className="text-sm text-slate-deep font-semibold flex items-center gap-2">
                      <Clock className="w-4 h-4 text-rose-gold" />
                      <span>{selectedService.duration}</span>
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      onBookNow(selectedService.id);
                      setSelectedService(null);
                    }}
                    className="w-full bg-rose-gold hover:bg-rose-gold-lt text-white font-semibold py-3.5 rounded-sm shadow-subtle transition-colors duration-200 cursor-pointer"
                  >
                    {t.bookNow}
                  </button>
                </div>
              </div>

              {/* Treatment Journey Workflow Steps visual Timeline */}
              <div className="border-t border-ivory-border/40 pt-8 mb-10">
                <h4 className="font-serif text-xl text-slate-deep font-light mb-6">
                  {t.treatmentProcess}
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
                  {selectedService.processSteps.map((step, idx) => (
                    <div key={idx} className="relative z-10 bg-white p-5 rounded-md border border-ivory-border/30 shadow-subtle">
                      <div className="flex items-center justify-between mb-3 border-b border-ivory-border/20 pb-2">
                        <span className="w-7 h-7 rounded-full bg-slate-deep text-white flex items-center justify-center font-mono text-xs font-semibold">
                          0{idx+1}
                        </span>
                        <span className="font-mono text-[10px] bg-ivory-warm px-2 py-1 rounded text-slate-mid">
                          {step.duration}
                        </span>
                      </div>
                      <h5 className="font-serif font-semibold text-slate-deep text-xs mb-2">
                        {step.title}
                      </h5>
                      <p className="font-sans text-[11px] text-slate-light leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interactive Specific FAQs List Accordion */}
              {selectedService.faqs && selectedService.faqs.length > 0 && (
                <div className="border-t border-ivory-border/40 pt-8">
                  <h4 className="font-serif text-xl text-slate-deep font-light mb-6">
                    {isRtl ? 'الأسئلة المتكررة للخدمة' : 'Treatment FAQ'}
                  </h4>
                  <div className="space-y-4">
                    {selectedService.faqs.map((f, i) => (
                      <div key={i} className="bg-ivory p-5 rounded-md">
                        <span className="font-sans font-semibold text-xs text-slate-deep block mb-1">
                          {f.q}
                        </span>
                        <p className="font-sans text-xs text-slate-light leading-relaxed">
                          {f.a}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
