'use client';

import { useSearchParams } from 'next/navigation';
import { getMovieById } from '@/lib/data';
import Link from 'next/link';
import ReusableButton from '@/components/ReusableButton';

function randomBookingId() {
  return 'BK-' + Math.random().toString(36).substring(2, 7).toUpperCase();
}

export default function ConfirmationPage() {
  const searchParams = useSearchParams();
  const movieId = searchParams.get('movieId');
  const showtime = searchParams.get('showtime') || '';
  const seatsParam = searchParams.get('seats') || '';
  const name = searchParams.get('name') || 'Guest';
  const email = searchParams.get('email') || '';
  const seats = seatsParam ? seatsParam.split(',') : [];

  const movie = getMovieById(movieId);
  const bookingId = randomBookingId();

  const subtotal = seats.length * (movie?.price || 0);
  const total = subtotal + 1.5;

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16 text-center">
      {/* Success icon */}
      <div className="relative inline-block mb-8">
        <div className="w-24 h-24 bg-emerald-500/10 border-2 border-emerald-500/30 rounded-full flex items-center justify-center mx-auto">
          <span className="text-4xl">✓</span>
        </div>
        <div className="absolute -top-2 -right-2 text-3xl">🎉</div>
      </div>

      <h1 className="font-heading text-5xl text-text-primary tracking-wider mb-3">
        BOOKING CONFIRMED!
      </h1>
      <p className="text-text-secondary font-body mb-10">
        Your tickets are confirmed. Enjoy the show, {name}!
      </p>

      {/* Ticket */}
      <div className="bg-surface rounded-2xl border border-white/5 overflow-hidden mb-8">
        {/* Ticket header */}
        <div
          className="px-8 py-6 flex items-center gap-4"
          style={{ backgroundColor: movie?.posterColor || '#13131a' }}
        >
          <span className="text-5xl">{movie?.posterEmoji}</span>
          <div className="text-left">
            <p className="font-heading text-2xl text-text-primary tracking-wide">{movie?.title}</p>
            <p className="text-text-secondary text-sm font-body">{movie?.genre} · {movie?.duration}</p>
          </div>
        </div>

        {/* Dashed divider */}
        <div className="relative">
          <div className="border-t-2 border-dashed border-white/10 mx-4" />
          <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 bg-bg rounded-full" />
          <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-5 h-5 bg-bg rounded-full" />
        </div>

        {/* Ticket details */}
        <div className="px-8 py-6 grid grid-cols-2 gap-6 text-left">
          <div>
            <p className="text-text-secondary text-xs font-body uppercase tracking-wider mb-1">Booking ID</p>
            <p className="text-accent font-body font-bold">{bookingId}</p>
          </div>
          <div>
            <p className="text-text-secondary text-xs font-body uppercase tracking-wider mb-1">Showtime</p>
            <p className="text-text-primary font-body font-semibold">{showtime || 'N/A'}</p>
          </div>
          <div>
            <p className="text-text-secondary text-xs font-body uppercase tracking-wider mb-1">Seats</p>
            <p className="text-text-primary font-body font-semibold">{seats.join(', ') || 'N/A'}</p>
          </div>
          <div>
            <p className="text-text-secondary text-xs font-body uppercase tracking-wider mb-1">Name</p>
            <p className="text-text-primary font-body font-semibold">{name}</p>
          </div>
          {email && (
            <div className="col-span-2">
              <p className="text-text-secondary text-xs font-body uppercase tracking-wider mb-1">Email</p>
              <p className="text-text-primary font-body">{email}</p>
            </div>
          )}
        </div>

        {/* Total */}
        <div className="px-8 py-4 bg-accent/5 border-t border-white/5 flex justify-between items-center">
          <span className="text-text-secondary font-body text-sm">Total Paid</span>
          <span className="font-heading text-2xl text-accent">${total.toFixed(2)}</span>
        </div>
      </div>

      {/* Barcode decoration */}
      <div className="flex justify-center gap-px mb-10">
        {Array.from({ length: 40 }, (_, i) => (
          <div
            key={i}
            className="bg-white/20"
            style={{
              width: Math.random() > 0.5 ? '3px' : '2px',
              height: Math.random() > 0.3 ? '40px' : '28px',
            }}
          />
        ))}
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link href="/my-bookings">
          <ReusableButton variant="secondary" size="md">
            My Bookings
          </ReusableButton>
        </Link>
        <Link href="/">
          <ReusableButton variant="primary" size="md">
            Browse More Movies
          </ReusableButton>
        </Link>
      </div>

      <p className="text-text-secondary text-xs font-body mt-8">
        A confirmation has been sent to your email. Present this booking ID at the cinema.
      </p>
    </div>
  );
}
