"use client";

import { useState } from "react";

type DocItem = { id: string; url: string; label: string };

export function ExpandablePaperwork({ documents }: { documents: DocItem[] }) {
  const [openId, setOpenId] = useState<string | null>(null);

  if (documents.length === 0) {
    return <p className="text-lg text-brand-dark/70">No paperwork uploaded yet.</p>;
  }

  return (
    <div className="space-y-3">
      {documents.map((doc) => {
        const isOpen = openId === doc.id;
        return (
          <div key={doc.id} className="rounded-xl border-2 border-brand/30 bg-white">
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : doc.id)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              aria-expanded={isOpen}
            >
              <span className="text-lg font-semibold text-brand-dark">{doc.label}</span>
              <span className="btn btn-secondary py-2! px-4! text-base">
                {isOpen ? "Hide Papers" : "View Papers"}
              </span>
            </button>
            {isOpen && (
              <div className="border-t-2 border-brand/20 p-4">
                <iframe src={doc.url} title={doc.label} className="h-[600px] w-full rounded-lg border" />
                <p className="mt-3">
                  <a
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-dark underline"
                  >
                    Open in a new tab
                  </a>
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
