import { HorseSlideshow } from "./HorseSlideshow";
import { ExpandablePaperwork } from "./ExpandablePaperwork";

export type DetailHorse = {
  id: string;
  name: string;
  sex: string | null;
  color: string | null;
  foalDate: string | null;
  sire: string | null;
  dam: string | null;
  registrationNumber: string | null;
  status: string;
  description: string | null;
  photos: { id: string; url: string; altText: string | null }[];
  documents: { id: string; url: string; label: string }[];
};

const FACTS: { key: keyof DetailHorse; label: string }[] = [
  { key: "sex", label: "Sex" },
  { key: "color", label: "Color" },
  { key: "foalDate", label: "Foal Date" },
  { key: "sire", label: "Sire" },
  { key: "dam", label: "Dam" },
  { key: "registrationNumber", label: "Registration #" },
];

export function HorseDetail({ horse }: { horse: DetailHorse }) {
  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="font-serif text-3xl font-bold text-brand-dark sm:text-4xl">{horse.name}</h1>
      <span className="mt-2 inline-block rounded-full bg-brand-light px-4 py-1 text-base font-semibold text-brand-dark">
        {horse.status}
      </span>

      <div className="mt-6">
        <HorseSlideshow photos={horse.photos} horseName={horse.name} />
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 rounded-xl border-2 border-brand/20 bg-white p-6 sm:grid-cols-3">
        {FACTS.map(({ key, label }) => {
          const value = horse[key];
          if (!value) return null;
          return (
            <div key={key}>
              <p className="text-sm font-semibold tracking-wide text-brand-dark/60 uppercase">{label}</p>
              <p className="text-lg text-ink">{String(value)}</p>
            </div>
          );
        })}
      </div>

      {horse.description && (
        <div className="mt-8">
          <h2 className="text-2xl font-bold text-brand-dark">About {horse.name}</h2>
          <p className="mt-3 text-lg whitespace-pre-line">{horse.description}</p>
        </div>
      )}

      <div className="mt-8">
        <h2 className="text-2xl font-bold text-brand-dark">Paperwork</h2>
        <div className="mt-3">
          <ExpandablePaperwork documents={horse.documents} />
        </div>
      </div>
    </div>
  );
}
