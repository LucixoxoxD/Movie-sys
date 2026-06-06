'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter, useParams } from 'next/navigation';
import { getMovieById, generateSeatLayout } from '@/lib/data';
import SeatGrid from '@/components/SeatGrid';
import BookingSummaryCard from '@/components/BookingSummaryCard';
import ReusableButton from '@/components/ReusableButton';
import Link from 'next/link';

export default function SeatSelectionPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();

  const movie = getMovieById(params.id);
  const showtime = searchParams.get('showtime') || movie?.showtimes?.[0] || '';

  const [layout] = useState(() => generateSeatLayout());
  const [selectedSeats, setSelectedSeats] = useState([]);

  const handleToggleSeat = (seatId) => {
    setSelectedSeats((prev) =>
      prev.includes(seatId) ? prev.filter((s) => s !== seatId) : [...prev, seatId]
    );
  };

  const handleProceed = () => {
    if (selectedSeats.length === 0) return;
    const query = new URLSearchParams({
      movieId: params.id,
      showtime,
      seats: selectedSeats.join(','),
    });
    router.push(`/checkout?${query.toString()}`);
  };

  if (!movie) {
    return (
      <div className="text-center py-20">
        <p className="text-text-secondary font-body">Movie not found.</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      {/* Back */}
      <Link href={`/movies/${params.id}`} className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary text-sm font-body mb-8 transition-colors">
        ← Back to Movie
      </Link>

      <div className="mb-8">
        <h1 className="font-heading text-4xl text-text-primary tracking-wider">SELECT YOUR SEATS</h1>
        <p className="text-text-secondary font-body mt-1">
          {movie.title} · {showtime}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Seat Grid */}
        <div className="lg:col-span-2 bg-surface rounded-2xl border border-white/5 p-6 sm:p-8">
          <SeatGrid
            layout={layout}
            selectedSeats={selectedSeats}
            onToggleSeat={handleToggleSeat}
          />

          {/* Selection info */}
          <div className="mt-8 p-4 bg-surface-2 rounded-xl border border-white/5">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div>
                <p className="text-text-secondary text-sm font-body">
                  {selectedSeats.length === 0
                    ? 'No seats selected'
                    : `Selected: ${selectedSeats.join(', ')}`}
                </p>
              </div>
              <ReusableButton
                variant="primary"
                size="md"
                disabled={selectedSeats.length === 0}
                onClick={handleProceed}
              >
                Proceed to Checkout →
              </ReusableButton>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div>
          <BookingSummaryCard
            movie={movie}
            showtime={showtime}
            seats={selectedSeats}
            price={movie.price}
          />
        </div>
      </div>
    </div>
  );
}
