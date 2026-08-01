import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-brand-dark text-white/80">
      <div className="mx-auto max-w-6xl px-6 py-6 text-center text-sm">
        <p>© {new Date().getFullYear()} Third Fork Quarter Horses. All rights reserved.</p>
        <p className="mt-2">
          <Link href="/admin" className="underline hover:text-white">
            Admin
          </Link>
        </p>
      </div>
    </footer>
  );
}
