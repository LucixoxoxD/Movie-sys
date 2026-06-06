'use client';

import { useState, useMemo } from 'react';
import { movies, genres } from '@/lib/data';
import MovieCard from '@/components/MovieCard';

const languages = ['All', 'English', 'Hindi', 'French', 'Japanese'];

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState('All');
  const [language, setLanguage] = useState('All');
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('rating');

  const results = useMemo(() => {
    let filtered = movies.filter((m) => {
      const matchesQuery = m.title.toLowerCase().includes(query.toLowerCase());
      const matchesGenre = genre === 'All' || m.genre === genre;
      const matchesLanguage = language === 'All' || m.language === language;
      const matchesRating = m.rating >= minRating;
      return matchesQuery && matchesGenre && matchesLanguage && matchesRating;
    });

    filtered.sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      return 0;
    });

    return filtered;
  }, [query, genre, language, minRating, sortBy]);

  const resetFilters = () => {
    setQuery('');
    setGenre('All');
    setLanguage('All');
    setMinRating(0);
    setSortBy('rating');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="font-heading text-5xl text-text-primary tracking-wider mb-2">SEARCH & FILTER</h1>
        <p className="text-text-secondary font-body">Find exactly what you want to watch.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters sidebar */}
        <aside className="lg:col-span-1">
          <div className="bg-surface rounded-2xl border border-white/5 p-6 sticky top-24">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-heading text-lg text-text-primary tracking-wide">FILTERS</h2>
              <button
                onClick={resetFilters}
                className="text-accent text-xs font-body hover:underline"
              >
                Reset
              </button>
            </div>

            {/* Search */}
            <div className="mb-5">
              <label className="block text-text-secondary text-xs font-body uppercase tracking-wider mb-2">
                Movie Title
              </label>
              <input
                type="text"
                placeholder="Search…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="input-field"
              />
            </div>

            {/* Genre */}
            <div className="mb-5">
              <label className="block text-text-secondary text-xs font-body uppercase tracking-wider mb-2">
                Genre
              </label>
              <div className="flex flex-wrap gap-2">
                {genres.map((g) => (
                  <button
                    key={g}
                    onClick={() => setGenre(g)}
                    className={`px-3 py-1 rounded-full text-xs font-body border transition-all ${
                      genre === g
                        ? 'bg-accent border-accent text-white'
                        : 'bg-surface-2 border-white/10 text-text-secondary hover:border-accent/50'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            {/* Language */}
            <div className="mb-5">
              <label className="block text-text-secondary text-xs font-body uppercase tracking-wider mb-2">
                Language
              </label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="input-field"
              >
                {languages.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
            </div>

            {/* Min Rating */}
            <div className="mb-5">
              <label className="block text-text-secondary text-xs font-body uppercase tracking-wider mb-2">
                Min Rating: <span className="text-accent font-semibold">{minRating.toFixed(1)}★</span>
              </label>
              <input
                type="range"
                min={0}
                max={10}
                step={0.5}
                value={minRating}
                onChange={(e) => setMinRating(parseFloat(e.target.value))}
                className="w-full accent-[#e63946]"
              />
              <div className="flex justify-between text-xs text-text-secondary font-body mt-1">
                <span>0</span>
                <span>10</span>
              </div>
            </div>

            {/* Sort */}
            <div>
              <label className="block text-text-secondary text-xs font-body uppercase tracking-wider mb-2">
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="input-field"
              >
                <option value="rating">Highest Rated</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="title">Title A–Z</option>
              </select>
            </div>
          </div>
        </aside>

        {/* Results */}
        <div className="lg:col-span-3">
          <div className="flex items-center justify-between mb-6">
            <p className="text-text-secondary font-body text-sm">
              <span className="text-text-primary font-semibold">{results.length}</span> film{results.length !== 1 ? 's' : ''} found
            </p>
          </div>

          {results.length === 0 ? (
            <div className="text-center py-20 bg-surface rounded-2xl border border-white/5">
              <span className="text-6xl">🎭</span>
              <p className="text-text-secondary font-body mt-4">No movies match your filters.</p>
              <button onClick={resetFilters} className="text-accent font-body text-sm mt-2 hover:underline">
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {results.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
