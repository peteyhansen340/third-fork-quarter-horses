import { prisma } from "@/lib/db";
import { HorseDetail } from "@/components/HorseDetail";

export default async function StudPage() {
  const studs = await prisma.horse.findMany({
    where: { isFeaturedStud: true },
    orderBy: { sortOrder: "asc" },
    include: {
      photos: { orderBy: { sortOrder: "asc" } },
      documents: { orderBy: { sortOrder: "asc" } },
    },
  });

  if (studs.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-16 text-center">
        <h1 className="text-3xl font-bold text-brand-dark">Our Stud Horses</h1>
        <p className="mt-4 text-lg">
          No stud horse is marked as featured yet. Go to the Admin page and check &quot;Featured stud
          horse&quot; when editing a horse to show it here.
        </p>
      </div>
    );
  }

  return (
    <div>
      {studs.length > 1 && (
        <nav className="mx-auto max-w-4xl px-6 pt-8">
          <p className="text-lg font-semibold text-brand-dark">Jump to:</p>
          <div className="mt-2 flex flex-wrap gap-3">
            {studs.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="btn btn-secondary text-base">
                {s.name}
              </a>
            ))}
          </div>
        </nav>
      )}
      {studs.map((horse) => (
        <div key={horse.id} id={horse.id} className="border-b-2 border-brand/10 last:border-0">
          <HorseDetail horse={horse} />
        </div>
      ))}
    </div>
  );
}
