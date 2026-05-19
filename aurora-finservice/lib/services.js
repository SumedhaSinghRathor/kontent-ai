import { client } from "@/lib/kontent";
import { slugify } from "@/lib/slugify";

export async function getServices() {
  const response = await client.items().type("service").toPromise();
  return response.data.items;
}

export function getServiceSlug(service) {
  return slugify(service.elements.service_name.value);
}

export async function getServiceBySlug(slug) {
  const services = await getServices();
  return services.find((service) => getServiceSlug(service) === slug) ?? null;
}

export function getRelatedServices(services, currentId, limit = 3) {
  return services.filter((service) => service.system.id !== currentId).slice(0, limit);
}

export function getServiceSubheading(service) {
  const html = service.elements.description?.value ?? "";
  const firstParagraph = html.match(/<p[^>]*>([\s\S]*?)<\/p>/i)?.[1];
  if (!firstParagraph) return null;
  return firstParagraph.replace(/<[^>]+>/g, "").trim();
}
