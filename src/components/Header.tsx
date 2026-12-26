import { useEffect, useState } from 'react';
import { Phone, MapPin, Clock, Star } from 'lucide-react';
import { RESTAURANT, NAV_LINKS } from '@/data/content';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-stone-950/95 backdrop-blur-md shadow-lg shadow-black/30'
          : 'bg-gradient-to-b from-black/70 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <a href="#top" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center text-stone-950 font-serif font-bold text-lg group-hover:scale-105 transition-transform">
              T
            </div>
            <div className="leading-tight">
              <span className="block font-serif text-xl text-stone-50 tracking-wide">TLT</span>
              <span className="block text-[10px] uppercase tracking-[0.25em] text-amber-500">
                The Last Tribe
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-stone-200 hover:text-amber-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={RESTAURANT.phoneHref}
              className="hidden sm:flex items-center gap-2 text-sm text-stone-200 hover:text-amber-400 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="hidden lg:inline">{RESTAURANT.phone}</span>
            </a>
            <a
              href="#reserve"
              className="rounded-full bg-amber-500 px-5 py-2.5 text-sm font-semibold text-stone-950 hover:bg-amber-400 transition-colors"
            >
              Reserve a Table
            </a>
            <button
              className="md:hidden text-stone-200 p-2"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-stone-950/98 border-t border-stone-800/50">
          <nav className="px-4 py-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="px-3 py-3 rounded-lg text-stone-200 hover:bg-stone-900 hover:text-amber-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#reserve"
              onClick={() => setMenuOpen(false)}
              className="mt-2 text-center rounded-full bg-amber-500 px-5 py-3 text-sm font-semibold text-stone-950"
            >
              Reserve a Table
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
      <img
        src="https://images.pexels.com/photos/40757501/pexels-photo-40757501.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
        alt="TLT restaurant interior"
        className="absolute inset-0 w-full h-full object-cover scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-stone-950/80 via-stone-950/60 to-stone-950" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center pt-24 pb-16">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-stone-900/60 backdrop-blur px-4 py-1.5 mb-6">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <span className="text-xs text-stone-200">
            {RESTAURANT.rating} · {RESTAURANT.reviewCount.toLocaleString()} reviews
          </span>
        </div>

        <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl text-stone-50 leading-[1.1] tracking-tight">
          The Last Tribe
        </h1>
        <p className="mt-4 text-lg sm:text-xl text-amber-400 font-medium tracking-wide">
          {RESTAURANT.tagline}
        </p>
        <p className="mt-5 max-w-2xl mx-auto text-stone-300 leading-relaxed">
          Kabuli pulao layered with sweet raisins. Seekh kababs kissed by charcoal. Recipes carried
          down generations, served high above F-11 Markaz.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#reserve"
            className="w-full sm:w-auto rounded-full bg-amber-500 px-8 py-4 text-base font-semibold text-stone-950 hover:bg-amber-400 hover:scale-[1.02] transition-all shadow-lg shadow-amber-500/25"
          >
            Reserve Your Table
          </a>
          <a
            href="#menu"
            className="w-full sm:w-auto rounded-full border border-stone-400/50 px-8 py-4 text-base font-medium text-stone-100 hover:bg-stone-100/10 hover:border-amber-400/60 transition-all"
          >
            Explore the Menu
          </a>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-stone-300">
          <span className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-amber-500" /> {RESTAURANT.hours}
          </span>
          <span className="hidden sm:flex items-center gap-2">
            <MapPin className="w-4 h-4 text-amber-500" /> F-11 Markaz, Islamabad
          </span>
          <span className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-amber-500" /> {RESTAURANT.phone}
          </span>
        </div>
      </div>
    </section>
  );
}

export function InfoBar() {
  const items = [
    {
      title: 'Reservations Required',
      body: 'Tables fill fast — especially weekends. Book in under a minute below.',
    },
    {
      title: 'All You Can Eat',
      body: 'Gather the tribe. Our feasts are built for sharing, second helpings included.',
    },
    {
      title: 'Happy Hour Food',
      body: 'Evening specials on small plates and grills. Ask your server what\u2019s on today.',
    },
  ];

  return (
    <section className="relative z-10 bg-stone-900 border-y border-stone-800">
      <div className="max-w-7xl mx-auto grid sm:grid-cols-3 gap-px">
        {items.map((item) => (
          <div key={item.title} className="px-6 py-8 text-center sm:text-left">
            <h3 className="font-serif text-lg text-amber-400">{item.title}</h3>
            <p className="mt-2 text-sm text-stone-300 leading-relaxed">{item.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
