import Image from "next/image";
import Link from "next/link";
import { nav, services, site } from "@/config/site";

export function Footer() {
  return <footer className="bg-[#061225] text-white">
    <div className="container grid gap-14 py-20 lg:grid-cols-[1.4fr_.8fr_1fr_1fr]">
      <div><div className="relative h-[72px] w-[235px]"><Image src="/brand/a1-electrical-logo-white.png" alt="A1 Electrical" fill className="object-contain object-left" sizes="235px" /></div><p className="mt-7 max-w-sm leading-7 text-slate-300">Dependable residential and commercial electrical work throughout Greater Sacramento.</p><a href={`tel:${site.phoneHref}`} className="mt-7 inline-block text-2xl font-semibold">{site.phone}</a></div>
      <div><p className="mb-6 text-xs font-bold uppercase tracking-[.2em] text-slate-500">Company</p><div className="grid gap-3 text-slate-300">{nav.slice(1).map(([label, href]) => <Link key={href} href={href} className="hover:text-white">{label}</Link>)}</div></div>
      <div><p className="mb-6 text-xs font-bold uppercase tracking-[.2em] text-slate-500">Services</p><div className="grid gap-3 text-slate-300">{services.slice(0, 5).map(s => <Link href={`/services/${s.slug}`} key={s.slug} className="hover:text-white">{s.name}</Link>)}</div></div>
      <div><p className="mb-6 text-xs font-bold uppercase tracking-[.2em] text-slate-500">Contact</p><a href={`mailto:${site.email}`} className="text-slate-300 hover:text-white">{site.email}</a><p className="mt-3 text-slate-300">Sacramento, California</p><p className="mt-5 text-sm text-slate-500">Monday–Friday<br />7:00 AM–3:30 PM</p><p className="mt-5 text-sm text-slate-500">CSLB #{site.license}</p></div>
    </div>
    <div className="border-t border-white/8"><div className="container flex flex-wrap justify-between gap-5 py-7 text-sm text-slate-500"><p>© 2026 A1 Electrical Inc.</p><div className="flex gap-6"><Link href="/privacy-policy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/accessibility">Accessibility</Link></div></div></div>
  </footer>;
}
