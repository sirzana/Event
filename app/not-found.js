import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="section">
      <div className="container narrow">
        <h1 className="h2">We could not find that page</h1>
        <p className="lead">The link may be old, or the event may have been removed.</p>
        <p><Link className="btn btn-dark" href="/events">Browse events</Link></p>
      </div>
    </section>
  );
}
