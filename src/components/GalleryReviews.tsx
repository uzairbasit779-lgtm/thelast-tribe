import { Quote, Star } from 'lucide-react';
import { GALLERY, REVIEWS, RESTAURANT } from '@/data/content';
import { Reveal } from '@/components/Reveal';

export function Gallery() {
  return (
    <section id="gallery" className="py-20 sm:py-28 bg-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto">
          <h2 className="font-serif text-4xl sm:text-5xl text-stone-50 tracking-tight">
            A table above the city
          </h2>
          <p className="mt-4 text-stone-400 leading-relaxed">
            Warm light, wood and the smell of charcoal — Level 5 of The Olympus is where F-11 comes
            to slow down.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
          {GALLERY.map((src, i) => (
            <Reveal key={src} delay={(i % 3) * 80}>
              <div
                className={`group relative overflow-hidden rounded-xl ${
                  i === 0 || i === 4 ? 'row-span-2 aspect-[1/2]' : 'aspect-square'
                }`}
              >
                <img
                  src={src}
                  alt="TLT food and interior"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-stone-950/0 group-hover:bg-stone-950/20 transition-colors" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Reviews() {
  return (
    <section id="reviews" className="py-20 sm:py-28 bg-stone-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto">
          <span className="text-amber-500 uppercase tracking-[0.2em] text-xs font-semibold">
            Google Reviews
          </span>
          <div className="mt-4 flex items-center justify-center gap-4">
            <span className="font-serif text-6xl text-stone-50">{RESTAURANT.rating}</span>
            <div className="text-left">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="mt-1 text-sm text-stone-400">
                {RESTAURANT.reviewCount.toLocaleString()} reviews
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {REVIEWS.map((review, i) => (
            <Reveal key={review.name} delay={i * 100}>
              <figure className="h-full rounded-2xl bg-stone-900 border border-stone-800 p-6 flex flex-col hover:border-amber-500/40 transition-colors">
                <Quote className="w-6 h-6 text-amber-500/60" />
                <blockquote className="mt-4 flex-1 text-sm text-stone-300 leading-relaxed">
                  {review.text}
                </blockquote>
                <figcaption className="mt-5 flex items-center justify-between">
                  <span className="text-sm font-medium text-stone-100">{review.name}</span>
                  <div className="flex gap-0.5">
                    {[...Array(review.rating)].map((_, j) => (
                      <Star key={j} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
