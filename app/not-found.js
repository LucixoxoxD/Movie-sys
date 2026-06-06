import Link from 'next/link';
import ReusableButton from '@/components/ReusableButton';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        {/* Big 404 */}
        <div className="relative mb-6">
          <p className="font-heading text-[10rem] leading-none text-white/5 select-none">404</p>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-7xl">🎞️</span>
          </div>
        </div>

        <h1 className="font-heading text-4xl text-text-primary tracking-wider mb-3">
          REEL NOT FOUND
        </h1>
        <p className="text-text-secondary font-body mb-8 leading-relaxed">
          Looks like this page ended up on the cutting room floor. Let's get you back to the main feature.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/">
            <ReusableButton variant="primary" size="md">
              ← Back to Home
            </ReusableButton>
          </Link>
          <Link href="/search">
            <ReusableButton variant="secondary" size="md">
              Search Movies
            </ReusableButton>
          </Link>
        </div>

        {/* Film strip decoration */}
        <div className="mt-12 flex items-center justify-center gap-1 opacity-20">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="flex flex-col gap-1">
              <div className="w-2 h-1 bg-white/40 rounded-sm" />
              <div className="w-6 h-8 bg-white/10 border border-white/20 rounded-sm" />
              <div className="w-2 h-1 bg-white/40 rounded-sm" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
