"use client";

import Link from "next/link";
import { ChevronDown, Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "@/stores/cart";

const menus = [
  { name: "Face", href: "/shop?category=Face", items: ["Foundation", "Concealer", "Primer", "Blush", "Highlighter", "Setting Powder"] },
  { name: "Eyes", href: "/shop?category=Eyes", items: ["Eyeshadow", "Mascara", "Eyeliner", "Brow Definer", "Eye Bundles"] },
  { name: "Lips", href: "/shop?category=Lips", items: ["Matte Lipstick", "Liquid Lipstick", "Lip Base", "Lip Gloss", "Lip Pencil"] },
  { name: "Tools", href: "/shop?category=Tools", items: ["Brush Sets", "Beauty Sponges", "Applicators", "Accessories"] },
  { name: "Collections", href: "/shop", items: ["New Drop", "Best Sellers", "Bundles", "Limited Edition"] },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const count = useCart((s) => s.items.reduce((total, item) => total + item.quantity, 0));

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div className="announcement"><div className="announcement-track"><span>NEW DROP · VELVET LIP CLOUD</span><span>FREE DELIVERY ABOVE RS. 5,000</span><span>CASH ON DELIVERY ACROSS PAKISTAN</span><span>NEW DROP · VELVET LIP CLOUD</span></div></div>
      <header className="site-header">
        <div className="container header-main">
          <button className="header-icon lg:hidden" onClick={() => setOpen((v) => !v)} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
          <div className="hidden items-center gap-2 lg:flex"><Search size={18}/><span className="text-xs font-bold uppercase tracking-[.12em]">Search</span></div>
          <Link href="/" className="brand-lockup" aria-label="Rabia Beauty home"><span>RABIA</span><small>BEAUTY</small></Link>
          <div className="header-actions">
            <Link href="/wishlist" className="header-icon hidden sm:grid" aria-label="Wishlist"><Heart size={19}/></Link>
            <Link href="/login" className="header-icon" aria-label="Account"><User size={19}/></Link>
            <Link href="/cart" className="header-icon relative" aria-label="Cart"><ShoppingBag size={20}/>{mounted && count > 0 && <span className="cart-count">{count}</span>}</Link>
          </div>
        </div>
        <nav className={`desktop-nav hidden lg:flex`}>
          <Link href="/shop?sort=newest">New Drop</Link>
          {menus.map((menu) => (
            <div key={menu.name} className="mega-trigger">
              <Link href={menu.href}>{menu.name}<ChevronDown size={13}/></Link>
              <div className="mega-panel">
                <div>
                  <p className="mega-kicker">Shop {menu.name}</p>
                  <h3>Find your next beauty essential.</h3>
                  <p>Curated formulas, flattering shades and polished finishes for every routine.</p>
                </div>
                <div className="mega-links">{menu.items.map((item) => <Link key={item} href={`/shop?search=${encodeURIComponent(item)}`}>{item}<span>→</span></Link>)}</div>
                <Link className="mega-feature" href={menu.href}><span>RABIA EDIT</span><strong>{menu.name} essentials</strong><em>Explore collection →</em></Link>
              </div>
            </div>
          ))}
          <Link href="/about">Our Story</Link>
        </nav>
        {open && (
          <div className="mobile-nav lg:hidden">
            <div className="container py-4">
              <Link onClick={() => setOpen(false)} href="/shop?sort=newest" className="mobile-main-link">New Drop</Link>
              {menus.map((menu) => <details key={menu.name}><summary>{menu.name}<ChevronDown size={16}/></summary><div>{menu.items.map((item) => <Link onClick={() => setOpen(false)} key={item} href={`/shop?search=${encodeURIComponent(item)}`}>{item}</Link>)}</div></details>)}
              <Link onClick={() => setOpen(false)} href="/about" className="mobile-main-link">Our Story</Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
