import PageHero from '@/components/PageHero';
import ContactForm from '@/components/ContactForm';
import { site } from '@/lib/site';

export const metadata = { title: 'Contact', description: 'Tell VIP Group about your wedding, conference, festival or youth program and receive a response within one working day.' };

export default function ContactPage({ searchParams }) {
  const subject = typeof searchParams?.subject === 'string' ? searchParams.subject.slice(0, 150) : '';

  return (
    <>
      <PageHero title="Contact us" intro="Tell us about your event. We reply within one working day." />

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-info">
            <h2 className="h3">Get in touch</h2>
            <dl>
              <div><dt>Address</dt><dd>{site.address}</dd></div>
              <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
              <div><dt>Phone</dt><dd><a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a></dd></div>
              <div><dt>Office hours</dt><dd>{site.hours}</dd></div>
            </dl>
          </div>
          <div className="contact-form-wrap">
            <ContactForm defaultSubject={subject} />
          </div>
        </div>
      </section>
    </>
  );
}
