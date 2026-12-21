import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { services } from '@/lib/site';

export const metadata = { title: 'Event planning services', description: 'Full-service planning for weddings, corporate events, cultural programs, concerts and youth workshops in Kathmandu and Nepal.' };

const steps = [
  { title: 'Brief', text: 'We meet, listen and write down your goals, guest count, date and budget.' },
  { title: 'Plan', text: 'You receive a venue shortlist, a timeline and a costed plan to approve.' },
  { title: 'Produce', text: 'We book vendors, manage setup and run the event on the day.' },
  { title: 'Review', text: 'We settle accounts, collect feedback and share what we would improve.' },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Services"
        intro="Choose full planning, or ask us to handle just the parts you need."
      />

      <section className="section">
        <div className="container">
          {services.map((s) => (
            <article className="service-detail" key={s.title}>
              <div>
                <h2 className="h3">{s.title}</h2>
                <p>{s.summary}</p>
              </div>
              <ul className="check-list">
                {s.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <h2>From first call to final report</h2>
          </div>
          <ol className="process">
            {steps.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="cta">
        <div className="container cta-inner">
          <h2>Not sure what you need?</h2>
          <p>Describe the occasion and we will recommend a scope and a rough budget.</p>
          <Link href="/contact" className="btn btn-dark">Ask for a recommendation</Link>
        </div>
      </section>
    </>
  );
}
