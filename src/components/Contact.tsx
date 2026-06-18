/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MapPin, Phone, Clock, Mail, Check, MessageSquare, ExternalLink, HelpCircle } from 'lucide-react';
import { HOTEL_DETAILS } from '../data';
import { ContactMessage } from '../types';

interface ContactProps {
  lang: 'en' | 'mr';
}

export default function Contact({ lang }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('General Inquiry');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    
    const newMessage: ContactMessage = {
      id: `msg-${Date.now()}`,
      name,
      email,
      phone,
      subject,
      message,
      date: new Date().toISOString()
    };

    setTimeout(() => {
      // Save locally to simulate backend receipt
      const existing = localStorage.getItem('sangam_contact_messages') || '[]';
      try {
        const parsed = JSON.parse(existing);
        parsed.push(newMessage);
        localStorage.setItem('sangam_contact_messages', JSON.stringify(parsed));
      } catch (e) {
        localStorage.setItem('sangam_contact_messages', JSON.stringify([newMessage]));
      }

      setName('');
      setEmail('');
      setPhone('');
      setSubject('General Inquiry');
      setMessage('');
      setSubmitting(false);
      setSent(true);
      setTimeout(() => setSent(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold text-brand-600 uppercase tracking-widest block mb-2">
            {lang === 'en' ? 'DIRECTIONS & SERVICES' : 'पत्ता आणि संपर्क चौकशी'}
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-stone-900 tracking-tight">
            {lang === 'en' ? 'Find Us on Pune-Bangalore Road' : 'पुणे-बंगळुरू हायवेवरील पत्ता'}
          </h2>
          <div className="w-16 h-1 bg-brand-500 mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          
          {/* Card left: Location details & times */}
          <div className="space-y-6 flex flex-col justify-between">
            <div className="bg-stone-50 border border-stone-200 rounded-2xl p-6 md:p-8 space-y-6">
              <h3 className="font-display font-black text-xl text-stone-900">
                {lang === 'en' ? 'Direct Contact Information' : 'थेट संपर्क माहिती'}
              </h3>

              <div className="space-y-4">
                {/* Physical address */}
                <div className="flex items-start space-x-3.5">
                  <div className="p-3 bg-brand-100 rounded-xl text-brand-700 shrink-0 mt-0.5">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-xs uppercase tracking-wider text-stone-500">
                      {lang === 'en' ? 'Official Location' : 'पत्ता'}
                    </h4>
                    <p className="text-stone-800 text-sm mt-1 max-w-sm">
                      {HOTEL_DETAILS.address}
                    </p>
                    <span className="text-[11px] text-stone-400 block mt-1 font-mono">
                      (Near Kolhapur Naka, Malkapur)
                    </span>
                  </div>
                </div>

                {/* Telephone */}
                <div className="flex items-start space-x-3.5">
                  <div className="p-3 bg-brand-100 rounded-xl text-brand-700 shrink-0 mt-0.5">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-xs uppercase tracking-wider text-stone-500">
                      {lang === 'en' ? 'Direct Booking Desk' : 'थेट बुकिंग क्रमांक'}
                    </h4>
                    <a
                      href={`tel:${HOTEL_DETAILS.phoneRaw}`}
                      className="text-brand-600 hover:text-brand-700 font-display font-bold text-lg mt-1 block hover:underline"
                    >
                      {HOTEL_DETAILS.phone}
                    </a>
                    <span className="text-[11px] text-stone-400 block">
                      {lang === 'en' ? 'Call 24/7 for room occupancy or thali bookings.' : '२४ तास खोली उपलब्धतेसाठी कॉल करा.'}
                    </span>
                  </div>
                </div>

                {/* Timings */}
                <div className="flex items-start space-x-3.5">
                  <div className="p-3 bg-brand-100 rounded-xl text-brand-700 shrink-0 mt-0.5">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-xs uppercase tracking-wider text-stone-500">
                      {lang === 'en' ? 'Check-In & Check-Out Times' : 'प्रवेश / निर्गमन वेळ'}
                    </h4>
                    <p className="text-stone-800 text-sm font-semibold mt-1">
                      {lang === 'en' 
                        ? `Check-In: ${HOTEL_DETAILS.checkInTime} | Check-Out: ${HOTEL_DETAILS.checkOutTime}`
                        : `प्रवेश: दुपारी १२:०० | बाहेर पडणे: दुपारी १२:००`
                      }
                    </p>
                    <span className="text-[11px] text-stone-400 block mt-0.5">
                      {lang === 'en' ? 'Flexible stopover extensions available on early request.' : 'लवकर विनंती केल्यास वेळेत बदल शक्य.'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Custom Styled Road Map Vector View */}
            <div className="bg-stone-900 text-white rounded-2xl p-6 border border-stone-800 flex-grow flex flex-col justify-between">
              <div>
                <span className="text-brand-500 text-[10px] font-bold uppercase tracking-widest block mb-1">
                  Google Map Landmark Reference
                </span>
                <h4 className="font-display font-bold text-base text-brand-100">
                  {lang === 'en' ? 'Highway Location Map Code' : 'हायवे लोकेशन मॅप कोड'}
                </h4>
                <div className="mt-3 bg-stone-950/80 p-3 rounded-xl border border-stone-800 flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-stone-300 select-all">
                    {HOTEL_DETAILS.coordinatesCode}
                  </span>
                  <span className="text-[10px] bg-brand-600 text-white font-semibold py-1 px-2 rounded-md">
                    Plus Code
                  </span>
                </div>
              </div>

              {/* Graphic highway simulation representation */}
              <div className="mt-6 border-t border-stone-850 pt-5 text-stone-400 text-xs space-y-3">
                <p>
                  {lang === 'en' 
                    ? 'Conveniently accessed directly on the NH4 bypass. Simply navigate near Kolhapur Naka at Malkapur.'
                    : 'मळकापुरातील कोल्हापूर नाक्याजवळ, पुणे-बंगळुरू महामार्गालगत सहज संपर्क.'
                  }
                </p>
                
                <div className="bg-stone-950 rounded-xl p-4 border border-stone-800 relative overflow-hidden text-center h-28 flex flex-col justify-center">
                  <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-dashed bg-white/20" />
                  <span className="text-[10px] uppercase font-bold text-stone-500 tracking-widest absolute top-2 left-4">NH 4 Highway (Pune ⇄ Bangalore)</span>
                  
                  <div className="relative z-10 flex justify-between items-center px-4">
                    <span className="bg-stone-800 border border-stone-750 text-[10px] px-2 py-1 rounded">Pune Naka</span>
                    
                    {/* Hotel Pointer */}
                    <div className="bg-brand-500 text-stone-950 font-bold text-xs p-1.5 rounded-lg shadow-lg flex items-center space-x-1 animate-bounce">
                      <MapPin className="h-4 w-4" />
                      <span>HOTEL SANGAM</span>
                    </div>

                    <span className="bg-stone-800 border border-stone-750 text-[10px] px-2 py-1 rounded">Kolhapur</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Card right: Form */}
          <div className="bg-stone-50 border border-stone-200 p-6 md:p-8 rounded-2xl flex flex-col justify-between">
            <div>
              <h3 className="font-display font-black text-xl text-stone-900 mb-2 flex items-center space-x-2">
                <HelpCircle className="h-5 w-5 text-brand-600" />
                <span>{lang === 'en' ? 'Send a Custom Inquiry' : 'थेट चौकशी निरोप पाठवा'}</span>
              </h3>
              <p className="text-stone-500 text-xs sm:text-sm mb-6">
                {lang === 'en' 
                  ? 'Planning a rest-stop, family stay, or a large tour dining? Drop your message and we will respond instantly.'
                  : 'येण्याची चौकशी करायची आहे? कुटुंबाचे भोजन किंवा रूम आरक्षण नियोजित करायचे आहे? इथे माहिती भरा.'
                }
              </p>

              {sent ? (
                <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs animate-fade-in">
                  <Check className="h-5 w-5 text-emerald-600 block mb-1" />
                  <span className="font-bold block">Inquiry Dispatched!</span>
                  <span className="block text-[11px] font-medium text-emerald-700 mt-1">
                    Your inquiry has been stored locally. Our support executive will reach you on {phone} or email {email} soon. Enjoy your trip!
                  </span>
                </div>
              ) : (
                <form onSubmit={handleSendMessage} className="space-y-4">
                  {/* Name field */}
                  <div>
                    <label className="text-[10px] text-stone-500 font-bold uppercase tracking-wider block mb-1">
                      {lang === 'en' ? 'Your Name' : 'तुमचे नाव'}
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={lang === 'en' ? 'e.g. Ramesh Patil' : 'उदा. रमेश पाटील'}
                      className="w-full border border-stone-200 rounded-lg text-xs px-3. py-2.5 text-stone-800 focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Email field */}
                    <div>
                      <label className="text-[10px] text-stone-500 font-bold uppercase tracking-wider block mb-1">
                        {lang === 'en' ? 'Email Address' : 'ईमेल'}
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="ramesh@gmail.com"
                        className="w-full border border-stone-200 rounded-lg text-xs px-3 py-2.5 text-stone-800 focus:outline-none focus:ring-2 focus:ring-brand-500"
                      />
                    </div>

                    {/* Phone field */}
                    <div>
                      <label className="text-[10px] text-stone-500 font-bold uppercase tracking-wider block mb-1">
                        {lang === 'en' ? 'Phone Number' : 'मोबाईल क्रमांक'}
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="0987654321"
                        className="w-full border border-stone-200 rounded-lg text-xs px-3 py-2.5 text-stone-850 focus:outline-none focus:ring-2 focus:ring-brand-500"
                      />
                    </div>
                  </div>

                  {/* Subject field */}
                  <div>
                    <label className="text-[10px] text-stone-500 font-bold uppercase tracking-wider block mb-1">
                      {lang === 'en' ? 'Inquiry Topic' : 'चौकशीचा विषय'}
                    </label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full border border-stone-200 rounded-lg text-xs px-3 py-2.5 bg-white text-stone-800 focus:outline-none focus:ring-2 focus:ring-brand-500"
                    >
                      <option value="General Inquiry">{lang === 'en' ? 'General Inquiry / Route directions' : 'सामान्य चौकशी / रस्ता मार्गदर्शन'}</option>
                      <option value="Room Reservation">{lang === 'en' ? 'Room Reservation details' : 'खोली आरक्षणाबद्दल माहिती'}</option>
                      <option value="Restaurant Dine Table">{lang === 'en' ? 'Restaurant family table booking' : 'कुटुंबासाठी जेवणाची टेबल बुकिंग'}</option>
                    </select>
                  </div>

                  {/* Message content */}
                  <div>
                    <label className="text-[10px] text-stone-500 font-bold uppercase tracking-wider block mb-1">
                      {lang === 'en' ? 'Message content' : 'संदेश'}
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={lang === 'en' ? 'Tell us how we can assist your stay at Hotel Sangam...' : 'आम्ही तुमची कशी मदत करू शकतो याबद्दल माहिती द्या...'}
                      className="w-full border border-stone-200 rounded-lg text-xs px-3 py-2 text-stone-800 focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-stone-900 hover:bg-brand-600 disabled:bg-stone-300 text-white font-display text-xs font-bold uppercase tracking-wider py-3.5 rounded-lg shadow-md hover:cursor-pointer transition-colors"
                  >
                    {submitting ? 'Sending Request...' : 'Dispatch Message'}
                  </button>

                </form>
              )}
            </div>

            <div className="mt-6 text-[10px] text-stone-400 text-center">
              * Your personal identity is safe under local cache control standard protocols.
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
