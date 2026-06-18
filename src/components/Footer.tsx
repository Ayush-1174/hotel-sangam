/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Hotel, ExternalLink, ShieldCheck } from 'lucide-react';
import { HOTEL_DETAILS } from '../data';

interface FooterProps {
  lang: 'en' | 'mr';
}

export default function Footer({ lang }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-stone-950 text-stone-400 py-12 border-t border-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start mb-8 text-left">
          
          {/* Col 1: Logo & Info */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-1.5 bg-brand-500 rounded-lg text-white">
                <Hotel className="h-5 w-5" />
              </div>
              <div>
                <span className="block text-white font-display font-extrabold text-base tracking-wide">
                  {HOTEL_DETAILS.name}
                </span>
                <span className="block text-stone-500 text-[10px] font-bold tracking-wide uppercase">
                  {HOTEL_DETAILS.nameMarathi}
                </span>
              </div>
            </div>
            <p className="text-xs text-stone-500 leading-relaxed max-w-sm">
              {lang === 'en'
                ? 'Strategically established hotel located near Kolhapur Naka, Malkapur along Pune-Bangalore Road. Highly rated by families and highway travelers.'
                : 'पुणे-बंगळुरू हायवे, कोल्हापूर नाक्याजवळ, मळकापूर येथील अग्रगण्य ३-स्टार हॉटेल आणि कौटुंबिक शाकाहारी भोजनालय.'
              }
            </p>
          </div>

          {/* Col 2: Navigation shortcuts */}
          <div>
            <h4 className="font-display font-bold text-xs uppercase tracking-wider text-stone-100 mb-4">
              {lang === 'en' ? 'Quick Links' : 'महत्त्वाचे दुवे'}
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <a href="#overview" className="hover:text-white transition-colors">{lang === 'en' ? 'Overview' : 'वैशिष्ट्ये'}</a>
              <a href="#rooms" className="hover:text-white transition-colors">{lang === 'en' ? 'Rooms & Prices' : 'खोल्या आणि दर'}</a>
              <a href="#dining" className="hover:text-white transition-colors">{lang === 'en' ? 'Dine Menu' : 'भोजन मेनू'}</a>
              <a href="#reviews" className="hover:text-white transition-colors">{lang === 'en' ? 'Reviews' : 'अभिप्राय'}</a>
              <a href="#contact" className="hover:text-white transition-colors">{lang === 'en' ? 'Find Location' : 'पत्ता'}</a>
            </div>
          </div>

          {/* Col 3: Highway Licensing */}
          <div>
            <h4 className="font-display font-bold text-xs uppercase tracking-wider text-stone-100 mb-4">
              {lang === 'en' ? 'Hospitality Certifications' : 'प्रमाणपत्रे'}
            </h4>
            <div className="space-y-2.5 text-xs">
              <div className="flex items-center space-x-2 bg-stone-900 border border-stone-850 px-3 py-2 rounded-xl">
                <ShieldCheck className="h-4 w-4 text-brand-500 shrink-0" />
                <span>Verified 3-Star Highway Lodging</span>
              </div>
              <div className="flex items-center space-x-2 text-[11px] text-stone-500">
                <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                <span>
                  Official domain: <a href={`https://${HOTEL_DETAILS.officialWebsite}`} target="_blank" rel="noopener noreferrer" className="hover:underline text-stone-300 font-mono">{HOTEL_DETAILS.officialWebsite}</a>
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Lower copyright bar */}
        <div className="pt-8 border-t border-stone-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-stone-600">
          <div>
            © {currentYear} {HOTEL_DETAILS.name} ({HOTEL_DETAILS.nameMarathi}). All Rights Reserved.
          </div>
          <div className="flex space-x-4">
            <span className="hover:text-stone-400 transition-colors select-none">• Malkapur, Maharashtra, 415110</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
