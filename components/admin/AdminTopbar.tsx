"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  ChevronDown,
  ExternalLink,
  Menu,
  Search,
  Sparkles,
} from "lucide-react";

const labels: Record<string, string> = {
  "/admin": "Dashboard",
  "/admin/products": "Products",
  "/admin/categories": "Categories",
  "/admin/brands": "Brands",
  "/admin/inventory": "Inventory",
  "/admin/orders": "Orders",
  "/admin/customers": "Customers",
  "/admin/reviews": "Reviews",
  "/admin/coupons": "Coupons",
  "/admin/banners": "Banners",
  "/admin/content": "Content CMS",
  "/admin/analytics": "Analytics",
  "/admin/settings": "Settings",
};

function getCurrentLabel(pathname: string) {
  const exact = labels[pathname];
  if (exact) return exact;
  const key = Object.keys(labels)
    .filter((item) => item !== "/admin")
    .find((item) => pathname.startsWith(item));
  return key ? labels[key] : "Admin Panel";
}

export default function AdminTopbar({ onOpenSidebar }: { onOpenSidebar: () => void }) {
  const pathname = usePathname();
  const title = getCurrentLabel(pathname);

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center gap-3 border-b border-[#eadfe1] bg-white/90 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={onOpenSidebar}
        className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-[#eadfe1] bg-white text-[#21181b] shadow-sm transition hover:border-[#d7bbc0] hover:bg-[#fff8f8] lg:hidden"
        aria-label="Open sidebar"
      >
        <Menu size={21} />
      </button>

      <div className="min-w-0">
        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#a38389]">
          <Sparkles size={13} />
          Rabia Beauty
        </div>
        <h2 className="truncate font-serif text-xl font-semibold text-[#21181b] sm:text-2xl">{title}</h2>
      </div>

      <div className="ml-auto hidden w-full max-w-md items-center md:flex">
        <label className="relative w-full">
          <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9c858a]" size={18} />
          <input
            type="search"
            placeholder="Search products, orders, customers…"
            className="h-11 w-full rounded-2xl border border-[#eadfe1] bg-[#fbf7f8] pl-11 pr-4 text-sm outline-none transition placeholder:text-[#ae9ca0] focus:border-[#c98894] focus:bg-white focus:ring-4 focus:ring-[#b76e79]/10"
          />
        </label>
      </div>

      <Link
        href="/"
        target="_blank"
        className="hidden h-11 items-center gap-2 rounded-2xl border border-[#eadfe1] bg-white px-4 text-sm font-semibold text-[#4d3d41] shadow-sm transition hover:border-[#d7bbc0] hover:bg-[#fff8f8] sm:flex"
      >
        View store <ExternalLink size={16} />
      </Link>

      <button
        type="button"
        className="relative grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-[#eadfe1] bg-white text-[#4d3d41] shadow-sm transition hover:border-[#d7bbc0] hover:bg-[#fff8f8]"
        aria-label="Notifications"
      >
        <Bell size={19} />
        <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-[#c85f72] ring-2 ring-white" />
      </button>

      <button
        type="button"
        className="flex h-11 shrink-0 items-center gap-2 rounded-2xl border border-[#eadfe1] bg-white p-1.5 pr-2 shadow-sm transition hover:border-[#d7bbc0]"
        aria-label="Admin account menu"
      >
        <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-[#d99aa5] to-[#9a4f5d] text-xs font-bold text-white">
          RS
        </span>
        <span className="hidden text-left xl:block">
          <span className="block text-xs font-bold leading-tight text-[#2b2023]">Rabia</span>
          <span className="block text-[10px] leading-tight text-[#9a858a]">Super Admin</span>
        </span>
        <ChevronDown size={14} className="hidden text-[#9a858a] xl:block" />
      </button>
    </header>
  );
}
