"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Boxes,
  ChevronLeft,
  ChevronRight,
  Cog,
  FileText,
  Gift,
  Image as ImageIcon,
  LayoutDashboard,
  Package,
  ShoppingBag,
  Sparkles,
  Star,
  Tags,
  Users,
  X,
} from "lucide-react";

export type AdminSidebarProps = {
  mobileOpen: boolean;
  collapsed: boolean;
  onCloseMobile: () => void;
  onToggleCollapsed: () => void;
};

const groups = [
  {
    label: "Overview",
    items: [
      { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
      { name: "Analytics", href: "/admin/analytics", icon: BarChart3 },
    ],
  },
  {
    label: "Catalog",
    items: [
      { name: "Products", href: "/admin/products", icon: Package },
      { name: "Categories", href: "/admin/categories", icon: Tags },
      { name: "Brands", href: "/admin/brands", icon: Sparkles },
      { name: "Inventory", href: "/admin/inventory", icon: Boxes },
      { name: "Reviews", href: "/admin/reviews", icon: Star },
    ],
  },
  {
    label: "Sales & Customers",
    items: [
      { name: "Orders", href: "/admin/orders", icon: ShoppingBag },
      { name: "Coupons", href: "/admin/coupons", icon: Gift },
      { name: "Customers", href: "/admin/customers", icon: Users },
    ],
  },
  {
    label: "Website",
    items: [
      { name: "Banners", href: "/admin/banners", icon: ImageIcon },
      { name: "Content CMS", href: "/admin/content", icon: FileText },
      { name: "Settings", href: "/admin/settings", icon: Cog },
    ],
  },
];

function isActive(pathname: string, href: string) {
  return href === "/admin" ? pathname === href : pathname.startsWith(href);
}

export default function AdminSidebar({
  mobileOpen,
  collapsed,
  onCloseMobile,
  onToggleCollapsed,
}: AdminSidebarProps) {
  const pathname = usePathname();

  return (
    <>
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col border-r border-white/10 bg-[#171214] text-white shadow-2xl transition-all duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        } ${collapsed ? "lg:w-[92px]" : "w-[286px] lg:w-[286px]"}`}
        aria-label="Admin sidebar"
      >
        <div className="flex h-20 shrink-0 items-center justify-between border-b border-white/10 px-5">
          <Link href="/admin" onClick={onCloseMobile} className="flex min-w-0 items-center gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#d99aa5] to-[#9a4f5d] font-serif text-lg font-bold shadow-lg shadow-[#b76e79]/20">
              RB
            </span>
            {!collapsed && (
              <span className="min-w-0">
                <span className="block truncate font-serif text-lg tracking-[0.16em]">RABIA</span>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.28em] text-white/45">
                  Beauty Admin
                </span>
              </span>
            )}
          </Link>
          <button
            type="button"
            onClick={onCloseMobile}
            className="rounded-xl p-2 text-white/65 transition hover:bg-white/10 hover:text-white lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <div className="admin-scrollbar flex-1 overflow-y-auto px-3 py-5">
          {groups.map((group) => (
            <section key={group.label} className="mb-6">
              {!collapsed && (
                <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.24em] text-white/30">
                  {group.label}
                </p>
              )}
              <nav className="space-y-1.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(pathname, item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onCloseMobile}
                      title={collapsed ? item.name : undefined}
                      className={`group relative flex min-h-11 items-center rounded-2xl transition-all ${
                        collapsed ? "justify-center px-3" : "justify-between px-3.5"
                      } ${
                        active
                          ? "bg-white text-[#1d1518] shadow-lg shadow-black/15"
                          : "text-white/65 hover:bg-white/[0.08] hover:text-white"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <Icon size={19} strokeWidth={active ? 2.4 : 1.8} className="shrink-0" />
                        {!collapsed && <span className="truncate text-sm font-semibold">{item.name}</span>}
                      </span>
                      {!collapsed && (
                        <ChevronRight
                          size={15}
                          className={`transition-transform ${active ? "opacity-70" : "opacity-0 group-hover:translate-x-0.5 group-hover:opacity-60"}`}
                        />
                      )}
                      {active && collapsed && (
                        <span className="absolute -right-3 h-6 w-1 rounded-full bg-[#d99aa5]" />
                      )}
                    </Link>
                  );
                })}
              </nav>
            </section>
          ))}
        </div>

        <div className="shrink-0 border-t border-white/10 p-3">
          <div className={`rounded-2xl bg-white/[0.06] ${collapsed ? "p-2" : "p-3"}`}>
            <div className={`flex items-center ${collapsed ? "justify-center" : "gap-3"}`}>
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#b76e79] text-sm font-bold">
                R
              </div>
              {!collapsed && (
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">Rabia Shafeeq</p>
                  <p className="truncate text-xs text-white/40">Super Admin</p>
                </div>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={onToggleCollapsed}
            className="mt-3 hidden w-full items-center justify-center gap-2 rounded-xl border border-white/10 py-2.5 text-xs font-semibold text-white/55 transition hover:bg-white/10 hover:text-white lg:flex"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <ChevronRight size={17} /> : <ChevronLeft size={17} />}
            {!collapsed && "Collapse menu"}
          </button>
        </div>
      </aside>

      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation overlay"
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={onCloseMobile}
        />
      )}
    </>
  );
}
