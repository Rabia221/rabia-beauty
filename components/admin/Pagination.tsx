"use client";

export default function Pagination({ page, pages, onChange }: { page: number; pages: number; onChange: (page: number) => void }) {
  if (pages <= 1) return null;
  const list = Array.from({ length: pages }, (_, index) => index + 1).filter(
    (value) => value === 1 || value === pages || Math.abs(value - page) <= 1,
  );
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t bg-white px-5 py-4">
      <p className="text-sm text-black/50">Page {page} of {pages}</p>
      <div className="flex items-center gap-2">
        <button className="admin-page-btn" disabled={page === 1} onClick={() => onChange(page - 1)}>Previous</button>
        {list.map((value, index) => (
          <span key={value} className="flex items-center gap-2">
            {index > 0 && list[index - 1] !== value - 1 ? <span className="text-black/30">…</span> : null}
            <button className={`admin-page-btn ${value === page ? "admin-page-active" : ""}`} onClick={() => onChange(value)}>{value}</button>
          </span>
        ))}
        <button className="admin-page-btn" disabled={page === pages} onClick={() => onChange(page + 1)}>Next</button>
      </div>
    </div>
  );
}
