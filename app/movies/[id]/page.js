import { getMovieById, movies } from '@/lib/data';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ReusableButton from '@/components/ReusableButton';

export async function generateStaticParams() {
  return movies.map((m) => ({ id: m.id }));
}

export default function MovieDetailPage({ params }) {
  const movie = getMovieById(params.id);
  if (!movie) notFound();

  const { title, genre, language, rating, duration, price, description, cast, showtimes, posterEmoji, posterColor } = movie;

  const ratingColor = rating >= 8.5 ? 'text-emerald-400' : rating >= 7.5 ? 'text-yellow-400' : 'text-orange-400';

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      {/* Back */}
      <Link href="/" className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary text-sm font-body mb-8 transition-colors">
        ← Back to Movies
      </Link>

      {/* Hero section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {/* Poster */}
        <div
          className="rounded-2xl flex items-center justify-center h-72 md:h-auto text-9xl relative overflow-hidden"
          style={{ backgroundColor: posterColor || '#13131a' }}
        >
          <span className="relative z-10">{posterEmoji}</span>
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        </div>

        {/* Info */}
        <div className="md:col-span-2 flex flex-col justify-between">
          <div>
            {/* Genre & rating */}
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span className="badge bg-accent/10 text-accent border border-accent/20">{genre}</span>
              <span className="badge bg-white/5 text-text-secondary border border-white/10">{language}</span>
              <div className="flex items-center gap-1">
                <span className="text-yellow-400">★</span>
                <span className={`font-body font-bold text-sm ${ratingColor}`}>{rating}/10</span>
              </div>
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl text-text-primary tracking-wider leading-tight mb-2">
              {title}
            </h1>
            <p className="text-text-secondary text-sm font-body mb-6">{duration} · {language}</p>

            <p className="text-text-secondary font-body leading-relaxed mb-8 max-w-2xl">{description}</p>

            {/* Cast */}
            <div className="mb-8">
              <h3 className="font-heading text-lg text-text-primary tracking-wide mb-3">CAST</h3>
              <div className="flex flex-wrap gap-2">
                {cast.map((actor) => (
                  <div
                    key={actor}
                    className="bg-surface-2 border border-white/10 rounded-full px-3 py-1 text-sm font-body text-text-secondary"
                  >
                    {actor}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Price */}
          <div className="flex items-center gap-3">
            <span className="font-heading text-3xl text-accent">${price.toFixed(2)}</span>
            <span className="text-text-secondary text-sm font-body">per seat</span>
          </div>
        </div>
      </div>

      {/* Showtimes */}
      <div className="bg-surface rounded-2xl border border-white/5 p-6 sm:p-8">
        <h2 className="font-heading text-2xl text-text-primary tracking-wider mb-6">SELECT SHOWTIME</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {showtimes.map((time) => (
            <Link key={time} href={`/movies/${movie.id}/seats?showtime=${encodeURIComponent(time)}`}>
              <div className="group bg-surface-2 hover:bg-accent/10 border border-white/10 hover:border-accent/40 rounded-xl p-4 text-center cursor-pointer transition-all duration-200">
                <p className="font-heading text-xl text-text-primary group-hover:text-accent tracking-wide">{time}</p>
                <p className="text-text-secondary text-xs font-body mt-1">Today</p>
                <div className="mt-3">
                  <span className="text-xs font-body text-emerald-400">Available</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Book button */}
        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <Link href={`/movies/${movie.id}/seats`}>
            <ReusableButton variant="primary" size="lg">
              🎟️ Book Now
            </ReusableButton>
          </Link>
          <p className="text-text-secondary text-sm font-body">
            Select seats on the next screen. Booking fee: $1.50
          </p>
        </div>
      </div>
    </div>
  );
}
