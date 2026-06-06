import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-white/5 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-accent text-xl">🎬</span>
              <span className="font-heading text-xl text-text-primary tracking-widest">
                CINE<span className="text-accent">BOOK</span>
              </span>
            </div>
            <p className="text-text-secondary text-sm leading-relaxed">
              Your premium destination for booking cinema tickets. Fast, easy, and always on time.
            </p>
          </div>

          {/* Movies */}
          <div>
            <h4 className="font-heading text-base text-text-primary tracking-wider mb-4">Movies</h4>
            <ul className="space-y-2">
              {['Now Showing', 'Coming Soon', 'Top Rated', 'By Genre'].map((item) => (
                <li key={item}>
                  <Link href="/" className="text-text-secondary hover:text-accent text-sm transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div>
            <h4 className="font-heading text-base text-text-primary tracking-wider mb-4">Account</h4>
            <ul className="space-y-2">
              {[
                { label: 'Login', href: '/login' },
                { label: 'Register', href: '/register' },
                { label: 'My Bookings', href: '/my-bookings' },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-text-secondary hover:text-accent text-sm transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-heading text-base text-text-primary tracking-wider mb-4">Support</h4>
            <ul className="space-y-2">
              {['Help Centre', 'Contact Us', 'Terms & Conditions', 'Privacy Policy'].map((item) => (
                <li key={item}>
                  <Link href="/" className="text-text-secondary hover:text-accent text-sm transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-text-secondary text-xs">
            © {new Date().getFullYear()} CineBook. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {['🐦', '📘', '📸', '▶️'].map((icon, i) => (
              <button
                key={i}
                className="text-text-secondary hover:text-accent text-lg transition-colors"
                aria-label="social"
              >
                {icon}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
