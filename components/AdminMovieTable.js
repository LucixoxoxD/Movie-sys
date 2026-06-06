'use client';

import Link from 'next/link';
import { useState } from 'react';
import ReusableButton from './ReusableButton';

export default function AdminMovieTable({ movies: initialMovies }) {
  const [movies, setMovies] = useState(initialMovies);
  const [search, setSearch] = useState('');

  const filtered = movies.filter((m) =>
    m.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id) => {
    if (confirm('Delete this movie?')) {
      setMovies((prev) => prev.filter((m) => m.id !== id));
    }
  };

  return (
    <div>
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center mb-6">
        <input
          type="text"
          placeholder="Search movies…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input-field max-w-xs"
        />
        <Link href="/admin/add">
          <ReusableButton variant="primary" size="sm">
            + Add Movie
          </ReusableButton>
        </Link>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-white/5">
        <table className="w-full text-sm font-body">
          <thead>
            <tr className="bg-surface-2 border-b border-white/5">
              {['Poster', 'Title', 'Genre', 'Rating', 'Duration', 'Price', 'Actions'].map((h) => (
                <th
                  key={h}
                  className="px-4 py-3 text-left text-text-secondary text-xs uppercase tracking-wider font-semibold"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-12 text-center text-text-secondary">
                  No movies found.
                </td>
              </tr>
            ) : (
              filtered.map((movie) => (
                <tr
                  key={movie.id}
                  className="bg-surface hover:bg-surface-2 transition-colors"
                >
                  <td className="px-4 py-3">
                    <div
                      className="w-10 h-12 rounded flex items-center justify-center text-2xl"
                      style={{ backgroundColor: movie.posterColor || '#13131a' }}
                    >
                      {movie.posterEmoji}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-semibold text-text-primary">{movie.title}</p>
                    <p className="text-text-secondary text-xs mt-0.5">{movie.language}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span className="badge bg-accent/10 text-accent border border-accent/20">
                      {movie.genre}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-yellow-400 font-semibold">★ {movie.rating}</span>
                  </td>
                  <td className="px-4 py-3 text-text-secondary">{movie.duration}</td>
                  <td className="px-4 py-3 text-text-primary font-semibold">
                    ${movie.price.toFixed(2)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Link href={`/admin/edit/${movie.id}`}>
                        <ReusableButton variant="secondary" size="sm">
                          Edit
                        </ReusableButton>
                      </Link>
                      <ReusableButton
                        variant="danger"
                        size="sm"
                        onClick={() => handleDelete(movie.id)}
                      >
                        Delete
                      </ReusableButton>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <p className="text-text-secondary text-xs font-body mt-4">
        Showing {filtered.length} of {movies.length} movies
      </p>
    </div>
  );
}
