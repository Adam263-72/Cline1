/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Mail, ArrowRight, GraduationCap, Globe, Award, Heart, CheckCircle2, X } from 'lucide-react';
import { Language, Doctor } from '../types';
import { doctorsData, generalTranslations } from '../data/translations';

interface DoctorsProps {
  language: Language;
  onBookDoctor: (doctorId: string) => void;
  isTeaser?: boolean;
}

export default function Doctors({ language, onBookDoctor, isTeaser = false }: DoctorsProps) {
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const t = generalTranslations[language];
  const isRtl = language === 'ar';

  const doctorsList = doctorsData[language];
  const listToRender = isTeaser ? doctorsList.slice(0, 1) : doctorsList;

  return (
    <section id="our-doctors" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Block Section */}
        <div className={`max-w-3xl mb-16 ${isRtl ? 'text-right' : 'text-left'}`}>
          <span className="font-sans font-semibold text-[11px] uppercase tracking-[0.2em] text-rose-gold block mb-3">
            {isRtl ? 'أطباؤنا الأخصائيون' : 'Clinical Specialties'}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-slate-deep font-light mb-4">
            {isRtl ? 'نخبة من كبار أخصائيي طب الأسنان في بيروت.' : 'Meet our board-certified specialists.'}
          </h2>
          <p className="font-sans text-slate-light text-[15px] sm:text-[16px]">
            {isRtl 
              ? 'كل طبيب في عيادتنا هو أخصائي متمرس نال تحصيله العلمي من أرقى معاهد سويسرا والشرق الأوسط، ملتزم بالدقة الطبية والراحة الإنسانية.' 
              : 'Every physician is a dedicated specialist holding advanced university masters and fellowships in biomimetic prosthesis or modern clear orthodontics.'}
          </p>
        </div>

        {/* Doctors Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-12 lg:gap-16">
          {listToRender.map((doc) => (
            <div 
              key={doc.id} 
              className="bg-ivory border border-ivory-border/40 rounded-lg overflow-hidden shadow-subtle hover:shadow-hover transition-all duration-300 flex flex-col md:flex-row"
            >
              
              {/* Doctor Portrait Photo (4:5 Aspect Ratio) */}
              <div className="md:w-5/12 aspect-[4/5] relative bg-slate-light overflow-hidden">
                <img
                  src={doc.imageUrl}
                  alt={doc.name}
                  className="w-full h-full object-cover grayscale contrast-[1.03] saturate-[0.88] hover:scale-102 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Bio Summary details panel (7/12 cols) */}
              <div className={`md:w-7/12 p-6 sm:p-8 flex flex-col justify-between ${isRtl ? 'text-right' : 'text-left'}`}>
                <div>
                  <span className="text-[10px] uppercase font-semibold text-rose-gold tracking-wider block mb-1">
                    {doc.specialty}
                  </span>
                  <h3 className="font-serif text-2xl text-slate-deep font-medium mb-2">
                    {doc.name}
                  </h3>
                  <p className="font-sans text-xs text-slate-light italic mb-4">
                    {doc.title}
                  </p>

                  <p className="font-sans text-xs text-slate-light leading-relaxed mb-6 line-clamp-4">
                    {doc.bio}
                  </p>

                  {/* Micro list of certifications / board checks */}
                  <div className="space-y-2 mb-6 border-t border-ivory-border/40 pt-4">
                    {doc.credentials.slice(0, 2).map((cred, i) => (
                      <div key={i} className={`flex gap-2 items-start text-[11px] text-slate-light ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                        <CheckCircle2 className="w-3.5 h-3.5 text-rose-gold shrink-0 mt-0.5" />
                        <span>{cred}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card CTA Actions */}
                <div className={`border-t border-ivory-border/45 pt-4 flex items-center justify-between ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                  <button
                    onClick={() => setSelectedDoctor(doc)}
                    className="text-slate-deep hover:text-rose-gold text-xs font-semibold uppercase tracking-wider cursor-pointer"
                  >
                    {isRtl ? 'الملف الأكاديمي التفصيلي' : 'View Full Profile'}
                  </button>

                  <button
                    onClick={() => onBookDoctor(doc.id)}
                    className="text-white bg-rose-gold hover:bg-rose-gold-lt text-xs font-semibold px-4 py-2 rounded-sm shadow-subtle flex items-center gap-1 cursor-pointer"
                  >
                    <span>{isRtl ? 'طلب موعد عاجل' : 'Book with Doctor'}</span>
                    <ArrowRight className={`w-3.5 h-3.5 ${isRtl ? 'rotate-180' : ''}`} />
                  </button>
                </div>

              </div>

            </div>
          ))}
        </div>

        {/* Individual Doctor Full Academic Detail Overlay Modal Dialog */}
        {selectedDoctor && (
          <div className="fixed inset-0 z-50 bg-slate-deep/75 backdrop-blur-sm flex items-center justify-center p-4">
            <div 
              className={`bg-white rounded-lg shadow-modal max-w-3xl w-full max-h-[90vh] overflow-y-auto relative animate-slide-in p-6 sm:p-10 ${
                isRtl ? 'text-right' : 'text-left'
              }`}
              dir={isRtl ? 'rtl' : 'ltr'}
            >
              {/* Close Button top corner */}
              <button
                onClick={() => setSelectedDoctor(null)}
                className={`absolute top-6 hover:bg-ivory-warm p-2 rounded-full cursor-pointer transition-colors duration-200 z-10 ${
                  isRtl ? 'left-6' : 'right-6'
                }`}
                aria-label="Close Profile"
              >
                <X className="w-5 h-5 text-slate-deep" />
              </button>

              {/* Bio Header */}
              <div className="mb-8 border-b border-ivory-border/30 pb-6">
                <span className="text-xs font-semibold text-rose-gold uppercase tracking-wider block mb-1">
                  {selectedDoctor.specialty}
                </span>
                <h3 className="font-serif text-3xl text-slate-deep font-light mb-1">
                  {selectedDoctor.name}
                </h3>
                <span className="text-sm text-slate-light inline-block">
                  {selectedDoctor.title}
                </span>
              </div>

              {/* Grid content: Timeline left, details right */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-8">
                {/* Information Bio + Quote (7 columns) */}
                <div className="md:col-span-7">
                  <p className="font-sans text-[14px] leading-relaxed text-slate-light mb-6">
                    {selectedDoctor.bio}
                  </p>

                  <blockquote className="border-l-2 border-rose-gold pl-4 py-1 my-6 font-serif text-[16px] italic text-slate-deep bg-ivory/40 p-4 rounded-r-md">
                    {selectedDoctor.personalNote}
                  </blockquote>

                  {/* Languages supported list */}
                  <div className={`mt-6 flex items-center gap-3 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                    <Globe className="w-4 h-4 text-rose-gold" />
                    <span className="text-xs font-semibold text-slate-light uppercase tracking-wide">
                      {isRtl ? 'اللغات المتاحة للاستشارة: ' : 'Consultation Languages: '}
                    </span>
                    <div className="flex gap-1.5 flex-wrap">
                      {selectedDoctor.languages.map((lang, idx) => (
                        <span key={idx} className="bg-ivory px-3 py-1 text-slate-deep text-xs font-medium rounded">
                          {lang}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Educational Timeline tree (5 columns) */}
                <div className="md:col-span-5 bg-ivory p-6 rounded-md">
                  <h4 className="font-serif text-sm font-semibold text-slate-deep mb-4 flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-rose-gold" />
                    <span>{isRtl ? 'المسيرة الأكاديمية والتدريب' : 'Education Timeline'}</span>
                  </h4>

                  <div className="relative border-l border-ivory-border/80 pl-4 space-y-6">
                    {selectedDoctor.education.map((edu, idx) => (
                      <div key={idx} className="relative">
                        {/* Timeline tree marker dots */}
                        <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 bg-rose-gold rounded-full border border-white" />
                        
                        <span className="font-mono text-[10px] text-rose-gold font-semibold block mb-0.5">
                          {edu.year}
                        </span>
                        <h5 className="font-serif font-semibold text-xs text-slate-deep leading-tight">
                          {edu.degree}
                        </h5>
                        <p className="text-[10px] text-slate-light leading-snug mt-1">
                          {edu.institution}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Direct Booking Link Specific to Doctor */}
              <div className="border-t border-ivory-border/40 pt-6 flex justify-end">
                <button
                  onClick={() => {
                    onBookDoctor(selectedDoctor.id);
                    setSelectedDoctor(null);
                  }}
                  className="bg-rose-gold hover:bg-rose-gold-lt text-white font-semibold px-6 py-3.5 rounded-sm shadow-subtle transition-colors duration-200 cursor-pointer text-xs uppercase"
                >
                  {isRtl ? `تنسيق موعد مع ${selectedDoctor.name.split('،')[0]}` : `Request consultation with Dr.`}
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
