"use client";

import { useRouter } from "next/navigation";
import { slugify } from "@/lib/slugify";

export default function EventCard({ event }) {
  const category = event.elements.event_category?.value?.[0];
  const router = useRouter();

  const handleClick = () => {
    const slug = slugify(event.elements.event_name.value);
    router.push(`/events/${slug}`);
  };

  return (
    <article
      onClick={handleClick}
      className="card-banking-dark p-8 flex flex-col h-full hover:-translate-y-1 transition-transform duration-200 cursor-pointer"
    >
      {category && (
        <span className="inline-flex w-fit items-center rounded-sm bg-[var(--gold)]/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--gold-light)] ring-1 ring-[var(--gold)]/30 mb-5">
          {category.name}
        </span>
      )}

      <h3 className="font-display text-2xl font-semibold text-white mb-4">
        {event.elements.event_name.value}
      </h3>

      <div
        className="prose-banking prose-banking-light text-sm flex-1"
        dangerouslySetInnerHTML={{
          __html: event.elements.description.value,
        }}
      />
    </article>
  );
}
