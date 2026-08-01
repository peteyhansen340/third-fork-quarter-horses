import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { HorseDetail } from "@/components/HorseDetail";

export default async function HorseDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const horse = await prisma.horse.findUnique({
    where: { id },
    include: {
      photos: { orderBy: { sortOrder: "asc" } },
      documents: { orderBy: { sortOrder: "asc" } },
    },
  });
  if (!horse) notFound();
  return <HorseDetail horse={horse} />;
}
