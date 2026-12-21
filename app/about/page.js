import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { site } from '@/lib/site';

export const metadata = { title: 'About VIP Group', description: 'Meet the Kathmandu event management team behind weddings, corporate events, cultural celebrations and youth programs across Nepal.' };

const values = [
  {
    title: 'Listen first',
    text: 'Every plan starts with a conversation about what the day should feel like, not a package list.',
  },
  {
    title: 'Plan for the unexpected',
    text: 'Backup venues, spare equipment and a clear chain of decisions, so a problem stays small.',
  },
  {
    title: 'Keep the promises in the brief',
    text: 'Budgets, timelines and responsibilities are written down and shared with everyone involved.',
  },
  {
    title: 'Make room for young people',
    text: 'We run youth programs and bring young volunteers and speakers into the events we plan.',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="We plan events, and we build platforms for young people."
        intro={`${site.name} is an event planning company based in Kathmandu, working with families, businesses and community groups across Nepal.`}
      />

      <section className="section">
        <div className="container split">
          <h2 className="h2">Our story</h2>
          <div className="prose">
            <p>
              We began by organising small gatherings for friends and neighbours, and learned that
              the difference between a good event and a forgettable one is almost always in the
              preparation. Since then we have grown into a team that handles weddings, conferences,
              cultural programs and youth forums.
            </p>
            <p>
              Alongside client events, we run programs that help young people build leadership and
              professional skills. Many of our volunteers and speakers come from these programs, and
              they bring a freshness to the events we deliver.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <h2>How we work</h2>
          </div>
          <div className="value-grid">
            {values.map((v) => (
              <div key={v.title} className="value">
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container cta-inner">
          <h2>Let us plan your next event</h2>
          <p>Share a few details and we will suggest a way forward.</p>
          <Link href="/contact" className="btn btn-dark">Contact us</Link>
        </div>
      </section>
    </>
  );
}
