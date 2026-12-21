import PageHero from '@/components/PageHero';

export const metadata = {
  title: 'Privacy Policy',
  description: 'How VIP Group collects, uses and protects personal information submitted through this website.',
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy Policy" intro="How we collect, use and protect your information." />
      <section className="section"><div className="container prose narrow">
        <p><strong>Last updated:</strong> 21 December 2026</p>
        <h2>Information we collect</h2>
        <p>When you use our inquiry form, we collect the name, email address, phone number, subject and message you choose to provide.</p>
        <h2>How we use information</h2>
        <p>We use submitted details to respond to event inquiries, prepare estimates, coordinate services and maintain our business records. We do not sell personal information.</p>
        <h2>Retention and security</h2>
        <p>Inquiry records are kept only for as long as reasonably needed for communication, administration and legal or accounting requirements. We use reasonable technical and organisational safeguards, but no internet transmission is completely secure.</p>
        <h2>Your choices</h2>
        <p>You may ask to access, correct or delete personal information you have submitted by contacting us using the details on the Contact page. We may retain limited information where required by law or for a legitimate business record.</p>
        <h2>Contact</h2>
        <p>For privacy questions, use the contact form or email us through the address shown on this website.</p>
      </div></section>
    </>
  );
}
