import Link from "next/link";
import { Phone } from "lucide-react";
import { site } from "@/config/site";

export function MobileActionBar() {
  return (
    <div className="fixed inset-x-3 bottom-3 z-50 grid grid-cols-[.8fr_1.2fr] gap-2 rounded-2xl bg-[#07162c] p-2 shadow-[0_18px_45px_rgba(0,0,0,.3)] sm:hidden">
      <a
        href={`tel:${site.phoneHref}`}
        className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white text-sm font-bold text-[#07162c] shadow-[0_4px_14px_rgba(255,255,255,.18)] transition-colors hover:bg-[#eef3f9]"
      >
        <Phone className="text-[#e30613]" size={16} />
        Call
      </a>
      <Link
        href="/request-estimate"
        className="flex min-h-12 items-center justify-center rounded-xl bg-[#e30613] px-3 text-center text-sm font-bold text-white"
      >
        Free Estimate
      </Link>
    </div>
  );
}
