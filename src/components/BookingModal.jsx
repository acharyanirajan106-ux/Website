import React, { useState } from 'react';
import { 
  X, CheckCircle2, Calendar, Sparkles, MessageSquare 
} from 'lucide-react';
import { TOUR_PACKAGES } from '../data/toursData';
import { saveBooking } from '../lib/supabase';

export default function BookingModal({ initialPackage, initialReservation, nationality, setNationality, onClose }) {
  // Find selected package or default to first
  const defaultPkgId = initialPackage?.id || TOUR_PACKAGES[0].id;
  const [selectedPkgId, setSelectedPkgId] = useState(defaultPkgId);
  const [currentNationality, setCurrentNationality] = useState(nationality);

  const selectedPkg = TOUR_PACKAGES.find((p) => p.id === selectedPkgId) || TOUR_PACKAGES[0];

  // Booking fields
  const [startDate, setStartDate] = useState(initialReservation?.checkIn || '2026-12-10');
  const [guestsCount, setGuestsCount] = useState(initialReservation?.guests || 2);
  const [vehicleMode, setVehicleMode] = useState('private'); // 'private' or 'shared'
  const [needPorter, setNeedPorter] = useState(false);
  const [needAirportPickup, setNeedAirportPickup] = useState(true);
  
  // Contact details
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [pickupHotel, setPickupHotel] = useState('Pokhara Lakeside Hotel');

  // Confirmation state
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [bookingRef, setBookingRef] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // Calculate live price
  const pricingTier = currentNationality === 'nepali' ? selectedPkg.pricing.nepali : selectedPkg.pricing.foreigner;
  const basePricePerPerson = pricingTier.pricePerPerson;
  let subtotal = basePricePerPerson * guestsCount;

  // Add-ons calculation
  let vehicleAddon = 0;
  if (vehicleMode === 'private' && !selectedPkg.style.includes('Jeep') && guestsCount < 4) {
    vehicleAddon = currentNationality === 'nepali' ? 4000 : 45;
  }

  let porterAddon = 0;
  if (needPorter) {
    porterAddon = (currentNationality === 'nepali' ? 2500 : 25) * 3; // for trek duration
  }

  let airportPickupFee = 0;
  if (needAirportPickup) {
    airportPickupFee = currentNationality === 'nepali' ? 1000 : 15;
  }

  // 5% group discount for 4+ people
  const groupDiscount = guestsCount >= 4 ? Math.round(subtotal * 0.05) : 0;
  const grandTotal = subtotal + vehicleAddon + porterAddon + airportPickupFee - groupDiscount;

  const handleConfirmBooking = async (e) => {
    e.preventDefault();
    setSubmitError('');
    setIsSubmitting(true);

    const randomNum = 100000 + (crypto.getRandomValues(new Uint32Array(1))[0] % 900000);
    const generatedRef = `PKR-${selectedPkg.region.substring(0, 3).toUpperCase()}-${randomNum}`;

    try {
      await saveBooking({
        booking_ref: generatedRef,
        package_id: selectedPkg.id,
        package_title: selectedPkg.title,
        nationality: currentNationality,
        start_date: startDate,
        guests_count: guestsCount,
        vehicle_mode: vehicleMode,
        need_porter: needPorter,
        need_airport_pickup: needAirportPickup,
        full_name: fullName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        pickup_hotel: pickupHotel.trim() || null,
        currency_symbol: pricingTier.currencySymbol,
        base_price_per_person: basePricePerPerson,
        subtotal,
        vehicle_addon: vehicleAddon,
        porter_addon: porterAddon,
        airport_pickup_fee: airportPickupFee,
        group_discount: groupDiscount,
        grand_total: grandTotal
      });

      setBookingRef(generatedRef);
      setIsConfirmed(true);
    } catch (err) {
      console.error('Failed to save booking:', err);
      setSubmitError('Unable to save your reservation right now. Please try again or contact us on WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 md:p-6 animate-fadeIn">
      <div className="relative bg-white w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="p-5 sm:p-6 bg-slate-950 text-white flex items-center justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-400 bg-amber-400/20 px-2.5 py-0.5 rounded-full mb-1">
              <Sparkles className="w-3 h-3" />
              <span>Instant Expedition Reservation</span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold tracking-tight">
              {isConfirmed ? 'Reservation Confirmed!' : 'Reserve Your Journey'}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {isConfirmed ? (
            /* Confirmation Receipt View */
            <div className="space-y-6 text-center py-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  Booking Reference ID
                </span>
                <p className="text-2xl font-black text-slate-900 tracking-wider mt-0.5 font-mono">
                  {bookingRef}
                </p>
                <p className="text-xs text-emerald-600 font-semibold mt-1">
                  ✓ Confirmed with Pokhara Lakeside Headquarters
                </p>
              </div>

              {/* Summary Voucher Card */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-left text-xs space-y-3">
                <div className="flex justify-between pb-2 border-b border-slate-200">
                  <span className="text-slate-500">Guest Name:</span>
                  <span className="font-bold text-slate-900">{fullName || 'Valued Adventurer'}</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-slate-200">
                  <span className="text-slate-500">Selected Package:</span>
                  <span className="font-bold text-slate-900 text-right">{selectedPkg.title}</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-slate-200">
                  <span className="text-slate-500">Travel Date:</span>
                  <span className="font-bold text-slate-900">{startDate}</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-slate-200">
                  <span className="text-slate-500">Total Travelers:</span>
                  <span className="font-bold text-slate-900">{guestsCount} Guests ({currentNationality === 'nepali' ? 'Nepalese' : 'Foreigner'})</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-slate-200">
                  <span className="text-slate-500">Pickup Location:</span>
                  <span className="font-bold text-slate-900">{pickupHotel}</span>
                </div>
                <div className="flex justify-between pt-1 text-sm font-black text-slate-950">
                  <span>Estimated Total Amount:</span>
                  <span className="text-amber-600">
                    {pricingTier.currencySymbol} {grandTotal.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
                A confirmation summary has been logged. Pay upon arrival at our Pokhara Lakeside office or via eSewa/Khalti/Card. No cancellation penalty up to 48 hours prior.
              </div>

              {/* WhatsApp and Close buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <a
                  href={`https://wa.me/9779828875551?text=${encodeURIComponent(`Namaste! I just booked: ${selectedPkg.title} for ${startDate}. My Booking Ref is ${bookingRef}.`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Send Voucher to Pokhara Desk via WhatsApp</span>
                </a>

                <button
                  onClick={onClose}
                  className="w-full sm:w-auto px-6 py-3 rounded-full bg-slate-900 text-white font-bold text-xs hover:bg-slate-800"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            /* Interactive Booking Form */
            <form onSubmit={handleConfirmBooking} className="space-y-6">
              
              {/* Step 1: Package Selection and Nationality Switch */}
              <div className="space-y-3">
                <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
                  1. Choose Tour Expedition & Nationality Tier
                </label>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <select
                      value={selectedPkgId}
                      onChange={(e) => setSelectedPkgId(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
                    >
                      {TOUR_PACKAGES.map((pkg) => (
                        <option key={pkg.id} value={pkg.id}>
                          {pkg.title} ({pkg.duration})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex rounded-xl bg-slate-100 p-1 text-xs font-medium">
                    <button
                      type="button"
                      onClick={() => {
                        setCurrentNationality('nepali');
                        setNationality('nepali');
                      }}
                      className={`flex-1 py-1.5 rounded-lg text-center transition-all ${
                        currentNationality === 'nepali' ? 'bg-amber-500 text-slate-950 font-bold shadow' : 'text-slate-600'
                      }`}
                    >
                      🇳🇵 NPR
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCurrentNationality('foreigner');
                        setNationality('foreigner');
                      }}
                      className={`flex-1 py-1.5 rounded-lg text-center transition-all ${
                        currentNationality === 'foreigner' ? 'bg-slate-950 text-white font-bold shadow' : 'text-slate-600'
                      }`}
                    >
                      🌍 USD
                    </button>
                  </div>
                </div>
              </div>

              {/* Step 2: Dates and Travelers */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                    2. Departure Date from Pokhara
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      required
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-9 pr-3 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                    Travelers Count
                  </label>
                  <div className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-xl px-4 py-2">
                    <span className="text-xs font-semibold text-slate-800">
                      {guestsCount} Person(s)
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setGuestsCount(Math.max(1, guestsCount - 1))}
                        className="w-7 h-7 rounded-lg bg-white border border-slate-300 font-bold text-xs"
                      >
                        -
                      </button>
                      <span className="w-4 text-center text-xs font-bold">{guestsCount}</span>
                      <button
                        type="button"
                        onClick={() => setGuestsCount(Math.min(16, guestsCount + 1))}
                        className="w-7 h-7 rounded-lg bg-white border border-slate-300 font-bold text-xs"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 3: Transport & Optional Add-ons */}
              <div className="space-y-2.5">
                <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
                  3. 4WD Transport & Expedition Add-ons
                </label>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setVehicleMode('private')}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      vehicleMode === 'private'
                        ? 'border-slate-900 bg-slate-900 text-white font-semibold'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-white'
                    }`}
                  >
                    🚙 Private 4WD Scorpio
                  </button>
                  <button
                    type="button"
                    onClick={() => setVehicleMode('shared')}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      vehicleMode === 'shared'
                        ? 'border-slate-900 bg-slate-900 text-white font-semibold'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-white'
                    }`}
                  >
                    🚐 Shared Group Jeep
                  </button>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <label className="flex items-center gap-2 p-3 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer hover:bg-white">
                    <input
                      type="checkbox"
                      checked={needAirportPickup}
                      onChange={(e) => setNeedAirportPickup(e.target.checked)}
                      className="rounded text-amber-500"
                    />
                    <span>Pokhara Airport / Bus Station Pickup (+{pricingTier.currencySymbol}{currentNationality === 'nepali' ? '1,000' : '15'})</span>
                  </label>

                  <label className="flex items-center gap-2 p-3 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer hover:bg-white">
                    <input
                      type="checkbox"
                      checked={needPorter}
                      onChange={(e) => setNeedPorter(e.target.checked)}
                      className="rounded text-amber-500"
                    />
                    <span>Luggage Porter Support (+{pricingTier.currencySymbol}{currentNationality === 'nepali' ? '7,500' : '75'})</span>
                  </label>
                </div>
              </div>

              {/* Step 4: Contact Details */}
              <div className="space-y-3">
                <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
                  4. Lead Traveler Contact
                </label>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your Full Name *"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
                    />
                  </div>

                  <div>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="WhatsApp / Phone Number *"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email Address *"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
                    />
                  </div>

                  <div>
                    <input
                      type="text"
                      value={pickupHotel}
                      onChange={(e) => setPickupHotel(e.target.value)}
                      placeholder="Pokhara Hotel for Pickup"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
                    />
                  </div>
                </div>
              </div>

              {/* Live Price Calculator Summary Box */}
              <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/80 text-xs space-y-1.5">
                <div className="flex justify-between text-slate-600">
                  <span>Base Package ({guestsCount} × {pricingTier.currencySymbol} {basePricePerPerson.toLocaleString()}):</span>
                  <span>{pricingTier.currencySymbol} {subtotal.toLocaleString()}</span>
                </div>
                {airportPickupFee > 0 && (
                  <div className="flex justify-between text-slate-600">
                    <span>Pokhara Lakeside Transfer:</span>
                    <span>+{pricingTier.currencySymbol} {airportPickupFee.toLocaleString()}</span>
                  </div>
                )}
                {porterAddon > 0 && (
                  <div className="flex justify-between text-slate-600">
                    <span>Porter Support:</span>
                    <span>+{pricingTier.currencySymbol} {porterAddon.toLocaleString()}</span>
                  </div>
                )}
                {groupDiscount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Group Discount (5% for 4+ travelers):</span>
                    <span>-{pricingTier.currencySymbol} {groupDiscount.toLocaleString()}</span>
                  </div>
                )}
                <div className="pt-2 border-t border-amber-200 flex items-center justify-between font-extrabold text-sm text-slate-950">
                  <span>Total Estimated Price:</span>
                  <span className="text-base text-amber-700">
                    {pricingTier.currencySymbol} {grandTotal.toLocaleString()}
                  </span>
                </div>
              </div>

              {submitError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium text-center">
                  {submitError}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-slate-950 hover:bg-amber-500 hover:text-slate-950 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-3.5 rounded-full text-xs sm:text-sm shadow-xl transition-all duration-300 transform active:scale-95"
              >
                {isSubmitting ? 'Saving Reservation...' : 'Confirm Reservation & Receive Booking Voucher'}
              </button>

              <p className="text-[11px] text-center text-slate-400">
                🔒 Free cancellation up to 48 hours before departure. Official TAAN & Nepal Tourism Board compliant.
              </p>

            </form>
          )}
        </div>

      </div>
    </div>
  );
}
