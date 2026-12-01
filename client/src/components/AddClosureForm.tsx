import { useState, type FormEvent } from 'react';
import { addClosure } from '../api';
import type { RestaurantSummary } from '../types';

type Result = { kind: 'success' | 'error'; message: string } | null;

export function AddClosureForm({ restaurants }: { restaurants: RestaurantSummary[] }) {
  const [restaurantId, setRestaurantId] = useState(restaurants[0]?.id ?? '');
  const [date, setDate] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<Result>(null);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    setResult(null);
    try {
      await addClosure(restaurantId, date);
      const name = restaurants.find((r) => r.id === restaurantId)?.name ?? restaurantId;
      setResult({ kind: 'success', message: `${name} will be closed on ${date}.` });
      setDate('');
    } catch (error) {
      setResult({ kind: 'error', message: error instanceof Error ? error.message : 'Something went wrong.' });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="closure-form" onSubmit={handleSubmit}>
      <h2>Add a closure</h2>
      <label>
        Restaurant
        <select value={restaurantId} onChange={(e) => setRestaurantId(e.target.value)}>
          {restaurants.map((r) => (
            <option key={r.id} value={r.id}>
              {r.name} ({r.city})
            </option>
          ))}
        </select>
      </label>
      <label>
        Date
        <input type="date" required value={date} onChange={(e) => setDate(e.target.value)} />
      </label>
      <button type="submit" disabled={submitting || !date}>
        {submitting ? 'Saving…' : 'Add closure'}
      </button>
      {result && (
        <p role={result.kind === 'error' ? 'alert' : 'status'} className={result.kind === 'error' ? 'error' : 'success'}>
          {result.message}
        </p>
      )}
    </form>
  );
}
