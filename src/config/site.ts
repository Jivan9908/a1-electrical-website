export const site = {
  name: "A1 Electrical Inc.", phone: "(916) 482-3400", phoneHref: "+19164823400",
  email: "Info@A1electrical.net", license: "909430", founded: 2008,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.a1electricalinc.com",
} as const;

export const services = [
  { slug: "electrical-repairs", name: "Electrical Repairs", short: "Clear diagnosis and dependable repair for homes and businesses.", image: "/images/a1-source/electrician-panel-service.png" },
  { slug: "panel-upgrades", name: "Electrical Panel Upgrades", short: "Replace, repair, or modernize your electrical system for today’s demands.", image: "/images/a1-source/panel-upgrade-project.webp" },
  { slug: "ev-chargers", name: "EV Charger Installation", short: "Convenient home and commercial charging solutions.", image: "/images/a1-source/ev-charger-consultation.jpg" },
  { slug: "commercial-electrical-services", name: "Commercial Electrical", short: "Reliable electrical work that keeps your business moving.", image: "/images/a1-source/commercial-data-rack.webp" },
  { slug: "generators", name: "Whole-Home Generators", short: "Backup power solutions planned around your property.", image: "/images/generated-services/whole-home-generator.jpg" },
  { slug: "lighting", name: "Lighting Installation", short: "Thoughtful indoor and outdoor lighting installation.", image: "/images/generated-services/lighting-installation.jpg" },
  { slug: "rewiring", name: "Rewiring & Remodeling", short: "Electrical improvements for renovations and older properties.", image: "/images/generated-services/rewiring-remodeling.jpg" },
  { slug: "custom-projects", name: "Custom Electrical Projects", short: "Practical planning for unique electrical needs.", image: "/images/generated-services/custom-electrical-projects.jpg" },
] as const;

export const serviceAreas = ["Sacramento", "Roseville", "Rocklin", "Folsom", "Elk Grove", "Davis", "Woodland", "Auburn", "Placerville", "Fairfield", "Vacaville", "Stockton", "Lodi", "Modesto", "Chico"];
export const nav = [["Home", "/"], ["Services", "/services"], ["SMUD Rebates", "/smud-rebates"], ["Projects", "/projects"], ["About", "/about"], ["Contact", "/contact"]] as const;
