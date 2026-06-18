/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Language = 'en' | 'ar';

export interface Service {
  id: string;
  name: string;
  category: 'cosmetic' | 'restorative' | 'preventive' | 'orthodontics' | 'emergency';
  shortDescription: string;
  fullDescription: string;
  benefits: string[];
  startingPrice: string;
  duration: string;
  processSteps: { title: string; desc: string; duration: string }[];
  faqs: { q: string; a: string }[];
}

export interface Doctor {
  id: string;
  name: string;
  title: string;
  specialty: string;
  credentials: string[];
  education: { year: string; degree: string; institution: string }[];
  languages: string[];
  bio: string;
  personalNote: string;
  imageUrl: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  authorName: string;
  treatment: string;
  year: string;
  avatarUrl?: string;
  source: 'Google' | 'Facebook' | 'Direct';
}

export interface BeforeAfterItem {
  id: string;
  title: string;
  category: string;
  duration: string;
  doctorName: string;
  patientBackground: string;
  treatmentPlan: string;
  materials: string;
  beforeImg: string;
  afterImg: string;
}

export interface FAQItem {
  q: string;
  a: string;
}

export interface BookingDetails {
  serviceId: string;
  doctorId: string;
  date: string;
  timeSlot: string;
  fullName: string;
  phone: string;
  email: string;
  useWhatsApp: boolean;
  isNewPatient: boolean;
  lastVisitYear?: string;
  notes: string;
  sourceChannel: string;
  privacyAgreed: boolean;
}
