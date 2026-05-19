import { client } from "@/lib/kontent";
import LeaderShipCard from "@/components/LeaderShipCard";
import OfficeCard from "@/components/OfficeCard";

async function getAboutPage() {
  const response = await client
    .items()
    .type("about_us")
    .limitParameter(1)
    .toPromise();

  return response.data.items[0];
}

async function getLeadership() {
  const response = await client.items().type("leadership").toPromise();

  return response.data.items;
}

async function getOffices() {
  const response = await client.items().type("office_location").toPromise();

  return response.data.items;
}

export default async function AboutPage() {
  const about = await getAboutPage();
  const leaders = await getLeadership();
  const offices = await getOffices();

  return (
    <>
      <section className="section-hero py-28 px-6">
        <div className="max-w-4xl mx-auto">
          <p className="eyebrow">Who we are</p>
          <h1 className="heading-display text-5xl md:text-6xl text-white mb-8">
            About Aurora Finservice
          </h1>
          <div
            className="prose-banking prose-banking-light text-lg"
            dangerouslySetInnerHTML={{
              __html: about.elements.company_history.value,
            }}
          />
        </div>
      </section>

      <section className="section-default py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="eyebrow">Our people</p>
          <h2 className="heading-section heading-accent text-4xl md:text-5xl mb-14">
            Leadership Team
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {leaders.map((leader) => (
              <LeaderShipCard key={leader.system.id} leader={leader} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-muted py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="eyebrow">Global presence</p>
          <h2 className="heading-section heading-accent text-4xl md:text-5xl mb-14">
            Office Locations
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {offices.map((office) => (
              <OfficeCard key={office.system.id} office={office} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
