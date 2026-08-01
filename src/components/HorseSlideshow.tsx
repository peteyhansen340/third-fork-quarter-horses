"use client";

import { useState } from "react";

type SlidePhoto = { id: string; url: string; altText: string | null };

export function HorseSlideshow({
  photos,
  horseName,
}: {
  photos: SlidePhoto[];
  horseName: string;
}) {
  const [index, setIndex] = useState(0);

  if (photos.length === 0) {
    return (
      <div className="flex aspect-[4/3] w-full items-center justify-center rounded-xl border-2 border-dashed border-brand bg-white text-lg text-brand-dark">
        No photos yet — add some from the Admin page.
      </div>
    );
  }

  const photo = photos[index];
  const go = (delta: number) => setIndex((i) => (i + delta + photos.length) % photos.length);

  return (
    <div>
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-black/5">
        {/* Local, admin-uploaded images of varying formats (incl. SVG placeholders); next/image optimization isn't needed at this scale. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo.url}
          alt={photo.altText || `${horseName} photo ${index + 1}`}
          className="h-full w-full object-cover"
        />
        {photos.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous photo"
              className="absolute top-1/2 left-2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-brand-dark/80 text-3xl text-white hover:bg-brand-dark"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next photo"
              className="absolute top-1/2 right-2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-brand-dark/80 text-3xl text-white hover:bg-brand-dark"
            >
              ›
            </button>
          </>
        )}
      </div>
      {photos.length > 1 && (
        <div className="mt-3 flex items-center justify-center gap-2">
          {photos.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to photo ${i + 1}`}
              className={`h-4 w-4 rounded-full border-2 border-brand ${i === index ? "bg-brand" : "bg-white"}`}
            />
          ))}
        </div>
      )}
      <p className="mt-2 text-center text-base text-brand-dark/70">
        Photo {index + 1} of {photos.length}
      </p>
    </div>
  );
}
