/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageSquare, Shield, Smile, Send } from 'lucide-react';
import { Language } from '../types';
import { generalTranslations } from '../data/translations';

interface ContactProps {
  language: Language;
}

export default function Contact({ language }: ContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    treatment: 'General Query',
    message: '',
    verificationCode: '' // honeypot
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const t = generalTranslations[language];
  const isRtl = language === 'ar';

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert(isRtl ? 'يرجى ملء الحقول المطلوبة لضمان إرسال ناجح.' : 'Please fill all required fields before sending.');
      return;
    }
    
    // Honeypot spam blocker trigger
    if (formData.verificationCode !== '') {
      return; // Silent discard bot trigger
    }

    setLoading(true);
    // Simulate API pipeline transmission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({
        name: '',
        phone: '',
        email: '',
        treatment: 'General Query',
        message: '',
        verificationCode: ''
      });
    }, 1500);
  };

  const contactMethods = [
    {
      id: 'phone',
      title: t.callUsLabel,
      value: '+961 1 320 450',
      actionLabel: isRtl ? 'اتصال مباشر' : 'Call Directly',
      linkUrl: 'tel:+9611320450',
      icon: Phone
    },
    {
      id: 'whatsapp',
      title: t.whatsappLabel,
      value: 'Message us on WhatsApp',
      actionLabel: isRtl ? 'تواصل معي' : 'WhatsApp Us',
      linkUrl: 'https://wa.me/9611320450',
      icon: MessageSquare
    },
    {
      id: 'email',
      title: t.emailUsLabel,
      value: 'hello@saaddentalclinic.me',
      actionLabel: isRtl ? 'مراسلة البريد' : 'Send Email',
      linkUrl: 'mailto:hello@saaddentalclinic.me',
      icon: Mail
    }
  ];

  return (
    <section id="contact-details" className="py-20 bg-ivory">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Editorial Subtitle Headers */}
        <div className={`max-w-3xl mb-16 ${isRtl ? 'text-right' : 'text-left'}`}>
          <span className="font-sans font-semibold text-[11px] uppercase tracking-[0.2em] text-rose-gold block mb-3">
            {t.contactOverline}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-slate-deep font-light mb-4">
            {t.contactTitle}
          </h2>
          <p className="font-sans text-slate-light text-[15px] sm:text-[16px]">
            {isRtl ? 'نحن متاحون للرد على استفسارات أسنانك وتنسيق الحضور من الإثنين وحتى السبت.' : 'Our clinical coordinators response average is under 2 business hours during operations.'}
          </p>
        </div>

        {/* Form and info details layout grid split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left panel information, address, hours columns (5 columns) */}
          <div className={`lg:col-span-5 space-y-8 ${isRtl ? 'lg:order-last text-right' : 'text-left'}`}>
            
            {/* Address cards */}
            <div className="bg-white border border-ivory-border/40 p-6 rounded-lg shadow-subtle">
              <div className={`flex gap-3 mb-4 ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}>
                <MapPin className="w-5 h-5 text-rose-gold shrink-0 mt-1" />
                <div>
                  <h4 className="font-serif text-[17px] font-semibold text-slate-deep">
                    {t.addressLabel}
                  </h4>
                  <p className="font-sans text-sm text-slate-light leading-relaxed mt-2">
                    {t.addressText}
                  </p>
                </div>
              </div>

              {/* Free valet parking specific notification details */}
              <div className={`border-t border-ivory-border/30 pt-4 mt-4 bg-rose-gold-bg/34 p-4 rounded ${isRtl ? 'text-right' : 'text-left'}`}>
                <h5 className="font-sans font-semibold text-xs text-rose-gold uppercase tracking-wider mb-1">
                  {t.parkingTitle}
                </h5>
                <p className="font-sans text-[11px] text-slate-mid leading-relaxed">
                  {t.parkingText}
                </p>
              </div>
            </div>

            {/* Operating Hours card */}
            <div className="bg-white border border-ivory-border/40 p-6 rounded-lg shadow-subtle">
              <div className={`flex gap-3 mb-4 ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}>
                <Clock className="w-5 h-5 text-rose-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif text-[17px] font-semibold text-slate-deep">
                    {t.openingHours}
                  </h4>
                  <div className="mt-3 space-y-1.5 text-sm text-slate-light">
                    <p className="font-sans">{t.weekdays}</p>
                    <p className="font-sans">{t.saturdays}</p>
                    <p className="font-sans ">{t.sundays}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Micro linguistic block */}
            <div className={`bg-slate-deep text-white/90 p-6 rounded-lg shadow-subtle ${isRtl ? 'text-right' : 'text-left'}`}>
              <div className={`flex gap-3 ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}>
                <Smile className="w-5 h-5 text-rose-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif text-[15px] font-semibold">
                    {isRtl ? 'استشارات ثنائية وثلاثية اللغات' : 'Bilingual Specialized Care'}
                  </h4>
                  <p className="font-sans text-xs text-white/70 leading-relaxed mt-1.5">
                    {isRtl 
                      ? 'لراحة أقصى، عيادتنا تتقن التواصل وتوفير كافة التقارير الطبية باللغات العربية، الإنجليزية، والفرنسية.' 
                      : 'Our clinical staff are fully bilingual, welcoming consultations in English, Arabic, and French according to your preference.'}
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Right panel general message form block (7 columns) */}
          <div className="lg:col-span-7 bg-white border border-ivory-border/45 rounded-lg p-8 shadow-card flex flex-col justify-between">
            <div>
              <h3 className={`font-serif text-2xl text-slate-deep font-light mb-6 ${isRtl ? 'text-right' : 'text-left'}`}>
                {t.formHeading}
              </h3>

              {submitted ? (
                <div className="bg-success/5 border border-success/20 rounded p-8 text-center my-6 py-12 animate-slide-in">
                  <div className="w-12 h-12 bg-success text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-lg">
                    ✓
                  </div>
                  <h4 className="font-serif text-xl text-slate-deep font-semibold mb-2">
                    {isRtl ? 'تم استقبال استشارتك بنجاح' : 'Message Received'}
                  </h4>
                  <p className="font-sans text-sm text-slate-light leading-relaxed max-w-md mx-auto">
                    {t.formSuccess}
                  </p>
                </div>
              ) : (
                <form id="contact-general-form" onSubmit={handleSubmit} className="space-y-6">
                  {/* Honeypot spam capture */}
                  <input
                    type="text"
                    name="verificationCode"
                    value={formData.verificationCode}
                    onChange={handleInputChange}
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className={`block font-sans text-[10px] font-semibold text-slate-mid uppercase tracking-wider mb-2 ${isRtl ? 'text-right' : 'text-left'}`}>
                        {isRtl ? 'الأسم الكامل *' : 'Your Name *'}
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Lara Mansour"
                        className={`w-full bg-ivory-warm border border-ivory-border hover:border-slate-light/60 transition-colors duration-200 rounded p-3.5 font-sans text-sm text-slate-deep ${
                          isRtl ? 'text-right' : 'text-left'
                        }`}
                      />
                    </div>

                    <div>
                      <label className={`block font-sans text-[10px] font-semibold text-slate-mid uppercase tracking-wider mb-2 ${isRtl ? 'text-right' : 'text-left'}`}>
                        {isRtl ? 'رقم الهاتف الخلوي *' : 'Phone Number *'}
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+961 XX XXX XXX"
                        className={`w-full bg-ivory-warm border border-ivory-border hover:border-slate-light/60 transition-colors duration-200 rounded p-3.5 font-sans text-sm text-slate-deep ${
                          isRtl ? 'text-right' : 'text-left'
                        }`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={`block font-sans text-[10px] font-semibold text-slate-mid uppercase tracking-wider mb-2 ${isRtl ? 'text-right' : 'text-left'}`}>
                      {isRtl ? 'البريد الإلكتروني *' : 'Email Address *'}
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. hello@saadclinic.me"
                      className={`w-full bg-ivory-warm border border-ivory-border hover:border-slate-light/60 transition-colors duration-200 rounded p-3.5 font-sans text-sm text-slate-deep ${
                        isRtl ? 'text-right' : 'text-left'
                      }`}
                    />
                  </div>

                  <div>
                    <label className={`block font-sans text-[10px] font-semibold text-slate-mid uppercase tracking-wider mb-2 ${isRtl ? 'text-right' : 'text-left'}`}>
                      {t.subjectLabel}
                    </label>
                    <select
                      name="treatment"
                      value={formData.treatment}
                      onChange={handleInputChange}
                      className={`w-full bg-ivory-warm border border-ivory-border hover:border-slate-light/60 cursor-pointer rounded p-3.5 font-sans text-sm text-slate-deep ${
                        isRtl ? 'text-right' : 'text-left'
                      }`}
                    >
                      {t.subjectOptions.map((opt, i) => (
                        <option key={i} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className={`block font-sans text-[10px] font-semibold text-slate-mid uppercase tracking-wider mb-2 ${isRtl ? 'text-right' : 'text-left'}`}>
                      {isRtl ? 'رسالتك تفصيلياً *' : 'Detail of your inquiry *'}
                    </label>
                    <textarea
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={4}
                      placeholder={t.messagePlaceholder}
                      className={`w-full bg-ivory-warm border border-ivory-border hover:border-slate-light/60 transition-colors duration-200 rounded p-3.5 font-sans text-sm text-slate-deep resize-y ${
                        isRtl ? 'text-right' : 'text-left'
                      }`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-rose-gold hover:bg-rose-gold-lt text-white font-sans font-semibold text-sm py-4 rounded-sm shadow-subtle hover:shadow-hover transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
                  >
                    <span>{loading ? t.loading : t.submit}</span>
                    <Send className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
                  </button>

                </form>
              )}
            </div>

            {/* Direct utility contact loops backing quick phone dialups */}
            <div className={`mt-8 border-t border-ivory-border/40 pt-6 grid grid-cols-1 sm:grid-cols-3 gap-4`}>
              {contactMethods.map((m) => {
                const MetIcon = m.icon;
                return (
                  <a
                    key={m.id}
                    href={m.linkUrl}
                    target="_blank"
                    rel="no-referrer"
                    className={`bg-ivory hover:bg-ivory-warm rounded p-4 border border-ivory-border/30 shadow-subtle transition-all duration-200 flex flex-col justify-between h-[100px] ${
                      isRtl ? 'text-right' : 'text-left'
                    }`}
                  >
                    <div className={`flex items-center gap-2 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                      <MetIcon className="w-4 h-4 text-rose-gold shrink-0" />
                      <span className="text-[10px] uppercase font-semibold text-slate-mid tracking-wider block">
                        {m.title}
                      </span>
                    </div>
                    <span className="font-sans text-[11px] text-slate-deep font-semibold mt-auto block text-ellipsis overflow-hidden whitespace-nowrap">
                      {m.actionLabel} &rarr;
                    </span>
                  </a>
                );
              })}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
