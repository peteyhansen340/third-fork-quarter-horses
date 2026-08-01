import Link from "next/link";
import { prisma } from "@/lib/db";
import { HorseCard } from "@/components/HorseCard";

export default async function HomePage() {
  const studs = await prisma.horse.findMany({
    where: { isFeaturedStud: true },
    orderBy: { sortOrder: "asc" },
    include: { photos: { orderBy: { sortOrder: "asc" }, take: 1 } },
  });
  const horseCount = await prisma.horse.count({ where: { isFeaturedStud: false } });

  return (
    <div>
      <section
        className="relative bg-cover bg-center text-white"
        style={{ backgroundImage: "url('/images/hero-horses.jpg')" }}
      >
        <div className="absolute inset-0 bg-brand-dark/70" />
        <div className="relative mx-auto max-w-6xl px-6 py-24 text-center sm:py-32">
          <h1 className="font-serif text-4xl font-bold drop-shadow-lg sm:text-5xl">
            Third Fork Quarter Horses
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-xl text-white/90 drop-shadow">
            Quality American Quarter Horses — raised, trained, and ready for their next home.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/stud" className="btn btn-primary text-lg">
              Meet Our Stud Horses
            </Link>
            <Link href="/horses" className="btn btn-secondary text-lg">
              View All Horses ({horseCount})
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-12">
        <h2 className="text-3xl font-bold text-brand-dark">About Us</h2>
        <div className="mt-4 space-y-4 text-lg">
          <p>
            SAMPLE DATA — this is placeholder text. Replace it in{" "}
            <code>src/app/page.tsx</code> with your family&apos;s real story.
          </p>
          <p>
            Third Fork Quarter Horses is a family-run ranch dedicated to raising quality American
            Quarter Horses. For generations, we&apos;ve focused on sound conformation, good minds,
            and versatile bloodlines — horses built for ranch work, the show pen, or simply being
            a trusted partner out on the trail.
          </p>
          <p>
            Every horse that leaves our place is raised with care and started right. We&apos;d love
            to help you find your next horse, or answer any questions about our stud and our herd.
          </p>
        </div>
      </section>

      {studs.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 py-12">
          <h2 className="text-3xl font-bold text-brand-dark">Our Stud Horse{studs.length > 1 ? "s" : ""}</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {studs.map((s) => (
              <HorseCard key={s.id} horse={s} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
