/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { X, Calendar, User, Phone, Mail, FileText, Check, ShieldCheck, Star } from 'lucide-react';
import { ROOMS, HOTEL_DETAILS } from '../data';
import { BookingInquiry } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: 'en' | 'mr';
  selectedRoomName?: string;
  initialDates?: { checkIn: string; checkOut: string; guests: number };
}

export default function BookingModal({ isOpen, onClose, lang, selectedRoomName, initialDates }: BookingModalProps) {
  const [roomChoice, setRoomChoice] = useState('');
  const [checkIn, setCheckIn] = useState('2026-08-11');
  const [checkOut, setCheckOut] = useState('2026-08-12');
  const [guests, setGuests] = useState(2);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<BookingInquiry | null>(null);

  // Sync chosen room name & initial dates on mount/update
  useEffect(() => {
    if (selectedRoomName) {
      setRoomChoice(selectedRoomName);
    } else if (ROOMS.length > 0) {
      setRoomChoice(ROOMS[0].name);
    }

    if (initialDates) {
      setCheckIn(initialDates.checkIn);
      setCheckOut(initialDates.checkOut);
      setGuests(initialDates.guests);
    }
  }, [selectedRoomName, initialDates, isOpen]);

  if (!isOpen) return null;

  const currentRoom = ROOMS.find(r => r.name === roomChoice) || ROOMS[0];

  const calculateDays = () => {
    try {
      const start = new Date(checkIn);
      const end = new Date(checkOut);
      const diffTime = Math.abs(end.getTime() - start.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return isNaN(diffDays) || diffDays <= 0 ? 1 : diffDays;
    } catch (e) {
      return 1;
    }
  };

  const nightsCount = calculateDays();
  const totalPrice = currentRoom.priceOfficial * nightsCount;

  const handleCreateBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestPhone.trim()) return;

    setSubmitting(true);

    const bookingRef = `SNGM-${Date.now().toString().slice(-4)}-${Math.floor(Math.random() * 900 + 100)}`;
    
    const newInquiry: BookingInquiry = {
      id: `book-${Date.now()}`,
      checkIn,
      checkOut,
      guests,
      roomType: currentRoom.name,
      guestName: guestName.trim(),
      guestEmail: guestEmail.trim() || 'walkin@customer.com',
      guestPhone: guestPhone.trim(),
      notes: notes.trim() || undefined,
      totalPrice,
      sourceChannel: 'Official Site',
      bookingRef
    };

    setTimeout(() => {
      // Save locally to represent backend database persistence
      const currentBookings = localStorage.getItem('sangam_room_bookings') || '[]';
      try {
        const parsed = JSON.parse(currentBookings);
        parsed.push(newInquiry);
        localStorage.setItem('sangam_room_bookings', JSON.stringify(parsed));
      } catch (e) {
        localStorage.setItem('sangam_room_bookings', JSON.stringify([newInquiry]));
      }

      setSubmitting(false);
      setReceipt(newInquiry);
    }, 1500);
  };

  const handleResetModal = () => {
    setReceipt(null);
    setGuestName('');
    setGuestEmail('');
    setGuestPhone('');
    setNotes('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      
      {/* Backdrop */}
      <div 
        onClick={handleResetModal}
        className="fixed inset-0 bg-stone-900/60 backdrop-blur-sm transition-opacity" 
      />

      {/* Main Container */}
      <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl max-w-2xl w-full z-10 border border-stone-200 animate-slide-up">
        
        {/* Header banner */}
        <div className="bg-brand-900 text-white p-6 flex justify-between items-center relative">
          <div>
            <h3 className="font-display font-extrabold text-xl text-brand-100 flex items-center space-x-2">
              <span>{lang === 'en' ? 'Direct Booking Inquiry' : 'थेट रूम बुकिंग चौकशी'}</span>
            </h3>
            <span className="text-[11px] text-brand-500 font-bold uppercase tracking-wider block mt-0.5">
              {HOTEL_DETAILS.name} • {HOTEL_DETAILS.nameMarathi}
            </span>
          </div>

          <button 
            onClick={handleResetModal}
            className="text-stone-300 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full hover:cursor-pointer transition-all"
            aria-label="Close booking modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Content - Receipt View OR Inquiry Form */}
        {receipt ? (
          <div className="p-6 md:p-8 text-center text-stone-850 space-y-6">
            <div className="h-16 w-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-600 mb-4 animate-scale-up">
              <Check className="h-8 w-8 stroke-[3]" />
            </div>

            <div>
              <h4 className="font-display font-black text-2xl text-stone-900">
                {lang === 'en' ? 'Inquiry Sent Successfully!' : 'बुकिंग चौकशी यशस्वीरित्या पाठवली!'}
              </h4>
              <p className="text-stone-600 text-xs sm:text-sm mt-2 max-w-md mx-auto">
                {lang === 'en' 
                  ? 'Your direct room reservation request is registered under the following reference. Our front desk coordinator will hold the rate and call you in minutes.'
                  : 'तुमचे रूम आरक्षण आणि सर्वोत्तम दरासाठी थेट संपर्क नोंदवला गेला आहे. आमचे मॅनेजर काही मिनिटांत तुम्हाला कॉल करतील.'
                }
              </p>
            </div>

            {/* Receipt Summary Grid */}
            <div className="bg-stone-50 border border-stone-200 rounded-2xl p-5 text-left text-xs space-y-3 font-medium">
              <div className="flex justify-between border-b border-stone-200/60 pb-2">
                <span className="text-stone-500 uppercase tracking-wide text-[10px]">Reference Code:</span>
                <span className="font-mono font-bold text-stone-950">{receipt.bookingRef}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-400">Guest Name:</span>
                <span className="text-stone-900 font-bold">{receipt.guestName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-400">Room Category:</span>
                <span className="text-stone-900 font-bold">{receipt.roomType}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-stone-100 text-[11px]">
                <div>
                  <span className="text-stone-400 block uppercase text-[9px] tracking-wider">Check In</span>
                  <span className="font-semibold text-stone-900 block">{receipt.checkIn}</span>
                </div>
                <div>
                  <span className="text-stone-400 block uppercase text-[9px] tracking-wider">Check Out</span>
                  <span className="font-semibold text-stone-900 block">{receipt.checkOut}</span>
                </div>
              </div>
              <div className="flex justify-between pt-2 border-t border-stone-100">
                <span className="text-stone-400">Total Duration:</span>
                <span className="text-stone-900 font-semibold">{nightsCount} Node Night(s) | {receipt.guests} Guest(s)</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-dashed border-stone-200 font-display text-sm font-extrabold text-stone-950">
                <span>Total Due on Arrival:</span>
                <span className="text-brand-600 font-mono text-base">₹{receipt.totalPrice.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <div className="flex items-center justify-center space-x-2 text-[11px] text-emerald-600 font-extrabold bg-emerald-50 rounded-xl py-2">
              <ShieldCheck className="h-4 w-4" />
              <span>{lang === 'en' ? 'Direct rate locked in. Pay at the hotel on check-in!' : 'थेट दर आरक्षित केला आहे. आगमन वेळेवर पैसे भरा!'}</span>
            </div>

            <button
              onClick={handleResetModal}
              className="lg:w-1/2 bg-stone-900 hover:bg-brand-600 text-white font-display text-xs font-bold uppercase tracking-wider py-3 rounded-xl hover:cursor-pointer transition-colors mt-4"
            >
              <span>{lang === 'en' ? 'Navigate Back' : 'परत जा'}</span>
            </button>
          </div>
        ) : (
          <form onSubmit={handleCreateBooking} className="p-6 md:p-8 space-y-4">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Room category selector */}
              <div>
                <label className="text-[10px] text-stone-500 font-bold uppercase tracking-wider block mb-1">
                  {lang === 'en' ? 'Select Room Type' : 'खोलीचा प्रकार निवडा'}
                </label>
                <select
                  value={roomChoice}
                  onChange={(e) => setRoomChoice(e.target.value)}
                  className="w-full border border-stone-200 rounded-lg text-xs leading-none p-3 bg-white text-stone-850 font-bold focus:outline-none focus:ring-2 focus:ring-brand-500"
                >
                  {ROOMS.map(room => (
                    <option key={room.id} value={room.name}>
                      {lang === 'en' ? room.name : room.nameMarathi} (₹{room.priceOfficial}/N)
                    </option>
                  ))}
                </select>
              </div>

              {/* Guest Count */}
              <div>
                <label className="text-[10px] text-stone-500 font-bold uppercase tracking-wider block mb-1">
                  {lang === 'en' ? 'Number of Guests' : 'प्रवाशांची संख्या'}
                </label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full border border-stone-200 rounded-lg text-xs leading-none p-3 bg-white text-stone-850 focus:outline-none focus:ring-2 focus:ring-brand-500"
                >
                  <option value={1}>1 Guest</option>
                  <option value={2}>2 Guests (Standard)</option>
                  <option value={3}>3 Guests</option>
                  <option value={4}>4 Guests (Family Suite)</option>
                </select>
              </div>
            </div>

            {/* Check-In and Check-Out Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] text-stone-500 font-bold uppercase tracking-wider block mb-1">
                  {lang === 'en' ? 'Check In Date' : 'प्रवेश तारीख'}
                </label>
                <input
                  type="date"
                  required
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full border border-stone-200 rounded-lg text-xs p-2.5 text-stone-800 focus:outline-none focus:ring-2 focus:ring-brand-500 font-semibold"
                />
              </div>

              <div>
                <label className="text-[10px] text-stone-500 font-bold uppercase tracking-wider block mb-1">
                  {lang === 'en' ? 'Check Out Date' : 'निर्गमन तारीख'}
                </label>
                <input
                  type="date"
                  required
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full border border-stone-200 rounded-lg text-xs p-2.5 text-stone-800 focus:outline-none focus:ring-2 focus:ring-brand-500 font-semibold"
                />
              </div>
            </div>

            {/* Guest Personal Information */}
            <div className="border-t border-stone-100 pt-4 mt-2 space-y-3.5">
              <h4 className="font-display font-bold text-xs uppercase tracking-wider text-stone-500">
                {lang === 'en' ? 'Guest Personal Details' : 'प्रवाशाची वैयक्तिक माहिती'}
              </h4>

              {/* Guest name */}
              <div>
                <label className="text-[10px] text-stone-500 font-bold uppercase block mb-1">
                  {lang === 'en' ? 'Full Name' : 'नाव'}
                </label>
                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder={lang === 'en' ? 'Enter first & last name' : 'पहिले नाव आणि आडनाव'}
                  className="w-full border border-stone-200 rounded-lg text-xs p-2.5 text-stone-800 focus:outline-none focus:ring-2 focus:ring-brand-500 font-semibold"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Guest Email */}
                <div>
                  <label className="text-[10px] text-stone-400 font-bold uppercase block mb-1">
                    {lang === 'en' ? 'Email Address' : 'ईमेल'}
                  </label>
                  <input
                    type="email"
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    placeholder="name@gmail.com"
                    className="w-full border border-stone-200 rounded-lg text-xs p-2.5 text-stone-800 focus:outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>

                {/* Guest Phone */}
                <div>
                  <label className="text-[10px] text-stone-500 font-bold uppercase block mb-1">
                    {lang === 'en' ? 'Phone Line' : 'मोबाईल क्रमांक'}
                  </label>
                  <input
                    type="tel"
                    required
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    placeholder="e.g., 0987654321"
                    className="w-full border border-stone-200 rounded-lg text-xs p-2.5 text-stone-850 focus:outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>
              </div>

              {/* Special notes */}
              <div>
                <label className="text-[10px] text-stone-400 font-bold uppercase block mb-1">
                  {lang === 'en' ? 'Special Requests (Optional)' : 'काही विशेष विनंती (उदा. उशिरा आगमन, अतिरिक्त गादी)'}
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={lang === 'en' ? 'e.g. late night arriving, early morning taxi help' : 'उदा. उशिरा आगमन होणार, शुद्ध पाणी व्यवस्था'}
                  className="w-full border border-stone-200 rounded-lg text-xs p-2.5 text-stone-800 focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
            </div>

            {/* Calculations Card Footer */}
            <div className="bg-stone-100 rounded-2xl p-4 mt-4 flex justify-between items-center text-xs">
              <div>
                <span className="block text-stone-500 font-medium">
                  Rate Summary ({nightsCount} Night(s)):
                </span>
                <span className="block text-[10px] text-emerald-600 font-bold">
                  • Free Cancellation included
                </span>
              </div>
              <div className="text-right">
                <span className="block font-mono text-lg font-black text-stone-900">
                  ₹{totalPrice.toLocaleString('en-IN')}
                </span>
                <span className="block text-[9px] text-stone-400">Due on arrival at check-in desk</span>
              </div>
            </div>

            {/* Submit direct Button */}
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-brand-600 hover:bg-brand-700 disabled:bg-stone-300 text-white font-display text-xs font-bold uppercase tracking-wider py-4 rounded-xl shadow-lg hover:cursor-pointer transition-colors"
            >
              {submitting ? 'Rerouting Reservation details...' : 'Submit Direct Booking & Lock Best Rate'}
            </button>

          </form>
        )}

      </div>
    </div>
  );
}
