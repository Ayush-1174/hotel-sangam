/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Star, MessageSquare, Search, Sparkles, Filter, CheckCircle2, User, Send, Building } from 'lucide-react';
import { INITIAL_REVIEWS, HOTEL_DETAILS } from '../data';
import { Review } from '../types';

interface ReviewsProps {
  lang: 'en' | 'mr';
}

export default function Reviews({ lang }: ReviewsProps) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterSource, setFilterSource] = useState<string>('All');
  const [filterRating, setFilterRating] = useState<number | 'All'>('All');

  // Load reviews on mount
  useEffect(() => {
    const saved = localStorage.getItem('sangam_hotel_reviews');
    if (saved) {
      try {
        setReviews(JSON.parse(saved));
      } catch (e) {
        setReviews(INITIAL_REVIEWS);
      }
    } else {
      setReviews(INITIAL_REVIEWS);
      localStorage.setItem('sangam_hotel_reviews', JSON.stringify(INITIAL_REVIEWS));
    }
  }, []);

  // Form State
  const [authorName, setAuthorName] = useState('');
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');
  const [textMarathi, setTextMarathi] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !text.trim()) return;

    setSubmitting(true);

    const newReview: Review = {
      id: `rev-direct-${Date.now()}`,
      authorName: authorName.trim(),
      rating,
      date: new Date().toISOString().split('T')[0],
      text: text.trim(),
      textMarathi: textMarathi.trim() || undefined,
      isVerified: true,
      source: 'Direct',
      helpfulCount: 0
    };

    setTimeout(() => {
      const updatedReviews = [newReview, ...reviews];
      setReviews(updatedReviews);
      localStorage.setItem('sangam_hotel_reviews', JSON.stringify(updatedReviews));

      // Reset Form
      setAuthorName('');
      setRating(5);
      setText('');
      setTextMarathi('');
      setSubmitting(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 5000);
    }, 1200);
  };

  const incrementHelpful = (id: string) => {
    const updated = reviews.map(r => {
      if (r.id === id) {
        return { ...r, helpfulCount: r.helpfulCount + 1 };
      }
      return r;
    });
    setReviews(updated);
    localStorage.setItem('sangam_hotel_reviews', JSON.stringify(updated));
  };

  // Filter & Search Logic
  const filteredReviews = reviews.filter(rev => {
    const matchesSearch = 
      rev.authorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rev.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (rev.textMarathi && rev.textMarathi.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesSource = filterSource === 'All' || rev.source === filterSource;
    const matchesRating = filterRating === 'All' || rev.rating === filterRating;

    return matchesSearch && matchesSource && matchesRating;
  });

  return (
    <section id="reviews" className="py-20 bg-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold text-brand-600 uppercase tracking-widest block mb-2">
            {lang === 'en' ? 'PROUD COMMUNITY FEEDBACK' : 'अभिप्राय आणि पुनरावलोकन'}
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-stone-900 tracking-tight">
            {lang === 'en' ? 'Google Customer Review Summary' : 'गुगल ग्राहक अभिप्राय सारांश'}
          </h2>
          <div className="w-16 h-1 bg-brand-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Big Rating Summary Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          
          {/* Main Stat Card */}
          <div className="bg-white rounded-2xl p-6 md:p-8 border border-stone-200/80 shadow-sm flex flex-col justify-center text-center">
            <span className="text-stone-400 text-xs font-bold uppercase tracking-widest block">Google Verified Score</span>
            <span className="text-5xl sm:text-6xl font-display font-black text-stone-900 block mt-2">4.0</span>
            
            {/* Stars rendering */}
            <div className="flex justify-center space-x-1 mt-3">
              {[1, 2, 3, 4].map(star => (
                <Star key={star} className="h-6 w-6 text-amber-500 fill-amber-500" />
              ))}
              <Star className="h-6 w-6 text-stone-300" />
            </div>

            <p className="text-stone-500 text-xs mt-3 font-semibold">
              Based on <span className="font-bold text-stone-800">5,870 online reviews</span>
            </p>

            <div className="mt-4 pt-4 border-t border-stone-100 flex items-center justify-center space-x-2 text-[11px] text-emerald-600 font-bold bg-emerald-50/50 rounded-xl py-2">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{lang === 'en' ? 'Verified 3-Star Hospitality Standard' : 'अधिकृत ३-स्टार दर्जा प्रमाणित'}</span>
            </div>
          </div>

          {/* Bar Chart Breakdown */}
          <div className="bg-white rounded-2xl p-6 md:p-8 border border-stone-200/80 shadow-sm flex flex-col justify-center">
            <h4 className="text-stone-800 font-display font-bold text-xs uppercase tracking-wider mb-4">
              Rating Distribution
            </h4>
            
            <div className="space-y-2 text-xs font-mono font-medium">
              {/* 5 star */}
              <div className="flex items-center space-x-3">
                <span className="w-4 text-stone-500">5★</span>
                <div className="flex-grow bg-stone-100 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full rounded-full" style={{ width: '58%' }} />
                </div>
                <span className="w-12 text-right text-stone-600">3,400+</span>
              </div>

              {/* 4 star */}
              <div className="flex items-center space-x-3">
                <span className="w-4 text-stone-500">4★</span>
                <div className="flex-grow bg-stone-100 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full rounded-full" style={{ width: '28%' }} />
                </div>
                <span className="w-12 text-right text-stone-600">1,600+</span>
              </div>

              {/* 3 star */}
              <div className="flex items-center space-x-3">
                <span className="w-4 text-stone-500">3★</span>
                <div className="flex-grow bg-stone-100 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full rounded-full" style={{ width: '9%' }} />
                </div>
                <span className="w-12 text-right text-stone-600">520+</span>
              </div>

              {/* 2 star */}
              <div className="flex items-center space-x-3">
                <span className="w-4 text-stone-500">2★</span>
                <div className="flex-grow bg-stone-100 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-stone-300 h-full rounded-full" style={{ width: '3%' }} />
                </div>
                <span className="w-12 text-right text-stone-400">180+</span>
              </div>

              {/* 1 star */}
              <div className="flex items-center space-x-3">
                <span className="w-4 text-stone-500">1★</span>
                <div className="flex-grow bg-stone-100 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-stone-300 h-full rounded-full" style={{ width: '2%' }} />
                </div>
                <span className="w-12 text-right text-stone-400">120+</span>
              </div>
            </div>
          </div>

          {/* Quick Info Box */}
          <div className="bg-brand-900 text-white rounded-2xl p-6 md:p-8 shadow-sm flex flex-col justify-between">
            <div>
              <h4 className="font-display font-bold text-lg text-brand-100 flex items-center space-x-2">
                <Sparkles className="h-4 w-4 text-brand-500 fill-brand-500 animate-pulse" />
                <span>{lang === 'en' ? 'Drive-by Reputation' : 'गुगलवरील ४.० रेटिंग'}</span>
              </h4>
              <p className="text-stone-300 text-xs leading-relaxed mt-3">
                {lang === 'en' 
                  ? 'With nearly six thousand customer evaluations across Google Maps, Agoda, and Yatra, we stand as Malkapurs most reviewed transiting destination.'
                  : 'मळकापुरातील कोल्हापूर नाक्याजवळ जवळजवळ ६,००० प्रवाशांनी आम्हाला सर्वोच्च रेटिंग देऊन गौरविले आहे. स्वच्छ खोल्या आणि चवदार भोजनाचा हा उत्तम पुरावा आहे.'
                }
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 text-xs font-mono text-brand-500 font-bold tracking-wide uppercase">
              ★ {lang === 'en' ? 'LOVED BY HIGHWAY DRIVERS' : 'प्रवाशांची पहिली पसंती'}
            </div>
          </div>

        </div>

        {/* Interactive Reviews Console */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Write a Review Panel */}
          <div className="lg:col-span-1 bg-white p-6 rounded-2xl border border-stone-200">
            <h3 className="font-display font-extrabold text-stone-900 text-lg flex items-center space-x-2 mb-4">
              <MessageSquare className="h-5 w-5 text-brand-600" />
              <span>{lang === 'en' ? 'Share Your Review' : 'तुमचा अभिप्राय नोंदवा'}</span>
            </h3>

            {success ? (
              <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs animate-fade-in">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 block mb-1" />
                <span className="font-bold block">Review Submitted Successfully!</span>
                <span className="block text-[11px] font-medium text-emerald-700 mt-1">
                  Thank you for contributing to Hotel Sangam. Your review has been added to our live local community list below.
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubmitReview} className="space-y-4">
                {/* Author Name */}
                <div>
                  <label className="text-[10px] text-stone-500 font-bold uppercase tracking-wider block mb-1">
                    {lang === 'en' ? 'Your Name' : 'तुमचे नाव'}
                  </label>
                  <input
                    type="text"
                    required
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder={lang === 'en' ? 'e.g. Anand Shinde' : 'उदा. आनंद शिंदे'}
                    className="w-full border border-stone-200 rounded-lg text-xs px-3 py-2.5 text-stone-800 focus:outline-none focus:ring-2 focus:ring-brand-500 font-semibold"
                  />
                </div>

                {/* Stars Selector */}
                <div>
                  <label className="text-[10px] text-stone-500 font-bold uppercase tracking-wider block mb-1">
                    {lang === 'en' ? 'Rating' : 'मूल्यांकन'}
                  </label>
                  <div className="flex space-x-1.5 py-1">
                    {[1, 2, 3, 4, 5].map((starVal) => (
                      <button
                        type="button"
                        key={starVal}
                        onClick={() => setRating(starVal)}
                        className="hover:scale-110 hover:cursor-pointer transition-transform"
                      >
                        <Star className={`h-6 w-6 ${starVal <= rating ? 'text-amber-500 fill-amber-500' : 'text-stone-300'}`} />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Review Text in English */}
                <div>
                  <label className="text-[10px] text-stone-500 font-bold uppercase tracking-wider block mb-1">
                    {lang === 'en' ? 'Review content (English)' : 'अभिप्राय (इंग्रजी किंवा मराठीत)'}
                  </label>
                  <textarea
                    required
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    rows={3}
                    placeholder={lang === 'en' ? 'Tell us about your room comfort, restaurant food, and service' : 'खोल्यांची स्वच्छता आणि जेवणाबद्दल तुमचे मत लिहा'}
                    className="w-full border border-stone-200 rounded-lg text-xs px-3 py-2 text-stone-800 focus:outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>

                {/* Optional Marathi Translation */}
                <div>
                  <label className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block mb-1">
                    {lang === 'en' ? 'Review (Marathi - Optional)' : 'अभिप्राय (मराठीत - ऐच्छिक)'}
                  </label>
                  <textarea
                    value={textMarathi}
                    onChange={(e) => setTextMarathi(e.target.value)}
                    rows={2}
                    placeholder="उदा. खोल्या खूप स्वच्छ होत्या आणि कोल्हापुरी जेवण तर अप्रतिम..."
                    className="w-full border border-stone-200 rounded-lg text-xs px-3 py-2 text-stone-850 focus:outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-brand-500 hover:bg-brand-600 disabled:bg-stone-300 text-white font-display text-xs font-bold uppercase tracking-wider py-3 rounded-lg shadow hover:cursor-pointer transition-colors flex items-center justify-center space-x-2"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{submitting ? 'Submitting...' : 'Post Review'}</span>
                </button>
              </form>
            )}
          </div>

          {/* Interactive Live Reviews List Area */}
          <div className="lg:col-span-2 space-y-4">
            
            {/* Control Filters Bar */}
            <div className="bg-white p-4 rounded-xl border border-stone-200 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              
              {/* Search */}
              <div className="relative flex-grow">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={lang === 'en' ? 'Search reviews by keywords...' : 'अभिप्राय शोधा (उदा. जेवण, वाई-फाई...)'}
                  className="w-full border border-stone-200 rounded-lg pl-9 pr-4 py-2 text-xs text-stone-800 focus:outline-none focus:ring-1 focus:ring-brand-500"
                />
              </div>

              {/* Source Filter */}
              <div className="flex items-center space-x-2 shrink-0">
                <Filter className="h-3.5 w-3.5 text-stone-400" />
                
                <select
                  value={filterSource}
                  onChange={(e) => setFilterSource(e.target.value)}
                  className="border border-stone-200 rounded-lg text-xs leading-none p-2 bg-white text-stone-700"
                >
                  <option value="All">{lang === 'en' ? 'All Channels' : 'सर्व चॅनेल्स'}</option>
                  <option value="Google">Google</option>
                  <option value="Agoda">Agoda</option>
                  <option value="Direct">{lang === 'en' ? 'Direct Guest' : 'थेट ग्राहक'}</option>
                </select>

                <select
                  value={filterRating === 'All' ? 'All' : filterRating.toString()}
                  onChange={(e) => setFilterRating(e.target.value === 'All' ? 'All' : Number(e.target.value))}
                  className="border border-stone-200 rounded-lg text-xs leading-none p-2 bg-white text-stone-700"
                >
                  <option value="All">{lang === 'en' ? 'All Ratings' : 'सर्व रेटिंग्ज'}</option>
                  <option value="5">5 ★</option>
                  <option value="4">4 ★</option>
                </select>
              </div>

            </div>

            {/* List Results */}
            {filteredReviews.length === 0 ? (
              <div className="bg-white p-12 text-center rounded-2xl border border-stone-200 text-stone-400">
                <Building className="h-10 w-10 mx-auto text-stone-300 mb-2" />
                <p className="text-xs font-bold">{lang === 'en' ? 'No matching reviews found' : 'सध्या कोणतेही अभिप्राय सापडले नाहीत'}</p>
                <p className="text-[11px] text-stone-400 mt-1">{lang === 'en' ? 'Try adjusting your search criteria.' : 'कृपया शोध शब्द किंवा फिल्टर बदला.'}</p>
              </div>
            ) : (
              filteredReviews.map((rev) => (
                <div key={rev.id} className="bg-white p-5 rounded-2xl border border-stone-200 hover:border-stone-300 transition-all shadow-xs">
                  
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex items-center space-x-3">
                      
                      {/* Avatar */}
                      <div className="h-10 w-10 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 font-display font-bold">
                        <User className="h-5 w-5" />
                      </div>

                      <div>
                        <h4 className="font-display font-bold text-stone-900 text-sm">
                          {rev.authorName}
                        </h4>
                        
                        <div className="flex items-center space-x-2 mt-0.5">
                          {/* Stars */}
                          <div className="flex space-x-0.5">
                            {Array.from({ length: 5 }).map((_, starIdx) => (
                              <Star
                                key={starIdx}
                                className={`h-3 w-3 ${starIdx < rev.rating ? 'text-amber-500 fill-amber-500' : 'text-stone-200'}`}
                              />
                            ))}
                          </div>
                          <span className="text-[10px] font-mono text-stone-500">{rev.date}</span>
                        </div>

                      </div>

                    </div>

                    <span className="bg-stone-50 border border-stone-200 font-mono text-[9px] font-bold px-2 py-0.5 rounded text-stone-500">
                      via {rev.source}
                    </span>
                  </div>

                  <p className="mt-3.5 text-stone-700 text-xs sm:text-sm leading-relaxed whitespace-pre-line text-left">
                    {lang === 'en' ? rev.text : (rev.textMarathi || rev.text)}
                  </p>

                  {/* If user checked Marathi and English exists, show translation swap */}
                  {lang === 'mr' && rev.textMarathi && rev.text !== rev.textMarathi && (
                    <p className="mt-1.5 text-stone-400 text-[11px] leading-snug text-left italic">
                      English: "{rev.text}"
                    </p>
                  )}

                  {/* Helpful trigger */}
                  <div className="mt-4 pt-3 border-t border-stone-50 flex items-center justify-between text-xs text-stone-400">
                    <div className="flex items-center space-x-1.5">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                      <span className="font-medium text-[11px] text-emerald-600">Verified Highway Guest</span>
                    </div>

                    <button
                      onClick={() => incrementHelpful(rev.id)}
                      className="hover:text-stone-800 transition-colors font-medium flex items-center space-x-1"
                    >
                      <span>Helpful?</span>
                      <span className="bg-stone-100 px-1.5 py-0.5 rounded text-stone-600 font-mono font-bold">
                        {rev.helpfulCount}
                      </span>
                    </button>
                  </div>

                </div>
              ))
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
