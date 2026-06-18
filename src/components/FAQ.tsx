/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { HelpCircle, ChevronDown } from 'lucide-react';
import { Language } from '../types';
import { generalTranslations } from '../data/translations';

interface FAQProps {
  language: Language;
}

export default function FAQ({ language }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const t = generalTranslations[language];
  const isRtl = language === 'ar';

  const faqs = t.faqsList;

  const toggleIndex = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faqs" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Title headers centalized block */}
        <div className={`max-w-2xl mb-12 mx-auto ${isRtl ? 'text-right' : 'text-left'}`}>
          <span className={`font-sans font-semibold text-[11px] uppercase tracking-[0.2em] text-rose-gold block mb-3 ${isRtl ? 'text-right' : ''}`}>
            {t.faqTitle}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-slate-deep font-light mb-4">
            {t.faqHeading}
          </h2>
        </div>

        {/* Dynamic Accordion items */}
        <div className="space-y-4 max-w-3xl mx-auto">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={idx} 
                className="border border-ivory-border/40 rounded-lg overflow-hidden bg-ivory/30 shadow-subtle hover:border-ivory-border/80 transition-all duration-200"
              >
                {/* Accordion header toggle bar click zone */}
                <button
                  onClick={() => toggleIndex(idx)}
                  className={`w-full p-5 sm:p-6 text-left flex justify-between items-center gap-4 focus:outline-none cursor-pointer hover:bg-ivory-warm/20 ${
                    isRtl ? 'flex-row-reverse text-right' : 'flex-row'
                  }`}
                  aria-expanded={isOpen}
                >
                  <span className="font-sans font-medium text-slate-deep text-[15px] sm:text-[16px]">
                    {faq.q}
                  </span>
                  
                  {/* Chevron rotates smoothly on click open */}
                  <ChevronDown 
                    className={`w-5 h-5 text-rose-gold shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : 'rotate-0'
                    }`} 
                  />
                </button>

                {/* Animated expander wrapper */}
                <div 
                  className={`transition-all duration-300 overflow-hidden ${
                    isOpen ? 'max-h-[500px] border-t border-ivory-border/30 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="p-5 sm:p-6 bg-white text-slate-light text-[14px] leading-relaxed">
                    {faq.a}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
