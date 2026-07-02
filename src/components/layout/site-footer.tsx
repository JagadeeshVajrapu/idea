import Link from "next/link";
import { ArrowRight, Mail, Phone, MapPin } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { BRAND } from "@/lib/brand";
import { WaveDivider } from "@/components/ui/wave-divider";

const cols = {
  Services: [
    { label: "Security Services", href: "/services/security-services" },
    { label: "Housekeeping", href: "/services/housekeeping" },
    { label: "Manpower Supply", href: "/services/manpower-supply" },
    { label: "Technical Services", href: "/services/technical-services" },
  ],
  Platform: [
    { label: "Book a Service", href: "/book" },
    { label: "Customer Login", href: "/auth/login" },
    { label: "Dashboard", href: "/portal" },
    { label: "Help Center", href: "#" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Industries", href: "/industries" },
    { label: "Contact", href: "/contact" },
    { label: "Careers", href: "#" },
  ],
};

export function SiteFooter() {
  return (
    <footer className="relative bg-[#0F172A] text-white">
      <WaveDivider flip className="text-[#0F172A] -mt-px" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <Logo size="md" variant="light" />
            <p className="text-white/50 text-sm leading-relaxed mt-6 mb-8 max-w-sm">
              {BRAND.description}
            </p>
            <Button asChild className="gradient-gold text-[#0F172A] border-0 font-bold">
              <Link href="/book">Book a Service <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
          {Object.entries(cols).map(([title, items]) => (
            <div key={title}>
              <h4 className="font-bold mb-5 text-white/90">{title}</h4>
              <ul className="space-y-3">
                {items.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-sm text-white/45 hover:text-white transition-colors">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 pt-8 border-t border-white/10 grid sm:grid-cols-3 gap-4 text-sm text-white/40">
          <p className="flex items-center gap-2"><Phone className="h-4 w-4" /> {BRAND.support}</p>
          <p className="flex items-center gap-2"><Mail className="h-4 w-4" /> {BRAND.email}</p>
          <p className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Mumbai, India</p>
        </div>
        <p className="text-center text-xs text-white/30 mt-8">© 2025 {BRAND.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
