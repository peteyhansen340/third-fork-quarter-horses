import { HorseCard, type CardHorse } from "./HorseCard";

export function HorseGrid({ horses }: { horses: CardHorse[] }) {
  if (horses.length === 0) {
    return <p className="text-lg">No horses to show yet. Add some from the Admin page.</p>;
  }
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {horses.map((horse) => (
        <HorseCard key={horse.id} horse={horse} />
      ))}
    </div>
  );
}
