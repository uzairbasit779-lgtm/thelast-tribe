# Project memory

## Product intent & audience

- Website for **TLT – The Last Tribe**, an Afghan/Pakistani restaurant in F-11 Markaz, Islamabad (Level 5, The Olympus).
- Primary goal: **increase sales by converting visitors into reservations**, not just a brochure site.
- Audience: locals searching Google Maps for dining (4.8★, 11,499 reviews is a key trust signal); tourists/visitors to F-11.
- Key business facts: reservations required, all-you-can-eat, happy-hour food, open till 11 pm, phone (051) 8775559.
- Signature dishes (popular): Kabuli Pulao with Lamb, Beef Seekh Kabab, Raan with Kabuli Pulao, Chicken Namkeen Tikka, Mutton Afghani Karhai, Ribs with Kabuli Pulao, Chicken Malai Boti, Plain Kabuli Pulao. Full menu ~14 items.

## Brand personality & voice

- Warm, hospitable, premium-casual — heritage Afghan cuisine presented with confidence.
- Trust-forward: lead with the 4.8★ / 11.5K review credibility everywhere relevant.

## Visual design & UX direction

- Full-screen photographic hero with sticky top bar containing an always-visible "Reserve Your Table" CTA.
- Single-page flow: Hero → info strip (reservations required / all-you-can-eat / happy hour) → menu highlights (photo cards with prices) → full menu → gallery → reviews → reservation form → visit/footer.
- Popular menu items distinguished on photo cards; review badge (stars + count) surfaced for social proof.
- Visit section: address, hours, tap-to-call phone, Google Maps directions link.
- Real food/interior photography; warm restaurant-interior imagery.

## Decisions, constraints & rationale

- Reservation form saves to a Supabase `reservations` table (name, phone, party size, date, time, occasion); on submit shows confirmation that the team will call to confirm — matches how the restaurant operates (reservations required).
- Supabase credentials are provided via `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` env vars; values live in the project's `.env` and must never be hardcoded or committed.
- **Deployment**: user wants Vercel (`thelast-tribe` project); Bolt only supports Bolt hosting and Netlify directly — Vercel requires manual export/Git repo setup, with env vars added in Vercel dashboard (all environments: Production, Preview, Development) before redeploy. Awaiting user's choice between Bolt hosting and manual Vercel deploy.
- Multiple conversion paths: reserve CTA, tap-to-call, directions — each scroll depth ends at a booking action.
- Build and type-check pass; CSS font import ordered above Tailwind directives.

## Open questions & assumptions

- Which deployment path the user will take: Bolt Publish or manual Vercel deploy with existing domain.
- Sample testimonials used — should be replaced with real guest quotes.
- Suggested next step (not yet built): owner dashboard to view/confirm reservations.
- Menu prices/availability not verified against the live menu; happy-hour details unknown.
- Assumed reservation confirmations are handled by phone, not automated.