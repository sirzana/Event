import Link from 'next/link';
import PageHero from '@/components/PageHero';
import EventCard from '@/components/EventCard';
import { getPastEvents, getUpcomingEvents } from '@/lib/events';
import { categories } from '@/lib/site';

export const metadata = {
  title: 'Upcoming and past events',
  description: 'Browse upcoming public events, conferences, festivals and showcases from VIP Group, plus a selection of past events.',
};
export const dynamic = 'force-dynamic';

export default async function EventsPage({ searchParams }) {
  const category = categories.includes(searchParams?.category) ? searchParams.category : undefined;

  const [upcoming, past] = await Promise.all([
    getUpcomingEvents({ category }),
    getPastEvents({ category, limit: 6 }),
  ]);

  return (
    <>
      <PageHero title="Events" intro="Public programs, showcases and festivals we are running." />

      <section className="section">
        <div className="container">
          <nav className="filters" aria-label="Filter events by category">
            <Link href="/events" className="filter" aria-current={!category ? 'true' : undefined}>All</Link>
            {categories.map((c) => (
              <Link
                key={c}
                href={`/events?category=${c}`}
                className="filter"
                aria-current={category === c ? 'true' : undefined}
              >
                {c}
              </Link>
            ))}
          </nav>

          <h2 className="h3 list-title">Upcoming</h2>
          {upcoming.length > 0 ? (
            <div className="event-grid">
              {upcoming.map((e) => <EventCard key={e.id} event={e} />)}
            </div>
          ) : (
            <p className="empty">
              No upcoming {category ? category.toLowerCase() : ''} events right now.{' '}
              <Link href="/contact">Tell us what you would like to see.</Link>
            </p>
          )}

          {past.length > 0 && (
            <>
              <h2 className="h3 list-title">Past events</h2>
              <div className="event-grid">
                {past.map((e) => <EventCard key={e.id} event={e} past />)}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
