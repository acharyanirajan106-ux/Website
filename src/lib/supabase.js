import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabasePublishableKey) {
  console.warn(
    'Supabase environment variables are missing. Check VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY in .env.'
  );
}

export const supabase =
  supabaseUrl && supabasePublishableKey
    ? createClient(supabaseUrl, supabasePublishableKey)
    : null;

/**
 * Saves a tour booking reservation to the `public.bookings` table.
 * @param {object} bookingPayload
 */
export async function saveBooking(bookingPayload) {
  if (!supabase) {
    throw new Error('Supabase client is not configured.');
  }

  const { error } = await supabase.from('bookings').insert([bookingPayload]);
  if (error) {
    throw error;
  }
}

/**
 * Saves a custom trip inquiry to the `public.inquiries` table.
 * @param {object} inquiryPayload
 */
export async function saveInquiry(inquiryPayload) {
  if (!supabase) {
    throw new Error('Supabase client is not configured.');
  }

  const { error } = await supabase.from('inquiries').insert([inquiryPayload]);
  if (error) {
    throw error;
  }
}
