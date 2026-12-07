'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { api, errorMessage } from '@/lib/api';
import type { Category, Provider } from '@/lib/types';

export default function ProvidersPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [providers, setProviders] = useState<Provider[] | null>(null);
  const [error, setError] = useState('');

  const [category, setCategory] = useState('');
  const [location, setLocation] = useState('');
  const [filters, setFilters] = useState({ category: '', location: '' });

  useEffect(() => {
    api<Category[]>('/categories/').then(setCategories).catch(() => {});
  }, []);

  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.category) params.set('category', filters.category);
    if (filters.location.trim()) params.set('location', filters.location.trim());
    const query = params.toString();

    api<Provider[]>(`/providers/${query ? `?${query}` : ''}`)
      .then((data) => {
        setProviders(data);
        setError('');
      })
      .catch((e) => setError(errorMessage(e)));
  }, [filters]);

  function onSearch(e: FormEvent) {
    e.preventDefault();
    setFilters({ category, location });
  }

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Find services</h1>

      <form onSubmit={onSearch} className="mb-8 flex flex-wrap gap-3">
        <select
          className="rounded border bg-white p-2"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        <input
          className="rounded border p-2"
          placeholder="Location (e.g. Kigali)"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        <button className="rounded bg-rose-600 px-4 py-2 text-white hover:bg-rose-700">
          Search
        </button>
      </form>

      {error && <p className="text-red-600">{error}</p>}
      {!error && providers === null && <p className="text-gray-500">Loading...</p>}
      {providers && providers.length === 0 && (
        <p className="text-gray-500">No providers found. Try different filters.</p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {providers?.map((p) => (
          <Link
            key={p.id}
            href={`/providers/${p.id}`}
            className="block rounded-lg border bg-white p-4 hover:shadow"
          >
            <span className="rounded bg-rose-100 px-2 py-0.5 text-xs text-rose-700">
              {p.category_name}
            </span>
            <h2 className="mt-2 text-lg font-semibold">{p.business_name}</h2>
            <p className="text-sm text-gray-500">{p.location}</p>
            <p className="mt-2 line-clamp-2 text-sm text-gray-700">{p.description}</p>
            {p.starting_price && (
              <p className="mt-3 text-sm font-medium">
                From {Number(p.starting_price).toLocaleString()} RWF
              </p>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
