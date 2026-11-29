"use client";

import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import { useState } from "react";

const points = [
  { name: "Electrical Panel", x: "16%", y: "57%", href: "/services/panel-upgrades", text: "Modernize capacity and prepare your home for today’s electrical demands." },
  { name: "EV Charger", x: "40%", y: "72%", href: "/services/ev-chargers", text: "Convenient charging installed around your vehicle, panel, and property." },
  { name: "Interior Lighting", x: "63%", y: "36%", href: "/services/lighting", text: "Lighting planned for comfort, function, and the way each room is used." },
  { name: "Exterior Lighting", x: "83%", y: "50%", href: "/services/lighting", text: "Thoughtful illumination for entries, paths, outdoor living, and security." },
  { name: "Backup Power", x: "76%", y: "76%", href: "/services/generators", text: "A generator solution designed around your property and essential loads." },
];

function PropertyDetails({ item }: { item: (typeof points)[number] }) {
  return <>
    <p className="text-xs font-bold uppercase tracking-[.18em] text-[#e30613]">Explore your property</p>
    <h3 className="mt-3 text-2xl font-semibold tracking-[-.03em]">{item.name}</h3>
    <p className="mt-3 leading-7 text-slate-600">{item.text}</p>
    <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3"><Link href={item.href} className="text-link text-sm">Learn more</Link><Link href="/request-estimate" className="text-sm font-bold text-[#e30613]">Request an estimate</Link></div>
  </>;
}

export function InteractiveProperty() {
  const [active, setActive] = useState(0);
  const item = points[active];
  return <div className="overflow-hidden rounded-[24px] bg-[#07162c] shadow-[0_30px_80px_rgba(7,22,44,.2)]">
    <div className="relative min-h-[540px] md:min-h-[570px]">
      <Image src="/images/property-guide.jpg" alt="Illustrative modern residential property" fill className="object-cover" sizes="(max-width:1024px) 100vw,1280px" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#07162c]/45 via-transparent to-[#07162c]/10" />
      {points.map((point, index) => <button key={point.name} onClick={() => setActive(index)} style={{ left: point.x, top: point.y }} className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full p-1 transition ${active === index ? "scale-110" : "hover:scale-105"}`} aria-label={`Explore ${point.name}`} aria-pressed={active === index}><span className={`grid h-11 w-11 place-items-center rounded-full border-[5px] border-white shadow-xl transition ${active === index ? "bg-[#e30613] text-white" : "bg-[#07162c] text-white"}`}><Plus size={17} /></span></button>)}
      <div className="absolute bottom-8 right-8 hidden w-[390px] rounded-2xl bg-white/96 p-8 shadow-2xl backdrop-blur md:block">
        <PropertyDetails item={item} />
      </div>
    </div>
    <div className="bg-white p-6 md:hidden">
      <PropertyDetails item={item} />
    </div>
    <div className="flex snap-x gap-3 overflow-x-auto p-4 md:hidden">{points.map((p, i) => <button key={p.name} onClick={() => setActive(i)} className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold ${active === i ? "bg-[#e30613] text-white" : "bg-white/10 text-white"}`}>{p.name}</button>)}</div>
  </div>;
}
