"use client";

export function DeleteButton({ name }: { name: string }) {
  return (
    <button
      type="submit"
      onClick={(e) => {
        if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) e.preventDefault();
      }}
      className="rounded-md border border-[#6b3a2a] px-3 py-1.5 text-sm text-[#ff9d7a] hover:border-[#ff9d7a]"
    >
      Delete
    </button>
  );
}
