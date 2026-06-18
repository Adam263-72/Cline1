/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Phone, Mail, MapPin, Globe, Shield, Sparkles } from 'lucide-react';
import { Language } from '../types';
import { generalTranslations } from '../data/translations';

interface FooterProps {
  language: Language;
  setActiveView: (view: string) => void;
}

export default function Footer({ language, setActiveView }: FooterProps) {
  const t = generalTranslations[language];
  const isRtl = language === 'ar';

  const handleFooterLinkClick = (viewId: string) => {
    setActiveView(viewId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer 
      id="global-footer"
      className="bg-slate-deep text-white/80 pt-16 pb-12 border-t border-white/5 font-sans"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Brand Wordmark & Mission statement */}
          <div className="space-y-4">
            <h3 className="font-serif text-2xl text-white font-semibold tracking-tight">
              {isRtl ? 'عيادة سعد لطب الأسنان' : 'Saad Dental Clinic'}
              <span className="text-rose-gold font-light">.</span>
            </h3>
            <p className="font-sans text-xs text-white/60 leading-relaxed max-w-[24ch]">
              {isRtl 
                ? 'طب أسنان تجميلي وترميمي متكامل يجمع الدقة السويسرية المجهرية مع كرم راحة الفنادق الفاخرة بالمنطقة.' 
                : 'Premium cosmetic and restorative dentistry combining Swiss clinical rigor with emotional guest care.'}
            </p>
            <div className="pt-2 flex items-center gap-3">
              <span className="bg-white/5 hover:bg-white/10 p-2.5 rounded-full cursor-pointer transition-colors">
                <Globe className="w-4 h-4 text-rose-gold" />
              </span>
              <span className="bg-white/5 hover:bg-white/10 p-2.5 rounded-full cursor-pointer transition-colors">
                <Shield className="w-4 h-4 text-rose-gold" />
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links Navigation triggers */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-semibold text-white tracking-wider uppercase">
              {isRtl ? 'أقسام العيادة' : 'General Pages'}
            </h4>
            <ul className="space-y-2.5 text-xs text-white/60 font-medium">
              <li>
                <button 
                  onClick={() => handleFooterLinkClick('home')}
                  className="hover:text-rose-gold cursor-pointer transition-colors"
                >
                  {t.navHome}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleFooterLinkClick('services')}
                  className="hover:text-rose-gold cursor-pointer transition-colors"
                >
                  {t.navServices}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleFooterLinkClick('about')}
                  className="hover:text-rose-gold cursor-pointer transition-colors"
                >
                  {t.aboutOverline}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleFooterLinkClick('doctors')}
                  className="hover:text-rose-gold cursor-pointer transition-colors"
                >
                  {t.navDoctors}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleFooterLinkClick('results')}
                  className="hover:text-rose-gold cursor-pointer transition-colors"
                >
                  {t.navResults}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Custom Translated Services quick jumps */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-semibold text-white tracking-wider uppercase">
              {isRtl ? 'الخدمات المميزة' : 'Key Treatments'}
            </h4>
            <ul className="space-y-2.5 text-xs text-white/60 font-medium">
              <li>
                <button 
                  onClick={() => handleFooterLinkClick('services')}
                  className="hover:text-rose-gold cursor-pointer transition-colors"
                >
                  {isRtl ? 'قشور الفينير (Hollywood Smile)' : 'Porcelain Veneers'}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleFooterLinkClick('services')}
                  className="hover:text-rose-gold cursor-pointer transition-colors"
                >
                  {isRtl ? 'زراعة الأسنان الملاحة الرقمية' : 'Advanced Dental Implants'}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleFooterLinkClick('services')}
                  className="hover:text-rose-gold cursor-pointer transition-colors"
                >
                  {isRtl ? 'التقويم الشفاف إنفزلاين Invisalign' : 'Invisalign Aligners'}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleFooterLinkClick('services')}
                  className="hover:text-rose-gold cursor-pointer transition-colors"
                >
                  {isRtl ? 'جلسات تبييض الأسنان بالليزر' : 'Laser Whitening'}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Quick Contact Info channels */}
          <div className="space-y-4 pb-4">
            <h4 className="font-serif text-sm font-semibold text-white tracking-wider uppercase">
              {isRtl ? 'العنوان والاتصال' : 'Contacts Desk'}
            </h4>
            <ul className="space-y-3 text-xs text-white/60 leading-relaxed font-medium">
              <li className={`flex gap-2.5 items-start ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                <MapPin className="w-4 h-4 text-rose-gold shrink-0 mt-0.5" />
                <span>{t.addressText}</span>
              </li>
              <li className={`flex gap-2.5 items-center ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                <Phone className="w-4 h-4 text-rose-gold shrink-0" />
                <span>+961 1 320 450</span>
              </li>
              <li className={`flex gap-2.5 items-center ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                <Mail className="w-4 h-4 text-rose-gold shrink-0" />
                <span>hello@saaddentalclinic.me</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom border copyright area line item */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] text-white/40 font-semibold uppercase tracking-wider">
          <div>
            <span>&copy; {new Date().getFullYear()} Saad Dental Clinic. All Rights Reserved.</span>
          </div>
          <div className={`flex gap-6 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
            <span className="hover:text-rose-gold cursor-pointer transition-colors">
              {isRtl ? 'سياسة الخصوصية' : 'Privacy Rules'}
            </span>
            <span className="hover:text-rose-gold cursor-pointer transition-colors">
              {isRtl ? 'شروط الخدمة' : 'Terms of Service'}
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
