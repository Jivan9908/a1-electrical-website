import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { services } from "@/config/site";

export const metadata: Metadata = { title: "Electrical Services in Sacramento", description: "Residential and commercial electrical services from A1 Electrical in Greater Sacramento." };

export default function ServicesPage() {
  return <>
    <section className="navy-noise overflow-hidden text-white"><div className="container grid min-h-[620px] items-center gap-14 py-20 lg:grid-cols-[.85fr_1.15fr]"><div><p className="eyebrow mb-7">Residential & Commercial</p><h1 className="display">Electrical solutions for the way you live and work.</h1><p className="body-large mt-7 max-w-xl text-slate-300">From troubleshooting to major upgrades, our team brings clear communication and quality workmanship to every property.</p></div><div className="relative min-h-[460px] overflow-hidden rounded-[24px]"><Image src="/images/a1-source/team-with-service-vans.jpg" alt="A1 Electrical team with company service vehicles" fill priority className="object-cover" sizes="(max-width:1024px) 100vw,58vw" /></div></div></section>
    <section className="py-28"><div className="container"><div className="grid gap-6 md:grid-cols-2">{services.map((service, index) => <Link href={`/services/${service.slug}`} key={service.slug} className={`image-group group relative overflow-hidden rounded-[22px] ${index === 0 || index === 3 ? "min-h-[520px]" : "min-h-[400px]"}`}><Image src={service.image} alt={service.name} fill className="image-zoom object-cover" sizes="(max-width:768px) 100vw,50vw" /><div className="absolute inset-0 bg-gradient-to-t from-[#061225]/90 via-[#061225]/5 to-transparent" /><div className="absolute bottom-0 p-8 text-white md:p-10"><h2 className="text-3xl font-semibold tracking-[-.035em]">{service.name}</h2><p className="mt-3 max-w-lg leading-7 text-slate-200">{service.short}</p><span className="mt-5 inline-block border-b border-white/70 pb-1 text-sm font-bold">Explore service</span></div></Link>)}</div></div></section>
  </>;
}
