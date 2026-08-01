import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { HorseForm } from "@/components/HorseForm";
import { ConfirmDeleteButton } from "@/components/ConfirmDeleteButton";
import { updateHorse, deletePhoto, deleteDocument, deleteHorse } from "@/lib/actions";

export default async function EditHorsePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const horse = await prisma.horse.findUnique({
    where: { id },
    include: {
      photos: { orderBy: { sortOrder: "asc" } },
      documents: { orderBy: { sortOrder: "asc" } },
    },
  });
  if (!horse) notFound();

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold text-brand-dark">Edit {horse.name}</h1>
        <form action={deleteHorse}>
          <input type="hidden" name="id" value={horse.id} />
          <ConfirmDeleteButton
            label="Delete This Horse"
            confirmText={`Delete ${horse.name} completely? This removes all of their photos and paperwork too. This cannot be undone.`}
          />
        </form>
      </div>

      <div className="mt-6 max-w-2xl">
        <HorseForm action={updateHorse} horse={horse} submitLabel="Save Changes" />
      </div>

      {horse.photos.length > 0 && (
        <div className="mt-10 max-w-2xl">
          <h2 className="text-2xl font-bold text-brand-dark">Current Photos</h2>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {horse.photos.map((photo) => (
              <div key={photo.id} className="space-y-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo.url} alt="" className="aspect-[4/3] w-full rounded-lg object-cover" />
                <form action={deletePhoto}>
                  <input type="hidden" name="photoId" value={photo.id} />
                  <input type="hidden" name="horseId" value={horse.id} />
                  <ConfirmDeleteButton confirmText="Remove this photo?" label="Remove Photo" className="w-full" />
                </form>
              </div>
            ))}
          </div>
        </div>
      )}

      {horse.documents.length > 0 && (
        <div className="mt-10 max-w-2xl">
          <h2 className="text-2xl font-bold text-brand-dark">Current Paperwork</h2>
          <div className="mt-4 space-y-3">
            {horse.documents.map((doc) => (
              <div
                key={doc.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg border-2 border-brand/20 bg-white p-4"
              >
                <span className="text-lg font-semibold">{doc.label}</span>
                <div className="flex items-center gap-3">
                  <a href={doc.url} target="_blank" rel="noopener noreferrer" className="underline">
                    View
                  </a>
                  <form action={deleteDocument}>
                    <input type="hidden" name="documentId" value={doc.id} />
                    <input type="hidden" name="horseId" value={horse.id} />
                    <ConfirmDeleteButton confirmText="Remove this document?" label="Remove" />
                  </form>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
