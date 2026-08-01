import Link from "next/link";
import { logout } from "../login/actions";

export default function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <div className="bg-brand-dark text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-4">
          <Link href="/admin" className="text-xl font-bold">
            Admin Dashboard
          </Link>
          <div className="flex flex-wrap gap-3">
            <Link href="/admin/horses/new" className="btn btn-primary">
              Add New Horse
            </Link>
            <Link href="/" className="btn btn-secondary bg-transparent text-white">
              View Website
            </Link>
            <form action={logout}>
              <button type="submit" className="btn btn-secondary bg-transparent text-white">
                Log Out
              </button>
            </form>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-6 py-8">{children}</div>
    </div>
  );
}
