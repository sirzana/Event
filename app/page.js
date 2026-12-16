import Link from 'next/link';
import EventCard from '@/components/EventCard';
import { getUpcomingEvents } from '@/lib/events';
import { services, site } from '@/lib/site';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const events = await getUpcomingEvents({ limit: 3 });

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <h1>Events that bring people together, planned down to the last detail.</h1>
            <p className="hero-lead">
              From weddings and corporate programs to youth empowerment forums, we handle the
              planning, the people and the production, so you can enjoy the day.
            </p>
            <div className="btn-row">
              <Link href="/contact" className="btn btn-primary">Plan your event</Link>
              <Link href="/events" className="btn btn-light">See upcoming events</Link>
            </div>
          </div>

          <div className="hero-tickets" aria-label="Next events">
            {events.length > 0 ? (
              events.map((e) => <EventCard key={e.id} event={e} />)
            ) : (
              <div className="hero-empty">
                <p>Upcoming events will appear here.</p>
                <Link href="/events">View all events</Link>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>What we plan</h2>
            <p>Four kinds of events, each with a team that has run them before.</p>
          </div>
          <div className="service-list">
            {services.map((s) => (
              <div className="service-item" key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.summary}</p>
              </div>
            ))}
          </div>
          <p className="section-link"><Link href="/services">See everything we offer</Link></p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <h2>Coming up</h2>
            <p>Public events and showcases you can attend. Select one for details.</p>
          </div>
          {events.length > 0 ? (
            <div className="event-grid">
              {events.map((e) => <EventCard key={e.id} event={e} />)}
            </div>
          ) : (
            <p className="empty">No upcoming events are listed right now. Check back soon.</p>
          )}
          <p className="section-link"><Link href="/events">Browse all events</Link></p>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <h2 className="h2">Planning with a purpose beyond the party</h2>
          </div>
          <div className="prose">
            <p>
              {site.name} started with a simple idea: a well-run event can change how a community
              feels about itself. We plan celebrations, and we also build programs that give young
              people in Nepal a stage, a network and a reason to lead.
            </p>
            <p><Link href="/about">More about us</Link></p>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container cta-inner">
          <h2>Have a date in mind?</h2>
          <p>Tell us what you are planning and we will reply within one working day.</p>
          <Link href="/contact" className="btn btn-dark">Start the conversation</Link>
        </div>
      </section>
    </>
  );
}
