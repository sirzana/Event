import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getEventBySlug } from '@/lib/events';
import { dateParts, formatTime } from '@/lib/format';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const event = await getEventBySlug(params.slug);
  return { title: event ? event.title : 'Event not found' };
}

export default async function EventDetailPage({ params }) {
  const event = await getEventBySlug(params.slug);
  if (!event) notFound();

  const d = dateParts(event.event_date);
  const time = formatTime(event.start_time);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="back"><Link href="/events">Back to events</Link></p>
          <h1>{event.title}</h1>
          <p className="page-hero-intro">{d.full}{time ? ` at ${time}` : ''}</p>
        </div>
      </section>

      <section className="section">
        <div className="container detail-grid">
          <div className="prose">
            <h2 className="h3">About this event</h2>
            <p>{event.description}</p>
          </div>

          <aside className="detail-card" aria-label="Event details">
            <dl>
              <div><dt>Date</dt><dd>{d.full}</dd></div>
              {time && <div><dt>Time</dt><dd>{time}</dd></div>}
              <div><dt>Venue</dt><dd>{event.venue}, {event.city}</dd></div>
              <div><dt>Category</dt><dd>{event.category}</dd></div>
              {event.capacity && <div><dt>Capacity</dt><dd>{event.capacity} guests</dd></div>}
            </dl>
            <Link
              className="btn btn-dark"
              href={`/contact?subject=${encodeURIComponent(`Enquiry: ${event.title}`)}`}
            >
              Ask about this event
            </Link>
          </aside>
        </div>
      </section>
    </>
  );
}
