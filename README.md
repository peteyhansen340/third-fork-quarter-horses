# Third Fork Quarter Horses — Website

A Next.js site showcasing Third Fork's stud horse(s) and their broader herd, with a
password-protected Admin page for adding, editing, and removing horses without touching code.

## Important: where to actually run this from

This folder (on the `D:` drive) is formatted **exFAT**, which does not support the file
locking/permissions Next.js needs to run its dev server or build. Attempting `npm run dev` or
`npm run build` directly from this folder will fail with `EPERM` errors.

**This folder is the master copy of the source code.** To actually run the site, copy it to a
folder on your `C:` drive (or any NTFS-formatted drive) first:

```bash
mkdir -p "/c/Users/petey/dev/third-fork-quarter-horses"
cd "/d/third fork quarter horses"
for item in *; do
  case "$item" in node_modules|.next) continue ;; esac
  cp -r "$item" "/c/Users/petey/dev/third-fork-quarter-horses/"
done
cp .env "/c/Users/petey/dev/third-fork-quarter-horses/" 2>/dev/null
```

Then run everything from that `C:` copy (see below). When you're happy with changes made there,
copy the changed files back into this `D:` folder so it stays the up-to-date master copy.

If you'd rather not juggle two copies, the other option is reformatting the `D:` drive to NTFS —
ask Claude Code to walk you through that if you want to go that route (it erases the drive first).

## First-time setup (run from the C: copy)

```bash
npm install
npx prisma migrate dev --name init
npm run db:seed
```

`db:seed` fills the site with **1 sample stud horse + 5 sample horses** with placeholder photos
and paperwork, clearly labeled "SAMPLE DATA", so you can see how everything looks before adding
your real horses. Running `npm run db:seed` again wipes and re-creates this sample data — don't
run it once you've added your real horses.

## Running the site locally

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

- **Home** (`/`) — intro + featured stud horse teaser
- **Our Stud Horses** (`/stud`) — full showcase (photo slideshow, description, expandable paperwork) for every horse marked "Featured stud horse"
- **All Horses** (`/horses`) — grid of every other horse
- **Admin** (`/admin`) — password-protected page to add/edit/delete horses

## Using the Admin page

1. Go to `/admin` and enter the admin password (see `.env`, `ADMIN_PASSWORD` — change this before
   the site goes live).
2. **Add New Horse** — fill in the horse's details, upload one or more photos (the first becomes
   the main picture and slideshow order follows upload order), and upload paperwork PDFs
   (registration papers, pedigree, coggins, etc.) with a label.
3. Check **"Featured stud horse"** on any horse you want to appear on the `/stud` page instead of
   the general `/horses` grid. You can mark more than one horse this way if there's more than one
   stud standing.
4. On the horse's **Edit** page you can update details, add more photos/paperwork, or remove
   individual photos/documents.
5. **Delete** (on the dashboard or the edit page) permanently removes a horse and all of its
   photos/paperwork — you'll be asked to confirm first.

Log out with the **Log Out** button in the admin header when you're done.

## Changing the admin password

Edit `ADMIN_PASSWORD` in `.env` and restart the dev server (or redeploy). There's no separate user
accounts system — everyone who manages the site shares this one password.

## Tech notes

- **Framework:** Next.js (App Router, TypeScript, Tailwind CSS)
- **Database:** SQLite via Prisma (`prisma/dev.db`) — a single file, no external database service
- **Uploads:** photos and PDFs are saved under `public/uploads/horses/<horse-id>/`
- **Admin auth:** one shared password (`ADMIN_PASSWORD`), stored as a signed cookie — no accounts

## Deploying (future step)

This hasn't been deployed anywhere yet — you mentioned AWS is likely, but nothing's been decided.
A few notes for whenever that decision gets made:

- SQLite + local file uploads work great on a **single persistent server** (an EC2 instance,
  Lightsail, or an App Runner service with an attached volume) — you'd just copy the whole project
  there, run `npm install && npm run build && npm start`, and put `.env` alongside it with a real
  `ADMIN_PASSWORD` and `SESSION_SECRET`.
- If you'd rather go fully serverless (AWS Amplify Hosting + Lambda), the database and uploads
  would need to move to something like RDS/Postgres and S3 first, since Lambda's filesystem isn't
  persistent between requests. That's a bigger follow-up step, not something to solve now.
- Whatever you pick, make sure the server it runs on is **NTFS/Linux** — the exFAT issue described
  above is a Windows-drive-specific problem and won't come up on a Linux server or a normal cloud host.
