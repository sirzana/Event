import PageHero from '@/components/PageHero';

export const metadata = {
  title: 'Terms',
  description: 'Terms for using the VIP Group website and making event inquiries.',
};

export default function TermsPage() {
  return (
    <>
      <PageHero title="Terms" intro="Website and inquiry terms for VIP Group." />
      <section className="section"><div className="container prose narrow">
        <p>By using this website and submitting an inquiry, you agree to provide accurate information and use the site only for lawful purposes.</p>
        <h2>Event enquiries</h2>
        <p>An inquiry or quotation does not reserve a date or confirm a booking. Availability, scope, pricing and cancellation terms must be agreed separately in writing.</p>
        <h2>Website content</h2>
        <p>Event details and published information may change. We make reasonable efforts to keep content accurate but do not guarantee that every detail is current at all times.</p>
        <h2>Liability</h2>
        <p>Nothing in these terms limits rights that cannot legally be excluded. We are not responsible for losses arising from unlawful use of the website or independent third-party services.</p>
      </div></section>
    </>
  );
}
