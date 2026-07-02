import Link from "next/link";
import { Shield, Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const footerLinks = {
  Services: [
    { label: "Security Services", href: "/services/security-services" },
    { label: "Housekeeping", href: "/services/housekeeping" },
    { label: "Manpower Supply", href: "/services/manpower-supply" },
    { label: "Technical Services", href: "/services/technical-services" },
  ],
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Industries", href: "/industries" },
    { label: "Contact", href: "/contact" },
    { label: "Careers", href: "#" },
  ],
  Platform: [
    { label: "Book a Service", href: "/book" },
    { label: "Customer Login", href: "/auth/login" },
    { label: "My Dashboard", href: "/portal" },
    { label: "Help Center", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-[#0B1220] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1E40AF] to-[#38BDF8]">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold">Rakshak Securitas</span>
                <span className="text-xs text-white/50 block">Service Management Platform</span>
              </div>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-8 max-w-sm">
              India&apos;s trusted partner for security, manpower, housekeeping, and facility management.
              Book professional services across 50+ cities in minutes.
            </p>
            <Button asChild className="gradient-cta text-white border-0 font-semibold">
              <Link href="/book">
                Book a Service Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold mb-5 text-white/90">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-white/50 hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="py-8 border-t border-white/10 grid sm:grid-cols-3 gap-4 text-sm text-white/50">
          <p className="flex items-center gap-2"><Phone className="h-4 w-4" /> +91 1800-123-4567</p>
          <p className="flex items-center gap-2"><Mail className="h-4 w-4" /> contact@rakshakgroup.com</p>
          <p className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Mumbai, Maharashtra, India</p>
        </div>

        <div className="py-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/40">© 2025 Rakshak Securitas. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-white/40">
            <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms</Link>
            <Link href="#" className="hover:text-white transition-colors">Compliance</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
