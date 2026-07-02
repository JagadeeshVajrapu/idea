"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Shield, Menu, X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 20 || !isHome));

  useEffect(() => setMobileOpen(false), [pathname]);
  useEffect(() => { if (!isHome) setScrolled(true); }, [isHome]);

  return (
    <>
      <motion.header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled ? "py-2" : "py-4"
        )}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            className={cn(
              "flex h-14 items-center justify-between px-5 rounded-2xl transition-all duration-500",
              scrolled
                ? "glass shadow-[0_8px_32px_rgba(30,64,175,0.12)]"
                : "bg-white/10 backdrop-blur-md border border-white/20"
            )}
          >
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#1E40AF] to-[#38BDF8] shadow-lg group-hover:scale-105 transition-transform">
                <Shield className="h-5 w-5 text-white" />
              </div>
              <div className="hidden sm:block">
                <span className={cn("text-base font-bold", scrolled ? "text-[#0B1220]" : "text-white")}>
                  Rakshak Securitas
                </span>
              </div>
            </Link>

            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-4 py-2 text-sm font-medium rounded-xl transition-all",
                    pathname.startsWith(link.href)
                      ? scrolled ? "text-[#1E40AF] bg-[#1E40AF]/8" : "text-white bg-white/15"
                      : scrolled ? "text-[#64748B] hover:text-[#1E40AF] hover:bg-[#1E40AF]/5" : "text-white/80 hover:text-white hover:bg-white/10"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-2">
              <Button
                variant="ghost"
                asChild
                className={cn("font-medium", scrolled ? "text-[#64748B]" : "text-white hover:bg-white/10")}
              >
                <Link href="/auth/login">Sign In</Link>
              </Button>
              <Button asChild className="gradient-cta text-white border-0 font-semibold shadow-lg shadow-orange-200/50 hover:opacity-90 h-9 px-5">
                <Link href="/book">
                  Request Service
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </Link>
              </Button>
            </div>

            <button
              className={cn("md:hidden p-2 rounded-xl", scrolled ? "hover:bg-slate-100" : "hover:bg-white/10")}
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? (
                <X className={cn("h-5 w-5", scrolled ? "text-[#0B1220]" : "text-white")} />
              ) : (
                <Menu className={cn("h-5 w-5", scrolled ? "text-[#0B1220]" : "text-white")} />
              )}
            </button>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-x-0 top-[72px] z-40 mx-4 glass rounded-2xl p-4 md:hidden shadow-xl"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-4 py-3 text-sm font-medium rounded-xl text-[#0B1220] hover:bg-[#1E40AF]/5"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 mt-3 border-t border-[#E8ECF4] flex flex-col gap-2">
              <Button variant="outline" asChild className="w-full">
                <Link href="/auth/login">Sign In</Link>
              </Button>
              <Button asChild className="w-full gradient-cta text-white border-0">
                <Link href="/book">Request Service</Link>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
