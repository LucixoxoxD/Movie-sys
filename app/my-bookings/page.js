import { sampleBookings } from '@/lib/data';
import Link from 'next/link';
import ReusableButton from '@/components/ReusableButton';

export const metadata = { title: 'My Bookings — CineBook' };

export default function MyBookingsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      {/* Header */}
      <div className="mb-10">
        <h1 className="font-heading text-5xl text-text-primary tracking-wider mb-2">MY BOOKINGS</h1>
        <p className="text-text-secondary font-body">Your upcoming and past reservations.</p>
      </div>

      {sampleBookings.length === 0 ? (
        <div className="text-center py-20">
          <span className="text-6xl">🎟️</span>
          <p className="text-text-secondary font-body mt-4 mb-6">You haven't made any bookings yet.</p>
          <Link href="/">
            <ReusableButton variant="primary">Browse Movies</ReusableButton>
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-5">
          {sampleBookings.map((booking) => {
            const subtotal = booking.seats.length * (booking.total / booking.seats.length);

            return (
              <div
                key={booking.id}
                className="bg-surface rounded-2xl border border-white/5 overflow-hidden hover:border-white/10 transition-colors"
              >
                <div className="flex flex-col sm:flex-row">
                  {/* Left: movie emoji */}
                  <div className="sm:w-28 h-24 sm:h-auto flex items-center justify-center text-5xl bg-surface-2 shrink-0">
                    {booking.posterEmoji}
                  </div>

                  {/* Middle: details */}
                  <div className="flex-1 p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                      <div>
                        <h3 className="font-heading text-xl text-text-primary tracking-wide">
                          {booking.movieTitle}
                        </h3>
                        <p className="text-text-secondary text-xs font-body mt-0.5">
                          {booking.date} · {booking.showtime}
                        </p>
                      </div>
                      <span
                        className={`badge border ${
                          booking.status === 'Confirmed'
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                            : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                        }`}
                      >
                        {booking.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                      <div>
                        <p className="text-text-secondary text-xs font-body uppercase tracking-wider mb-0.5">Booking ID</p>
                        <p className="text-accent font-body font-semibold">{booking.id}</p>
                      </div>
                      <div>
                        <p className="text-text-secondary text-xs font-body uppercase tracking-wider mb-0.5">Seats</p>
                        <p className="text-text-primary font-body font-semibold">{booking.seats.join(', ')}</p>
                      </div>
                      <div>
                        <p className="text-text-secondary text-xs font-body uppercase tracking-wider mb-0.5">Name</p>
                        <p className="text-text-primary font-body">{booking.name}</p>
                      </div>
                      <div>
                        <p className="text-text-secondary text-xs font-body uppercase tracking-wider mb-0.5">Total</p>
                        <p className="text-text-primary font-heading text-lg">${booking.total.toFixed(2)}</p>
                      </div>
                    </div>
                  </div>

                  {/* Right: actions */}
                  <div className="sm:w-36 flex sm:flex-col items-center justify-center gap-3 p-5 border-t sm:border-t-0 sm:border-l border-white/5 bg-surface-2">
                    <Link href={`/movies/${booking.movieId}`}>
                      <ReusableButton variant="secondary" size="sm">
                        View Movie
                      </ReusableButton>
                    </Link>
                    <ReusableButton variant="ghost" size="sm">
                      Download
                    </ReusableButton>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mt-10">
        {[
          { label: 'Total Bookings', value: sampleBookings.length },
          { label: 'Seats Booked', value: sampleBookings.reduce((acc, b) => acc + b.seats.length, 0) },
          {
            label: 'Total Spent',
            value: `$${sampleBookings.reduce((acc, b) => acc + b.total, 0).toFixed(2)}`,
          },
        ].map(({ label, value }) => (
          <div key={label} className="bg-surface rounded-xl border border-white/5 p-4 text-center">
            <p className="font-heading text-3xl text-accent">{value}</p>
            <p className="text-text-secondary text-xs font-body mt-1">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
