/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ShieldCheck, Flame, Star, Calendar, Users, Building, Percent } from 'lucide-react';
import { HOTEL_DETAILS, IMAGES } from '../data';

interface HeroProps {
  lang: 'en' | 'mr';
  onCheckAvailability: (bookingData: { checkIn: string; checkOut: string; guests: number }) => void;
}

export default function Hero({ lang, onCheckAvailability }: HeroProps) {
  // Setup dates as specified in prompt (Aug 11, Aug 12)
  const [checkIn, setCheckIn] = useState('2026-08-11');
  const [checkOut, setCheckOut] = useState('2026-08-12');
  const [guests, setGuests] = useState(2);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCheckAvailability({ checkIn, checkOut, guests });
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-stone-950 overflow-hidden pt-20">
      
      {/* Background Image with Dark Professional Zoom/Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={IMAGES.facade}
          alt="Hotel Sangam Facade"
          className="w-full h-full object-cover object-center opacity-40 scale-105 animate-pulse"
          style={{ animationDuration: '8s' }}
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/60 to-stone-950/80" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 flex flex-col items-center text-center">
        
        {/* Rating/Location Badges */}
        <div className="inline-flex items-center space-x-2 bg-brand-500/20 border border-brand-500/30 px-4 py-2 rounded-full mb-6 animate-fade-in">
          <Star className="h-4 w-4 text-brand-500 fill-brand-500" />
          <span className="text-brand-100 font-display text-xs sm:text-sm font-semibold uppercase tracking-wider">
            {lang === 'en' ? '3-Star Premium Hotel & Restaurant' : '३-स्टार प्रीमियम हॉटेल आणि रेस्टॉरंट'}
          </span>
          <span className="w-1.5 h-1.5 bg-brand-500 rounded-full" />
          <span className="text-white text-xs sm:text-sm font-mono font-medium">4.0 ★ (5,870 Reviews)</span>
        </div>

        {/* Title Headlines */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold text-white tracking-tight leading-none mb-4 max-w-4xl">
          {lang === 'en' ? (
            <>
              Experience Premium Comfort at <span className="text-brand-500">Hotel Sangam</span>
            </>
          ) : (
            <>
              <span className="text-brand-500">हॉटेल संगम</span> मध्ये आपले सप्रेम स्वागत आहे
            </>
          )}
        </h1>
        
        <p className="text-lg sm:text-xl text-stone-300 font-light max-w-2xl mb-12">
          {lang === 'en' 
            ? 'Strategically located near Kolhapur Naka in Malkapur along the Pune-Bangalore highway (NH 4). Tidy beds, delicious local meals, and direct rates.'
            : 'पुणे-बंगळुरू हायवे (मळकापूर, कोल्हापूर नाक्याजवळ) वरील प्रवाशांचे आवडते निवासस्थान. स्वच्छ खोल्या आणि चवदार कोल्हापुरी जेवण.'
          }
        </p>

        {/* Dynamic Rate Comparison / Availability Search Panel */}
        <div className="w-full max-w-4xl bg-white rounded-2xl shadow-2xl p-6 md:p-8 text-left border border-stone-100 animate-slide-up">
          <h2 className="font-display font-bold text-lg md:text-xl text-stone-900 mb-6 flex items-center space-x-2">
            <Building className="h-5 w-5 text-brand-600" />
            <span>{lang === 'en' ? 'Find and Compare Room Rates' : 'दर तपासा आणि थेट बचत करा'}</span>
          </h2>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            
            {/* Check In Date */}
            <div className="flex flex-col space-y-1.5">
              <label className="text-xs font-bold text-stone-500 uppercase tracking-wider flex items-center space-x-1.5">
                <Calendar className="h-3.5 w-3.5 text-brand-600" />
                <span>{lang === 'en' ? 'Check In' : 'प्रवेश तारीख'}</span>
              </label>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full border border-stone-200 rounded-xl px-4 py-3 text-stone-800 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-brand-500"
                required
              />
            </div>

            {/* Check Out Date */}
            <div className="flex flex-col space-y-1.5">
              <label className="text-xs font-bold text-stone-500 uppercase tracking-wider flex items-center space-x-1.5">
                <Calendar className="h-3.5 w-3.5 text-brand-600" />
                <span>{lang === 'en' ? 'Check Out' : 'निर्गमन तारीख'}</span>
              </label>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full border border-stone-200 rounded-xl px-4 py-3 text-stone-800 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-brand-500"
                required
              />
            </div>

            {/* Guests Number */}
            <div className="flex flex-col space-y-1.5">
              <label className="text-xs font-bold text-stone-500 uppercase tracking-wider flex items-center space-x-1.5">
                <Users className="h-3.5 w-3.5 text-brand-600" />
                <span>{lang === 'en' ? 'Guests' : 'प्रवासी संख्या'}</span>
              </label>
              <select
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full border border-stone-200 rounded-xl px-4 py-3 text-stone-800 text-sm font-semibold bg-white focus:outline-none focus:ring-2 focus:ring-brand-500"
              >
                <option value={1}>{lang === 'en' ? '1 Adult' : '१ प्रौढ'}</option>
                <option value={2}>{lang === 'en' ? '2 Guests' : '२ व्यक्ती'}</option>
                <option value={3}>{lang === 'en' ? '3 Guests' : '३ व्यक्ती'}</option>
                <option value={4}>{lang === 'en' ? '4 Guests' : '४ व्यक्ती'}</option>
                <option value={5}>{lang === 'en' ? 'Family Suite' : 'मोठं कुटुंब (५+)'}</option>
              </select>
            </div>

            {/* Action Search Button */}
            <div>
              <button
                type="submit"
                className="w-full bg-brand-500 hover:bg-brand-600 text-white font-display text-sm font-bold tracking-wide uppercase px-6 py-3.5 rounded-xl shadow-lg shadow-brand-500/20 hover:cursor-pointer transition-all hover:shadow-brand-600/30 flex items-center justify-center space-x-2"
              >
                <span>{lang === 'en' ? 'Check Rates' : 'खोल्या तपासा'}</span>
              </button>
            </div>

          </form>

          {/* Quick Real-Time Pricing comparison bar */}
          <div className="mt-6 pt-6 border-t border-stone-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center space-x-2 text-stone-600 text-xs sm:text-sm font-medium">
              <Percent className="h-4 w-4 text-emerald-600" />
              <span>
                {lang === 'en' 
                  ? 'Aug 11-12 Rate Comparison (1 Night, Double AC Room):' 
                  : '११-१२ ऑगस्टचे रूम दर (१ रात्र, २ व्यक्ती, डिलक्स एसी):'
                }
              </span>
            </div>
            
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {/* Compare Official */}
              <div className="flex items-center space-x-1.5 bg-stone-50 border border-stone-200 px-3 py-1.5 rounded-lg">
                <span className="text-[10px] font-bold text-stone-400 tracking-wider uppercase">Direct</span>
                <span className="font-mono text-xs font-bold text-stone-900">₹2,337</span>
                <span className="text-[10px] font-semibold text-brand-600 flex items-center">
                  <ShieldCheck className="h-3 w-3 inline -mt-0.5 mr-0.5" /> Best Service
                </span>
              </div>

              {/* Compare Agoda */}
              <div className="flex items-center space-x-1.5 bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-lg relative">
                <span className="absolute -top-2 right-1.5 bg-rose-500 text-[8px] text-white font-black px-1 rounded">
                  {lang === 'en' ? 'LOWEST' : 'स्वस्त'}
                </span>
                <span className="text-[10px] font-bold text-blue-500 tracking-wider uppercase">Agoda</span>
                <span className="font-mono text-xs font-black text-blue-900">₹1,602</span>
              </div>

              {/* Compare Yatra */}
              <div className="flex items-center space-x-1.5 bg-orange-50 border border-orange-100 px-3 py-1.5 rounded-lg">
                <span className="text-[10px] font-bold text-orange-400 tracking-wider uppercase">Yatra</span>
                <span className="font-mono text-xs font-bold text-orange-900">₹2,403</span>
              </div>
            </div>
          </div>

          <div className="mt-3 text-[11px] text-stone-400 flex items-center justify-end space-x-3">
            <span>• Free Cancellation until 9 Aug</span>
            <span>• Free High-Speed Wi-Fi Include</span>
          </div>

        </div>

      </div>
    </div>
  );
}
