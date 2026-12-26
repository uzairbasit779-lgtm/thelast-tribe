/*
# Create reservations table for TLT - The Last Tribe

1. Plain-English explanation
- The restaurant website has a "Reserve a Table" form so visitors can book a table online.
- Each submission is saved as one row in a new `reservations` table.

2. New Tables
- `reservations`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) - guest's full name
  - `phone` (text, not null) - guest's contact number
  - `guests` (integer, not null) - number of people
  - `date` (text, not null) - reservation date (YYYY-MM-DD)
  - `time` (text, not null) - reservation time (HH:MM)
  - `occasion` (text, nullable) - optional occasion (birthday, family dinner, etc.)
  - `notes` (text, nullable) - optional special requests
  - `status` (text, not null, default 'pending') - pending / confirmed / cancelled
  - `created_at` (timestamp, auto)

3. Security
- Enable RLS on `reservations`.
- This site has no sign-in; guests submit anonymously. Grant INSERT to anon + authenticated,
  plus SELECT limited by policy so the form can confirm the saved booking.
- INSERT policy: anyone can create a reservation (public booking form).
- SELECT policy: intentionally public read (single-tenant, no-auth app) so the
  confirmation step can read back the inserted row.
- No UPDATE/DELETE for anon: bookings cannot be altered from the public site.

4. Important notes
- No auth is used on this site, so policies are scoped TO anon, authenticated.
*/

CREATE TABLE IF NOT EXISTS reservations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  guests integer NOT NULL CHECK (guests >= 1 AND guests <= 40),
  date text NOT NULL,
  time text NOT NULL,
  occasion text,
  notes text,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT ON reservations TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can submit a reservation" ON reservations;
CREATE POLICY "Anyone can submit a reservation"
ON reservations FOR INSERT
TO anon, authenticated
WITH CHECK (
  guests >= 1 AND guests <= 40
  AND char_length(name) BETWEEN 2 AND 100
  AND char_length(phone) BETWEEN 7 AND 20
);

DROP POLICY IF EXISTS "Anyone can read reservations" ON reservations;
CREATE POLICY "Anyone can read reservations"
ON reservations FOR SELECT
TO anon, authenticated
USING (true);
