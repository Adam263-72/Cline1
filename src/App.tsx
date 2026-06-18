/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Services from './components/Services';
import BeforeAfter from './components/BeforeAfter';
import About from './components/About';
import Doctors from './components/Doctors';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Booking from './components/Booking';
import Footer from './components/Footer';

// Icons for overall brand sections
import { ArrowUp, Star, Phone, ShieldCheck, MapPin } from 'lucide-react';
import { Language } from './types';
import { generalTranslations } from './data/translations';

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [activeView, setActiveView] = useState<string>('home');
  const [showScrollTop, setShowScrollTop] = useState(false);

  // States to pass when clicking deep booking triggers
  const [preselectedService, setPreselectedService] = useState('');
  const [preselectedDoctor, setPreselectedDoctor] = useState('');

  const t = generalTranslations[language];
  const isRtl = language === 'ar';

  // Toggle scroll-to-top circular trigger
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Deep binding booking navigation
  const handleBookRedirect = (serviceId: string = '', doctorId: string = '') => {
    setPreselectedService(serviceId);
    setPreselectedDoctor(doctorId);
    setActiveView('book');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetFilters = () => {
    setPreselectedService('');
    setPreselectedDoctor('');
  };

  useEffect(() => {
    if (activeView !== 'book') {
      handleResetFilters();
    }
  }, [activeView]);

  return (
    <div 
      id="app-root-container"
      className={`min-h-screen bg-ivory text-slate-deep antialiased selection:bg-rose-gold-bg selection:text-rose-gold ${
        isRtl ? 'lang-ar text-right' : 'text-left'
      }`}
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      
      {/* Premium Navigation Header */}
      <Navigation
        language={language}
        setLanguage={setLanguage}
        activeView={activeView}
        setActiveView={setActiveView}
      />

      {/* Main Content Render routing block */}
      <main id="main-content-block" className="pt-20 md:pt-28">
        
        {activeView === 'home' && (
          <div className="animate-slide-in">
            {/* Elegant Hero showcase */}
            <Hero language={language} onCtaClick={handleBookRedirect} />

            {/* Social Trust Bar / Accreditations tape link */}
            <div className="bg-slate-deep py-6 border-y border-white/5 text-white/70">
              <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-between items-center gap-6">
                <div className={`flex items-center gap-2 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                  <Star className="w-5 h-5 text-rose-gold fill-current" />
                  <span className="font-serif text-sm font-semibold tracking-wider">
                    {isRtl ? 'صدارة طبية موثقة ومعتمدة' : 'Accredited Medical Excellence'}
                  </span>
                </div>
                <div className="h-[1px] w-12 bg-white/10 hidden md:block" />
                <div className="flex flex-wrap items-center gap-8 text-xs font-semibold uppercase tracking-wider text-slate-light">
                  <span>ISO 9001:2015</span>
                  <span>&middot;</span>
                  <span>Swiss Bio-Materials</span>
                  <span>&middot;</span>
                  <span>Class-B Certified Autoclaves</span>
                </div>
              </div>
            </div>

            {/* Teaser Services portfolio overview */}
            <Services language={language} onBookNow={handleBookRedirect} isTeaser={true} />

            {/* Visual Teaser Before/After drag comparison */}
            <BeforeAfter language={language} onBookTreatment={handleBookRedirect} isTeaser={true} />

            {/* Quick Philosophies snips (About Section) */}
            <About language={language} onCtaClick={handleBookRedirect} />

            {/* Meet Lead Doctor snippet preview */}
            <Doctors language={language} onBookDoctor={(docId) => handleBookRedirect('', docId)} isTeaser={true} />

            {/* General testimonials Aggregates slider */}
            <Testimonials language={language} />

            {/* Accordion FAQ summary block */}
            <FAQ language={language} />

            {/* Bottom Call to action booking section banner */}
            <section className="bg-slate-deep text-white py-20 relative overflow-hidden">
              <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
                {/* Information coordinates */}
                <div className={`lg:col-span-7 space-y-6 ${isRtl ? 'text-right' : 'text-left'}`}>
                  <span className="font-sans font-semibold text-[11px] uppercase tracking-[0.2em] text-rose-gold block">
                    {isRtl ? 'تغيير حقيقي مضمون لابتسامتك' : 'A transformational aesthetic shift'}
                  </span>
                  <h3 className="font-serif text-3.5xl sm:text-5xl font-light leading-snug">
                    {isRtl ? 'هل أنت مستعد لاستعادة ثقة ابتسامتك المشرقة؟' : 'Ready for a healthy smile you are genuinely proud of?'}
                  </h3>
                  <p className="font-sans text-white/70 text-sm max-w-xl">
                    {isRtl 
                      ? 'لا داعي للتردد بعد الآن. احجز جلسة مريحة خالية من التوتر والرهاب مع كبراء الأخصائيين المعتمدين بأسعار شفافة وخطط مسيرة.'
                      : 'Free consult checkup. Interest-free installment pricing models spanning 3 to 6 months for clear Aligners and Veneers treatments.'}
                  </p>
                </div>

                {/* Booking link block coordinates */}
                <div className="lg:col-span-5 flex justify-center lg:justify-end">
                  <div className="bg-white text-slate-deep rounded-lg p-6 sm:p-8 shadow-modal max-w-sm w-full border border-ivory-border/40">
                    <h4 className={`font-serif text-lg font-semibold mb-2 ${isRtl ? 'text-right' : 'text-left'}`}>
                      {isRtl ? 'احجز استشارتك المجانية' : 'Book Free Consult'}
                    </h4>
                    <p className={`font-sans text-xs text-slate-light leading-relaxed mb-6 ${isRtl ? 'text-right' : 'text-left'}`}>
                      {isRtl ? 'يستغرق الحجز دقيقتين فقط ويكون مجاناً بالكامل للزيارة الأولى.' : 'Takes 2-minutes. Complete zero subsequent obligations.'}
                    </p>
                    <button
                      onClick={() => handleBookRedirect()}
                      className="w-full bg-rose-gold hover:bg-rose-gold-lt text-white font-sans font-semibold text-xs py-4 rounded-sm shadow-subtle tracking-wider uppercase transition-colors duration-200 cursor-pointer"
                    >
                      {t.bookNow}
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {activeView === 'services' && (
          <div className="animate-slide-in">
            <Services language={language} onBookNow={handleBookRedirect} />
          </div>
        )}

        {activeView === 'about' && (
          <div className="animate-slide-in">
            <About language={language} onCtaClick={handleBookRedirect} />
          </div>
        )}

        {activeView === 'doctors' && (
          <div className="animate-slide-in">
            <Doctors language={language} onBookDoctor={(docId) => handleBookRedirect('', docId)} />
          </div>
        )}

        {activeView === 'results' && (
          <div className="animate-slide-in">
            <BeforeAfter language={language} onBookTreatment={handleBookRedirect} />
          </div>
        )}

        {activeView === 'testimonials' && (
          <div className="animate-slide-in">
            <Testimonials language={language} />
            <FAQ language={language} />
          </div>
        )}

        {activeView === 'contact' && (
          <div className="animate-slide-in">
            <Contact language={language} />
          </div>
        )}

        {activeView === 'book' && (
          <div className="animate-slide-in">
            {/* Dynamic Wizard Booking block */}
            <Booking
              language={language}
              preselectedServiceId={preselectedService}
              preselectedDoctorId={preselectedDoctor}
            />
          </div>
        )}

      </main>

      {/* Global Footer element BEM-conform */}
      <Footer language={language} setActiveView={setActiveView} />

      {/* Sticky Scroll to Top button triggers */}
      <button
        id="scroll-to-top-trigger"
        onClick={handleScrollToTop}
        className={`fixed bottom-6 z-30 bg-white border border-ivory-border shadow-hover w-10 h-10 rounded-full flex items-center justify-center cursor-pointer hover:bg-ivory-warm text-slate-deep transition-all duration-300 ${
          showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        } ${isRtl ? 'left-6' : 'right-6'}`}
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-4 h-4" />
      </button>

      {/* Mobile Sticky Booking Bar floating at bottom screen */}
      {activeView !== 'book' && (
        <div 
          id="mobile-only-sticky-cta"
          className="fixed bottom-0 inset-x-0 bg-slate-deep border-t border-white/5 py-3 px-6 flex justify-between items-center md:hidden z-30 shadow-modal"
        >
          <span className="font-sans font-medium text-xs text-white/80">
            {isRtl ? 'هل تريد استشارة مجانية؟' : 'Ready to transformation?'}
          </span>
          <button
            onClick={() => handleBookRedirect()}
            className="bg-rose-gold hover:bg-rose-gold-lt text-white font-sans font-bold text-xs px-5 py-2.5 rounded-sm cursor-pointer active:scale-95"
          >
            {isRtl ? 'حجز موعد عاجل' : 'Book Now &rarr;'}
          </button>
        </div>
      )}

    </div>
  );
}
