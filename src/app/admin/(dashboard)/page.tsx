import Link from "next/link";
import { prisma } from "@/lib/db";
import { deleteHorse } from "@/lib/actions";
import { ConfirmDeleteButton } from "@/components/ConfirmDeleteButton";

export default async function AdminDashboardPage() {
  const horses = await prisma.horse.findMany({
    orderBy: [{ isFeaturedStud: "desc" }, { sortOrder: "asc" }, { name: "asc" }],
    include: { photos: { take: 1, orderBy: { sortOrder: "asc" } } },
  });

  return (
    <div>
      <h1 className="text-3xl font-bold text-brand-dark">Manage Horses</h1>
      <p className="mt-2 text-lg">
        {horses.length} horse{horses.length === 1 ? "" : "s"} total. Click a horse to edit it, or use the
        button above to add a new one.
      </p>

      <div className="mt-6 overflow-x-auto rounded-xl border-2 border-brand/20 bg-white">
        <table className="w-full text-left">
          <thead className="bg-brand-light text-brand-dark">
            <tr>
              <th className="px-4 py-3">Photo</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Featured Stud</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {horses.map((horse) => (
              <tr key={horse.id} className="border-t border-brand/10">
                <td className="px-4 py-3">
                  {horse.photos[0] ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={horse.photos[0].url} alt="" className="h-14 w-20 rounded object-cover" />
                  ) : (
                    <span className="text-ink/50">No photo</span>
                  )}
                </td>
                <td className="px-4 py-3 text-lg font-semibold">{horse.name}</td>
                <td className="px-4 py-3">{horse.status}</td>
                <td className="px-4 py-3">{horse.isFeaturedStud ? "Yes" : ""}</td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-2">
                    <Link href={`/admin/horses/${horse.id}/edit`} className="btn btn-secondary py-2! px-4! text-base">
                      Edit
                    </Link>
                    <form action={deleteHorse}>
                      <input type="hidden" name="id" value={horse.id} />
                      <ConfirmDeleteButton
                        label="Delete"
                        confirmText={`Delete ${horse.name} completely? This removes all of their photos and paperwork too. This cannot be undone.`}
                      />
                    </form>
                  </div>
                </td>
              </tr>
            ))}
            {horses.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center text-lg text-ink/70">
                  No horses yet. Click &quot;Add New Horse&quot; above to add your first one.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
