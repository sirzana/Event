import Link from 'next/link';
import EventCard from '@/components/EventCard';
import { getPastEvents, getUpcomingEvents } from '@/lib/events';
import { services, site } from '@/lib/site';

export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Event planning in Kathmandu',
  description: 'Plan memorable weddings, corporate events, concerts and youth programs in Nepal with VIP Group.',
};

export default async function HomePage() {
  const [events, pastEvents] = await Promise.all([
    getUpcomingEvents({ limit: 3 }),
    getPastEvents({ limit: 3 }),
  ]);

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="hero-eyebrow"><span /> Nepal's event management partner</p>
            <h1>Exceptional events, delivered with precision.</h1>
            <p className="hero-lead">
              From executive conferences and brand launches to weddings and festivals,
              VIP Group brings every detail together under one trusted team.
            </p>
            <div className="btn-row">
              <Link href="/contact" className="btn btn-primary">Plan your event <span aria-hidden="true">→</span></Link>
              <Link href="/services" className="btn btn-light">Explore services</Link>
            </div>
            <div className="hero-proof" aria-label="Service highlights">
              <div><strong>1</strong><span>Dedicated team</span></div>
              <div><strong>100%</strong><span>Detail managed</span></div>
              <div><strong>Nepal</strong><span>Nationwide reach</span></div>
            </div>
          </div>

          <div className="hero-showcase" aria-label="VIP Group event experience">
            <div className="hero-image" role="img" aria-label="Professional outdoor event with guests and stage lighting" />
            <div className="hero-showcase-card">
              <span className="chip">Now planning</span>
              <strong>Corporate &amp; private experiences</strong>
              <p>Strategy, production and guest management in one place.</p>
            </div>
            <div className="hero-showcase-badge" aria-hidden="true">
              <span>END TO END</span>
              <strong>VIP</strong>
            </div>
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

      {pastEvents.length > 0 && (
        <section className="section section-alt">
          <div className="container">
            <div className="section-head">
              <h2>Recent work</h2>
              <p>A few events we have delivered, from weddings to youth forums.</p>
            </div>
            <div className="event-grid">
              {pastEvents.map((e) => <EventCard key={e.id} event={e} past />)}
            </div>
            <p className="section-link"><Link href="/events">View all events</Link></p>
          </div>
        </section>
      )}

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
