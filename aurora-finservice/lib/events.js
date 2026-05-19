import { client } from "@/lib/kontent";
import { slugify } from "@/lib/slugify";

export async function getEvents() {
  const response = await client.items().type("event").toPromise();
  return response.data.items;
}

export function getEventSlug(event) {
  return slugify(event.elements.event_name.value);
}

export async function getEventBySlug(slug) {
  const events = await getEvents();
  return events.find((event) => getEventSlug(event) === slug) ?? null;
}

export function getRelatedEvents(events, currentId, limit = 3) {
  return events.filter((event) => event.system.id !== currentId).slice(0, limit);
}

export function getEventSubheading(event) {
  const html = event.elements.description?.value ?? "";
  const firstParagraph = html.match(/<p[^>]*>([\s\S]*?)<\/p>/i)?.[1];
  if (!firstParagraph) return null;
  return firstParagraph.replace(/<[^>]+>/g, "").trim();
}

export function formatEventDate(event) {
  const dateEl = event.elements.event_date;
  if (!dateEl?.value) return null;

  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: dateEl.displayTimeZone ?? "UTC",
  }).format(new Date(dateEl.value));
}
