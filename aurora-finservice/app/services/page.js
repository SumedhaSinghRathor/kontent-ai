import ServiceCard from "@/components/ServiceCard";
import { getServices } from "@/lib/services";

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <>
      <section className="section-hero py-28 px-6">
        <div className="max-w-3xl mx-auto">
          <p className="eyebrow">Solutions</p>
          <h1 className="heading-display text-5xl md:text-6xl text-white mb-6">
            Our Services
          </h1>
          <p className="text-lg prose-banking prose-banking-light leading-relaxed">
            Comprehensive BFSI solutions designed to empower individuals,
            startups, and enterprises with confidence and clarity.
          </p>
        </div>
      </section>

      <section className="section-muted py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {services.map((service) => (
              <ServiceCard key={service.system.id} service={service} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
