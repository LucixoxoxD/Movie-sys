import Link from 'next/link';
import ReusableButton from './ReusableButton';

export default function MovieCard({ movie }) {
  const { id, title, genre, rating, price, duration, posterEmoji, posterColor } = movie;

  const ratingColor =
    rating >= 8.5 ? 'text-emerald-400' : rating >= 7.5 ? 'text-yellow-400' : 'text-orange-400';

  return (
    <div className="card group hover:ring-1 hover:ring-accent/40 transition-all duration-300 flex flex-col">
      {/* Poster */}
      <div
        className="relative h-56 flex items-center justify-center overflow-hidden"
        style={{ backgroundColor: posterColor || '#13131a' }}
      >
        <span className="text-8xl group-hover:scale-110 transition-transform duration-500">
          {posterEmoji}
        </span>
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
        {/* Rating badge */}
        <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1">
          <span className="text-yellow-400 text-xs">★</span>
          <span className={`text-xs font-semibold font-body ${ratingColor}`}>{rating}</span>
        </div>
        {/* Genre badge */}
        <div className="absolute top-3 left-3 bg-accent/20 backdrop-blur-sm border border-accent/30 rounded-full px-2 py-1">
          <span className="text-accent text-xs font-body font-medium">{genre}</span>
        </div>
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1 gap-3">
        <div>
          <h3 className="font-heading text-xl text-text-primary tracking-wide leading-tight line-clamp-1">
            {title}
          </h3>
          <p className="text-text-secondary text-xs font-body mt-1">{duration}</p>
        </div>

        <div className="flex items-center justify-between mt-auto">
          <span className="text-text-primary font-body font-bold text-lg">
            ${price.toFixed(2)}
            <span className="text-text-secondary text-xs font-normal"> /seat</span>
          </span>
          <Link href={`/movies/${id}`}>
            <ReusableButton variant="primary" size="sm">
              Book
            </ReusableButton>
          </Link>
        </div>
      </div>
    </div>
  );
}
