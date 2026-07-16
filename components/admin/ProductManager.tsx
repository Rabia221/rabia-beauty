"use client";

import {
  Check,
  Edit3,
  ImageIcon,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import Pagination from "./Pagination";
import { DEFAULT_PRODUCT_IMAGE } from "@/lib/product-images";

type ProductImageOption = { src: string; label: string; filename: string };

type Product = {
  _id: string;
  name: string;
  slug: string;
  sku?: string;
  category: string;
  brand: string;
  price: number;
  compareAtPrice?: number;
  stock: number;
  status: "active" | "draft" | "archived";
  featured: boolean;
  images: string[];
  shortDescription: string;
  description: string;
};

type ProductForm = Omit<Product, "_id">;

const blankProduct = (): ProductForm => ({
  name: "",
  slug: "",
  sku: "",
  category: "Face",
  brand: "Rabia Beauty",
  price: 0,
  compareAtPrice: 0,
  stock: 0,
  status: "active",
  featured: false,
  images: [],
  shortDescription: "",
  description: "",
});

function createSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function ProductManager({
  initial,
  imageLibrary,
}: {
  initial: Product[];
  imageLibrary: ProductImageOption[];
}) {
  const [items, setItems] = useState(initial);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [form, setForm] = useState<ProductForm>(blankProduct());
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 8;

  const filtered = useMemo(
    () =>
      items.filter((product) =>
        `${product.name} ${product.category} ${product.sku ?? ""}`
          .toLowerCase()
          .includes(query.toLowerCase()),
      ),
    [items, query],
  );

  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const visibleProducts = filtered.slice((page - 1) * pageSize, page * pageSize);

  function show(product?: Product) {
    setEditing(product ?? null);
    setMessage("");
    setForm(
      product
        ? {
            name: product.name ?? "",
            slug: product.slug ?? "",
            sku: product.sku ?? "",
            category: product.category ?? "Face",
            brand: product.brand ?? "Rabia Beauty",
            price: Number(product.price ?? 0),
            compareAtPrice: Number(product.compareAtPrice ?? 0),
            stock: Number(product.stock ?? 0),
            status: product.status ?? "active",
            featured: Boolean(product.featured),
            images: product.images?.length > 0 ? [...product.images] : [],
            shortDescription: product.shortDescription ?? "",
            description: product.description ?? "",
          }
        : blankProduct(),
    );
    setOpen(true);
  }

  function toggleImage(src: string) {
    setForm((current) => {
      const exists = current.images.includes(src);
      if (exists) {
        const next = current.images.filter((image) => image !== src);
        return { ...current, images: next };
      }
      return { ...current, images: [src, ...current.images.filter((image) => image && image !== src)] };
    });
  }

  function makePrimary(src: string) {
    setForm((current) => ({
      ...current,
      images: [src, ...current.images.filter((image) => image !== src)],
    }));
  }

  async function save(event: React.FormEvent) {
    event.preventDefault();
    setMessage("");

    if (!form.images[0]) {
      setMessage("Please select a product image from the image library.");
      return;
    }

    setBusy(true);
    try {
      const url = editing ? `/api/products/${editing._id}` : "/api/products";
      const response = await fetch(url, {
        method: editing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          slug: form.slug || createSlug(form.name),
          images: form.images,
          variants: [],
        }),
      });
      const data = await response.json();

      if (!response.ok) {
        setMessage(data.error || "Product could not be saved.");
        return;
      }

      setItems((current) =>
        editing
          ? current.map((product) =>
              product._id === editing._id ? data : product,
            )
          : [data, ...current],
      );
      setOpen(false);
      setEditing(null);
      setForm(blankProduct());
    } catch {
      setMessage("Network error. Please check the development server.");
    } finally {
      setBusy(false);
    }
  }

  async function remove(id: string) {
    if (!confirm("Delete this product permanently?")) return;
    const response = await fetch(`/api/products/${id}`, { method: "DELETE" });
    if (!response.ok) {
      alert("Product could not be deleted.");
      return;
    }
    setItems((current) => current.filter((product) => product._id !== id));
  }

  return (
    <>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-3.5" size={18} />
          <input
            value={query}
            onChange={(event) => { setQuery(event.target.value); setPage(1); }}
            className="input pl-11"
            placeholder="Search name, SKU or category"
          />
        </div>
        <button onClick={() => show()} className="btn btn-primary">
          <Plus size={18} /> Add Product
        </button>
      </div>

      <div className="overflow-hidden rounded-3xl border bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-[#faf7f8] text-xs uppercase tracking-wider text-black/45">
              <tr>
                <th className="p-4">Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th className="pr-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {visibleProducts.map((product) => (
                <tr key={product._id} className="border-t hover:bg-[#fffafb]">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={product.images?.[0] || DEFAULT_PRODUCT_IMAGE}
                        alt={product.name}
                        className="h-14 w-14 rounded-xl bg-[#f5edef] object-cover"
                      />
                      <div>
                        <b>{product.name}</b>
                        <p className="text-xs text-black/45">
                          {product.sku || product.slug}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td>{product.category}</td>
                  <td>Rs. {product.price?.toLocaleString()}</td>
                  <td>
                    <span
                      className={product.stock < 10 ? "font-bold text-red-600" : ""}
                    >
                      {product.stock}
                    </span>
                  </td>
                  <td>
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                        product.status === "active"
                          ? "bg-green-50 text-green-700"
                          : "bg-gray-100"
                      }`}
                    >
                      {product.status}
                    </span>
                  </td>
                  <td className="pr-4">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => show(product)}
                        className="rounded-xl border p-2 transition hover:bg-[#f9eef1]"
                        aria-label={`Edit ${product.name}`}
                      >
                        <Edit3 size={16} />
                      </button>
                      <button
                        onClick={() => remove(product._id)}
                        className="rounded-xl border p-2 text-red-600 transition hover:bg-red-50"
                        aria-label={`Delete ${product.name}`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {visibleProducts.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-10 text-center text-black/50">
                    No products found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <Pagination page={page} pages={pages} onChange={setPage} />
      </div>

      {open && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/55 p-3 sm:p-5">
          <form
            onSubmit={save}
            className="max-h-[94vh] w-full max-w-5xl overflow-y-auto rounded-3xl bg-white p-5 shadow-2xl sm:p-7"
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow">Catalog</p>
                <h2 className="font-serif text-3xl">
                  {editing ? "Edit product" : "Add new product"}
                </h2>
                <p className="mt-1 text-sm text-black/55">
                  Select one or more images directly from public/images/products. No URL is required.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full border p-2"
                aria-label="Close product form"
              >
                <X />
              </button>
            </div>

            <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_360px]">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="sm:col-span-2">
                  Product name
                  <input
                    required
                    className="input mt-1"
                    value={form.name}
                    onChange={(event) =>
                      setForm({ ...form, name: event.target.value })
                    }
                  />
                </label>
                <label>
                  Slug
                  <input
                    className="input mt-1"
                    placeholder="Created automatically"
                    value={form.slug}
                    onChange={(event) =>
                      setForm({ ...form, slug: event.target.value })
                    }
                  />
                </label>
                <label>
                  SKU
                  <input
                    className="input mt-1"
                    value={form.sku || ""}
                    onChange={(event) =>
                      setForm({ ...form, sku: event.target.value })
                    }
                  />
                </label>
                <label>
                  Category
                  <select
                    className="input mt-1"
                    value={form.category}
                    onChange={(event) =>
                      setForm({ ...form, category: event.target.value })
                    }
                  >
                    <option>Face</option>
                    <option>Lips</option>
                    <option>Eyes</option>
                    <option>Tools</option>
                  </select>
                </label>
                <label>
                  Brand
                  <input
                    className="input mt-1"
                    value={form.brand}
                    onChange={(event) =>
                      setForm({ ...form, brand: event.target.value })
                    }
                  />
                </label>
                <label>
                  Price
                  <input
                    type="number"
                    min="0"
                    required
                    className="input mt-1"
                    value={form.price}
                    onChange={(event) =>
                      setForm({ ...form, price: Number(event.target.value) })
                    }
                  />
                </label>
                <label>
                  Compare price
                  <input
                    type="number"
                    min="0"
                    className="input mt-1"
                    value={form.compareAtPrice || 0}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        compareAtPrice: Number(event.target.value),
                      })
                    }
                  />
                </label>
                <label>
                  Stock
                  <input
                    type="number"
                    min="0"
                    required
                    className="input mt-1"
                    value={form.stock}
                    onChange={(event) =>
                      setForm({ ...form, stock: Number(event.target.value) })
                    }
                  />
                </label>
                <label>
                  Status
                  <select
                    className="input mt-1"
                    value={form.status}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        status: event.target.value as Product["status"],
                      })
                    }
                  >
                    <option value="active">Active</option>
                    <option value="draft">Draft</option>
                    <option value="archived">Archived</option>
                  </select>
                </label>
                <label className="sm:col-span-2">
                  Short description
                  <textarea
                    required
                    className="input mt-1 min-h-20"
                    value={form.shortDescription}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        shortDescription: event.target.value,
                      })
                    }
                  />
                </label>
                <label className="sm:col-span-2">
                  Full description
                  <textarea
                    required
                    className="input mt-1 min-h-28"
                    value={form.description}
                    onChange={(event) =>
                      setForm({ ...form, description: event.target.value })
                    }
                  />
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(event) =>
                      setForm({ ...form, featured: event.target.checked })
                    }
                  />
                  Featured product
                </label>
              </div>

              <div>
                <div className="sticky top-0 rounded-3xl border bg-[#fffafb] p-4">
                  <div className="mb-4 flex items-center gap-2">
                    <ImageIcon size={18} />
                    <div>
                      <h3 className="font-bold">Product image library</h3>
                      <p className="text-xs text-black/50">
                        Live files from public/images/products
                      </p>
                    </div>
                  </div>

                  <div className="mb-4 overflow-hidden rounded-2xl border bg-white">
                    <img
                      src={form.images[0] || DEFAULT_PRODUCT_IMAGE}
                      alt="Selected product preview"
                      className="aspect-square w-full object-cover"
                    />
                  </div>

                  <div className="mb-4 rounded-2xl border bg-white p-3">
                    <p className="mb-2 text-xs font-bold uppercase tracking-wider text-black/45">
                      Selected images ({form.images.length})
                    </p>
                    <div className="flex gap-2 overflow-x-auto pb-1">
                      {form.images.map((src) => (
                        <button
                          key={src}
                          type="button"
                          onClick={() => makePrimary(src)}
                          className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 ${
                            form.images[0] === src ? "border-[#9f4f64]" : "border-transparent"
                          }`}
                          title="Click to make primary image"
                        >
                          <img src={src} alt="Selected product" className="h-full w-full object-cover" />
                        </button>
                      ))}
                    </div>
                    <p className="mt-2 text-[11px] text-black/45">
                      Click a selected thumbnail to make it the primary product image.
                    </p>
                  </div>

                  {imageLibrary.length === 0 ? (
                    <div className="rounded-2xl border border-dashed p-5 text-center text-sm text-black/50">
                      No images found. Add PNG, JPG, WEBP, GIF or SVG files inside
                      <b className="block mt-1">public/images/products</b>
                      and refresh this page.
                    </div>
                  ) : (
                  <div className="grid max-h-[420px] grid-cols-3 gap-2 overflow-y-auto pr-1">
                    {imageLibrary.map((image) => {
                      const selected = form.images.includes(image.src);
                      const primary = form.images[0] === image.src;
                      return (
                        <button
                          key={image.src}
                          type="button"
                          onClick={() => toggleImage(image.src)}
                          title={image.label}
                          className={`relative overflow-hidden rounded-xl border-2 bg-white transition hover:-translate-y-0.5 ${
                            selected
                              ? "border-[#9f4f64] shadow-md"
                              : "border-transparent hover:border-[#e4bdc8]"
                          }`}
                        >
                          <img
                            src={image.src}
                            alt={image.label}
                            className="aspect-square w-full object-cover"
                          />
                          {selected && (
                            <span className="absolute right-1 top-1 rounded-full bg-[#9f4f64] p-1 text-white">
                              <Check size={12} />
                            </span>
                          )}
                          {primary && (
                            <span className="absolute bottom-1 left-1 rounded-full bg-black/75 px-2 py-0.5 text-[10px] font-bold text-white">
                              Primary
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                  )}
                </div>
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
                    ? "Update Product"
                    : "Add Product"}
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
