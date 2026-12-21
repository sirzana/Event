import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getEventBySlug } from '@/lib/events';
import { dateParts, formatTime } from '@/lib/format';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const event = await getEventBySlug(params.slug);
  if (!event) return { title: 'Event not found' };
  const base = process.env.SITE_URL || 'http://localhost:3000';
  const url = `${base}/events/${event.slug}`;
  const description = event.seo_description || event.description.slice(0, 160);
  return {
    title: event.seo_title || event.title,
    description,
    alternates: { canonical: url },
    openGraph: { title: event.seo_title || event.title, description, url, type: 'website', images: event.image_url ? [event.image_url] : [] },
    twitter: { card: 'summary_large_image', title: event.seo_title || event.title, description, images: event.image_url ? [event.image_url] : [] },
  };
}

export default async function EventDetailPage({ params }) {
  const event = await getEventBySlug(params.slug);
  if (!event) notFound();

  const d = dateParts(event.event_date);
  const time = formatTime(event.start_time);
  const base = process.env.SITE_URL || 'http://localhost:3000';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event.title,
    description: event.description,
    startDate: event.event_date,
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    eventStatus: 'https://schema.org/EventScheduled',
    location: { '@type': 'Place', name: event.venue, address: { '@type': 'PostalAddress', addressLocality: event.city, addressCountry: 'NP' } },
    image: event.image_url ? [event.image_url] : undefined,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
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
