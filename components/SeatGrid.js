'use client';

export default function SeatGrid({ layout, selectedSeats, onToggleSeat }) {
  const getSeatStyle = (seat) => {
    if (seat.status === 'booked') {
      return 'bg-surface-2 border-white/10 text-white/20 cursor-not-allowed';
    }
    if (selectedSeats.includes(seat.id)) {
      return 'bg-accent border-accent text-white cursor-pointer scale-105';
    }
    return 'bg-surface-2 border-white/20 text-text-secondary hover:border-accent hover:bg-accent/10 hover:text-accent cursor-pointer';
  };

  return (
    <div className="w-full overflow-x-auto">
      {/* Screen indicator */}
      <div className="mb-8 text-center">
        <div className="inline-block relative">
          <div className="w-64 h-2 bg-gradient-to-r from-transparent via-accent to-transparent rounded-full mx-auto" />
          <p className="text-text-secondary text-xs font-body mt-2 tracking-widest uppercase">Screen</p>
        </div>
      </div>

      {/* Seat grid */}
      <div className="flex flex-col gap-2 items-center">
        {layout.map((rowData) => (
          <div key={rowData.row} className="flex items-center gap-2">
            {/* Row label */}
            <span className="w-5 text-center text-xs font-body font-bold text-text-secondary shrink-0">
              {rowData.row}
            </span>

            {/* Seats */}
            <div className="flex gap-1.5">
              {rowData.seats.map((seat, i) => (
                <>
                  {/* Aisle gap in middle */}
                  {i === 5 && <div key="aisle" className="w-3" />}
                  <button
                    key={seat.id}
                    disabled={seat.status === 'booked'}
                    onClick={() => seat.status !== 'booked' && onToggleSeat(seat.id)}
                    className={`w-8 h-8 text-xs font-body font-medium border rounded transition-all duration-150 ${getSeatStyle(seat)}`}
                    title={`Seat ${seat.id}`}
                    aria-label={`Seat ${seat.id} - ${seat.status === 'booked' ? 'Booked' : selectedSeats.includes(seat.id) ? 'Selected' : 'Available'}`}
                  >
                    {seat.number}
                  </button>
                </>
              ))}
            </div>

            {/* Row label right */}
            <span className="w-5 text-center text-xs font-body font-bold text-text-secondary shrink-0">
              {rowData.row}
            </span>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-6 mt-8">
        {[
          { color: 'bg-surface-2 border border-white/20', label: 'Available' },
          { color: 'bg-accent border border-accent', label: 'Selected' },
          { color: 'bg-surface-2 border border-white/10 opacity-40', label: 'Booked' },
        ].map(({ color, label }) => (
          <div key={label} className="flex items-center gap-2">
            <div className={`w-5 h-5 rounded ${color}`} />
            <span className="text-text-secondary text-xs font-body">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
