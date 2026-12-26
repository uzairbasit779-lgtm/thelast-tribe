import { MapPin, Phone, Clock, Navigation, Star } from 'lucide-react';
import { RESTAURANT } from '@/data/content';
import { Reveal } from '@/components/Reveal';

export function Visit() {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    'The Last Tribe, The Olympus, F-11 Markaz, Islamabad'
  )}`;

  return (
    <section id="visit" className="py-20 sm:py-28 bg-stone-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto">
          <h2 className="font-serif text-4xl sm:text-5xl text-stone-50 tracking-tight">
            Find your way to the tribe
          </h2>
          <p className="mt-4 text-stone-400 leading-relaxed">
            Level 5, The Olympus — right in the heart of F-11 Markaz, with parking in the building.
          </p>
        </Reveal>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <Reveal>
            <div className="h-full rounded-2xl bg-stone-900 border border-stone-800 p-7 text-center hover:border-amber-500/40 transition-colors">
              <MapPin className="w-8 h-8 text-amber-500 mx-auto" />
              <h3 className="mt-4 font-serif text-xl text-stone-50">Address</h3>
              <p className="mt-2 text-sm text-stone-400 leading-relaxed">{RESTAURANT.address}</p>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm text-amber-400 hover:text-amber-300"
              >
                <Navigation className="w-4 h-4" /> Get Directions
              </a>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="h-full rounded-2xl bg-stone-900 border border-stone-800 p-7 text-center hover:border-amber-500/40 transition-colors">
              <Clock className="w-8 h-8 text-amber-500 mx-auto" />
              <h3 className="mt-4 font-serif text-xl text-stone-50">Hours</h3>
              <p className="mt-2 text-sm text-stone-400 leading-relaxed">
                Open daily
                <br />
                Until 11:00 pm
                <br />
                <span className="text-amber-400/80">Reservations required</span>
              </p>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="h-full rounded-2xl bg-stone-900 border border-stone-800 p-7 text-center hover:border-amber-500/40 transition-colors">
              <Phone className="w-8 h-8 text-amber-500 mx-auto" />
              <h3 className="mt-4 font-serif text-xl text-stone-50">Call Us</h3>
              <p className="mt-2 text-sm text-stone-400 leading-relaxed">
                Questions about the menu or large groups? We answer.
              </p>
              <a
                href={RESTAURANT.phoneHref}
                className="mt-4 inline-flex items-center gap-2 text-sm text-amber-400 hover:text-amber-300"
              >
                <Phone className="w-4 h-4" /> {RESTAURANT.phone}
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-16">
          <div className="rounded-3xl bg-gradient-to-r from-amber-500 to-amber-400 px-6 py-12 sm:px-12 text-center">
            <div className="flex items-center justify-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-stone-950 text-stone-950" />
              ))}
            </div>
            <h3 className="mt-4 font-serif text-3xl sm:text-4xl text-stone-950 tracking-tight">
              Join 11,499 guests who rate us 4.8
            </h3>
            <p className="mt-2 text-stone-800">
              Weekend tables go first. Lock yours in now.
            </p>
            <a
              href="#reserve"
              className="mt-6 inline-block rounded-full bg-stone-950 px-8 py-4 text-base font-semibold text-amber-400 hover:bg-stone-900 hover:scale-[1.02] transition-all"
            >
              Reserve a Table
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-black border-t border-stone-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-amber-500 flex items-center justify-center text-stone-950 font-serif font-bold">
            T
          </div>
          <div className="leading-tight">
            <span className="block font-serif text-stone-100">TLT — The Last Tribe</span>
            <span className="block text-xs text-stone-500">{RESTAURANT.address}</span>
          </div>
        </div>
        <div className="flex items-center gap-6 text-sm text-stone-400">
          <a href={RESTAURANT.phoneHref} className="hover:text-amber-400 transition-colors">
            {RESTAURANT.phone}
          </a>
          <a href="#reserve" className="hover:text-amber-400 transition-colors">
            Reservations
          </a>
          <a href="#menu" className="hover:text-amber-400 transition-colors">
            Menu
          </a>
        </div>
        <p className="text-xs text-stone-600">
          © {new Date().getFullYear()} TLT — The Last Tribe. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
