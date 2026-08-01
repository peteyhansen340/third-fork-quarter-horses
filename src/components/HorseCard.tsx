import Link from "next/link";

export type CardHorse = {
  id: string;
  name: string;
  sex: string | null;
  color: string | null;
  status: string;
  photos: { url: string; altText: string | null }[];
};

export function HorseCard({ horse }: { horse: CardHorse }) {
  const photo = horse.photos[0];
  return (
    <Link
      href={`/horses/${horse.id}`}
      className="group flex flex-col overflow-hidden rounded-xl border-2 border-brand/20 bg-white transition hover:border-brand hover:shadow-lg"
    >
      <div className="aspect-[4/3] w-full overflow-hidden bg-brand-light">
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={photo.url}
            alt={photo.altText || horse.name}
            className="h-full w-full object-cover transition group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-brand-dark/50">
            No photo yet
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <h3 className="text-xl font-bold text-brand-dark">{horse.name}</h3>
        <p className="text-base text-ink/80">
          {[horse.sex, horse.color].filter(Boolean).join(" · ") || "Details coming soon"}
        </p>
        <span className="mt-2 inline-block w-fit rounded-full bg-brand-light px-3 py-1 text-sm font-semibold text-brand-dark">
          {horse.status}
        </span>
        <span className="btn btn-primary mt-3 w-fit">View Details</span>
      </div>
    </Link>
  );
}
