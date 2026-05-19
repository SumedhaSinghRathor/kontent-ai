export default function LeadershipCard({ leader }) {
  const image = leader.elements.photo?.value?.[0];

  return (
    <article className="card-banking overflow-hidden group">
      {image && (
        <div className="overflow-hidden">
          <img
            src={image.url}
            alt={leader.elements.name.value}
            className="w-full h-72 object-cover object-top transition duration-500 group-hover:scale-[1.02]"
          />
        </div>
      )}

      <div className="p-8">
        <h3 className="font-display text-2xl font-semibold text-[var(--navy)] mb-1">
          {leader.elements.name.value}
        </h3>

        <p className="text-sm font-semibold uppercase tracking-wider text-[var(--gold-dark)] mb-5">
          {leader.elements.designation.value}
        </p>

        <div
          className="prose-banking text-sm"
          dangerouslySetInnerHTML={{
            __html: leader.elements.bio.value,
          }}
        />
      </div>
    </article>
  );
}
