/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Program {
  id: string;
  title: string;
  description: string;
  iconName: string; // Used to dynamically map Lucide icons
  longDescription: string;
  impactMetrics: string;
  keyHighlights: string[];
  imageUrl: string;
}

export interface ImpactStat {
  id: string;
  value: string;
  label: string;
  description: string;
  iconName: string;
}

export interface SuccessStory {
  id: string;
  name: string;
  age: number;
  title: string;
  story: string;
  transformation: string;
  imageUrl: string;
  currentStatus: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'education' | 'healthcare' | 'shelter' | 'recreation' | 'skills';
  imageUrl: string;
  description: string;
}

export interface QuoteItem {
  quote: string;
  author: string;
  tagline: string;
}

export interface UpcomingEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  category: 'fundraiser' | 'workshop' | 'drive' | 'community';
  capacity: number;
}

export interface DonationOption {
  amount: number;
  label: string;
  impactDescription: string;
  isPopular?: boolean;
}

export interface VolunteerApplication {
  fullName: string;
  email: string;
  phone: string;
  programOfInterest: string;
  availability: string;
  skills: string;
  motivation: string;
}

export interface DonationSubmission {
  amount: number;
  customAmount?: string;
  donorName: string;
  donorEmail: string;
  frequency: 'once' | 'monthly' | 'annually';
  paymentMethod: 'card' | 'paypal' | 'bank';
  isAnonymous: boolean;
}
