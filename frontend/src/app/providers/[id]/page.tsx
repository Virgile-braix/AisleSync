'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { api, errorMessage } from '@/lib/api';
import type { Provider } from '@/lib/types';

const EVENT_TYPES = ['Wedding', 'Bridal shower', 'Birthday', 'Home gathering', 'Other'];

export default function ProviderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { user, loading: authLoading } = useAuth();

  const [provider, setProvider] = useState<Provider | null>(null);
  const [loadError, setLoadError] = useState('');

  const [eventType, setEventType] = useState(EVENT_TYPES[0]);
  const [eventDate, setEventDate] = useState('');
  const [location, setLocation] = useState('');
  const [guests, setGuests] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api<Provider>(`/providers/${id}/`)
      .then(setProvider)
      .catch(() => setLoadError('This provider was not found or is not available.'));
  }, [id]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setSuccess(false);
    setBusy(true);
    try {
      await api('/bookings/', {
        method: 'POST',
        body: JSON.stringify({
          provider: Number(id),
          event_type: eventType,
          event_date: eventDate,
          location,
          guests: Number(guests),
          notes,
        }),
      });
      setSuccess(true);
      setEventDate('');
      setLocation('');
      setGuests('');
      setNotes('');
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  if (loadError) return <p className="text-red-600">{loadError}</p>;
  if (!provider) return <p className="text-gray-500">Loading...</p>;

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <section>
        <Link href="/providers" className="text-sm text-rose-600">&larr; Back to services</Link>
        <span className="mt-4 block w-fit rounded bg-rose-100 px-2 py-0.5 text-xs text-rose-700">
          {provider.category_name}
        </span>
        <h1 className="mt-2 text-3xl font-bold">{provider.business_name}</h1>
        <p className="mt-1 text-gray-500">{provider.location}</p>
        {provider.starting_price && (
          <p className="mt-3 font-medium">
            From {Number(provider.starting_price).toLocaleString()} RWF
          </p>
        )}
        <p className="mt-4 whitespace-pre-line text-gray-700">{provider.description}</p>
      </section>

      <section className="rounded-lg border bg-white p-5">
        <h2 className="mb-4 text-xl font-semibold">Request a booking</h2>

        {authLoading ? null : !user ? (
          <p className="text-gray-600">
            Please <Link href="/login" className="text-rose-600">log in</Link> or{' '}
            <Link href="/signup" className="text-rose-600">sign up</Link> to send a request.
          </p>
        ) : (
          <form onSubmit={onSubmit} className="space-y-3">
            <select
              className="w-full rounded border bg-white p-2"
              value={eventType}
              onChange={(e) => setEventType(e.target.value)}
            >
              {EVENT_TYPES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
            <input
              className="w-full rounded border p-2"
              type="date"
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              required
            />
            <input
              className="w-full rounded border p-2"
              placeholder="Event location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
            />
            <input
              className="w-full rounded border p-2"
              type="number"
              min={1}
              placeholder="Number of guests"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              required
            />
            <textarea
              className="w-full rounded border p-2"
              rows={3}
              placeholder="Notes for the provider (optional)"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
            {error && <p className="text-sm text-red-600">{error}</p>}
            {success && (
              <p className="text-sm text-green-700">
                Request sent! The provider will accept or decline it. Track it in{' '}
                <Link href="/dashboard" className="underline">My bookings</Link>.
              </p>
            )}
            <button
              disabled={busy}
              className="w-full rounded bg-rose-600 p-2 text-white hover:bg-rose-700 disabled:opacity-50"
            >
              {busy ? 'Sending...' : 'Send request'}
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
