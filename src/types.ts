/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Room {
  id: string;
  name: string;
  nameMarathi: string;
  description: string;
  descriptionMarathi: string;
  priceOfficial: number;
  priceAgoda: number;
  priceYatra: number;
  image: string;
  amenities: string[];
  capacity: number; // Max guests
  size: string; // e.g., "250 sq. ft."
  bedType: string; // e.g., "Queen Bed"
  stars: number;
}

export interface Review {
  id: string;
  authorName: string;
  rating: number; // 1-5
  date: string;
  text: string;
  textMarathi?: string;
  responseByHotel?: string;
  isVerified: boolean;
  source: 'Google' | 'Direct' | 'Agoda' | 'Yatra';
  helpfulCount: number;
}

export interface BookingInquiry {
  id: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  roomType: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  notes?: string;
  totalPrice: number;
  sourceChannel: string;
  bookingRef: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  date: string;
}
