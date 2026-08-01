"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { saveHorseFile, deleteHorseFile, deleteHorseFolder } from "@/lib/uploads";

function str(formData: FormData, key: string): string | null {
  const value = formData.get(key);
  const trimmed = typeof value === "string" ? value.trim() : "";
  return trimmed.length ? trimmed : null;
}

function revalidateHorsePages(horseId?: string) {
  revalidatePath("/");
  revalidatePath("/stud");
  revalidatePath("/horses");
  if (horseId) revalidatePath(`/horses/${horseId}`);
  revalidatePath("/admin");
}

function horseFieldsFromForm(formData: FormData) {
  return {
    name: str(formData, "name") || "Unnamed Horse",
    isFeaturedStud: formData.get("isFeaturedStud") === "on",
    sex: str(formData, "sex"),
    color: str(formData, "color"),
    foalDate: str(formData, "foalDate"),
    sire: str(formData, "sire"),
    dam: str(formData, "dam"),
    registrationNumber: str(formData, "registrationNumber"),
    status: str(formData, "status") || "Available",
    description: str(formData, "description"),
  };
}

async function saveUploadsForHorse(horseId: string, formData: FormData) {
  const photoFiles = formData.getAll("photos").filter((f): f is File => f instanceof File && f.size > 0);
  if (photoFiles.length > 0) {
    const existingPhotoCount = await prisma.photo.count({ where: { horseId } });
    for (let i = 0; i < photoFiles.length; i++) {
      const url = await saveHorseFile(horseId, photoFiles[i], "photo");
      await prisma.photo.create({
        data: { horseId, url, sortOrder: existingPhotoCount + i },
      });
    }
  }

  const docFiles = formData.getAll("documents").filter((f): f is File => f instanceof File && f.size > 0);
  if (docFiles.length > 0) {
    const label = str(formData, "documentLabel") || "Registration Papers";
    const existingDocCount = await prisma.document.count({ where: { horseId } });
    for (let i = 0; i < docFiles.length; i++) {
      const url = await saveHorseFile(horseId, docFiles[i], "document");
      await prisma.document.create({
        data: { horseId, url, label, sortOrder: existingDocCount + i },
      });
    }
  }
}

export async function createHorse(formData: FormData) {
  const horse = await prisma.horse.create({ data: horseFieldsFromForm(formData) });
  await saveUploadsForHorse(horse.id, formData);
  revalidateHorsePages(horse.id);
  redirect("/admin");
}

export async function updateHorse(formData: FormData) {
  const id = String(formData.get("id"));
  await prisma.horse.update({ where: { id }, data: horseFieldsFromForm(formData) });
  await saveUploadsForHorse(id, formData);
  revalidateHorsePages(id);
  redirect("/admin");
}

export async function deleteHorse(formData: FormData) {
  const id = String(formData.get("id"));
  await prisma.horse.delete({ where: { id } });
  await deleteHorseFolder(id);
  revalidateHorsePages();
  redirect("/admin");
}

export async function deletePhoto(formData: FormData) {
  const photoId = String(formData.get("photoId"));
  const horseId = String(formData.get("horseId"));
  const photo = await prisma.photo.findUnique({ where: { id: photoId } });
  if (photo) {
    await prisma.photo.delete({ where: { id: photoId } });
    await deleteHorseFile(photo.url);
  }
  revalidateHorsePages(horseId);
  revalidatePath(`/admin/horses/${horseId}/edit`);
}

export async function deleteDocument(formData: FormData) {
  const documentId = String(formData.get("documentId"));
  const horseId = String(formData.get("horseId"));
  const doc = await prisma.document.findUnique({ where: { id: documentId } });
  if (doc) {
    await prisma.document.delete({ where: { id: documentId } });
    await deleteHorseFile(doc.url);
  }
  revalidateHorsePages(horseId);
  revalidatePath(`/admin/horses/${horseId}/edit`);
}
