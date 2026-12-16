export default function PageHero({ title, intro }) {
  return (
    <section className="page-hero">
      <div className="container">
        <h1>{title}</h1>
        {intro ? <p className="page-hero-intro">{intro}</p> : null}
      </div>
    </section>
  );
}
