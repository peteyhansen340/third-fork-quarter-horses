import { PrismaClient } from "@prisma/client";
import fs from "node:fs";
import path from "node:path";

const prisma = new PrismaClient();

const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");

function slugify(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/** Simple placeholder photo: a horse-head silhouette on a solid background, clearly marked as a sample. */
function generatePlaceholderSvg(label: string, bg: string, fg: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
  <rect width="800" height="600" fill="${bg}"/>
  <g transform="translate(400,250)" fill="${fg}" opacity="0.9">
    <ellipse cx="0" cy="40" rx="70" ry="95"/>
    <ellipse cx="-10" cy="-70" rx="42" ry="55" transform="rotate(-18 -10 -70)"/>
    <polygon points="-45,-115 -60,-160 -25,-125"/>
    <polygon points="-10,-120 5,-168 25,-128"/>
    <ellipse cx="-30" cy="-70" rx="6" ry="8"/>
  </g>
  <text x="400" y="470" text-anchor="middle" font-family="Georgia, serif" font-size="30" fill="${fg}">${label}</text>
  <text x="400" y="510" text-anchor="middle" font-family="Arial, sans-serif" font-size="20" fill="${fg}" opacity="0.85">SAMPLE PHOTO — replace via Admin</text>
</svg>`;
}

/** Builds a minimal, valid, single-page PDF with correct xref offsets so it opens in any viewer. */
function generatePlaceholderPdf(title: string, bodyLines: string[]) {
  const lines = [
    `BT /F1 22 Tf 72 720 Td (${escapePdfText(title)}) Tj ET`,
    ...bodyLines.map((line, i) => `BT /F1 14 Tf 72 ${680 - i * 24} Td (${escapePdfText(line)}) Tj ET`),
  ].join("\n");

  const objects: string[] = [];
  objects[1] = "<< /Type /Catalog /Pages 2 0 R >>";
  objects[2] = "<< /Type /Pages /Kids [3 0 R] /Count 1 >>";
  objects[3] =
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>";
  objects[4] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>";
  objects[5] = `<< /Length ${lines.length} >>\nstream\n${lines}\nendstream`;

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];
  for (let i = 1; i <= 5; i++) {
    offsets[i] = Buffer.byteLength(pdf, "latin1");
    pdf += `${i} 0 obj\n${objects[i]}\nendobj\n`;
  }
  const xrefStart = Buffer.byteLength(pdf, "latin1");
  pdf += `xref\n0 6\n0000000000 65535 f \n`;
  for (let i = 1; i <= 5; i++) {
    pdf += `${offsets[i].toString().padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  return Buffer.from(pdf, "latin1");
}

function escapePdfText(text: string) {
  return text.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function writeHorseFile(horseSlug: string, filename: string, data: string | Buffer) {
  const dir = path.join(UPLOADS_DIR, "horses", horseSlug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, filename), data);
  return `/uploads/horses/${horseSlug}/${filename}`;
}

const SAMPLE_DESCRIPTION_NOTE =
  "SAMPLE DATA — this is placeholder text. Replace it with the real description from the Admin page.";

async function main() {
  // Clear existing data and any previously generated placeholder files.
  await prisma.photo.deleteMany();
  await prisma.document.deleteMany();
  await prisma.horse.deleteMany();
  if (fs.existsSync(path.join(UPLOADS_DIR, "horses"))) {
    fs.rmSync(path.join(UPLOADS_DIR, "horses"), { recursive: true, force: true });
  }

  // --- Featured Stud Horse ---
  const studName = "Third Forks Command Performance";
  const studSlug = slugify(studName);
  const stud = await prisma.horse.create({
    data: {
      name: studName,
      isFeaturedStud: true,
      sex: "Stallion",
      color: "Bay",
      foalDate: "2018-04-12",
      sire: "Sample Sire Name",
      dam: "Sample Dam Name",
      registrationNumber: "AQHA 0000000",
      status: "Standing at Stud",
      sortOrder: 0,
      description:
        `${SAMPLE_DESCRIPTION_NOTE} Here you'd introduce your stud horse: his bloodlines, temperament, ` +
        "performance record, and what makes him a great match for your mares. Mention any titles, " +
        "earnings, or notable offspring here.",
    },
  });

  const studColors = ["#5b3a29", "#7a5230", "#3a4a5b", "#4a5b3a"];
  for (let i = 0; i < studColors.length; i++) {
    const svg = generatePlaceholderSvg(`${studName} — Photo ${i + 1}`, studColors[i], "#f5ead9");
    const url = writeHorseFile(studSlug, `photo-${i + 1}.svg`, svg);
    await prisma.photo.create({
      data: { horseId: stud.id, url, altText: `${studName}, sample photo ${i + 1}`, sortOrder: i },
    });
  }
  const studPdf = generatePlaceholderPdf(`${studName} — Registration Papers`, [
    "This is placeholder paperwork.",
    "Replace this file from the Admin page with the horse's real",
    "registration papers, pedigree, or coggins report.",
  ]);
  await prisma.document.create({
    data: {
      horseId: stud.id,
      url: writeHorseFile(studSlug, "registration-papers.pdf", studPdf),
      label: "Registration Papers",
      sortOrder: 0,
    },
  });

  // --- Sample "other horses" ---
  const others: {
    name: string;
    sex: string;
    color: string;
    foalDate: string;
    status: string;
  }[] = [
    { name: "Third Forks Lil Miss Peppy", sex: "Mare", color: "Sorrel", foalDate: "2019-05-02", status: "Available" },
    { name: "Third Forks Blue Dun It", sex: "Gelding", color: "Blue Dun", foalDate: "2017-06-18", status: "Available" },
    { name: "Third Forks Cash N Chrome", sex: "Mare", color: "Palomino", foalDate: "2020-03-27", status: "Available" },
    { name: "Third Forks Smart Little Doc", sex: "Gelding", color: "Black", foalDate: "2016-04-09", status: "Not For Sale" },
    { name: "Third Forks Firewater", sex: "Mare", color: "Chestnut", foalDate: "2021-05-15", status: "Available" },
  ];

  const palette = ["#6b3f2a", "#2a4a6b", "#4a2a6b", "#2a6b4a", "#6b2a3f"];

  for (let idx = 0; idx < others.length; idx++) {
    const h = others[idx];
    const slug = slugify(h.name);
    const horse = await prisma.horse.create({
      data: {
        name: h.name,
        isFeaturedStud: false,
        sex: h.sex,
        color: h.color,
        foalDate: h.foalDate,
        sire: "Sample Sire Name",
        dam: "Sample Dam Name",
        registrationNumber: `AQHA 000000${idx + 1}`,
        status: h.status,
        sortOrder: idx,
        description: `${SAMPLE_DESCRIPTION_NOTE} Add details about ${h.name.split(" ").slice(-2).join(" ")}'s disposition, training, and ideal home here.`,
      },
    });

    for (let p = 0; p < 2; p++) {
      const svg = generatePlaceholderSvg(`${h.name} — Photo ${p + 1}`, palette[idx], "#f5ead9");
      const url = writeHorseFile(slug, `photo-${p + 1}.svg`, svg);
      await prisma.photo.create({
        data: { horseId: horse.id, url, altText: `${h.name}, sample photo ${p + 1}`, sortOrder: p },
      });
    }

    const pdf = generatePlaceholderPdf(`${h.name} — Registration Papers`, [
      "This is placeholder paperwork.",
      "Replace this file from the Admin page with the horse's real",
      "registration papers or pedigree.",
    ]);
    await prisma.document.create({
      data: {
        horseId: horse.id,
        url: writeHorseFile(slug, "registration-papers.pdf", pdf),
        label: "Registration Papers",
        sortOrder: 0,
      },
    });
  }

  console.log(`Seeded 1 featured stud + ${others.length} sample horses.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
