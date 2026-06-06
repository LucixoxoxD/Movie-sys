import { movies } from '@/lib/data';
import AdminMovieTable from '@/components/AdminMovieTable';
import Link from 'next/link';
import ReusableButton from '@/components/ReusableButton';

export const metadata = { title: 'Admin — CineBook' };

export default function AdminPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="badge bg-accent/10 text-accent border border-accent/20 text-xs">Admin</span>
          </div>
          <h1 className="font-heading text-5xl text-text-primary tracking-wider">MOVIE MANAGEMENT</h1>
          <p className="text-text-secondary font-body mt-1">Manage the movie catalogue.</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
        {[
          { label: 'Total Movies', value: movies.length, icon: '🎬' },
          { label: 'Genres', value: new Set(movies.map((m) => m.genre)).size, icon: '🎭' },
          { label: 'Avg Rating', value: (movies.reduce((a, m) => a + m.rating, 0) / movies.length).toFixed(1), icon: '⭐' },
          { label: 'Avg Price', value: `$${(movies.reduce((a, m) => a + m.price, 0) / movies.length).toFixed(2)}`, icon: '💰' },
        ].map(({ label, value, icon }) => (
          <div key={label} className="bg-surface rounded-xl border border-white/5 p-4">
            <div className="text-2xl mb-2">{icon}</div>
            <p className="font-heading text-3xl text-text-primary">{value}</p>
            <p className="text-text-secondary text-xs font-body mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-surface rounded-2xl border border-white/5 p-6 sm:p-8">
        <AdminMovieTable movies={movies} />
      </div>
    </div>
  );
}
