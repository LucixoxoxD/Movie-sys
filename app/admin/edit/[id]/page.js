'use client';

import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { getMovieById, genres } from '@/lib/data';
import Link from 'next/link';
import ReusableButton from '@/components/ReusableButton';
import { notFound } from 'next/navigation';

const EMOJIS = ['🎬', '🚀', '⚔️', '🌆', '🌅', '🕵️', '🧙', '🏎️', '🦑', '😂', '🧠', '👁️', '🔥', '💀'];
const COLORS = ['#0d1b2a', '#1a0505', '#0a0a1a', '#1a0d00', '#0a1a0a', '#1a0a1a', '#1a1000', '#00050a', '#1a1500', '#0a0d1a'];

export default function AdminEditMoviePage() {
  const params = useParams();
  const router = useRouter();
  const movie = getMovieById(params.id);

  if (!movie) notFound();

  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: movie.title,
    genre: movie.genre,
    language: movie.language,
    rating: movie.rating.toString(),
    duration: movie.duration,
    price: movie.price.toString(),
    description: movie.description,
    cast: movie.cast.join(', '),
    posterEmoji: movie.posterEmoji,
    posterColor: movie.posterColor || '#0d1b2a',
  });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    await new Promise((r) => setTimeout(r, 800));
    setSaving(false);
    router.push('/admin');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <Link href="/admin" className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary text-sm font-body mb-8 transition-colors">
        ← Back to Admin
      </Link>

      <h1 className="font-heading text-4xl text-text-primary tracking-wider mb-8">EDIT MOVIE</h1>

      <div className="bg-surface rounded-2xl border border-white/5 p-6 sm:p-8">
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Preview */}
          <div
            className="w-full h-32 rounded-xl flex items-center justify-center text-6xl transition-all"
            style={{ backgroundColor: form.posterColor }}
          >
            {form.posterEmoji}
          </div>

          {/* Emoji picker */}
          <div>
            <label className="block text-text-secondary text-sm font-body mb-2">Poster Emoji</label>
            <div className="flex flex-wrap gap-2">
              {EMOJIS.map((e) => (
                <button
                  key={e}
                  type="button"
                  onClick={() => setForm((p) => ({ ...p, posterEmoji: e }))}
                  className={`w-10 h-10 text-xl rounded-lg border transition-all ${form.posterEmoji === e ? 'border-accent bg-accent/10' : 'border-white/10 bg-surface-2 hover:border-white/30'}`}
                >
                  {e}
                </button>
              ))}
            </div>
          </div>

          {/* Color picker */}
          <div>
            <label className="block text-text-secondary text-sm font-body mb-2">Poster Background</label>
            <div className="flex flex-wrap gap-2">
              {COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setForm((p) => ({ ...p, posterColor: c }))}
                  className={`w-8 h-8 rounded-lg border-2 transition-all ${form.posterColor === c ? 'border-accent scale-110' : 'border-transparent hover:border-white/30'}`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="sm:col-span-2">
              <label className="block text-text-secondary text-sm font-body mb-1.5">Title *</label>
              <input name="title" value={form.title} onChange={handleChange} required className="input-field" />
            </div>
            <div>
              <label className="block text-text-secondary text-sm font-body mb-1.5">Genre</label>
              <select name="genre" value={form.genre} onChange={handleChange} className="input-field">
                {genres.filter((g) => g !== 'All').map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-text-secondary text-sm font-body mb-1.5">Language</label>
              <input name="language" value={form.language} onChange={handleChange} className="input-field" />
            </div>
            <div>
              <label className="block text-text-secondary text-sm font-body mb-1.5">Rating (0–10)</label>
              <input name="rating" type="number" min={0} max={10} step={0.1} value={form.rating} onChange={handleChange} className="input-field" />
            </div>
            <div>
              <label className="block text-text-secondary text-sm font-body mb-1.5">Duration</label>
              <input name="duration" value={form.duration} onChange={handleChange} className="input-field" />
            </div>
            <div>
              <label className="block text-text-secondary text-sm font-body mb-1.5">Price ($)</label>
              <input name="price" type="number" min={0} step={0.01} value={form.price} onChange={handleChange} className="input-field" />
            </div>
          </div>

          <div>
            <label className="block text-text-secondary text-sm font-body mb-1.5">Description</label>
            <textarea name="description" value={form.description} onChange={handleChange} rows={4} className="input-field resize-none" />
          </div>

          <div>
            <label className="block text-text-secondary text-sm font-body mb-1.5">Cast (comma-separated)</label>
            <input name="cast" value={form.cast} onChange={handleChange} className="input-field" />
          </div>

          <div className="flex gap-4 pt-2">
            <ReusableButton type="submit" variant="primary" size="md" disabled={saving} className="flex-1">
              {saving ? 'Saving…' : '✓ Save Changes'}
            </ReusableButton>
            <Link href="/admin">
              <ReusableButton variant="secondary" size="md">Cancel</ReusableButton>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
