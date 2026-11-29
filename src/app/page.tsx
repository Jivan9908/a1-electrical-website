import Image from "next/image";
import Link from "next/link";
import { Check, Phone, Quote } from "lucide-react";
import { InteractiveProperty } from "@/components/home/InteractiveProperty";
import { EstimateForm } from "@/components/forms/EstimateForm";
import { serviceAreas, services, site } from "@/config/site";

export default function Home() {
  return <>
    <section className="navy-noise relative min-h-[720px] overflow-hidden text-white">
      <div className="absolute inset-y-0 right-0 hidden w-[59%] lg:block">
        <Image src="/images/a1-source/branded-panel-technician.png" alt="A1 Electrical technician working on a residential electrical panel" fill priority className="object-cover object-center" sizes="(max-width: 1023px) 100vw, 59vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07162c] via-[#07162c]/25 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07162c]/65 via-transparent to-transparent" />
      </div>
      <div className="container relative z-10 flex min-h-[720px] items-center py-24">
        <div className="max-w-[690px]">
          <p className="eyebrow mb-7 text-[#ff3642]">Sacramento&apos;s trusted electrical experts</p>
          <h1 className="display max-w-[680px]">Electrical work done with care, clarity, and experience.</h1>
          <p className="body-large mt-8 max-w-[570px] text-slate-300">From everyday repairs to major electrical upgrades, A1 Electrical brings dependable service to homes and businesses across Greater Sacramento.</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/request-estimate" className="btn btn-red">Request a Free Estimate</Link>
            <a href={`tel:${site.phoneHref}`} className="btn btn-ghost"><Phone size={18} /> {site.phone}</a>
          </div>
          <div className="mt-14 grid max-w-[650px] gap-6 border-t border-white/15 pt-7 sm:grid-cols-3">
            {["Family owned since 2008", `California License #${site.license}`, "Residential & Commercial"].map(item => <div key={item} className="flex items-start gap-3 text-sm font-semibold text-slate-200"><Check size={17} className="mt-0.5 shrink-0 text-[#ff3642]" />{item}</div>)}
          </div>
        </div>
      </div>
      <div className="relative h-[390px] lg:hidden"><Image src="/images/a1-source/branded-panel-technician.png" alt="A1 Electrical technician at an electrical panel" fill priority className="object-cover object-[65%_center]" sizes="(max-width: 1023px) 100vw, 59vw" /><div className="absolute inset-0 bg-gradient-to-b from-[#07162c] to-transparent" /></div>
    </section>

    <section className="py-28 lg:py-36">
      <div className="container">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div><p className="eyebrow mb-6">How we can help</p><h2 className="section-title max-w-[760px]">Electrical solutions built around your property.</h2></div>
          <Link href="/services" className="text-link self-start md:self-auto">Explore every service</Link>
        </div>
        <div className="mt-16 grid gap-5 lg:grid-cols-12 lg:grid-rows-2">
          <ServiceCard service={services[1]} className="lg:col-span-7 lg:row-span-2" featured />
          <ServiceCard service={services[2]} className="lg:col-span-5" />
          <ServiceCard service={services[0]} className="lg:col-span-5" />
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.slice(4, 8).map(service => <CompactServiceCard key={service.slug} service={service} />)}
        </div>
      </div>
    </section>

    <section className="bg-[#f4f6f8] py-28 lg:py-36">
      <div className="container">
        <div className="mb-14 grid gap-8 lg:grid-cols-[1fr_.75fr] lg:items-end"><div><p className="eyebrow mb-6">Interactive service guide</p><h2 className="section-title max-w-[760px]">See where better electrical makes a difference.</h2></div><p className="body-large text-slate-600">Explore common electrical solutions throughout a modern home. Select a marker to learn what A1 Electrical can help with.</p></div>
        <InteractiveProperty />
      </div>
    </section>

    <section className="py-28 lg:py-36">
      <div className="container grid items-center gap-16 lg:grid-cols-[1.05fr_.95fr]">
        <div className="relative min-h-[610px] overflow-hidden rounded-[24px] bg-slate-100"><Image src="/images/a1-source/founder-customer-conversation.png" alt="A1 Electrical founder speaking with a customer" fill className="object-cover object-center" sizes="(max-width:1024px) 100vw,52vw" /></div>
        <div className="lg:pl-8"><p className="eyebrow mb-6">Why A1 Electrical</p><h2 className="section-title">Built on experience. Committed to people.</h2><p className="body-large mt-7 text-slate-600">Founded by Kevin Petrosyan in 2008, A1 Electrical grew from a simple belief: customers deserve honest guidance, quality workmanship, and confidence that the job is being done right.</p>
          <div className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">{[["Honest guidance","Practical recommendations, clearly explained."],["Quality workmanship","Electrical work completed with care."],["Clear communication","Know what to expect from start to finish."],["Respect for your property","A clean, professional approach on every visit."]].map(([title, text]) => <div key={title}><h3 className="font-bold">{title}</h3><p className="mt-2 leading-6 text-slate-600">{text}</p></div>)}</div>
          <Link href="/about" className="text-link mt-10">Meet A1 Electrical</Link>
        </div>
      </div>
    </section>

    <section className="navy-noise py-28 text-white lg:py-36">
      <div className="container">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end"><div><p className="eyebrow mb-6">Real work by A1 Electrical</p><h2 className="section-title max-w-[750px]">A closer look at the details.</h2></div><Link href="/projects" className="text-link">View recent work</Link></div>
        <div className="mt-16 grid gap-5 md:grid-cols-12">
          <ProjectImage src="/images/a1-source/panel-upgrade-project.webp" alt="Completed electrical panel work by A1 Electrical" label="Panel work" className="md:col-span-5 md:row-span-2 md:min-h-[610px]" />
          <ProjectImage src="/images/a1-source/garage-ev-charger.png" alt="A1 Electrical EV charger installation" label="EV charging" className="md:col-span-7 md:min-h-[295px]" />
          <ProjectImage src="/images/a1-source/commercial-data-rack.webp" alt="Structured commercial wiring by A1 Electrical" label="Commercial wiring" className="md:col-span-7 md:min-h-[295px]" />
        </div>
      </div>
    </section>

    <section className="py-28 lg:py-36">
      <div className="container grid gap-16 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
        <div><p className="eyebrow mb-6">Trusted by local customers</p><h2 className="section-title">The details matter.</h2><p className="body-large mt-7 text-slate-600">Professionalism is more than the finished work. It is arriving prepared, communicating clearly, and respecting the property from start to finish.</p></div>
        <blockquote className="rounded-[24px] bg-[#f4f6f8] p-8 md:p-12"><Quote className="text-[#e30613]" size={36} /><p className="mt-7 text-[clamp(1.35rem,2.3vw,2rem)] font-medium leading-[1.45] tracking-[-.025em]">“Prompt responses from their admin team and the technician they sent was professional, did a clean job and answered all our questions.”</p><footer className="mt-8"><strong>Nazurah K.</strong><span className="ml-3 text-slate-500">EV Charger Installation</span></footer></blockquote>
      </div>
    </section>

    <section className="bg-[#f4f6f8] py-24">
      <div className="container grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center"><div><p className="eyebrow mb-6">Serving Greater Sacramento</p><h2 className="section-title">Local knowledge across the region.</h2><p className="body-large mt-6 max-w-xl text-slate-600">A1 Electrical serves homeowners and businesses throughout Sacramento and surrounding Northern California communities.</p><Link href="/service-areas" className="text-link mt-8">Explore service areas</Link></div><div className="flex flex-wrap gap-3">{serviceAreas.slice(0, 12).map(area => <span key={area} className="rounded-full bg-white px-5 py-3 text-sm font-semibold shadow-[0_6px_22px_rgba(15,23,42,.05)]">{area}</span>)}</div></div>
    </section>

    <section className="navy-noise py-24 text-white lg:py-32">
      <div className="container grid gap-14 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
        <div><p className="eyebrow mb-6">Start your project</p><h2 className="section-title">Request a free estimate.</h2><p className="body-large mt-6 max-w-md text-slate-300">Tell us what you need. A member of the A1 Electrical team will review your request and contact you directly.</p><div className="mt-10 space-y-5 text-slate-200"><p><span className="mr-3 font-bold text-[#ff3642]">01</span>Send your project details</p><p><span className="mr-3 font-bold text-[#ff3642]">02</span>Our team reviews the request</p><p><span className="mr-3 font-bold text-[#ff3642]">03</span>A manager contacts you</p></div><a href={`tel:${site.phoneHref}`} className="mt-10 inline-flex items-center gap-3 text-xl font-semibold"><Phone className="text-[#ff3642]" /> {site.phone}</a></div>
        <div className="rounded-[24px] bg-white p-6 text-[#0a1528] shadow-[0_35px_90px_rgba(0,0,0,.24)] md:p-10"><EstimateForm /></div>
      </div>
    </section>
  </>;
}

function ServiceCard({ service, className = "", featured = false }: { service: typeof services[number]; className?: string; featured?: boolean }) {
  return <Link href={`/services/${service.slug}`} className={`image-group relative min-h-[360px] overflow-hidden rounded-[22px] ${className}`}><Image src={service.image} alt={service.name} fill className="image-zoom object-cover" sizes={featured ? "(max-width:1024px) 100vw,58vw" : "(max-width:1024px) 100vw,42vw"} /><div className="absolute inset-0 bg-gradient-to-t from-[#061225]/90 via-[#061225]/12 to-transparent" /><div className="absolute inset-x-0 bottom-0 p-7 text-white md:p-9"><p className={`${featured ? "text-3xl md:text-4xl" : "text-2xl"} font-semibold tracking-[-.035em]`}>{service.name}</p><p className="mt-3 max-w-lg text-sm leading-6 text-slate-200 md:text-base">{service.short}</p></div></Link>;
}

function CompactServiceCard({ service }: { service: typeof services[number] }) {
  return <Link href={`/services/${service.slug}`} className="image-group relative min-h-[280px] overflow-hidden rounded-[22px] sm:min-h-[320px]"><Image src={service.image} alt={service.name} fill className="image-zoom object-cover" sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw" /><div className="absolute inset-0 bg-gradient-to-t from-[#061225]/90 via-[#061225]/12 to-transparent" /><div className="absolute inset-x-0 bottom-0 p-6 text-white"><p className="text-xl font-semibold tracking-[-.03em]">{service.name}</p><span className="mt-2 block text-sm font-semibold text-slate-200">View service</span></div></Link>;
}

function ProjectImage({ src, alt, label, className = "" }: { src: string; alt: string; label: string; className?: string }) {
  return <div className={`image-group relative min-h-[320px] overflow-hidden rounded-[22px] ${className}`}><Image src={src} alt={alt} fill className="image-zoom object-cover" sizes="(max-width:768px) 100vw,55vw" /><div className="absolute inset-0 bg-gradient-to-t from-[#061225]/75 via-transparent to-transparent" /><p className="absolute bottom-6 left-6 text-lg font-semibold">{label}</p></div>;
}
