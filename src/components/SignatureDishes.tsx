import { Flame, UtensilsCrossed, Leaf } from 'lucide-react';
import { SIGNATURE_DISHES, FULL_MENU } from '@/data/content';
import { Reveal } from '@/components/Reveal';

export function SignatureDishes() {
  return (
    <section id="menu" className="py-20 sm:py-28 bg-stone-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 text-amber-500 uppercase tracking-[0.2em] text-xs font-semibold">
            <Flame className="w-4 h-4" /> Menu Highlights
          </span>
          <h2 className="mt-4 font-serif text-4xl sm:text-5xl text-stone-50 tracking-tight">
            The dishes our guests come back for
          </h2>
          <p className="mt-4 text-stone-400 leading-relaxed">
            Every plate leaves the kitchen the way it would in a Kabul family home — slow, honest
            and made to be shared.
          </p>
        </Reveal>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SIGNATURE_DISHES.map((dish, i) => (
            <Reveal key={dish.name} delay={(i % 3) * 100}>
              <article className="group h-full rounded-2xl overflow-hidden bg-stone-900 border border-stone-800 hover:border-amber-500/40 hover:-translate-y-1 transition-all duration-300">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {dish.tag && (
                    <span className="absolute top-3 left-3 rounded-full bg-amber-500 px-3 py-1 text-xs font-semibold text-stone-950">
                      {dish.tag}
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-serif text-xl text-stone-50 leading-snug">{dish.name}</h3>
                    <span className="shrink-0 font-semibold text-amber-400">
                      Rs {dish.price.toLocaleString()}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-stone-400 leading-relaxed">{dish.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16">
          <div className="rounded-2xl bg-stone-900 border border-stone-800 p-6 sm:p-10">
            <div className="flex items-center justify-center gap-3 text-center">
              <UtensilsCrossed className="w-5 h-5 text-amber-500" />
              <h3 className="font-serif text-2xl sm:text-3xl text-stone-50">Full Menu</h3>
            </div>
            <div className="mt-8 grid sm:grid-cols-2 gap-x-12 gap-y-1 max-w-4xl mx-auto">
              {FULL_MENU.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between gap-4 py-2.5 border-b border-stone-800/70 hover:border-amber-500/30 transition-colors"
                >
                  <span className="text-sm sm:text-base text-stone-200 flex items-center gap-2">
                    {item.name}
                    {item.popular && (
                      <span className="hidden sm:inline text-[10px] uppercase tracking-wider bg-amber-500/15 text-amber-400 rounded-full px-2 py-0.5">
                        Popular
                      </span>
                    )}
                  </span>
                  <span className="shrink-0 text-sm font-medium text-amber-400">
                    Rs {item.price.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-8 flex items-center justify-center gap-2 text-xs text-stone-500">
              <Leaf className="w-4 h-4" /> Halal · Vegetarian sides available · Prices in PKR
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
