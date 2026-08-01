import { prisma } from "@/lib/db";
import { HorseGrid } from "@/components/HorseGrid";

export default async function HorsesPage() {
  const horses = await prisma.horse.findMany({
    where: { isFeaturedStud: false },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    include: { photos: { orderBy: { sortOrder: "asc" }, take: 1 } },
  });

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="font-serif text-3xl font-bold text-brand-dark sm:text-4xl">All Our Horses</h1>
      <p className="mt-2 text-lg">
        {horses.length} horse{horses.length === 1 ? "" : "s"} currently listed.
      </p>
      <div className="mt-8">
        <HorseGrid horses={horses} />
      </div>
    </div>
  );
}
