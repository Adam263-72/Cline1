/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Calendar as CalIcon, Clock, User, Check, ArrowRight, ArrowLeft, Download, MessageSquare, AlertTriangle, ShieldCheck } from 'lucide-react';
import { Language, BookingDetails } from '../types';
import { generalTranslations } from '../data/translations';

interface BookingProps {
  language: Language;
  preselectedServiceId: string;
  preselectedDoctorId: string;
}

export default function Booking({
  language,
  preselectedServiceId,
  preselectedDoctorId,
}: BookingProps) {
  const t = generalTranslations[language];
  const isRtl = language === 'ar';

  // Wizard state: 1 = Service Select, 2 = Date & Time, 3 = Patient details, 4 = Success
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Primary form data states
  const [details, setDetails] = useState<BookingDetails>({
    serviceId: preselectedServiceId || '',
    doctorId: preselectedDoctorId || '',
    date: '',
    timeSlot: '',
    fullName: '',
    phone: '',
    email: '',
    useWhatsApp: true,
    isNewPatient: true,
    lastVisitYear: '',
    notes: '',
    sourceChannel: 'Google Search',
    privacyAgreed: false,
  });

  // Client-side visual input errors
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Capture URL overrides if parameters shift
  useEffect(() => {
    if (preselectedServiceId) {
      setDetails(prev => ({ ...prev, serviceId: preselectedServiceId }));
    }
    if (preselectedDoctorId) {
      setDetails(prev => ({ ...prev, doctorId: preselectedDoctorId }));
    }
  }, [preselectedServiceId, preselectedDoctorId]);

  // Calendar operational parameters
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth()); // 0-indexed
  const today = new Date();

  const services = [
    { id: 'veneers', name: isRtl ? 'عدسات الفينير' : 'Porcelain Veneers', desc: isRtl ? 'عدسات تجميلية رقيقة' : 'Bespoke smile design' },
    { id: 'implants', name: isRtl ? 'زراعة الأسنان' : 'Advanced Implants', desc: isRtl ? 'استبدال الأسنان المفقودة' : 'Guided titanium roots' },
    { id: 'orthodontics', name: isRtl ? 'تقويم الأسنان الشفاف' : 'Invisalign® Aligners', desc: isRtl ? 'تصميم بلاستيكي شفاف' : 'Virtually invisible tethers' },
    { id: 'whitening', name: isRtl ? 'تبييض الأسنان ليزر' : 'Elite Laser Whitening', desc: isRtl ? 'دراسات ناصعة في ساعة' : '8 shades whiter smile' },
    { id: 'preventive', name: isRtl ? 'تنظيف وقائي مجهري' : 'Hygiene & Scaling', desc: isRtl ? 'تنظيف الجير وصقل المينا' : ' Swiss ultrasonic scaling' },
    { id: 'emergency', name: isRtl ? 'حالة طوارئ طارئة' : 'Emergency Triage', desc: isRtl ? 'تسكين آلام العصب والكسور' : 'Immediate urgent relief' },
  ];

  const doctors = [
    { id: '', name: t.noPreferenceDoc },
    { id: 'dr-saad', name: isRtl ? 'د. رياض سعد (أخصائي التجميل والزراعة)' : 'Dr. Riad Saad (Cosmetic / Implants)' },
    { id: 'dr-khoury', name: isRtl ? 'د. ليلى خوري (أخصائية التقويم الشفاف)' : 'Dr. Layla Khoury (Orthodontics)' },
  ];

  const timeslots = {
    morning: ['09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM'],
    afternoon: ['01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM'],
    evening: ['05:00 PM', '05:30 PM', '06:00 PM', '06:30 PM'],
  };

  // Helper date generators for calendar grid
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const monthNamesArabic = [
    'كانون الثاني', 'شباط', 'آذار', 'نيسان', 'أيار', 'حزيران',
    'تموز', 'آب', 'أيلول', 'تشرين الأول', 'تشرين الثاني', 'كانون الأول'
  ];

  const getDaysInMonth = (y: number, m: number) => {
    return new Date(y, m + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (y: number, m: number) => {
    return new Date(y, m, 1).getDay(); // 0 = Sunday, 1 = Monday ...
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(prev => prev + 1);
    } else {
      setCurrentMonth(prev => prev + 1);
    }
  };

  const handlePrevMonth = () => {
    const prevDate = new Date(currentYear, currentMonth - 1, 1);
    if (prevDate < new Date(today.getFullYear(), today.getMonth(), 1)) {
      return; // block navigating onto the past calendars
    }
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(prev => prev - 1);
    } else {
      setCurrentMonth(prev => prev - 1);
    }
  };

  // Handle slot selection click
  const selectDay = (day: number) => {
    const formattedDate = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    setDetails(prev => ({ ...prev, date: formattedDate, timeSlot: '' })); // clear old empty slots
  };

  // Form field validations
  const validateField = (name: string, value: any) => {
    const newErrors = { ...errors };
    if (name === 'fullName') {
      if (!value || value.trim().length < 2) {
        newErrors.fullName = isRtl ? 'الرجاء إدخال الاسم بالكامل (حرفان على الأقل)' : 'Name must be at least 2 characters.';
      } else {
        delete newErrors.fullName;
      }
    }
    if (name === 'phone') {
      if (!value || value.trim().length < 7) {
        newErrors.phone = isRtl ? 'الرجاء إدخال رقم هاتف خلوي صحيح للتواصل' : 'Please enter a valid phone number.';
      } else {
        delete newErrors.phone;
      }
    }
    if (name === 'email') {
      const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!value || !regex.test(value)) {
        newErrors.email = isRtl ? 'صيغة البريد الإلكتروني المدخلة غير صحيحة' : 'Please enter a valid email address.';
      } else {
        delete newErrors.email;
      }
    }
    if (name === 'privacyAgreed') {
      if (!value) {
        newErrors.privacyAgreed = isRtl ? 'يجب الموافقة على شروط سياسة الخصوصية للمتابعة' : 'Agreement is required.';
      } else {
        delete newErrors.privacyAgreed;
      }
    }
    setErrors(newErrors);
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      validateField(name, checked);
    } else {
      validateField(name, value);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    setDetails(prev => ({ ...prev, [name]: val }));
  };

  const handleContinue = () => {
    if (step === 1) {
      if (!details.serviceId) {
        setErrorMessage(isRtl ? 'يرجى النقر لتحديد نوع العلاج لتتمكن من حجز موعد.' : 'Please choose a treatment card first to continue.');
        return;
      }
      setErrorMessage('');
      setStep(2);
    } else if (step === 2) {
      if (!details.date || !details.timeSlot) {
        setErrorMessage(isRtl ? 'يجب اختيار تاريخ ويوم موعد متاح وتحديد الساعة للاستشارة.' : 'Please select both date and available hour slot.');
        return;
      }
      setErrorMessage('');
      setStep(3);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!details.fullName || errors.fullName || !details.phone || errors.phone || !details.email || errors.email || !details.privacyAgreed) {
      setErrorMessage(t.bookingFormError);
      return;
    }

    setErrorMessage('');
    setLoading(true);

    // Simulate database commitment
    setTimeout(() => {
      setLoading(false);
      setStep(4);
    }, 2000);
  };

  // Immediate Client-side .ics download compiler
  const downloadIcsFile = () => {
    const dtstart = details.date.replace(/-/g, '') + 'T' + 
      (details.timeSlot.includes('PM') 
        ? String(parseInt(details.timeSlot.split(':')[0]) + 12) 
        : String(parseInt(details.timeSlot.split(':')[0])).padStart(2, '0')) + '0000';
    const dtend = details.date.replace(/-/g, '') + 'T' + 
      (details.timeSlot.includes('PM') 
        ? String(parseInt(details.timeSlot.split(':')[0]) + 12) 
        : String(parseInt(details.timeSlot.split(':')[0])).padStart(2, '0')) + '3000';

    const cleanService = services.find(s => s.id === details.serviceId)?.name || 'Consultation';

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'BEGIN:VEVENT',
      `DTSTART:${dtstart}`,
      `DTEND:${dtend}`,
      `SUMMARY:Dental Appointment - ${cleanService} [Saad Dental]`,
      `DESCRIPTION:Your specialized medical consultation is confirmed at Saad Dental Clinic Beirut.`,
      `LOCATION:Alfred Naccache St., Achrafieh Medical Tower, Beirut, Lebanon`,
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.setAttribute('download', `saad-dental-appointment-${details.date}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Format date humanely base on language
  const formatHumanDate = (dateStr: string) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    const days = isRtl 
      ? ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت']
      : ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    
    const weekday = days[d.getDay()];
    const dayNum = d.getDate();
    const month = isRtl ? monthNamesArabic[d.getMonth()] : monthNames[d.getMonth()];
    return `${weekday}، ${dayNum} ${month} ${d.getFullYear()}`;
  };

  // Render Calendar calculations
  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDayIndex = getFirstDayOfMonth(currentYear, currentMonth);
  const blankDays = Array(firstDayIndex).fill(null);
  const monthDays = Array.from({ length: daysInMonth }, (_, idx) => idx + 1);
  const totalSlots = [...blankDays, ...monthDays];

  return (
    <section id="booking-flow" className="py-20 bg-ivory">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Title center block */}
        <div className={`max-w-3xl mx-auto mb-16 text-center`}>
          <span className="font-sans font-semibold text-[11px] uppercase tracking-[0.2em] text-rose-gold block mb-3">
            {t.bookOverline}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-slate-deep font-light mb-4">
            {t.bookTitle}
          </h2>
          <p className="font-sans text-slate-light text-[15px]">
            {t.bookSubtitle}
          </p>
        </div>

        {/* Wizard Panel layout split with summary panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto items-start">
          
          {/* Main 12 core stepper screen (8 columns) */}
          <div className="lg:col-span-8 bg-white border border-ivory-border/40 rounded-lg p-6 sm:p-8 shadow-card relative">
            
            {/* Visual Step indicators tab strip */}
            {step < 4 && (
              <div className={`flex items-center justify-between border-b border-ivory-border/30 pb-6 mb-8 text-[11px] font-semibold uppercase tracking-wider text-slate-light ${
                isRtl ? 'flex-row-reverse' : 'flex-row'
              }`}>
                <div className={`flex items-center gap-2 ${step >= 1 ? 'text-slate-deep font-bold' : ''}`}>
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center border font-mono text-[10px] ${
                    step >= 1 ? 'bg-slate-deep text-white border-slate-deep' : 'border-ivory-border'
                  }`}>1</span>
                  <span>{t.step1Tab}</span>
                </div>
                <div className="h-[1px] bg-ivory-border/40 flex-grow mx-4" />
                <div className={`flex items-center gap-2 ${step >= 2 ? 'text-slate-deep font-bold' : ''}`}>
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center border font-mono text-[10px] ${
                    step >= 2 ? 'bg-slate-deep text-white border-slate-deep' : 'border-ivory-border'
                  }`}>2</span>
                  <span>{t.step2Tab}</span>
                </div>
                <div className="h-[1px] bg-ivory-border/40 flex-grow mx-4" />
                <div className={`flex items-center gap-2 ${step === 3 ? 'text-slate-deep font-bold' : ''}`}>
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center border font-mono text-[10px] ${
                    step === 3 ? 'bg-slate-deep text-white border-slate-deep' : 'border-ivory-border'
                  }`}>3</span>
                  <span>{t.step3Tab}</span>
                </div>
              </div>
            )}

            {/* Error notifications block */}
            {errorMessage && (
              <div className={`bg-error/5 border border-error/25 p-4 rounded mb-6 flex gap-3 text-xs text-error ${
                isRtl ? 'flex-row-reverse text-right' : 'flex-row text-left'
              }`}>
                <AlertTriangle className="w-5 h-5 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* STEP 1: Service card selection */}
            {step === 1 && (
              <div className="space-y-6 animate-slide-in">
                <h3 className={`font-serif text-xl sm:text-2xl text-slate-deep font-light ${isRtl ? 'text-right' : 'text-left'}`}>
                  {isRtl ? 'ما هو الإجراء الذي ترغب في استشارته؟' : 'What brings you in today?'}
                </h3>
                
                {/* Visual Cards selection matrix */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {services.map((s) => {
                    const isSelected = details.serviceId === s.id;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setDetails(prev => ({ ...prev, serviceId: s.id }))}
                        className={`p-4 rounded border text-left flex items-start gap-3 cursor-pointer transition-all duration-200 hover:border-slate-light/50 ${
                          isSelected 
                            ? 'bg-rose-gold-bg/30 border-rose-gold ring-1 ring-rose-gold' 
                            : 'bg-ivory/20 border-ivory-border'
                        } ${isRtl ? 'flex-row-reverse text-right' : 'flex-row text-left'}`}
                      >
                        <span className={`w-4 h-4 rounded-full border border-ivory-border flex items-center justify-center shrink-0 mt-1 ${
                          isSelected ? 'bg-rose-gold border-rose-gold' : 'bg-white'
                        }`}>
                          {isSelected && <Check className="w-2.5 h-2.5 text-white stroke-[2.5px]" />}
                        </span>
                        <div>
                          <span className="font-serif font-semibold text-slate-deep text-xs block mb-1">
                            {s.name}
                          </span>
                          <span className="font-sans text-[11px] text-slate-light block">
                            {s.desc}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Doctor preference selector */}
                <div className="border-t border-ivory-border/30 pt-6">
                  <label className={`block font-sans text-[10px] font-semibold text-slate-mid uppercase tracking-wider mb-2.5 ${isRtl ? 'text-right' : 'text-left'}`}>
                    {t.doctorTitle}
                  </label>
                  <select
                    name="doctorId"
                    value={details.doctorId}
                    onChange={handleInputChange}
                    className={`w-full bg-ivory-warm border border-ivory-border rounded p-3.5 font-sans text-sm text-slate-deep cursor-pointer focus:border-slate-mid ${
                      isRtl ? 'text-right' : 'text-left'
                    }`}
                  >
                    {doctors.map((d, i) => (
                      <option key={i} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex justify-end pt-4">
                  <button
                    onClick={handleContinue}
                    className="bg-rose-gold hover:bg-rose-gold-lt text-white font-sans font-semibold text-sm px-8 py-3.5 rounded-sm shadow-subtle flex items-center gap-2 cursor-pointer transition-colors duration-200"
                  >
                    <span>{t.continue}</span>
                    <ArrowRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: Interactive Scheduler (Date & Time slots) */}
            {step === 2 && (
              <div className="space-y-6 animate-slide-in">
                <h3 className={`font-serif text-xl sm:text-2xl text-slate-deep font-light ${isRtl ? 'text-right' : 'text-left'}`}>
                  {isRtl ? 'تحديد التوقيت واليوم المفضل لزيارتكم' : 'When works best for you?'}
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                  
                  {/* Left Calendar Grid (Mon–Sat, Sundays disabled) */}
                  <div className="bg-ivory border border-ivory-border/30 rounded-md p-4">
                    {/* Header Month Toggle */}
                    <div className="flex justify-between items-center mb-4">
                      <button
                        type="button"
                        onClick={handlePrevMonth}
                        className="p-1 hover:bg-ivory-border rounded cursor-pointer text-slate-deep transition-all"
                        aria-label="Previous Month"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                      <span className="font-serif font-semibold text-sm text-slate-deep">
                        {isRtl ? monthNamesArabic[currentMonth] : monthNames[currentMonth]} {currentYear}
                      </span>
                      <button
                        type="button"
                        onClick={handleNextMonth}
                        className="p-1 hover:bg-ivory-border rounded cursor-pointer text-slate-deep transition-all"
                        aria-label="Next Month"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Weekday Labels row */}
                    <div className="grid grid-cols-7 gap-1 text-center font-sans text-[10px] font-bold text-slate-light mb-2 uppercase">
                      {isRtl ? (
                        ['ح', 'ن', 'ث', 'ر', 'خ', 'ج', 'س'].map((d, i) => <span key={i}>{d}</span>)
                      ) : (
                        ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d, i) => <span key={i}>{d}</span>)
                      )}
                    </div>

                    {/* Gregorian grid days */}
                    <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold">
                      {totalSlots.map((d, index) => {
                        if (d === null) return <div key={index} />;
                        
                        // Check availability states
                        const dateObj = new Date(currentYear, currentMonth, d);
                        const isSunday = dateObj.getDay() === 0;
                        const isPast = dateObj < new Date(today.getFullYear(), today.getMonth(), today.getDate());
                        const isSelectable = !isSunday && !isPast;
                        
                        const formattedDay = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
                        const isSelected = details.date === formattedDay;

                        return (
                          <button
                            key={index}
                            type="button"
                            disabled={!isSelectable}
                            onClick={() => selectDay(d)}
                            className={`h-9 rounded flex items-center justify-center cursor-pointer font-mono transition-all duration-200 ${
                              isSelected 
                                ? 'bg-rose-gold text-white shadow-subtle font-bold' 
                                : isSelectable
                                  ? 'hover:bg-rose-gold-bg text-slate-deep hover:text-rose-gold'
                                  : 'text-slate-light/30 cursor-not-allowed line-through'
                            }`}
                          >
                            {d}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right available hours categories (Time Slot column display) */}
                  <div>
                    {details.date ? (
                      <div className="space-y-4">
                        <span className={`block font-sans text-[10px] font-semibold text-slate-mid uppercase tracking-wider mb-2 ${isRtl ? 'text-right' : 'text-left'}`}>
                          {isRtl ? 'الأوقات المتاحة لهذا اليوم' : 'Available Hours On Selected Day'}
                        </span>

                        {/* Morning */}
                        <div>
                          <span className={`block text-[11px] font-bold text-slate-mid mb-2 ${isRtl ? 'text-right' : 'text-left'}`}>{t.morningGroup}</span>
                          <div className="flex flex-wrap gap-2">
                            {timeslots.morning.map((slot) => (
                              <button
                                key={slot}
                                type="button"
                                onClick={() => setDetails(prev => ({ ...prev, timeSlot: slot }))}
                                className={`px-3 py-1.5 rounded-full border text-xs font-mono transition-all duration-150 cursor-pointer ${
                                  details.timeSlot === slot
                                    ? 'bg-slate-deep text-white border-slate-deep shadow-subtle font-bold'
                                    : 'bg-white border-ivory-border text-slate-mid hover:bg-ivory-warm'
                                }`}
                              >
                                {slot}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Afternoon */}
                        <div className="pt-2 border-t border-ivory-border/30">
                          <span className={`block text-[11px] font-bold text-slate-mid mb-2 ${isRtl ? 'text-right' : 'text-left'}`}>{t.afternoonGroup}</span>
                          <div className="flex flex-wrap gap-2">
                            {timeslots.afternoon.map((slot) => (
                              <button
                                key={slot}
                                type="button"
                                onClick={() => setDetails(prev => ({ ...prev, timeSlot: slot }))}
                                className={`px-3 py-1.5 rounded-full border text-xs font-mono transition-all duration-150 cursor-pointer ${
                                  details.timeSlot === slot
                                    ? 'bg-slate-deep text-white border-slate-deep shadow-subtle font-bold'
                                    : 'bg-white border-ivory-border text-slate-mid hover:bg-ivory-warm'
                                }`}
                              >
                                {slot}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Evening */}
                        <div className="pt-2 border-t border-ivory-border/30">
                          <span className={`block text-[11px] font-bold text-slate-mid mb-2 ${isRtl ? 'text-right' : 'text-left'}`}>{t.eveningGroup}</span>
                          <div className="flex flex-wrap gap-2">
                            {timeslots.evening.map((slot) => (
                              <button
                                key={slot}
                                type="button"
                                onClick={() => setDetails(prev => ({ ...prev, timeSlot: slot }))}
                                className={`px-3 py-1.5 rounded-full border text-xs font-mono transition-all duration-150 cursor-pointer ${
                                  details.timeSlot === slot
                                    ? 'bg-slate-deep text-white border-slate-deep shadow-subtle font-bold'
                                    : 'bg-white border-ivory-border text-slate-mid hover:bg-ivory-warm'
                                }`}
                              >
                                {slot}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="h-full min-h-[180px] border border-dashed border-ivory-border flex flex-col justify-center items-center p-6 text-center text-slate-light rounded">
                        <CalIcon className="w-8 h-8 text-rose-gold/60 mb-2 animate-bounce" />
                        <span className="text-xs leading-normal">
                          {isRtl ? 'يرجى النقر واختيار يوم متاح في الخارطة الجانبية لتنشيط التوقيت.' : 'Select an active calendar date to reveal specific available hours.'}
                        </span>
                      </div>
                    )}
                  </div>

                </div>

                <div className={`pt-6 border-t border-ivory-border/30 flex justify-between ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                  <button
                    onClick={() => setStep(1)}
                    className="border border-ivory-border hover:bg-ivory-warm text-slate-deep font-sans font-medium text-xs px-6 py-3.5 rounded-sm transition-all cursor-pointer"
                  >
                    &larr; {t.back}
                  </button>

                  <button
                    onClick={handleContinue}
                    className="bg-rose-gold hover:bg-rose-gold-lt text-white font-sans font-semibold text-xs px-8 py-3.5 rounded-sm shadow-subtle flex items-center gap-2 cursor-pointer transition-colors duration-200"
                  >
                    <span>{t.continue}</span>
                    <ArrowRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
                  </button>
                </div>

              </div>
            )}

            {/* STEP 3: Patient Record (Inputs form with Blur validation checks) */}
            {step === 3 && (
              <div className="space-y-6 animate-slide-in">
                <h3 className={`font-serif text-xl sm:text-2xl text-slate-deep font-light ${isRtl ? 'text-right' : 'text-left'}`}>
                  {isRtl ? 'إكمال بيانات الاتصال والملف الطبي' : 'Patient Information details'}
                </h3>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Full Name input box */}
                  <div>
                    <label className={`block font-sans text-[10px] font-semibold text-slate-mid uppercase tracking-wider mb-2 ${isRtl ? 'text-right' : 'text-left'}`}>
                      {isRtl ? 'الأسم الكامل للفرد بالبورد *' : 'Patient Full Name *'}
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={details.fullName}
                      onChange={handleInputChange}
                      onBlur={handleBlur}
                      placeholder="e.g. Lara Mansour"
                      className={`w-full bg-ivory-warm border rounded p-3.5 font-sans text-sm text-slate-deep transition-colors duration-200 focus:outline-none ${
                        errors.fullName ? 'border-error ring-1 ring-error' : 'border-ivory-border focus:border-slate-mid'
                      } ${isRtl ? 'text-right' : 'text-left'}`}
                    />
                    {errors.fullName && <p className="text-[11px] text-error mt-1">{errors.fullName}</p>}
                  </div>

                  {/* Contacts group */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className={`block font-sans text-[10px] font-semibold text-slate-mid uppercase tracking-wider mb-2 ${isRtl ? 'text-right' : 'text-left'}`}>
                        {isRtl ? 'رقم الهاتف الخلوي *' : 'Mobile Number *'}
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={details.phone}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        placeholder="+961 70 123 456"
                        className={`w-full bg-ivory-warm border rounded p-3.5 font-sans text-sm text-slate-deep transition-colors duration-200 focus:outline-none ${
                          errors.phone ? 'border-error ring-1 ring-error' : 'border-ivory-border focus:border-slate-mid'
                        } ${isRtl ? 'text-right' : 'text-left'}`}
                      />
                      {errors.phone && <p className="text-[11px] text-error mt-1">{errors.phone}</p>}
                    </div>

                    <div>
                      <label className={`block font-sans text-[10px] font-semibold text-slate-mid uppercase tracking-wider mb-2 ${isRtl ? 'text-right' : 'text-left'}`}>
                        {isRtl ? 'البريد الإلكتروني للفرد *' : 'Email Address *'}
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={details.email}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        placeholder="e.g. lara@gmail.com"
                        className={`w-full bg-ivory-warm border rounded p-3.5 font-sans text-sm text-slate-deep transition-colors duration-200 focus:outline-none ${
                          errors.email ? 'border-error ring-1 ring-error' : 'border-ivory-border focus:border-slate-mid'
                        } ${isRtl ? 'text-right' : 'text-left'}`}
                      />
                      {errors.email && <p className="text-[11px] text-error mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  {/* WhatsApp checked notification */}
                  <div className={`p-4 rounded bg-rose-gold-bg/30 border border-ivory-border/40 flex gap-3 ${
                    isRtl ? 'flex-row-reverse text-right' : 'flex-row text-left'
                  }`}>
                    <input
                      type="checkbox"
                      name="useWhatsApp"
                      checked={details.useWhatsApp}
                      onChange={handleInputChange}
                      className="mt-1 accent-rose-gold cursor-pointer"
                    />
                    <span className="font-sans text-[11px] text-slate-deep leading-relaxed">
                      {t.whatsAppConsent}
                    </span>
                  </div>

                  {/* New Patient Check radios selection */}
                  <div className="border-t border-ivory-border/30 pt-6">
                    <label className={`block font-sans text-[10px] font-semibold text-slate-mid uppercase tracking-wider mb-4 ${isRtl ? 'text-right' : 'text-left'}`}>
                      {t.newPatientLabel}
                    </label>
                    <div className={`flex gap-6 items-center ${isRtl ? 'flex-row-reverse justify-start' : 'justify-start'}`}>
                      <label className="flex items-center gap-2 text-xs font-semibold text-slate-deep cursor-pointer">
                        <input
                          type="radio"
                          name="isNewPatient"
                          checked={details.isNewPatient === true}
                          onChange={() => setDetails(prev => ({ ...prev, isNewPatient: true }))}
                          className="accent-rose-gold shrink-0 cursor-pointer"
                        />
                        <span>{t.yesOption}</span>
                      </label>

                      <label className="flex items-center gap-2 text-xs font-semibold text-slate-deep cursor-pointer">
                        <input
                          type="radio"
                          name="isNewPatient"
                          checked={details.isNewPatient === false}
                          onChange={() => setDetails(prev => ({ ...prev, isNewPatient: false }))}
                          className="accent-rose-gold shrink-0 cursor-pointer"
                        />
                        <span>{t.noOption}</span>
                      </label>
                    </div>

                    {/* Conditional visit year input box if returning patient */}
                    {!details.isNewPatient && (
                      <div className="mt-4 animate-slide-in">
                        <label className={`block font-sans text-[10px] font-semibold text-slate-light mb-2 uppercase tracking-wide ${isRtl ? 'text-right' : 'text-left'}`}>
                          {t.lastVisitLabel}
                        </label>
                        <input
                          type="text"
                          name="lastVisitYear"
                          value={details.lastVisitYear}
                          onChange={handleInputChange}
                          placeholder="e.g. 2024"
                          className={`w-full max-w-[240px] bg-ivory-warm border border-ivory-border rounded p-3.5 font-sans text-sm text-slate-deep ${
                            isRtl ? 'text-right mr-0 ml-auto block' : 'text-left'
                          }`}
                        />
                      </div>
                    )}
                  </div>

                  {/* Notes Area optional */}
                  <div>
                    <label className={`block font-sans text-[10px] font-semibold text-slate-mid uppercase tracking-wider mb-2 ${isRtl ? 'text-right' : 'text-left'}`}>
                      {isRtl ? 'ملاحظات وتفاصيل إضافية للطبيب (اختياري)' : 'Additional Medical Notes (optional)'}
                    </label>
                    <textarea
                      name="notes"
                      value={details.notes}
                      onChange={handleInputChange}
                      rows={3}
                      placeholder={t.notesPlaceholder}
                      className={`w-full bg-ivory-warm border border-ivory-border rounded p-3.5 font-sans text-sm text-slate-deep resize-y ${
                        isRtl ? 'text-right' : 'text-left'
                      }`}
                    />
                  </div>

                  {/* Channels selection metadata */}
                  <div>
                    <label className={`block font-sans text-[10px] font-semibold text-slate-mid uppercase tracking-wider mb-2 ${isRtl ? 'text-right' : 'text-left'}`}>
                      {isRtl ? 'كيف سمعت عن عيادتنا؟' : 'How did you hear about us?'}
                    </label>
                    <select
                      name="sourceChannel"
                      value={details.sourceChannel}
                      onChange={handleInputChange}
                      className={`w-full bg-ivory-warm border border-ivory-border rounded p-3.5 font-sans text-sm text-slate-deep cursor-pointer focus:border-slate-mid ${
                        isRtl ? 'text-right' : 'text-left'
                      }`}
                    >
                      {isRtl ? (
                        ['بحث جوجل', 'منشورات الانستغرام', 'توصية ترشيح أصدقاء', 'مشاهدة اللافتة بالطريق'].map((v, i) => (
                          <option key={i} value={v}>{v}</option>
                        ))
                      ) : (
                        ['Google Search', 'Instagram Posts', 'Referral / Friend Recommendation', 'Just Walked By'].map((v, i) => (
                          <option key={i} value={v}>{v}</option>
                        ))
                      )}
                    </select>
                  </div>

                  {/* Privacy agreed checkbox */}
                  <div className="pt-2">
                    <label className={`flex gap-3 leading-normal items-start text-xs font-semibold text-slate-deep cursor-pointer ${
                      isRtl ? 'flex-row-reverse text-right' : 'flex-row text-left'
                    }`}>
                      <input
                        type="checkbox"
                        required
                        name="privacyAgreed"
                        checked={details.privacyAgreed}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        className="mt-1 accent-rose-gold cursor-pointer"
                      />
                      <span>
                        {isRtl 
                          ? 'لقد قرأت تماماً وأوافق على شروط سياسة الخصوصية واستقبال الاتصالات الطبية للمتابعة.' 
                          : 'I agree to the clinic privacy rules & patient medical records data laws.'}
                      </span>
                    </label>
                    {errors.privacyAgreed && <p className="text-[11px] text-error mt-1">{errors.privacyAgreed}</p>}
                  </div>

                  {/* Back/Confirm step navigation bar */}
                  <div className={`pt-6 border-t border-ivory-border/30 flex justify-between ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                    <button
                      type="button"
                      disabled={loading}
                      onClick={() => setStep(2)}
                      className="border border-ivory-border hover:bg-ivory-warm text-slate-deep font-sans font-medium text-xs px-6 py-3.5 rounded-sm transition-all cursor-pointer"
                    >
                      &larr; {t.back}
                    </button>

                    <button
                      type="submit"
                      disabled={loading}
                      className="bg-rose-gold hover:bg-rose-gold-lt text-white font-sans font-semibold text-xs px-8 py-3.5 rounded-sm shadow-subtle flex items-center gap-2 cursor-pointer transition-all duration-300"
                    >
                      <span>{loading ? t.loading : t.bookBtnAction}</span>
                      <Check className="w-4 h-4" />
                    </button>
                  </div>

                </form>
              </div>
            )}

            {/* STEP 4: Success confirmation card with drawn SVG checkmark */}
            {step === 4 && (
              <div className="space-y-8 animate-slide-in text-center py-12">
                
                {/* Drawn SVG checkmark */}
                <div className="w-20 h-20 bg-success/10 border border-success/35 text-success rounded-full flex items-center justify-center mx-auto mb-6">
                  <Check className="w-10 h-10 animate-pulse stroke-[2.5px]" />
                </div>

                <div className="max-w-md mx-auto">
                  <h3 className="font-serif text-3xl text-slate-deep font-light mb-3">
                    {t.bookSuccessTitle}
                  </h3>
                  <p className="font-sans text-slate-light text-sm leading-relaxed mb-8">
                    {t.bookSuccessText}
                  </p>
                </div>

                {/* Patient booking confirmation metadata details */}
                <div className="bg-ivory border border-ivory-border/40 p-6 sm:p-8 rounded-lg max-w-md mx-auto relative overflow-hidden">
                  <div className="absolute right-0 bottom-0 opacity-[0.03] pointer-events-none">
                    <ShieldCheck className="w-32 h-32 text-slate-deep" />
                  </div>

                  <h4 className={`text-xs font-semibold text-slate-deep uppercase tracking-wider mb-4 border-b border-ivory-border/40 pb-3 text-center`}>
                    {t.bookingSummary}
                  </h4>

                  <ul className={`space-y-4 text-xs ${isRtl ? 'text-right' : 'text-left'}`}>
                    <li className={`flex justify-between items-center ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                      <span className="text-slate-light">{t.selectedTreatment}:</span>
                      <span className="font-semibold text-slate-deep">
                        {services.find(s => s.id === details.serviceId)?.name || details.serviceId}
                      </span>
                    </li>
                    <li className={`flex justify-between items-center ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                      <span className="text-slate-light">{t.selectedDoc}:</span>
                      <span className="font-semibold text-slate-deep">
                        {doctors.find(d => d.id === details.doctorId)?.name || t.noPreferenceDoc}
                      </span>
                    </li>
                    <li className={`flex justify-between items-center ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                      <span className="text-slate-light">{t.selectedDate}:</span>
                      <span className="font-semibold text-slate-deep">
                        {formatHumanDate(details.date)}
                      </span>
                    </li>
                    <li className={`flex justify-between items-center ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                      <span className="text-slate-light">{t.selectedTime}:</span>
                      <span className="font-mono font-semibold text-rose-gold">
                        {details.timeSlot}
                      </span>
                    </li>
                  </ul>
                </div>

                {/* Download and quick loop buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
                  <button
                    onClick={downloadIcsFile}
                    className="w-full bg-slate-deep hover:bg-slate-mid text-white font-sans font-semibold text-xs py-4 rounded-sm shadow-subtle transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>{t.icsDownloadBtn}</span>
                  </button>

                  <a
                    href="https://wa.me/9611320450"
                    target="_blank"
                    rel="no-referrer"
                    className="w-full bg-rose-gold hover:bg-rose-gold-lt text-white font-sans font-semibold text-xs py-4 rounded-sm shadow-subtle transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>{t.whatsAppDirectBtn}</span>
                  </a>
                </div>

                <div className="text-[11px] text-slate-light leading-normal py-3">
                  <span>{t.contactClinicForChanges}</span>
                  <strong className="text-slate-deep font-semibold">+961 1 320 450</strong>
                </div>

              </div>
            )}

          </div>

          {/* Sticky target booking signals column (4 columns desktop) */}
          <div className="lg:col-span-4 lg:sticky lg:top-32 space-y-6">
            <div className="bg-slate-deep text-white rounded-lg p-6 relative overflow-hidden shadow-card">
              <h3 className={`font-serif text-lg font-semibold mb-4 border-b border-white/10 pb-3 ${
                isRtl ? 'text-right' : 'text-left'
              }`}>
                {isRtl ? 'ضمانات حجزك الصحي' : 'Clinical Booking Rules'}
              </h3>
              
              <ul className={`space-y-4 text-xs text-white/80 ${isRtl ? 'text-right' : 'text-left'}`}>
                <li className={`flex gap-2.5 items-start ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-gold shrink-0 mt-1.5" />
                  <span>
                    {isRtl ? 'جلسة تشخيص أولية مجانية تماماً للمرضى.' : 'The initial visual clinical check is 100% free with diagnostic cameras.'}
                  </span>
                </li>
                <li className={`flex gap-2.5 items-start ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-gold shrink-0 mt-1.5" />
                  <span>
                    {isRtl ? 'فترات انتظار قصيرة ومضمونة الحضور لنفس الأسبوع.' : 'Same-week reservation guarantees. No infinite waiting lines.'}
                  </span>
                </li>
                <li className={`flex gap-2.5 items-start ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-gold shrink-0 mt-1.5" />
                  <span>
                    {isRtl ? 'ركن سيارات مجاني كلياً داخل البرج الطبي.' : 'Free valet parking underneath tower basement.'}
                  </span>
                </li>
              </ul>
            </div>

            {/* Micro rating card backing the planner */}
            {step < 4 && (
              <div className={`bg-white border border-ivory-border/40 p-6 rounded-lg shadow-subtle ${isRtl ? 'text-right' : 'text-left'}`}>
                <div className={`flex gap-1 text-[#E2B755] mb-2 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                  {[...Array(5)].map((_, i) => <Check key={i} className="w-3 h-3 fill-current stroke-none" />)}
                </div>
                <p className="font-serif italic text-xs leading-relaxed text-slate-deep mb-3">
                  {isRtl 
                    ? '"الدكتور رياض دقيق للغاية وأمين علمياً، لا يقنعك سوى برغبات الطبيعة وصحة أسنانك، عيادة ممتازة."' 
                    : '"The staff held my hand throughout the process. Complete emotional comfort during veneers framing."'}
                </p>
                <span className="font-sans text-[10px] text-slate-light block">
                  — Lara M. Completed Veneers visit
                </span>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
