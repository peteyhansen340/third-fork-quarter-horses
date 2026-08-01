import fs from "node:fs/promises";
import path from "node:path";

function guessExtension(file: File): string {
  const fromName = path.extname(file.name);
  if (fromName) return fromName;
  const byMime: Record<string, string> = {
    "application/pdf": ".pdf",
    "image/png": ".png",
    "image/jpeg": ".jpg",
    "image/webp": ".webp",
    "image/gif": ".gif",
    "image/svg+xml": ".svg",
  };
  return byMime[file.type] ?? "";
}

export async function saveHorseFile(horseId: string, file: File, prefix: string): Promise<string> {
  const bytes = Buffer.from(await file.arrayBuffer());
  const ext = guessExtension(file);
  const dir = path.join(process.cwd(), "public", "uploads", "horses", horseId);
  await fs.mkdir(dir, { recursive: true });
  const filename = `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}${ext}`;
  await fs.writeFile(path.join(dir, filename), bytes);
  return `/uploads/horses/${horseId}/${filename}`;
}

export async function deleteHorseFile(url: string): Promise<void> {
  const filePath = path.join(process.cwd(), "public", url);
  await fs.rm(filePath, { force: true });
}

export async function deleteHorseFolder(horseId: string): Promise<void> {
  const dir = path.join(process.cwd(), "public", "uploads", "horses", horseId);
  await fs.rm(dir, { recursive: true, force: true });
}
