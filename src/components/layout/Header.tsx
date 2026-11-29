"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { nav, site } from "@/config/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const update = () => setScrolled(window.scrollY > 16); update(); window.addEventListener("scroll", update, { passive: true }); return () => window.removeEventListener("scroll", update); }, []);

  return (
    <header className={`sticky top-0 z-50 bg-[#07162c] text-white transition-all ${scrolled ? "shadow-[0_14px_35px_rgba(2,10,24,.18)]" : ""}`}>
      <div className={`container flex items-center justify-between gap-8 transition-all ${scrolled ? "h-[72px]" : "h-[88px]"}`}>
        <Link href="/" className="relative block h-[51px] w-[176px] shrink-0" aria-label="A1 Electrical home">
          <Image src="/brand/a1-electrical-logo-white.png" alt="A1 Electrical" fill priority className="object-contain object-left" sizes="176px" />
        </Link>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {nav.map(([label, href]) => <Link key={href} href={href} className="text-[14px] font-semibold text-white/78 transition hover:text-white">{label}</Link>)}
        </nav>
        <div className="flex items-center gap-4">
          <a href={`tel:${site.phoneHref}`} className="hidden items-center gap-2 text-sm font-bold text-white md:flex"><Phone size={16} className="text-[#ff3340]" />{site.phone}</a>
          <Link href="/request-estimate" className="btn btn-red hidden !min-h-11 !rounded-lg !px-5 text-sm xl:inline-flex">Free Estimate</Link>
          <button className="grid h-11 w-11 place-items-center rounded-lg bg-white/8 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && <div className="border-t border-white/10 bg-[#07162c] lg:hidden"><nav className="container flex flex-col py-5">{nav.map(([label, href]) => <Link onClick={() => setOpen(false)} key={href} href={href} className="border-b border-white/10 py-4 text-lg font-semibold">{label}</Link>)}<a href={`tel:${site.phoneHref}`} className="py-5 text-lg font-bold text-[#ff3340]">Call {site.phone}</a><Link onClick={() => setOpen(false)} href="/request-estimate" className="btn btn-red">Request a Free Estimate</Link></nav></div>}
    </header>
  );
}
