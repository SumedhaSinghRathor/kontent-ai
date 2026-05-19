"use client";
import { useRouter } from "next/navigation";
import { slugify } from "@/lib/slugify";

export default function ServiceCard({ service }) {
  const image = service.elements.service_image?.value?.[0];
  const router = useRouter();
  
  const handleClick = () => {
    const slug = slugify(service.elements.service_name.value);
    router.push(`/services/${slug}`);
  };

  return (
    <article onClick={handleClick} className="card-banking overflow-hidden group cursor-pointer">
      {image && (
        <div className="overflow-hidden">
          <img
            src={image.url}
            alt={service.elements.service_name.value}
            className="w-full h-56 object-cover transition duration-200 group-hover:scale-[1.2]"
          />
        </div>
      )}

      <div className="p-8 border-t border-[var(--border)]">
        <h3 className="font-display text-2xl font-semibold text-[var(--navy)] mb-4">
          {service.elements.service_name.value}
        </h3>

        <div
          className="prose-banking"
          dangerouslySetInnerHTML={{
            __html: service.elements.description.value,
          }}
        />
      </div>
    </article>
  );
}
