export default function OfficeCard({ office }) {
  const image = office.elements.office_image?.value?.[0];

  return (
    <article className="card-banking overflow-hidden group">
      {image && (
        <div className="overflow-hidden">
          <img
            src={image.url}
            alt={office.elements.office_name.value}
            className="w-full h-56 object-cover transition duration-500 group-hover:scale-[1.02]"
          />
        </div>
      )}

      <div className="p-8">
        <h3 className="font-display text-xl font-semibold text-[var(--navy)] mb-3">
          {office.elements.office_name.value}
        </h3>

        <p className="prose-banking text-sm leading-relaxed">
          {office.elements.address.value}
        </p>
      </div>
    </article>
  );
}
