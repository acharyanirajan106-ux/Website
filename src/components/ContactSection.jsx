import React, { useState } from 'react';
import { MapPin, Phone, Clock, MessageSquare, Send, CheckCircle2 } from 'lucide-react';
import { OFFICE_INFO } from '../data/toursData';
import { saveInquiry } from '../lib/supabase';

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    destination: 'Kapuche Glacier Lake & Sikles (3D)',
    nationality: '🇳🇵 Nepalese Citizen (NPR Rates)',
    message: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    setIsSubmitting(true);

    try {
      await saveInquiry({
        full_name: formData.name.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim() || null,
        destination: formData.destination,
        nationality: formData.nationality,
        message: formData.message.trim() || null
      });
      setSubmitted(true);
    } catch (err) {
      console.error('Failed to save inquiry:', err);
      setSubmitError('Unable to send your inquiry right now. Please try again or reach us on WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Office Details & Pokhara Lakeside Map Card */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-400/20 px-3 py-1 rounded-full">
                Visit Our Lakeside Hub
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mt-4">
                Let’s plan your trip in Pokhara
              </h2>
              <p className="mt-3 text-slate-300 text-sm font-light leading-relaxed">
                Drop by our Lakeside office for a fresh cup of organic Himalayan coffee, review 3D topographic maps of Mustang & Sikles, and meet our veteran guides in person.
              </p>
            </div>

            <div className="space-y-4 text-sm text-slate-300">
              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/5 border border-white/10">
                <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-white font-semibold text-sm">Main Office</h4>
                  <p className="text-xs text-slate-300 mt-0.5">{OFFICE_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/5 border border-white/10">
                <Phone className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-white font-semibold text-sm">Call & WhatsApp 24/7</h4>
                  <p className="text-xs text-slate-300 mt-0.5">{OFFICE_INFO.mobile}</p>
                  <p className="text-xs text-slate-400">Office Landline: {OFFICE_INFO.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/5 border border-white/10">
                <Clock className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-white font-semibold text-sm">Opening Hours</h4>
                  <p className="text-xs text-slate-300 mt-0.5">{OFFICE_INFO.openingHours}</p>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Callout */}
            <a
              href={`https://wa.me/9779828875551?text=${encodeURIComponent('Namaste! I would like to inquire about Sikles / Mustang tour packages.')}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm px-6 py-3.5 rounded-full shadow-lg transition-transform hover:scale-105"
            >
              <MessageSquare className="w-5 h-5" />
              <span>Chat with Pokhara Desk on WhatsApp</span>
            </a>
          </div>

          {/* Right Column: Custom Trip Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-8 text-slate-800 shadow-2xl">
              <h3 className="text-2xl font-bold text-slate-900 mb-1">
                Request a Custom Quote & Itinerary
              </h3>
              <p className="text-xs text-slate-500 mb-6 font-light">
                Tell us your travel dates and group preferences. We'll send an itemized quotation within 2 hours.
              </p>

              {submitted ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h4 className="text-lg font-bold text-emerald-950">Inquiry Received!</h4>
                  <p className="text-xs text-emerald-800 leading-relaxed">
                    Dhanyabad (Thank you), {formData.name || 'Traveler'}! Our Pokhara team has logged your request for <strong>{formData.destination}</strong>. You can also send it directly to our WhatsApp desk for an instant reply:
                  </p>
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={`https://wa.me/9779828875551?text=${encodeURIComponent(`Namaste TripSathi! Name: ${formData.name}, Phone: ${formData.phone}, Trip: ${formData.destination}, Tier: ${formData.nationality}. Notes: ${formData.message || 'Please send quote.'}`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs px-5 py-2.5 rounded-full shadow"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Send via WhatsApp Now</span>
                    </a>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="text-xs font-semibold text-emerald-700 underline"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Ramesh Thapa / David Smith"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">WhatsApp / Phone Number</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+977 98XXXXXXXX"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Destination Focus</label>
                      <select
                        value={formData.destination}
                        onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
                      >
                        <option>Kapuche Glacier Lake & Sikles (3D)</option>
                        <option>Upper Mustang Lo Manthang 4WD (7D)</option>
                        <option>Lower Mustang & Muktinath Pilgrimage (4D)</option>
                        <option>Kori Danda High Alpine Ridge (5D)</option>
                        <option>Muktinath Helicopter Day Tour</option>
                        <option>Custom Combination Tour</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Nationality Category</label>
                      <select
                        value={formData.nationality}
                        onChange={(e) => setFormData({ ...formData, nationality: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
                      >
                        <option>🇳🇵 Nepalese Citizen (NPR Rates)</option>
                        <option>🌍 Foreign National (International Package)</option>
                        <option>Mixed Group (Nepalese + Foreigners)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Special Requirements or Questions</label>
                    <textarea
                      rows="3"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="e.g. Total 4 travelers, looking for private Scorpio jeep, traveling with elderly parents..."
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
                    />
                  </div>

                  {submitError && (
                    <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium text-center">
                      {submitError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-slate-950 hover:bg-amber-500 hover:text-slate-950 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-3.5 rounded-full text-xs sm:text-sm shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? 'Sending Inquiry...' : 'Send Custom Inquiry'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
