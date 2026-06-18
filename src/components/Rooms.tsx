/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Check, Info, Sparkles, Tv, Wifi, Dumbbell, ShieldAlert, BadgeInfo, Snowflake } from 'lucide-react';
import { ROOMS, HOTEL_DETAILS } from '../data';
import { Room } from '../types';

interface RoomsProps {
  lang: 'en' | 'mr';
  onBookRoom: (roomType: string) => void;
}

export default function Rooms({ lang, onBookRoom }: RoomsProps) {
  
  const getFeatureIcon = (amenity: string) => {
    const lowercase = amenity.toLowerCase();
    if (lowercase.includes('wi-fi')) return <Wifi className="h-4 w-4" />;
    if (lowercase.includes('tv') || lowercase.includes('smart tv')) return <Tv className="h-4 w-4" />;
    if (lowercase.includes('air conditioning')) return <Snowflake className="h-4 w-4 animate-spin" style={{ animationDuration: '60s' }} />;
    return <Check className="h-3.5 w-3.5" />;
  };

  return (
    <section id="rooms" className="py-20 bg-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold text-brand-600 uppercase tracking-widest block mb-2">
            {lang === 'en' ? 'OUR COZY ACCOMMODATIONS' : 'आरामदायी निवास व्यवस्था'}
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-stone-900 tracking-tight">
            {lang === 'en' ? 'Rooms & Real-Time Price Comparison' : 'खोल्या आणि दरांची तुलना'}
          </h2>
          <div className="w-16 h-1 bg-brand-500 mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-stone-600 max-w-xl mx-auto text-sm sm:text-base">
            {lang === 'en' 
              ? 'Book direct for top-tier service, or lock in the lowest online deal. Fully sanitised modern spaces perfect for couples, travelers, and families.'
              : 'थेट बुकिंग करून उत्कृष्ट सेवांचा आनंद घ्या किंवा सर्वात स्वस्त ऑनलाइन दर निवडा. कुटुंबासाठी आणि हायवे प्रवाशांसाठी पूर्णपणे रॅपिड सर्व्हिस.'
            }
          </p>
        </div>

        {/* Room grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {ROOMS.map((room) => (
            <div key={room.id} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between border border-stone-200/60 premium-card-hover group">
              
              {/* Image with badges */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/40 via-transparent to-transparent" />
                
                {/* Popularity/Deal Badge */}
                {room.id === 'deluxe-room' && (
                  <div className="absolute top-4 left-4 bg-emerald-600 text-white font-display text-[10px] uppercase font-bold tracking-wider px-3 py-1.5 rounded-full shadow flex items-center col-gap-1">
                    <Sparkles className="h-3.5 w-3.5 mr-1" />
                    <span>{lang === 'en' ? 'August Deal Super Saved' : 'सर्वोत्तम दर ऑफर'}</span>
                  </div>
                )}

                {/* Star rating info */}
                <div className="absolute bottom-4 left-4 bg-stone-900/80 backdrop-blur-xs text-white px-3 py-1 rounded-lg text-xs font-semibold flex items-center space-x-1">
                  <span>Capacity: {room.capacity} {lang === 'en' ? 'Guests' : 'व्यक्ती'}</span>
                </div>

                <div className="absolute bottom-4 right-4 bg-brand-500 text-white px-3 py-1 rounded-lg text-xs font-mono font-medium">
                  {room.size}
                </div>
              </div>

              {/* Title & Body content */}
              <div className="p-6 flex-grow">
                <h3 className="text-xl font-display font-extrabold text-stone-900 group-hover:text-brand-600 transition-colors">
                  {lang === 'en' ? room.name : room.nameMarathi}
                </h3>
                <span className="text-stone-400 text-xs tracking-tight uppercase font-mono block mt-0.5">{room.bedType}</span>
                
                <p className="mt-3 text-stone-600 text-xs sm:text-sm leading-relaxed">
                  {lang === 'en' ? room.description : room.descriptionMarathi}
                </p>

                {/* Key Amenities */}
                <div className="mt-5">
                  <h4 className="text-stone-500 text-[11px] font-bold tracking-wider uppercase mb-2.5">
                    {lang === 'en' ? 'In-Room Amenities' : 'रुममधील सुविधा'}
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {room.amenities.slice(0, 6).map((amenity, idx) => (
                      <div key={idx} className="flex items-center space-x-1.5 text-stone-600 text-[11px] sm:text-xs">
                        <span className="text-brand-500">{getFeatureIcon(amenity)}</span>
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Price comparison widget */}
              <div className="px-6 py-4 bg-stone-50 border-t border-stone-100">
                <span className="text-stone-400 text-[10px] font-extrabold uppercase tracking-widest block mb-2 text-center">
                  {lang === 'en' ? 'Aug 11-12 Price Comparison (Per Night)' : 'किंमत तुलना (किमान प्रति रात्र दर)'}
                </span>

                <div className="grid grid-cols-3 gap-2 text-center mb-4">
                  {/* Agoda price */}
                  <div className="bg-blue-50 hover:bg-blue-100/70 border border-blue-100 rounded-xl p-2 transition-all">
                    <span className="block text-[8px] font-bold text-blue-500 uppercase tracking-wide">Agoda</span>
                    <span className="block text-sm font-black text-blue-900 font-mono">₹{room.priceAgoda.toLocaleString('en-IN')}</span>
                    <span className="block text-[8px] font-medium text-emerald-600">{lang === 'en' ? 'Free Cancel' : 'मोफत रद्द'}</span>
                  </div>

                  {/* Official Direct booking price */}
                  <div className="bg-brand-100/50 hover:bg-brand-100 border border-brand-200 rounded-xl p-2 transition-all relative">
                    <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-brand-600 text-[8px] text-white font-bold px-1 rounded whitespace-nowrap">
                      {lang === 'en' ? 'DIRECT' : 'थेट'}
                    </span>
                    <span className="block text-[8px] font-bold text-brand-700 uppercase tracking-wide">Official</span>
                    <span className="block text-sm font-bold text-stone-900 font-mono">₹{room.priceOfficial.toLocaleString('en-IN')}</span>
                    <span className="block text-[8px] text-stone-500">{lang === 'en' ? 'No Extra Fees' : 'थेट सेवा'}</span>
                  </div>

                  {/* Yatra price */}
                  <div className="bg-orange-50 hover:bg-orange-100/70 border border-orange-100 rounded-xl p-2 transition-all">
                    <span className="block text-[8px] font-bold text-orange-500 uppercase tracking-wide">Yatra</span>
                    <span className="block text-sm font-bold text-stone-700 font-mono">₹{room.priceYatra.toLocaleString('en-IN')}</span>
                    <span className="block text-[8px] text-stone-400">{lang === 'en' ? 'Available' : 'उपलब्ध'}</span>
                  </div>
                </div>

                {/* Direct action button */}
                <button
                  onClick={() => onBookRoom(room.name)}
                  className="w-full bg-stone-900 hover:bg-brand-600 text-white hover:text-white hover:cursor-pointer transition-all duration-300 font-display text-xs font-bold uppercase tracking-wider py-2.5 rounded-lg text-center"
                >
                  {lang === 'en' ? 'Book Direct / Check Availability' : 'थेट चौकशी करा'}
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Informational tip */}
        <div className="mt-12 bg-white rounded-xl border border-stone-200 p-5 flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-4 max-w-4xl mx-auto">
          <div className="p-3 bg-brand-100 rounded-lg text-brand-500">
            <BadgeInfo className="h-6 w-6" id="room-info-icon" />
          </div>
          <div>
            <h4 className="font-display font-bold text-stone-950 text-sm">
              {lang === 'en' ? 'Important Guest Information' : 'ग्राहकांसाठी महत्त्वाची माहिती'}
            </h4>
            <p className="text-stone-600 text-xs mt-1">
              {lang === 'en' 
                ? 'Standard check-in starts at 12:00 PM and check-out finishes at 12:00 PM. Guests are required to carry a valid government identification card (Aadhaar or Passport) during arrival.'
                : 'प्रवेशाची वेळ दुपारी १२:०० आणि निर्गमनाची वेळ दुपारी १२:०० वाजताची आहे. बुकिंगच्या वेळी सरकारी ओळखपत्र (आधार किंवा पासपोर्ट) जवळ बाळगणे आवश्यक आहे.'
              }
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
