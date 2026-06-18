/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  Phone, 
  MapPin, 
  Wifi, 
  Car, 
  UtensilsCrossed, 
  Clock, 
  ShieldCheck, 
  ArrowUp,
  Award,
  Users,
  Compass,
  MessageSquare
} from 'lucide-react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Rooms from './components/Rooms';
import Restaurant from './components/Restaurant';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';

import { HOTEL_DETAILS, AMENITIES } from './data';

export default function App() {
  const [lang, setLang] = useState<'en' | 'mr'>('en');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [chosenRoom, setChosenRoom] = useState<string | undefined>(undefined);
  const [initialDates, setInitialDates] = useState<{ checkIn: string; checkOut: string; guests: number } | undefined>(undefined);

  // Floating scroll action
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBooking = (roomName?: string) => {
    setChosenRoom(roomName);
    setIsBookingOpen(true);
  };

  const handleCheckAvailability = (searchData: { checkIn: string; checkOut: string; guests: number }) => {
    setInitialDates(searchData);
    setChosenRoom(undefined); // Default to generic or let modal choose
    setIsBookingOpen(true);
  };

  const overviewCards = [
    {
      icon: <Award className="h-6 w-6 text-brand-600" />,
      title: lang === 'en' ? '3-Star Standard' : '३-स्टार मानांकन',
      text: lang === 'en' ? 'Authorized premium comfort lodging certified by thousands of travelers.' : 'हजारो हायवे प्रवाशांद्वारे प्रमाणित आरामदायी आणि सुरक्षित निवास.'
    },
    {
      icon: <Users className="h-6 w-6 text-brand-600" />,
      title: lang === 'en' ? 'Friendly Reception' : 'विनम्र सेवा चमू',
      text: lang === 'en' ? '24/7 dedicated service desk offering warm local Maharashtrian hospitality.' : '२४-तास तत्पर स्वागत कक्ष आपल्या सेवेत नेहमी हजर.'
    },
    {
      icon: <Compass className="h-6 w-6 text-brand-600" />,
      title: lang === 'en' ? 'Strategic Highway Hub' : 'महामार्गालगत सोयीस्कर',
      text: lang === 'en' ? 'Set directly on NH 4 near Kolhapur Naka. Safe, fast, and accessible.' : 'पुणे-बंगळुरू हायवेवर (कोल्हापूर नाक्याजवळ) वसलेले, पार्किंग सुविधेसह सज्ज.'
    }
  ];

  return (
    <div className="min-h-screen bg-stone-50 select-none font-sans text-stone-850 relative">
      
      {/* Dynamic Sticky Header */}
      <Navbar lang={lang} setLang={setLang} onOpenBooking={handleOpenBooking} />

      {/* Hero Header with interactive Dates & Comparisons direct inputs */}
      <Hero lang={lang} onCheckAvailability={handleCheckAvailability} />

      {/* Main Container - Overview Highlights Section */}
      <section id="overview" className="py-20 bg-stone-50 text-stone-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Subsection title */}
          <div className="text-center mb-16">
            <span className="text-xs font-bold text-brand-600 uppercase tracking-widest block mb-2">
              WHY CHOOSE US
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-extrabold text-stone-900 tracking-tight">
              {lang === 'en' 
                ? 'Cozy Accommodation at standard prices' 
                : 'हायवे प्रवासासाठी मळकापुरातील सर्वोत्तम पर्याय'
              }
            </h2>
            <div className="w-16 h-1 bg-brand-500 mx-auto mt-4 rounded-full" />
            <p className="mt-4 text-stone-600 max-w-xl mx-auto text-xs sm:text-sm">
              {lang === 'en'
                ? 'Providing travelers with clean AC rooms, hygienic washrooms, regional cuisines, and secured highway side parking facilities.'
                : 'स्वच्छ खोल्या, चवदार कोल्हापुरी जेवण, प्रशस्त पार्किंग आणि २४ तास विनम्र सेवा. तुमच्या सुरक्षित प्रवासाचा खरा सांगाती.'
              }
            </p>
          </div>

          {/* Three columns grid cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {overviewCards.map((card, i) => (
              <div 
                key={i} 
                className="bg-white rounded-2xl p-6 border border-stone-200/80 shadow-xs hover:shadow-md transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="p-3 bg-brand-50 inline-block rounded-xl mb-4 text-brand-500">
                  {card.icon}
                </div>
                <h3 className="font-display font-bold text-lg text-stone-900 mb-2">
                  {card.title}
                </h3>
                <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                  {card.text}
                </p>
              </div>
            ))}
          </div>

          {/* Key Quick Facilities Lists */}
          <div className="bg-white rounded-2xl border border-stone-200 p-8 shadow-sm">
            <h3 className="font-display font-bold text-xl text-stone-950 mb-8 text-center sm:text-left">
              {lang === 'en' ? 'Premium Amenities & Guest Services' : 'हॉटेलमधील प्रमुख सुख-सुविधा'}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              
              {/* Wi-Fi */}
              <div className="flex items-start space-x-3.5">
                <div className="p-2.5 bg-emerald-50 rounded-xl text-emerald-600 shrink-0">
                  <Wifi className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-stone-900">
                    {lang === 'en' ? 'Complimentary High-Speed Wi-Fi' : 'मोफत जलद इंटरनेट वाय-फाय'}
                  </h4>
                  <p className="text-stone-500 text-xs mt-0.5">
                    {lang === 'en' ? 'High speed continuous connectivity in rooms & lobby.' : 'सर्व खोल्यांमध्ये आणि डायनिंग हॉलमध्ये उत्तम स्पीड.'}
                  </p>
                </div>
              </div>

              {/* Parking */}
              <div className="flex items-start space-x-3.5">
                <div className="p-2.5 bg-emerald-50 rounded-xl text-emerald-600 shrink-0">
                  <Car className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-stone-900">
                    {lang === 'en' ? 'Secured Highway Parking' : 'सुरक्षित पार्किंग व्यवस्था'}
                  </h4>
                  <p className="text-stone-500 text-xs mt-0.5">
                    {lang === 'en' ? 'Ample secured premises for passenger cars & tour buses.' : 'छोट्या आणि मोठ्या वाहनांसाठी प्रशस्त व सुरक्षित पार्किंग.'}
                  </p>
                </div>
              </div>

              {/* Food */}
              <div className="flex items-start space-x-3.5">
                <div className="p-2.5 bg-emerald-50 rounded-xl text-emerald-600 shrink-0">
                  <UtensilsCrossed className="h-5 w-5" id="utensil-icon-overview" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-stone-900">
                    {lang === 'en' ? 'In-House Multi Cuisine' : 'खानपान व्यवस्था'}
                  </h4>
                  <p className="text-stone-500 text-xs mt-0.5">
                    {lang === 'en' ? 'Delicious, hygienic traditional Veg dishes.' : 'पारंपरिक कोल्हापुरी आणि पंजाबी शाकाहारी जेवण.'}
                  </p>
                </div>
              </div>

              {/* Security */}
              <div className="flex items-start space-x-3.5">
                <div className="p-2.5 bg-emerald-50 rounded-xl text-emerald-600 shrink-0">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-stone-900">
                    {lang === 'en' ? 'CCTV & Secure Gates' : 'सुरक्षित वातावरण'}
                  </h4>
                  <p className="text-stone-500 text-xs mt-0.5">
                    {lang === 'en' ? 'Continuous surveillance, guarded entrance checkpoints.' : '२४ तास सीसीटीव्ही आणि सुरक्षारक्षक तैनात.'}
                  </p>
                </div>
              </div>

              {/* Service */}
              <div className="flex items-start space-x-3.5">
                <div className="p-2.5 bg-emerald-50 rounded-xl text-emerald-600 shrink-0">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-stone-900">
                    {lang === 'en' ? '24/7 Front Desk Support' : '२४ तास सेवेसाठी तत्परता'}
                  </h4>
                  <p className="text-stone-500 text-xs mt-0.5">
                    {lang === 'en' ? 'Swift late check-in options for highway drivers.' : 'महामार्गाने येणाऱ्यांसाठी तात्काळ खोली मिळण्याची सोय.'}
                  </p>
                </div>
              </div>

              {/* Location Landmark */}
              <div className="flex items-start space-x-3.5">
                <div className="p-2.5 bg-emerald-50 rounded-xl text-emerald-600 shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-stone-900">
                    {lang === 'en' ? 'Near Kolhapur Naka' : 'कोल्हापूर नाक्याजवळ, मळकापूर'}
                  </h4>
                  <p className="text-stone-500 text-xs mt-0.5">
                    {lang === 'en' ? 'A prime intersection landmark right on NH 4.' : 'पुणे-बंगळुरू महामार्गावरील अतिशय सोयीचे ठिकाण.'}
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Rooms & Price Comparisons */}
      <Rooms lang={lang} onBookRoom={handleOpenBooking} />

      {/* Highway Restaurant Specials */}
      <Restaurant lang={lang} />

      {/* Customer Reviews Rating Section (Filtered, Persistent, search, dynamic adding) */}
      <Reviews lang={lang} />

      {/* Maps Landmark Locations, Address details and Inquiry Messenger */}
      <Contact lang={lang} />

      {/* Styled Footer */}
      <Footer lang={lang} />

      {/* Direct Booking Modal overlays */}
      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
        lang={lang} 
        selectedRoomName={chosenRoom}
        initialDates={initialDates}
      />

      {/* Floating Call CTA Drawer widget on mobile / Quick shortcuts */}
      <div className="fixed bottom-6 right-6 z-40 hidden sm:flex flex-col space-y-3">
        <button
          onClick={handleScrollToTop}
          className="bg-white hover:bg-stone-100 text-stone-800 p-3 rounded-full shadow-lg border border-stone-200 transition-transform active:scale-95 cursor-pointer"
          aria-label="Scroll to top"
        >
          <ArrowUp className="h-5 w-5" />
        </button>

        <a
          href={`tel:${HOTEL_DETAILS.phoneRaw}`}
          className="bg-emerald-600 hover:bg-emerald-700 text-white p-4 rounded-full shadow-xl flex items-center justify-center transition-all animate-bounce hover:scale-105"
          title="Call Hotel Sangam Direct"
        >
          <Phone className="h-6 w-6 stroke-[2.5]" />
        </a>
      </div>

    </div>
  );
}

