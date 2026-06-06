'use client';

import { useState, useMemo } from 'react';
import { movies, genres } from '@/lib/data';
import MovieCard from '@/components/MovieCard';

export default function HomePage() {
  const [search, setSearch] = useState('');
  const [activeGenre, setActiveGenre] = useState('All');

  const filtered = useMemo(() => {
    return movies.filter((m) => {
      const matchesSearch = m.title.toLowerCase().includes(search.toLowerCase());
      const matchesGenre = activeGenre === 'All' || m.genre === activeGenre;
      return matchesSearch && matchesGenre;
    });
  }, [search, activeGenre]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      {/* Hero */}
      <section className="relative mb-12 rounded-2xl overflow-hidden bg-surface border border-white/5">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-transparent" />
        <div className="relative px-8 py-14 md:px-16 md:py-20">
          <p className="text-accent font-body font-semibold text-sm tracking-widest uppercase mb-3">
            🎬 Now Showing
          </p>
          <h1 className="font-heading text-5xl md:text-7xl text-text-primary tracking-wider leading-none mb-4">
            BOOK YOUR<br />
            <span className="text-accent">PERFECT SEAT</span>
          </h1>
          <p className="text-text-secondary font-body max-w-lg text-base md:text-lg">
            Discover the latest blockbusters and indie gems. Select your seats, pick a showtime, and enjoy the show.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <div className="flex items-center gap-2 bg-surface-2 rounded-full px-4 py-2 border border-white/10">
              <span className="text-accent">✓</span>
              <span className="text-text-secondary text-sm font-body">Instant Confirmation</span>
            </div>
            <div className="flex items-center gap-2 bg-surface-2 rounded-full px-4 py-2 border border-white/10">
              <span className="text-accent">✓</span>
              <span className="text-text-secondary text-sm font-body">Seat Choice</span>
            </div>
            <div className="flex items-center gap-2 bg-surface-2 rounded-full px-4 py-2 border border-white/10">
              <span className="text-accent">✓</span>
              <span className="text-text-secondary text-sm font-body">No Hidden Fees</span>
            </div>
          </div>
        </div>
        {/* Decorative emojis */}
        <div className="absolute right-10 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-4 opacity-20">
          <span className="text-6xl">🎞️</span>
          <span className="text-6xl">🍿</span>
          <span className="text-6xl">🎭</span>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="mb-8 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted">🔍</span>
          <input
            type="text"
            placeholder="Search movies…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-9"
          />
        </div>

        {/* Genre Pills */}
        <div className="flex flex-wrap gap-2">
          {genres.map((genre) => (
            <button
              key={genre}
              onClick={() => setActiveGenre(genre)}
              className={`px-4 py-1.5 rounded-full text-sm font-body font-medium border transition-all duration-200 ${
                activeGenre === genre
                  ? 'bg-accent border-accent text-white'
                  : 'bg-surface-2 border-white/10 text-text-secondary hover:border-accent/50 hover:text-text-primary'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
      </section>

      {/* Movies Grid */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="section-title">
            {activeGenre === 'All' ? 'ALL MOVIES' : activeGenre.toUpperCase()}
          </h2>
          <span className="text-text-secondary text-sm font-body">
            {filtered.length} film{filtered.length !== 1 ? 's' : ''}
          </span>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <span className="text-6xl">🎭</span>
            <p className="text-text-secondary font-body mt-4">No movies found. Try a different search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
            {filtered.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
