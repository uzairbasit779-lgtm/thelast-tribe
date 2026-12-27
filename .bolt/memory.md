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
- Supabase credentials are provided via `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` env vars; values live in the project's `.env` and must never be hardcoded or committed.
- **Database security (verified via Supabase inspection)**: RLS is already enabled on `reservations`; existing INSERT policy ("Anyone can submit a reservation", scoped to `anon, authenticated`) includes field validation (name 2–100, phone 7–20, guests 1–40); anon role has SELECT/INSERT grants. User's proposed blanket `with check (true)` policy was **not** applied — it would strip the only input validation without fixing anything. Do not weaken this policy in the future.
- **Vercel deployment diagnosis (form works in Bolt preview, fails on Vercel with "Something went wrong saving your reservation")**: same Supabase DB serves both, so RLS is not the cause; most likely missing `VITE_*` env vars on Vercel (or set for only some environments). Fix path: add both vars in Vercel project settings for **Production, Preview, and Development**, then redeploy (env changes require new deploy). Generic error message masks the root cause — check browser console/network for real errors if env vars don't resolve it.
- **Deployment**: user wants Vercel (`thelast-tribe` project); Bolt only supports Bolt hosting and Netlify directly — Vercel requires manual export/Git repo setup. User has proceeded with manual Vercel deploy path.
- Multiple conversion paths: reserve CTA, tap-to-call, directions — each scroll depth ends at a booking action.
- Build and type-check pass; CSS font import ordered above Tailwind directives.

## Open questions & assumptions

- Whether adding the env vars to Vercel (all three environments) + redeploy resolves the deployed form failure; if not, debug via browser console network error.
- Sample testimonials used — should be replaced with real guest quotes.
- Suggested next step (not yet built): owner dashboard to view/confirm reservations.
- Menu prices/availability not verified against the live menu; happy-hour details unknown.
- Assumed reservation confirmations are handled by phone, not automated.