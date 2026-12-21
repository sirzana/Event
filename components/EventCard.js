import Link from 'next/link';
import { dateParts, formatTime } from '@/lib/format';

export default function EventCard({ event, past = false }) {
  const d = dateParts(event.event_date);
  const time = formatTime(event.start_time);

  return (
    <Link
      href={`/events/${event.slug}`}
      className={`ticket cat-${event.category.toLowerCase()}${past ? ' is-past' : ''}`}
    >
      {event.image_url && (
        <div className="ticket-image">
          <img src={event.image_url} alt="" loading="lazy" />
        </div>
      )}
      <div className="ticket-stub">
        <span className="ticket-month">{d.month}</span>
        <span className="ticket-day">{d.day}</span>
        <span className="ticket-year">{d.year}</span>
      </div>
      <div className="ticket-body">
        <span className="chip">{event.category}</span>
        <h3>{event.title}</h3>
        <p className="ticket-meta">
          {event.venue}, {event.city}
          {time ? ` · ${time}` : ''}
        </p>
      </div>
    </Link>
  );
}
