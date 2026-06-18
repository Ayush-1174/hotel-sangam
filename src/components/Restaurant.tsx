/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ChefHat, ShoppingBag, Plus, Minus, Check, Star, Utensils, RotateCcw } from 'lucide-react';
import { RESTAURANT_SPECIALS, HOTEL_DETAILS, IMAGES } from '../data';

interface RestaurantProps {
  lang: 'en' | 'mr';
}

export default function Restaurant({ lang }: RestaurantProps) {
  const [selectedItems, setSelectedItems] = useState<{ [key: string]: number }>({});
  const [showInquirySent, setShowInquirySent] = useState(false);
  const [tableNumber, setTableNumber] = useState('');

  const handleUpdateQty = (name: string, diff: number) => {
    setSelectedItems(prev => {
      const currentQty = prev[name] || 0;
      const nextQty = Math.max(0, currentQty + diff);
      const nextState = { ...prev };
      if (nextQty === 0) {
        delete nextState[name];
      } else {
        nextState[name] = nextQty;
      }
      return nextState;
    });
  };

  const getSubtotal = () => {
    return RESTAURANT_SPECIALS.reduce((sum, item) => {
      const qty = selectedItems[item.name] || 0;
      return sum + (qty * item.price);
    }, 0);
  };

  const hasItems = Object.keys(selectedItems).length > 0;

  const handleSendOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setShowInquirySent(true);
    setTimeout(() => {
      setShowInquirySent(false);
      setSelectedItems({});
      setTableNumber('');
    }, 5000);
  };

  return (
    <section id="dining" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner Grid: Description + Beautiful Restaurant Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          
          <div className="order-2 lg:order-1">
            <span className="text-xs font-bold text-brand-600 uppercase tracking-widest block mb-2">
              {lang === 'en' ? 'SANGAM HIGHWAY RESTAURANT' : 'संगम हायवे फाईन डाईनिंग'}
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-extrabold text-stone-900 tracking-tight leading-none mb-6">
              {lang === 'en' ? 'Legendary Maharashtrian & Kolhapuri Flavours' : 'अस्सल गावरान आणि कोल्हापुरी चव'}
            </h2>
            <p className="text-stone-600 leading-relaxed text-sm sm:text-base mb-6">
              {lang === 'en'
                ? 'Welcome to the true spirit of highway dining. At Hotel Sangam, we pride ourselves on delivering robust, spicy, and satisfying meals that fuel travelers for long journeys. Our signature Kolhapuri preparations use special hand-pounded red spices.'
                : 'प्रवासाच्या थकव्यानंतर पोटभर सुग्रास भोजनासाठी हॉटेल संगम रेस्टॉरंट हे मळकापुरातील सर्वात प्रसिद्ध ठिकाण आहे. आमची कोल्हापुरी स्पेशल व्हेजिटेरियन थाळी आणि तांबडा-पांढऱ्या रस्श्याची चव प्रवाशांच्या मनावर वर्षानुवर्षे ठसलेली आहे.'
              }
            </p>

            {/* Core facts */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-stone-50 rounded-xl border border-stone-100 flex items-start space-x-3">
                <ChefHat className="h-5 w-5 text-brand-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-display font-bold text-xs text-stone-900 uppercase tracking-wider">
                    {lang === 'en' ? 'Pure & Authentic' : 'शुद्ध आणि चवदार'}
                  </h4>
                  <p className="text-stone-500 text-[11px] mt-0.5">
                    {lang === 'en' ? 'Handpicked fresh ingredients, regional recipe.' : 'घरगुती पारंपरिक मसाल्यांचा वापर.'}
                  </p>
                </div>
              </div>

              <div className="p-4 bg-stone-50 rounded-xl border border-stone-100 flex items-start space-x-3">
                <Utensils className="h-5 w-5 text-brand-500 shrink-0 mt-0.5" id="dining-utensil-icon" />
                <div>
                  <h4 className="font-display font-bold text-xs text-stone-900 uppercase tracking-wider">
                    {lang === 'en' ? 'Fast Delivery' : 'जलद सेवा'}
                  </h4>
                  <p className="text-stone-500 text-[11px] mt-0.5">
                    {lang === 'en' ? 'Available for in-room service & stopover diners.' : 'खोलीत आणि प्रवाशांसाठी झटपट सर्व्हिस उपलब्ध.'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 relative group">
            <div className="absolute inset-x-4 inset-y-4 bg-brand-500/20 rounded-2xl transform translate-x-4 translate-y-4 z-0 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-300" />
            <div className="relative z-10 overflow-hidden rounded-2xl shadow-xl h-[400px]">
              <img
                src={IMAGES.restaurant}
                alt="Hotel Sangam Restaurant Dining Area"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white pb-2">
                <span className="text-[10px] uppercase font-bold tracking-widest text-brand-100 block mb-1">
                  {lang === 'en' ? 'FINE DINE INTERIOR' : 'आकर्षक डायनिंग हॉल'}
                </span>
                <p className="font-display font-bold text-lg">
                  {lang === 'en' ? 'Comfortable highway stopover restaurant' : 'स्वच्छ, शांत आणि वातानुकूलित बैठक व्यवस्था'}
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Interactive Menu Order Inquiry widget */}
        <div id="hotel-menu" className="bg-stone-50 rounded-2xl p-6 md:p-8 border border-stone-200">
          <div className="flex flex-col md:flex-row md:items-center justify-between col-gap-4 mb-8">
            <div>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-stone-900">
                {lang === 'en' ? 'Popular Highway Menu Specials' : 'लोकप्रिय हायवे स्पेशल मेनू'}
              </h3>
              <p className="text-stone-500 text-xs sm:text-sm mt-1">
                {lang === 'en' ? 'Toggle quantites to create an instant room service or dine-in order request' : 'मनासारखे खाद्यपदार्थ निवडा आणि थेट ऑर्डर किंवा बिल अंदाज काढा'}
              </p>
            </div>
            
            {hasItems && (
              <button
                onClick={() => setSelectedItems({})}
                className="text-xs font-bold text-rose-600 hover:text-rose-700 hover:underline flex items-center space-x-1 self-start md:self-center mt-3 md:mt-0"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{lang === 'en' ? 'Reset Selections' : 'सर्व साफ करा'}</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* The actual menu list (2 columns) */}
            <div className="lg:col-span-2 space-y-4">
              {RESTAURANT_SPECIALS.map((item) => {
                const qty = selectedItems[item.name] || 0;
                return (
                  <div key={item.name} className={`bg-white rounded-xl p-4 border transition-all ${qty > 0 ? 'border-brand-500 shadow-md ring-1 ring-brand-500/10' : 'border-stone-200 hover:border-stone-300'}`}>
                    <div className="flex justify-between items-start gap-4">
                      
                      <div className="flex-grow">
                        <div className="flex items-center space-x-2">
                          <span className="w-2.5 h-2.5 bg-emerald-600 border border-emerald-700 inline-block rounded-xs" title="Veg" />
                          <h4 className="font-display font-extrabold text-stone-900 text-sm sm:text-base">
                            {lang === 'en' ? item.name : item.nameMarathi}
                          </h4>
                          {item.isPopular && (
                            <span className="bg-brand-100 text-brand-700 text-[9px] font-bold px-1.5 py-0.5 rounded-full uppercase">
                              {lang === 'en' ? 'Must Try' : 'विशेष'}
                            </span>
                          )}
                        </div>
                        <p className="text-stone-500 text-xs mt-1 max-w-lg">
                          {item.description}
                        </p>
                      </div>

                      <div className="flex items-center space-x-4 shrink-0">
                        <span className="font-mono font-bold text-stone-900 text-sm">₹{item.price}</span>
                        
                        {/* Selector control */}
                        <div className="flex items-center bg-stone-100 rounded-lg p-1 border border-stone-200">
                          <button
                            onClick={() => handleUpdateQty(item.name, -1)}
                            className="p-1 text-stone-500 hover:text-stone-800 hover:bg-stone-200 rounded-md transition-colors"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          
                          <span className="font-mono text-stone-950 px-2 text-xs font-bold leading-none min-w-4 text-center">
                            {qty}
                          </span>

                          <button
                            onClick={() => handleUpdateQty(item.name, 1)}
                            className="p-1 text-stone-500 hover:text-stone-800 hover:bg-stone-200 rounded-md transition-colors"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>

                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quick Pricing Inquiry Summary/Drawee */}
            <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-2 pb-4 mb-4 border-b border-stone-100">
                  <ShoppingBag className="h-5 w-5 text-brand-600" />
                  <h4 className="font-display font-bold text-stone-900 text-sm uppercase tracking-wide">
                    {lang === 'en' ? 'Menu Inquiry Summary' : 'ऑर्डर चौकशी पत्र'}
                  </h4>
                </div>

                {!hasItems ? (
                  <div className="text-center py-8 text-stone-400">
                    <Utensils className="h-10 w-10 mx-auto text-stone-300 stroke-1 mb-2" />
                    <p className="text-xs font-semibold">
                      {lang === 'en' ? 'No items selected yet' : 'कोणताही खाद्यपदार्थ निवडलेला नाही'}
                    </p>
                    <p className="text-[10px] text-stone-400 mt-1">
                      {lang === 'en' ? 'Add items from our popular menu above to build your order estimate.' : 'पदार्थांच्या पुढील + चिन्हावर क्लिक करून ऑर्डर जोडा.'}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3.5 mb-6">
                    {RESTAURANT_SPECIALS.filter(item => selectedItems[item.name]).map(item => {
                      const qty = selectedItems[item.name];
                      return (
                        <div key={item.name} className="flex justify-between items-center text-xs text-stone-700">
                          <span className="font-medium">
                            {lang === 'en' ? item.name : item.nameMarathi} <span className="text-stone-400 ml-1">×{qty}</span>
                          </span>
                          <span className="font-mono text-stone-900">₹{(qty * item.price).toLocaleString()}</span>
                        </div>
                      );
                    })}

                    <div className="pt-4 border-t border-dashed border-stone-200 flex justify-between items-center font-display text-sm font-bold text-stone-950">
                      <span>Total Amount:</span>
                      <span className="font-mono text-brand-600 text-lg">₹{getSubtotal().toLocaleString()}</span>
                    </div>

                    {/* Inquiry submit details */}
                    <form onSubmit={handleSendOrder} className="mt-6 pt-4 border-t border-stone-100 space-y-3">
                      <div>
                        <label className="text-[10px] text-stone-500 font-bold uppercase tracking-wide block mb-1">
                          {lang === 'en' ? 'Room Number / Table Number' : 'खोली क्र. / टेबल क्रमांक'}
                        </label>
                        <input
                          type="text"
                          required
                          placeholder={lang === 'en' ? 'e.g. Room 102 or Table 5' : 'उदा. खोली १०२ किंवा टेबल ५'}
                          value={tableNumber}
                          onChange={(e) => setTableNumber(e.target.value)}
                          className="w-full border border-stone-200 rounded-lg text-xs px-3 py-2 text-stone-800 focus:outline-none focus:ring-2 focus:ring-brand-500 font-medium"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-brand-500 hover:bg-brand-600 text-white font-display text-xs font-bold uppercase tracking-wider py-3 rounded-lg shadow hover:cursor-pointer transition-colors"
                      >
                        {lang === 'en' ? 'Request Room Service Order' : 'ऑर्डर चौकशी पाठवा'}
                      </button>
                    </form>
                  </div>
                )}
              </div>

              {showInquirySent && (
                <div className="mt-4 p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg text-xs flex items-start space-x-2 animate-fade-in">
                  <Check className="h-4 w-4 shrink-0 mt-0.5 text-emerald-600" />
                  <div>
                    <span className="font-bold block">Inquiry Submitted!</span>
                    <span className="text-[11px] font-medium block mt-0.5">
                      {lang === 'en' 
                        ? 'Your kitchen inquiry has been printed. Our room service runner will reach you in minutes.'
                        : 'तुमची ऑर्डर स्वयंपाकघरात पोहोचली आहे. आमचा वेटर काही मिनिटांत सेवा देण्यासाठी येईल.'
                      }
                    </span>
                  </div>
                </div>
              )}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
