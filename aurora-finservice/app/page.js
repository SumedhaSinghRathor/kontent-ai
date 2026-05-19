import { client } from "@/lib/kontent";
import EventCard from "@/components/EventCard";
import { resolveIntroVideo } from "@/lib/intro-video";

async function getLandingPage() {
  const response = await client
    .items()
    .type("landing_page")
    .limitParameter(1)
    .toPromise();

  return response.data.items[0];
}

export default async function HomePage() {
  const page = await getLandingPage();
  const bannerImage = page.elements.banner_image?.value?.[0];
  const events = page.elements.upcoming_events?.linkedItems || [];
  const introVideo = resolveIntroVideo(page.elements.intro_video?.value);

  console.log(page);

  return (
    <>
      {/* Hero */}
      <section className="section-hero py-28 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="eyebrow">Welcome to Aurora</p>
            <h1 className="heading-display text-5xl md:text-6xl lg:text-7xl text-white">
              {page.elements.hero_heading.value}
            </h1>
            <div
              className="mt-8 text-lg prose-banking prose-banking-light max-w-xl"
              dangerouslySetInnerHTML={{
                __html: page.elements.hero_description.value,
              }}
            />
          </div>

          {bannerImage && (
            <div className="relative">
              <div
                className="absolute -inset-3 rounded-lg bg-[var(--gold)]/20 blur-sm"
                aria-hidden
              />
              <img
                src={bannerImage.url}
                alt={bannerImage.name}
                className="relative rounded-lg shadow-2xl ring-1 ring-white/10 object-cover w-full"
              />
            </div>
          )}
        </div>
      </section>

      {/* Services intro */}
      <section className="section-default py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="eyebrow">What we do</p>
          <h2 className="heading-section heading-accent text-4xl md:text-5xl mb-10">
            Our Expertise
          </h2>
          <div
            className="prose-banking text-lg max-w-4xl"
            dangerouslySetInnerHTML={{
              __html: page.elements.intro_services.value,
            }}
          />
        </div>
      </section>

      {/* Video */}
      <section className="section-muted py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <p className="eyebrow">Insights</p>
          <h2 className="heading-section heading-accent heading-accent-center text-4xl md:text-5xl mb-12">
            Corporate Overview
          </h2>
          <div className="card-banking p-2 md:p-3 overflow-hidden">
            {introVideo.kind === "embed" ? (
              <iframe
                src={introVideo.src}
                title="Corporate overview video"
                className="video-frame"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : (
              <video
                src={introVideo.src}
                title="Corporate overview video"
                className="video-frame"
                controls
                playsInline
              />
            )}
          </div>
        </div>
      </section>

      {/* Events */}
      <section className="section-default py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="eyebrow">Stay informed</p>
          <h2 className="heading-section heading-accent text-4xl md:text-5xl mb-14">
            Upcoming Events
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event) => (
              <EventCard key={event.system.id} event={event} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
