/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Menu, X, Globe, Phone, MapPin } from 'lucide-react';
import { Language } from '../types';
import { generalTranslations } from '../data/translations';

interface NavigationProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  activeView: string;
  setActiveView: (view: string) => void;
}

export default function Navigation({
  language,
  setLanguage,
  activeView,
  setActiveView,
}: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = generalTranslations[language];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: t.navHome },
    { id: 'services', label: t.navServices },
    { id: 'about', label: t.navAbout },
    { id: 'doctors', label: t.navDoctors },
    { id: 'results', label: t.navResults },
    { id: 'testimonials', label: t.navTestimonials },
    { id: 'contact', label: t.navContact },
  ];

  const handleNavClick = (viewId: string) => {
    setActiveView(viewId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLangToggle = () => {
    const nextLang = language === 'en' ? 'ar' : 'en';
    setLanguage(nextLang);
    setMobileMenuOpen(false);
  };

  const isRtl = language === 'ar';

  return (
    <>
      {/* Top Utility Bar - Clinically authentic access details */}
      <div 
        id="top-utility-bar"
        className="bg-slate-deep text-white/80 py-2 border-b border-white/5 text-[11px] font-medium tracking-wider md:block hidden z-50 relative"
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className={`flex items-center gap-6 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
            <span className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-rose-gold" />
              <span>+961 1 320 450</span>
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-rose-gold" />
              <span>{t.addressText.split(',')[2] || 'Beirut'}</span>
            </span>
          </div>
          <div>
            <span>Mon–Sat 9:00 AM – 7:00 PM</span>
          </div>
        </div>
      </div>

      {/* Main Navigation bar with custom glass treatments */}
      <header
        id="main-navigation"
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-ivory/90 backdrop-blur-md shadow-subtle border-b border-ivory-border/30 py-3 md:top-8'
            : 'bg-transparent py-5 md:top-8'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          {/* Logo Brand Title */}
          <button
            id="nav-logo"
            onClick={() => handleNavClick('home')}
            className={`font-serif text-2xl font-semibold text-slate-deep tracking-tight text-left focus:outline-none focus:ring-0 cursor-pointer ${isRtl ? 'order-last' : ''}`}
          >
            {isRtl ? 'عيادة م. سعد' : 'Saad Dental'}
            <span className="text-rose-gold font-light">.</span>
          </button>

          {/* Desktop Links */}
          <nav className={`hidden md:flex items-center gap-8 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
            <ul id="desktop-links" className={`flex gap-6 items-center ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className={`font-sans font-medium text-[14px] transition-colors duration-200 cursor-pointer relative pb-1 ${
                      activeView === item.id
                        ? 'text-slate-deep font-semibold'
                        : 'text-slate-light hover:text-slate-deep'
                    }`}
                  >
                    {item.label}
                    {activeView === item.id && (
                      <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-rose-gold animate-slide-in" />
                    )}
                  </button>
                </li>
              ))}
            </ul>

            {/* Separate vertical divider line */}
            <span className="h-4 w-[1px] bg-ivory-border/60" />

            {/* Language Selection Trigger */}
            <button
              id="lang-toggle-desktop"
              onClick={handleLangToggle}
              className="flex items-center gap-1.5 text-[13px] font-semibold text-slate-light hover:text-slate-deep tracking-wider cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-rose-gold" />
              <span>{language === 'en' ? 'العربية' : 'EN'}</span>
            </button>

            {/* Rose-Gold Solid CTA Button */}
            <button
              id="nav-book-cta"
              onClick={() => handleNavClick('book')}
              className="bg-rose-gold hover:bg-rose-gold-lt text-white font-sans font-semibold text-[13px] px-5 py-2.5 rounded-sm tracking-wider shadow-subtle transition-all duration-300 active:scale-[0.98] cursor-pointer"
            >
              {t.navBook}
            </button>
          </nav>

          {/* Mobile Right side hamburger */}
          <div className="flex md:hidden items-center gap-4">
            <button
              id="lang-toggle-mobile"
              onClick={handleLangToggle}
              className="text-slate-deep font-medium text-sm p-1 cursor-pointer"
            >
              {language === 'en' ? 'عربي' : 'EN'}
            </button>

            <button
              id="hamburger-trigger"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-slate-deep p-1 focus:outline-none cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Side Drawer */}
        <div
          id="mobile-drawer"
          className={`fixed inset-0 top-[60px] bg-white z-30 flex flex-col justify-between p-6 transition-transform duration-300 md:hidden ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          dir={isRtl ? 'rtl' : 'ltr'}
        >
          <ul id="mobile-links" className="space-y-5 py-6">
            {navItems.map((item) => (
              <li key={item.id} className="border-b border-ivory-border/40 pb-3">
                <button
                  onClick={() => handleNavClick(item.id)}
                  className={`block w-full text-left font-serif text-xl cursor-pointer ${
                    activeView === item.id ? 'text-rose-gold font-medium' : 'text-slate-deep'
                  }`}
                  style={{ textAlign: isRtl ? 'right' : 'left' }}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="space-y-4 pb-12">
            <button
              id="mobile-book-cta"
              onClick={() => handleNavClick('book')}
              className="block w-full text-center bg-rose-gold hover:bg-rose-gold-lt text-white font-semibold py-3.5 rounded-sm shadow-subtle cursor-pointer"
            >
              {t.navBook}
            </button>
            <div className="text-center text-xs text-slate-light font-medium">
              <span>+961 1 320 450 · Alfred Naccache St., Beirut</span>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
