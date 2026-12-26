import { useState, type FormEvent } from 'react';
import { CalendarCheck, CheckCircle2, Loader2, Phone } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { RESTAURANT } from '@/data/content';
import { Reveal } from '@/components/Reveal';

const OCCASIONS = [
  'Family Dinner',
  'Birthday',
  'Anniversary',
  'Business Dinner',
  'Friends Gathering',
  'Other',
];

const TIME_SLOTS = [
  '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM',
  '6:00 PM', '7:00 PM', '8:00 PM', '9:00 PM', '10:00 PM',
];

interface FormState {
  name: string;
  phone: string;
  guests: number;
  date: string;
  time: string;
  occasion: string;
  notes: string;
}

const initialForm: FormState = {
  name: '',
  phone: '',
  guests: 2,
  date: '',
  time: '8:00 PM',
  occasion: 'Family Dinner',
  notes: '',
};

type Status = 'idle' | 'submitting' | 'success' | 'error';

export function Reservation() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const today = new Date().toISOString().split('T')[0];

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg('');

    if (form.name.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (form.phone.trim().length < 7) {
      setErrorMsg('Please enter a valid phone number.');
      return;
    }
    if (!form.date) {
      setErrorMsg('Please choose a date for your visit.');
      return;
    }

    setStatus('submitting');
    const { error } = await supabase.from('reservations').insert({
      name: form.name.trim(),
      phone: form.phone.trim(),
      guests: form.guests,
      date: form.date,
      time: form.time,
      occasion: form.occasion,
      notes: form.notes.trim() || null,
    });

    if (error) {
      setStatus('error');
      setErrorMsg('Something went wrong saving your reservation. Please call us instead.');
      return;
    }

    setStatus('success');
  }

  const inputClass =
    'w-full rounded-lg bg-stone-900 border border-stone-700 px-4 py-3 text-stone-100 placeholder:text-stone-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors';

  return (
    <section id="reserve" className="relative py-20 sm:py-28 overflow-hidden bg-stone-900">
      <img
        src="https://images.pexels.com/photos/36984983/pexels-photo-36984983.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
        alt=""
        aria-hidden
        className="absolute inset-0 w-full h-full object-cover opacity-15"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-stone-900 via-stone-900/95 to-stone-900" />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-3xl bg-stone-950/90 backdrop-blur border border-stone-800 shadow-2xl shadow-black/50 overflow-hidden">
            <div className="bg-amber-500 px-6 sm:px-10 py-6 text-center">
              <h2 className="font-serif text-3xl sm:text-4xl text-stone-950 tracking-tight">
                Reserve Your Table
              </h2>
              <p className="mt-1 text-sm text-stone-800">
                Reservations required · We confirm every booking by phone
              </p>
            </div>

            <div className="p-6 sm:p-10">
              {status === 'success' ? (
                <div className="text-center py-8">
                  <CheckCircle2 className="w-16 h-16 text-amber-500 mx-auto" />
                  <h3 className="mt-5 font-serif text-2xl text-stone-50">
                    Shukriya, {form.name.split(' ')[0]}!
                  </h3>
                  <p className="mt-3 text-stone-300 leading-relaxed max-w-md mx-auto">
                    Your table for {form.guests} on {form.date} at {form.time} is requested. Our
                    team will call you shortly at {form.phone} to confirm.
                  </p>
                  <button
                    onClick={() => {
                      setForm(initialForm);
                      setStatus('idle');
                    }}
                    className="mt-8 rounded-full border border-stone-600 px-6 py-3 text-sm text-stone-200 hover:border-amber-500 hover:text-amber-400 transition-colors"
                  >
                    Make another reservation
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="res-name" className="block text-sm font-medium text-stone-300 mb-1.5">
                        Full Name
                      </label>
                      <input
                        id="res-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => set('name', e.target.value)}
                        placeholder="Your name"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="res-phone" className="block text-sm font-medium text-stone-300 mb-1.5">
                        Phone Number
                      </label>
                      <input
                        id="res-phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => set('phone', e.target.value)}
                        placeholder="03xx-xxxxxxx"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-5">
                    <div>
                      <label htmlFor="res-guests" className="block text-sm font-medium text-stone-300 mb-1.5">
                        Guests
                      </label>
                      <select
                        id="res-guests"
                        value={form.guests}
                        onChange={(e) => set('guests', Number(e.target.value))}
                        className={inputClass}
                      >
                        {[1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20].map((n) => (
                          <option key={n} value={n}>
                            {n} {n === 1 ? 'guest' : 'guests'}
                          </option>
                        ))}
                        <option value={25}>20+ (event)</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="res-date" className="block text-sm font-medium text-stone-300 mb-1.5">
                        Date
                      </label>
                      <input
                        id="res-date"
                        type="date"
                        required
                        min={today}
                        value={form.date}
                        onChange={(e) => set('date', e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="res-time" className="block text-sm font-medium text-stone-300 mb-1.5">
                        Time
                      </label>
                      <select
                        id="res-time"
                        value={form.time}
                        onChange={(e) => set('time', e.target.value)}
                        className={inputClass}
                      >
                        {TIME_SLOTS.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <span className="block text-sm font-medium text-stone-300 mb-2">Occasion</span>
                    <div className="flex flex-wrap gap-2">
                      {OCCASIONS.map((occ) => (
                        <button
                          key={occ}
                          type="button"
                          onClick={() => set('occasion', occ)}
                          className={`rounded-full px-4 py-2 text-sm transition-all ${
                            form.occasion === occ
                              ? 'bg-amber-500 text-stone-950 font-semibold'
                              : 'bg-stone-900 text-stone-300 border border-stone-700 hover:border-amber-500/50'
                          }`}
                        >
                          {occ}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="res-notes" className="block text-sm font-medium text-stone-300 mb-1.5">
                      Special Requests <span className="text-stone-500 font-normal">(optional)</span>
                    </label>
                    <textarea
                      id="res-notes"
                      rows={3}
                      value={form.notes}
                      onChange={(e) => set('notes', e.target.value)}
                      placeholder="Window table, birthday cake, high chair..."
                      className={inputClass}
                    />
                  </div>

                  {status === 'error' && (
                    <p className="rounded-lg bg-red-950/60 border border-red-800/60 px-4 py-3 text-sm text-red-300">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full flex items-center justify-center gap-2 rounded-full bg-amber-500 px-8 py-4 text-base font-semibold text-stone-950 hover:bg-amber-400 disabled:opacity-60 disabled:cursor-not-allowed transition-all shadow-lg shadow-amber-500/20"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" /> Saving your table...
                      </>
                    ) : (
                      <>
                        <CalendarCheck className="w-5 h-5" /> Confirm Reservation
                      </>
                    )}
                  </button>

                  <p className="text-center text-sm text-stone-400">
                    Prefer to call?{' '}
                    <a href={RESTAURANT.phoneHref} className="inline-flex items-center gap-1 text-amber-400 hover:text-amber-300">
                      <Phone className="w-3.5 h-3.5" /> {RESTAURANT.phone}
                    </a>
                  </p>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
