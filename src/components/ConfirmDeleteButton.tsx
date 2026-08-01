"use client";

export function ConfirmDeleteButton({
  label = "Delete",
  confirmText,
  className = "",
}: {
  label?: string;
  confirmText: string;
  className?: string;
}) {
  return (
    <button
      type="submit"
      className={`btn btn-danger py-2! px-4! text-base ${className}`}
      onClick={(e) => {
        if (!confirm(confirmText)) e.preventDefault();
      }}
    >
      {label}
    </button>
  );
}
