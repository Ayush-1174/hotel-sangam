/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Phone, Languages, Menu, X, Hotel } from 'lucide-react';
import { HOTEL_DETAILS } from '../data';

interface NavbarProps {
  lang: 'en' | 'mr';
  setLang: (lang: 'en' | 'mr') => void;
  onOpenBooking: (roomType?: string) => void;
}

export default function Navbar({ lang, setLang, onOpenBooking }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'overview', label: lang === 'en' ? 'Overview' : 'वैशिष्ट्ये' },
    { id: 'rooms', label: lang === 'en' ? 'Rooms & Prices' : 'खोल्या आणि दर' },
    { id: 'dining', label: lang === 'en' ? 'Highway Restaurant' : 'संगम रेस्टॉरंट' },
    { id: 'reviews', label: lang === 'en' ? 'Reviews' : 'अभिप्राय' },
    { id: 'contact', label: lang === 'en' ? 'Find Us' : 'संपर्क' }
  ];

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of sticky navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-stone-900/40 backdrop-blur-xs py-5 text-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          
          {/* Brand Logo & Name */}
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center space-x-3 group">
            <div className={`p-2 rounded-xl transition-all duration-300 ${isScrolled ? 'bg-brand-500 text-white' : 'bg-white/10 text-brand-100 group-hover:bg-brand-500'}`}>
              <Hotel className="h-6 w-6" id="nav-logo-icon" />
            </div>
            <div className="text-left">
              <span className={`block font-display font-extrabold text-lg sm:text-xl tracking-tight leading-tight transition-colors ${isScrolled ? 'text-stone-900' : 'text-white'}`}>
                {HOTEL_DETAILS.name}
              </span>
              <span className={`block text-xs font-medium tracking-wide transition-colors ${isScrolled ? 'text-brand-600' : 'text-brand-100/90'}`}>
                {HOTEL_DETAILS.nameMarathi}
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`font-display text-sm font-medium tracking-wide hover:cursor-pointer transition-colors ${isScrolled ? 'text-stone-600 hover:text-brand-600' : 'text-white/80 hover:text-white'}`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Language and CTA Controls */}
          <div className="hidden sm:flex items-center space-x-4">
            {/* Language Switch button */}
            <button
              onClick={() => setLang(lang === 'en' ? 'mr' : 'en')}
              className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg border text-xs font-bold uppercase tracking-wider transition-all hover:cursor-pointer ${isScrolled ? 'border-stone-200 text-stone-700 hover:bg-stone-50' : 'border-white/20 text-white hover:bg-white/10'}`}
              aria-label="Toggle language"
            >
              <Languages className="h-3.5 w-3.5" />
              <span>{lang === 'en' ? 'मराठी' : 'English'}</span>
            </button>

            {/* Direct Phone Line */}
            <a
              href={`tel:${HOTEL_DETAILS.phoneRaw}`}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${isScrolled ? 'text-stone-700 hover:bg-stone-100' : 'text-white/90 hover:bg-white/10'}`}
            >
              <Phone className="h-4 w-4 text-brand-500 animate-pulse" />
              <span>{HOTEL_DETAILS.phone}</span>
            </a>

            {/* Quick reservation widget button */}
            <button
              onClick={() => onOpenBooking()}
              className="bg-brand-500 hover:bg-brand-600 text-white font-display text-xs font-bold tracking-wider uppercase px-4 py-2 hover:cursor-pointer rounded-lg shadow-sm transition-all duration-300 transform active:scale-95"
            >
              {lang === 'en' ? 'Book Direct' : 'बुकिंग चौकशी'}
            </button>
          </div>

          {/* Mobile menu and language button toggler */}
          <div className="flex items-center space-x-2 sm:space-x-3 lg:hidden">
            {/* Language toggler helper on phone */}
            <button
              onClick={() => setLang(lang === 'en' ? 'mr' : 'en')}
              className={`p-2 rounded-lg border transition-all ${isScrolled ? 'border-stone-200 text-stone-800 hover:bg-stone-50' : 'border-white/25 text-white'}`}
            >
              <Languages className="h-4 w-4" />
            </button>

            {/* Call button helper on phone */}
            <a
              href={`tel:${HOTEL_DETAILS.phoneRaw}`}
              className={`p-2 rounded-lg border transition-all ${isScrolled ? 'border-stone-200 text-stone-800 hover:bg-stone-50' : 'border-white/25 text-white'}`}
            >
              <Phone className="h-4 w-4 text-brand-500" />
            </a>

            {/* Main Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg transition-colors ${isScrolled ? 'text-stone-900 bg-stone-100' : 'text-white bg-white/10'}`}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-2xl border-t border-stone-100 animate-fade-in">
          <div className="px-4 pt-3 pb-6 space-y-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="block w-full text-left px-4 py-3 text-stone-700 font-display text-base font-semibold border-b border-stone-50 hover:bg-stone-50"
              >
                {link.label}
              </button>
            ))}
            <div className="pt-4 flex flex-col space-y-3 px-4">
              <a
                href={`tel:${HOTEL_DETAILS.phoneRaw}`}
                className="flex items-center justify-center space-x-2 bg-stone-100 p-3 rounded-xl text-stone-800 font-semibold"
              >
                <Phone className="h-5 w-5 text-brand-600" />
                <span>Call {HOTEL_DETAILS.phone}</span>
              </a>
              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenBooking();
                }}
                className="w-full bg-brand-500 hover:bg-brand-600 text-white font-display text-center font-bold uppercase tracking-wider py-3 rounded-xl shadow-md transition-colors"
              >
                {lang === 'en' ? 'Book Directly Online' : 'आता रूम बुक करा'}
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
