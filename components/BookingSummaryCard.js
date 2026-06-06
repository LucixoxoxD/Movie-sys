export default function BookingSummaryCard({ movie, showtime, seats, price }) {
  const subtotal = seats.length * price;
  const fee = subtotal > 0 ? 1.5 : 0;
  const total = subtotal + fee;

  return (
    <div className="bg-surface rounded-xl border border-white/5 p-6 sticky top-24">
      <h3 className="font-heading text-xl text-text-primary tracking-wide mb-4">Booking Summary</h3>

      {/* Movie */}
      <div className="flex items-start gap-4 mb-6 pb-6 border-b border-white/5">
        <div
          className="w-16 h-20 rounded-lg flex items-center justify-center text-4xl shrink-0"
          style={{ backgroundColor: movie?.posterColor || '#13131a' }}
        >
          {movie?.posterEmoji}
        </div>
        <div>
          <p className="font-heading text-base text-text-primary tracking-wide">{movie?.title}</p>
          <p className="text-text-secondary text-xs font-body mt-1">{movie?.genre} · {movie?.duration}</p>
          {showtime && (
            <div className="mt-2 inline-flex items-center gap-1 bg-accent/10 border border-accent/20 rounded-full px-2 py-0.5">
              <span className="text-accent text-xs">🕐</span>
              <span className="text-accent text-xs font-body">{showtime}</span>
            </div>
          )}
        </div>
      </div>

      {/* Seats */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-text-secondary text-sm font-body">Selected Seats</span>
          <span className="text-text-primary text-sm font-body font-semibold">
            {seats.length > 0 ? seats.join(', ') : '—'}
          </span>
        </div>
        <div className="flex justify-between items-center mb-2">
          <span className="text-text-secondary text-sm font-body">
            {seats.length} × ${price?.toFixed(2)}
          </span>
          <span className="text-text-primary text-sm font-body">${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between items-center mb-4">
          <span className="text-text-secondary text-sm font-body">Booking Fee</span>
          <span className="text-text-primary text-sm font-body">${fee.toFixed(2)}</span>
        </div>
        <div className="border-t border-white/5 pt-4 flex justify-between items-center">
          <span className="text-text-primary font-body font-bold">Total</span>
          <span className="text-accent font-heading text-2xl">${total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
