'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { getMovieById } from '@/lib/data';
import BookingSummaryCard from '@/components/BookingSummaryCard';
import ReusableButton from '@/components/ReusableButton';
import Link from 'next/link';

export default function CheckoutPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const movieId = searchParams.get('movieId');
  const showtime = searchParams.get('showtime') || '';
  const seatsParam = searchParams.get('seats') || '';
  const seats = seatsParam ? seatsParam.split(',') : [];

  const movie = getMovieById(movieId);

  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required.';
    if (!form.email.trim()) errs.email = 'Email is required.';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email.';
    if (!form.phone.trim()) errs.phone = 'Phone is required.';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);

    const query = new URLSearchParams({
      movieId,
      showtime,
      seats: seatsParam,
      name: form.name,
      email: form.email,
    });
    router.push(`/confirmation?${query.toString()}`);
  };

  if (!movie || seats.length === 0) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <span className="text-5xl">😕</span>
        <p className="text-text-secondary font-body mt-4 mb-6">No booking data found.</p>
        <Link href="/">
          <ReusableButton variant="primary">Browse Movies</ReusableButton>
        </Link>
      </div>
    );
  }

  const subtotal = seats.length * movie.price;
  const fee = 1.5;
  const total = subtotal + fee;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <Link href={`/movies/${movieId}/seats`} className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary text-sm font-body mb-8 transition-colors">
        ← Back to Seat Selection
      </Link>

      <h1 className="font-heading text-4xl text-text-primary tracking-wider mb-8">CHECKOUT</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2">
          <div className="bg-surface rounded-2xl border border-white/5 p-6 sm:p-8">
            <h2 className="font-heading text-xl text-text-primary tracking-wide mb-6">YOUR DETAILS</h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Name */}
              <div>
                <label className="block text-text-secondary text-sm font-body mb-1.5">Full Name *</label>
                <input
                  name="name"
                  type="text"
                  placeholder="John Doe"
                  value={form.name}
                  onChange={handleChange}
                  className={`input-field ${errors.name ? 'border-red-500' : ''}`}
                />
                {errors.name && <p className="text-red-400 text-xs font-body mt-1">{errors.name}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="block text-text-secondary text-sm font-body mb-1.5">Email Address *</label>
                <input
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  className={`input-field ${errors.email ? 'border-red-500' : ''}`}
                />
                {errors.email && <p className="text-red-400 text-xs font-body mt-1">{errors.email}</p>}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-text-secondary text-sm font-body mb-1.5">Phone Number *</label>
                <input
                  name="phone"
                  type="tel"
                  placeholder="+1 555 000 1234"
                  value={form.phone}
                  onChange={handleChange}
                  className={`input-field ${errors.phone ? 'border-red-500' : ''}`}
                />
                {errors.phone && <p className="text-red-400 text-xs font-body mt-1">{errors.phone}</p>}
              </div>

              {/* Payment note */}
              <div className="bg-surface-2 border border-white/5 rounded-xl p-4 mt-2">
                <p className="text-text-secondary text-sm font-body flex items-center gap-2">
                  <span>🔒</span>
                  This is a demo app. No real payment is processed.
                </p>
              </div>

              {/* Order total */}
              <div className="bg-accent/5 border border-accent/20 rounded-xl p-4">
                <div className="flex justify-between items-center">
                  <span className="text-text-primary font-body font-semibold">Total Payable</span>
                  <span className="font-heading text-3xl text-accent">${total.toFixed(2)}</span>
                </div>
                <p className="text-text-secondary text-xs font-body mt-1">
                  {seats.length} seat{seats.length !== 1 ? 's' : ''} · ${subtotal.toFixed(2)} + $1.50 booking fee
                </p>
              </div>

              <ReusableButton
                type="submit"
                variant="primary"
                size="lg"
                disabled={loading}
                className="w-full"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                    Confirming Booking…
                  </span>
                ) : (
                  '🎟️ Confirm Booking'
                )}
              </ReusableButton>
            </form>
          </div>
        </div>

        {/* Summary */}
        <div>
          <BookingSummaryCard
            movie={movie}
            showtime={showtime}
            seats={seats}
            price={movie.price}
          />
        </div>
      </div>
    </div>
  );
}
