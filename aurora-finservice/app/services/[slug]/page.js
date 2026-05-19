import { notFound } from "next/navigation";
import ServiceCard from "@/components/ServiceCard";
import {
  getRelatedServices,
  getServiceBySlug,
  getServices,
  getServiceSlug,
  getServiceSubheading,
} from "@/lib/services";

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((service) => ({
    slug: getServiceSlug(service),
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);

  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: `${service.elements.service_name.value} | Aurora Finservice`,
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const allServices = await getServices();
  const relatedServices = getRelatedServices(allServices, service.system.id, 3);
  const image = service.elements.service_image?.value?.[0];
  const subheading = getServiceSubheading(service);

  return (
    <>
      <section className="section-hero py-28 px-6">
        <div className="max-w-4xl mx-auto">
          <p className="eyebrow">Service</p>
          <h1 className="heading-display text-5xl md:text-6xl text-white mb-6">
            {service.elements.service_name.value}
          </h1>
          {subheading && (
            <p className="text-xl text-[var(--gold-light)] leading-relaxed mb-8">
              {subheading}
            </p>
          )}
          {image && (
            <div className="relative mt-10">
              <div
                className="absolute -inset-3 rounded-lg bg-[var(--gold)]/20 blur-sm"
                aria-hidden
              />
              <img
                src={image.url}
                alt={service.elements.service_name.value}
                className="relative rounded-lg shadow-2xl ring-1 ring-white/10 object-cover w-full max-h-96"
              />
            </div>
          )}
        </div>
      </section>

      <section className="section-default py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <div
            className="prose-banking text-center text-lg leading-relaxed"
            dangerouslySetInnerHTML={{
              __html: service.elements.description.value,
            }}
          />

          {service.elements.key_benefits?.value && (
            <div className="mt-14 text-center pt-14 border-t border-[var(--border)]">
              <p className="eyebrow">Why choose us</p>
              <h2 className="heading-section heading-accent text-3xl md:text-4xl mb-8">
                Key Benefits
              </h2>
              <div
                className="prose-banking text-lg"
                dangerouslySetInnerHTML={{
                  __html: service.elements.key_benefits.value,
                }}
              />
            </div>
          )}
        </div>
      </section>

      {relatedServices.length > 0 && (
        <section className="section-muted py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <p className="eyebrow">Explore more</p>
            <h2 className="heading-section heading-accent text-4xl md:text-5xl mb-14">
              Related Services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {relatedServices.map((related) => (
                <ServiceCard key={related.system.id} service={related} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
