import Link from 'next/link';

export default function Home() {
  return (
    <section className="py-16 text-center">
      <h1 className="text-4xl font-bold">Your wedding and events, perfectly synced</h1>
      <p className="mx-auto mt-4 max-w-xl text-gray-600">
        Find trusted catering, protocol teams, service staff and private agents for weddings,
        birthdays, bridal showers and more.
      </p>
      <Link
        href="/providers"
        className="mt-8 inline-block rounded bg-rose-600 px-6 py-3 text-white hover:bg-rose-700"
      >
        Find services
      </Link>
    </section>
  );
}
