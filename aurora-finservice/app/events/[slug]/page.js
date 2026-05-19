import { notFound } from "next/navigation";
import EventCard from "@/components/EventCard";
import {
  formatEventDate,
  getEventBySlug,
  getEventSlug,
  getEventSubheading,
  getEvents,
  getRelatedEvents,
} from "@/lib/events";

export async function generateStaticParams() {
  const events = await getEvents();
  return events.map((event) => ({
    slug: getEventSlug(event),
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);

  if (!event) {
    return { title: "Event Not Found" };
  }

  return {
    title: `${event.elements.event_name.value} | Aurora Finservice`,
  };
}

export default async function EventPage({ params }) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);

  if (!event) {
    notFound();
  }

  const allEvents = await getEvents();
  const relatedEvents = getRelatedEvents(allEvents, event.system.id, 3);
  const banner = event.elements.event_banner?.value?.[0];
  const category = event.elements.event_category?.value?.[0];
  const subheading = getEventSubheading(event);
  const formattedDate = formatEventDate(event);

  return (
    <>
      <section className="relative min-h-[28rem] flex items-end overflow-hidden">
        {banner ? (
          <>
            <img
              src={banner.url}
              alt={event.elements.event_name.value}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[var(--navy)] via-[var(--navy)]/70 to-[var(--navy)]/30"
              aria-hidden
            />
          </>
        ) : (
          <div className="absolute inset-0 section-hero" aria-hidden />
        )}

        <div className="relative z-10 w-full max-w-5xl mx-auto px-6 pb-16 pt-32">
          {category && (
            <span className="inline-flex w-fit items-center rounded-sm bg-[var(--gold)]/25 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--gold-light)] ring-1 ring-[var(--gold)]/40 mb-5">
              {category.name}
            </span>
          )}
          <p className="eyebrow mb-3">Upcoming Event</p>
          <h1 className="heading-display text-4xl md:text-5xl lg:text-6xl text-white mb-4 max-w-3xl">
            {event.elements.event_name.value}
          </h1>
          {formattedDate && (
            <p className="text-[var(--gold-light)] font-medium mb-4">{formattedDate}</p>
          )}
          {subheading && (
            <p className="text-lg text-white/85 leading-relaxed max-w-2xl">{subheading}</p>
          )}
        </div>
      </section>

      <section className="section-default py-24 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          <div className="lg:col-span-2">
            <p className="eyebrow text-[var(--gold-dark)]">About this event</p>
            <h2 className="heading-section text-3xl md:text-4xl mb-8">Event Details</h2>
            <div
              className="prose-banking text-lg leading-relaxed border-l-4 border-[var(--gold)] pl-8"
              dangerouslySetInnerHTML={{
                __html: event.elements.description.value,
              }}
            />
          </div>

          {formattedDate && (
            <aside className="lg:col-span-1">
              <div className="card-banking-dark p-8 sticky top-28">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-light)] mb-2">
                  When
                </p>
                <p className="font-display text-2xl text-white leading-snug">{formattedDate}</p>
                {category && (
                  <>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-light)] mt-8 mb-2">
                      Category
                    </p>
                    <p className="text-white/90">{category.name}</p>
                  </>
                )}
              </div>
            </aside>
          )}
        </div>
      </section>

      {relatedEvents.length > 0 && (
        <section className="py-24 px-6 bg-[var(--navy)]">
          <div className="max-w-7xl mx-auto">
            <p className="eyebrow text-[var(--gold-light)]">Don&apos;t miss out</p>
            <h2 className="heading-section text-4xl md:text-5xl text-white mb-14">
              More Events
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedEvents.map((related) => (
                <EventCard key={related.system.id} event={related} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
