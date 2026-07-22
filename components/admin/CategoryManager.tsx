"use client";

import { Edit3, ImageIcon, Plus, Trash2, X } from "lucide-react";
import { useState } from "react";

type CategoryImageOption = { src: string; label: string; filename: string };

type Category = {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  image: string;
  order: number;
  active: boolean;
};

type Form = Omit<Category, "_id">;

const blank = (): Form => ({
  name: "",
  slug: "",
  description: "",
  image: "",
  order: 0,
  active: true,
});

function createSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function CategoryManager({
  initial,
  images,
}: {
  initial: Category[];
  images: CategoryImageOption[];
}) {
  const [items, setItems] = useState(initial);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [form, setForm] = useState<Form>(blank());
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const show = (category?: Category) => {
    setEditing(category ?? null);
    setForm(
      category
        ? {
            name: category.name ?? "",
            slug: category.slug ?? "",
            description: category.description ?? "",
            image: category.image ?? "",
            order: category.order ?? 0,
            active: category.active ?? true,
          }
        : blank(),
    );
    setMessage("");
    setOpen(true);
  };

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const res = await fetch(
        editing ? `/api/categories/${editing._id}` : "/api/categories",
        {
          method: editing ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...form,
            slug: form.slug || createSlug(form.name),
          }),
        },
      );
      const data = await res.json();
      if (!res.ok) return setMessage(data.error || "Category could not be saved.");
      setItems((x) =>
        editing
          ? x.map((i) => (i._id === editing._id ? data : i))
          : [...x, data].sort((a, b) => a.order - b.order),
      );
      setOpen(false);
    } catch {
      setMessage("Network error.");
    } finally {
      setBusy(false);
    }
  }

  async function remove(id: string) {
    if (!confirm("Delete this category?")) return;
    const res = await fetch(`/api/categories/${id}`, { method: "DELETE" });
    if (res.ok) setItems((x) => x.filter((i) => i._id !== id));
  }

  return (
    <>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-black/50">
          {items.length} {items.length === 1 ? "category" : "categories"} total
        </p>
        <button className="btn btn-primary" onClick={() => show()}>
          <Plus size={17} /> Add category
        </button>
      </div>

      <div className="rounded-3xl border bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-[#faf7f8] text-xs uppercase tracking-wider text-black/45">
              <tr>
                <th className="p-4">Category</th>
                <th>Slug</th>
                <th>Order</th>
                <th>Status</th>
                <th className="pr-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((category) => (
                <tr key={category._id} className="border-t hover:bg-[#fffafb]">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={category.image || "/images/placeholder.svg"}
                        alt={category.name}
                        className="h-12 w-12 rounded-xl bg-[#f5edef] object-cover"
                      />
                      <div>
                        <b>{category.name}</b>
                        {category.description && (
                          <p className="text-xs text-black/45 line-clamp-1">
                            {category.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="text-black/60">{category.slug}</td>
                  <td>{category.order}</td>
                  <td>
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                        category.active
                          ? "bg-green-50 text-green-700"
                          : "bg-gray-100 text-black/50"
                      }`}
                    >
                      {category.active ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="pr-4">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => show(category)}
                        className="rounded-xl border p-2 transition hover:bg-[#f9eef1]"
                        aria-label={`Edit ${category.name}`}
                      >
                        <Edit3 size={16} />
                      </button>
                      <button
                        onClick={() => remove(category._id)}
                        className="rounded-xl border p-2 text-red-600 transition hover:bg-red-50"
                        aria-label={`Delete ${category.name}`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {items.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-10 text-center text-black/50">
                    No categories yet. Add your first category.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile cards */}
      <div className="mt-6 grid gap-4 lg:hidden">
        {items.map((category) => (
          <div
            key={category._id}
            className="overflow-hidden rounded-3xl border bg-white p-5 shadow-sm"
          >
            <div className="flex items-start gap-3">
              <img
                src={category.image || "/images/placeholder.svg"}
                alt={category.name}
                className="h-16 w-16 shrink-0 rounded-xl bg-[#f5edef] object-cover"
              />
              <div className="flex-1 min-w-0">
                <b className="block truncate">{category.name}</b>
                <p className="text-xs text-black/45">{category.slug}</p>
                {category.description && (
                  <p className="mt-1 text-xs text-black/55 line-clamp-2">
                    {category.description}
                  </p>
                )}
                <div className="mt-2 flex items-center gap-2">
                  <span
                    className={`rounded-full px-2 py-1 text-[11px] font-bold ${
                      category.active
                        ? "bg-green-50 text-green-700"
                        : "bg-gray-100 text-black/50"
                    }`}
                  >
                    {category.active ? "Active" : "Inactive"}
                  </span>
                  <span className="text-xs text-black/40">Order: {category.order}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => show(category)}
                  className="rounded-xl border p-2 transition hover:bg-[#f9eef1]"
                  aria-label={`Edit ${category.name}`}
                >
                  <Edit3 size={16} />
                </button>
                <button
                  onClick={() => remove(category._id)}
                  className="rounded-xl border p-2 text-red-600 transition hover:bg-red-50"
                  aria-label={`Delete ${category.name}`}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
        {items.length === 0 && (
          <div className="rounded-3xl border border-dashed p-10 text-center text-black/50">
            No categories yet. Add your first category.
          </div>
        )}
      </div>

      {open && (
        <div className="fixed inset-0 z-[90] grid place-items-center bg-black/60 p-4">
          <form
            onSubmit={save}
            className="max-h-[94vh] w-full max-w-5xl overflow-y-auto rounded-[32px] bg-white p-6 sm:p-8"
          >
            <div className="mb-6 flex justify-between">
              <div>
                <p className="eyebrow">Catalog</p>
                <h2 className="font-serif text-3xl">
                  {editing ? "Edit category" : "Create category"}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full border p-2"
              >
                <X />
              </button>
            </div>

            <div className="grid gap-7 lg:grid-cols-[1fr_420px]">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="sm:col-span-2">
                  Category name
                  <input
                    required
                    className="input mt-1"
                    value={form.name}
                    onChange={(e) => {
                      const name = e.target.value;
                      setForm({ ...form, name });
                      if (!editing || form.slug === createSlug(form.name)) {
                        setForm((f) => ({ ...f, name, slug: createSlug(name) }));
                      }
                    }}
                  />
                </label>
                <label>
                  Slug
                  <input
                    className="input mt-1"
                    placeholder="Created automatically"
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                  />
                </label>
                <label>
                  Display order
                  <input
                    type="number"
                    className="input mt-1"
                    value={form.order}
                    onChange={(e) =>
                      setForm({ ...form, order: Number(e.target.value) })
                    }
                  />
                </label>
                <label className="sm:col-span-2">
                  Description
                  <textarea
                    className="input mt-1 min-h-24"
                    value={form.description}
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                  />
                </label>
                <label className="flex items-center gap-2 pt-6 sm:col-span-2">
                  <input
                    type="checkbox"
                    checked={form.active}
                    onChange={(e) =>
                      setForm({ ...form, active: e.target.checked })
                    }
                  />
                  Active category
                </label>
              </div>

              <div className="rounded-3xl border bg-[#fff8f8] p-4">
                <div className="mb-3 flex items-center gap-2">
                  <ImageIcon size={18} />
                  <b>Category image library</b>
                </div>
                <img
                  src={form.image || "/images/placeholder.svg"}
                  alt="Preview"
                  className="mb-4 aspect-[16/8] w-full rounded-2xl object-cover"
                />
                <div className="grid max-h-[360px] grid-cols-2 gap-2 overflow-y-auto">
                  {images.map((img) => (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setForm({ ...form, image: img.src })}
                      className={`overflow-hidden rounded-xl border-2 transition ${
                        form.image === img.src
                          ? "border-[#9f4f64] shadow-md"
                          : "border-transparent hover:border-[#e4bdc8]"
                      }`}
                      title={img.label}
                    >
                      <img
                        src={img.src}
                        alt={img.label}
                        className="aspect-[16/9] w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
                {images.length === 0 && (
                  <p className="mt-3 text-xs text-black/45">
                    No images found. Add PNG, JPG, WEBP, GIF or SVG files inside
                    <b className="block mt-1">public/images/categories</b>
                    and refresh this page.
                  </p>
                )}
              </div>
            </div>

            {message && (
              <p className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
                {message}
              </p>
            )}

            <div className="mt-6 flex justify-end gap-3 border-t pt-5">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="btn btn-light"
              >
                Cancel
              </button>
              <button disabled={busy} className="btn btn-primary">
                {busy
                  ? "Saving..."
                  : editing
                    ? "Update Category"
                    : "Add Category"}
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
