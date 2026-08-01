import Link from "next/link";

export function Header() {
  return (
    <header className="bg-brand-dark text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" className="font-serif text-2xl font-bold tracking-wide sm:text-3xl">
          Third Fork Quarter Horses
        </Link>
        <nav className="flex flex-wrap gap-3 text-lg">
          <Link href="/" className="rounded-lg px-4 py-2 transition hover:bg-white/15">
            Home
          </Link>
          <Link href="/stud" className="rounded-lg px-4 py-2 transition hover:bg-white/15">
            Our Stud Horses
          </Link>
          <Link href="/horses" className="rounded-lg px-4 py-2 transition hover:bg-white/15">
            All Horses
          </Link>
        </nav>
      </div>
    </header>
  );
}
