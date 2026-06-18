/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Sparkles, ShieldCheck, Heart, FileText, Landmark } from 'lucide-react';
import { Language } from '../types';
import { generalTranslations } from '../data/translations';

interface AboutProps {
  language: Language;
  onCtaClick: (view: string) => void;
}

export default function About({ language, onCtaClick }: AboutProps) {
  const t = generalTranslations[language];
  const isRtl = language === 'ar';

  const valuesList = [
    {
      title: t.aboutVal1Title,
      desc: t.aboutVal1Desc,
      icon: ShieldCheck,
    },
    {
      title: t.aboutVal2Title,
      desc: t.aboutVal2Desc,
      icon: Landmark,
    },
    {
      title: t.aboutVal3Title,
      desc: t.aboutVal3Desc,
      icon: Heart,
    },
  ];

  const galleryImages = [
    {
      url: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800',
      captionKey: isRtl ? 'الأشرفية - غرفة المعالجة الرقمية' : 'Digital Treatment Suite'
    },
    {
      url: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800',
      captionKey: isRtl ? 'أدوات مجهرية بالكامل وملاحة سويسرية' : 'Guided Navigational Precision'
    },
    {
      url: 'https://images.unsplash.com/photo-1513224502586-d1e602410265?auto=format&fit=crop&q=80&w=800',
      captionKey: isRtl ? 'صالة الاستقبال والضيافة الدافئة' : 'Lobby & Reception Lounge'
    },
    {
      url: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&q=80&w=800',
      captionKey: isRtl ? 'معايير تعقيم وتثبيت طبي عالية' : 'Sterilization Control Center'
    }
  ];

  return (
    <section id="about-us" className="py-20 bg-ivory">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Story Section - Asymmetrical layout with image frame */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-24">
          
          {/* Left Text Detail (7 Columns) */}
          <div className={`lg:col-span-7 ${isRtl ? 'lg:order-last lg:text-right' : 'lg:text-left'}`}>
            <span className="font-sans font-semibold text-[11px] uppercase tracking-[0.2em] text-rose-gold block mb-3">
              {t.aboutOverline}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-slate-deep font-light leading-snug mb-6">
              {t.aboutTitle}
            </h2>
            <div className="space-y-6 text-slate-light leading-relaxed text-[15px] sm:text-[16px]">
              <p>{t.aboutPara1}</p>
              <p>{t.aboutPara2}</p>
            </div>
          </div>

          {/* Right Image Frame (5 Columns) */}
          <div className="lg:col-span-5 relative">
            <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden shadow-card hover:shadow-hover transition-shadow duration-500">
              <img
                src="https://images.unsplash.com/photo-1513224502586-d1e602410265?auto=format&fit=crop&q=80&w=1000"
                alt="Clinic Reception and Guest Lounge"
                className="w-full h-full object-cover grayscale contrast-[1.03] saturate-[0.88]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-deep/44 to-transparent pointer-events-none" />
            </div>
          </div>

        </div>

        {/* 3 Values Matrix Section */}
        <div className="bg-white rounded-lg border border-ivory-border/40 p-8 sm:p-12 shadow-subtle mb-24">
          <div className={`max-w-3xl mb-12 ${isRtl ? 'text-right' : 'text-left'}`}>
            <h3 className="font-serif text-2xl sm:text-3xl text-slate-deep font-light mb-4">
              {t.aboutValuesHeading}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {valuesList.map((val, idx) => (
              <div 
                key={idx} 
                className={`flex flex-col gap-4 ${isRtl ? 'text-right items-start' : 'text-left items-start'}`}
              >
                <div className="w-12 h-12 bg-rose-gold-bg rounded-md flex items-center justify-center">
                  <val.icon className="w-6 h-6 text-rose-gold" />
                </div>
                <h4 className="font-serif text-xl text-slate-deep font-semibold">
                  {val.title}
                </h4>
                <p className="font-sans text-[14px] leading-relaxed text-slate-light">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Visual Clinic Tour Grid */}
        <div className="mb-20">
          <div className={`max-w-3xl mb-10 ${isRtl ? 'text-right' : 'text-left'}`}>
            <h3 className="font-serif text-2xl sm:text-3xl text-slate-deep font-light mb-3">
              {isRtl ? 'ألبوم مرافق عيادتنا' : 'A Visual Tour of our Space'}
            </h3>
            <p className="font-sans text-slate-light text-sm">
              {isRtl ? 'بيئة علاجية مصممة لأجلك، تبعث على الاسترخاء والأمان.' : 'A space designed to feel less like a clinic, and more like a quiet luxury sanctuary.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {galleryImages.map((img, i) => (
              <div key={i} className="group relative rounded-md overflow-hidden shadow-subtle aspect-[4/3] bg-slate-deep">
                <img
                  src={img.url}
                  alt={img.captionKey}
                  className="w-full h-full object-cover transition-transform duration-[600ms] group-hover:scale-105 opacity-90 group-hover:opacity-100 grayscale contrast-[1.02] saturate-[0.9]"
                  referrerPolicy="no-referrer"
                />
                {/* Microcaption overlay */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-deep/80 via-slate-deep/30 to-transparent p-4 flex items-end">
                  <span className="font-sans text-xs font-medium text-white/95">
                    {img.captionKey}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dynamic CTA box at bottom of section */}
        <div className="bg-slate-deep text-white rounded-lg p-8 sm:p-12 relative overflow-hidden shadow-modal">
          <div className={`relative z-10 max-w-2xl ${isRtl ? 'text-right lg:mr-auto lg:ml-0' : 'text-left'}`}>
            <h3 className="font-serif text-3xl font-light mb-4">
              {isRtl ? 'هل تود الحضور والاستئناس؟' : 'Come and experience it yourself.'}
            </h3>
            <p className="font-sans text-white/70 text-[14px] sm:text-[15px] mb-8">
              {isRtl 
                ? 'استشارتك الأولى مجانية ومضمونة التوجيه والوضوح دون أي إلزام قانوني أو تكاليف ضمنية.' 
                : 'A free detailed clinical checkup costs you nothing. Regain certainty about your smile, bone density, and dental hygiene.'}
            </p>
            <button
              onClick={() => onCtaClick('book')}
              className="bg-rose-gold hover:bg-rose-gold-lt text-white font-sans font-semibold text-[14px] px-8 py-3.5 rounded-sm shadow-card transition-all duration-300 cursor-pointer"
            >
              {t.bookNow}
            </button>
          </div>
          
          {/* Subtle design geometry backdrop */}
          <div className="absolute right-0 bottom-0 opacity-[0.05] pointer-events-none">
            <svg className="w-[400px] h-[400px]" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" stroke="white" strokeWidth="1" fill="none" />
            </svg>
          </div>
        </div>

      </div>
    </section>
  );
}
