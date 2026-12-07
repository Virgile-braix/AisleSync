'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

export default function Navbar() {
  const { user, loading, logout } = useAuth();

  return (
    <header className="border-b bg-white">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-xl font-bold text-rose-600">AisleSync</Link>
        <div className="flex items-center gap-4 text-sm">
          <Link href="/providers" className="hover:text-rose-600">Find services</Link>
          {loading ? null : user ? (
            <>
              <Link href="/dashboard" className="hover:text-rose-600">My bookings</Link>
              <span className="text-gray-500">{user.username}</span>
              <button onClick={logout} className="rounded border px-3 py-1 hover:bg-gray-100">
                Log out
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="hover:text-rose-600">Log in</Link>
              <Link href="/signup" className="rounded bg-rose-600 px-3 py-1 text-white hover:bg-rose-700">
                Sign up
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
