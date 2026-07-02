"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X, ArrowRight, LayoutDashboard } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/auth-context";
import { getDashboardPath, PORTAL_PATH } from "@/lib/auth/accounts";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function FloatingNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { session } = useAuth();
  const portalHref = session ? getDashboardPath(session.role) : PORTAL_PATH;
  const portalLabel = session ? "Dashboard" : "Login";
  const isHero = pathname === "/";
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 60));

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => { if (!isHero) setScrolled(true); }, [isHero]);

  const navGlass = scrolled || !isHero;

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 pt-4"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.nav
          layout
          className={cn(
            "mx-auto max-w-7xl flex h-[60px] items-center justify-between px-5 sm:px-6 rounded-2xl transition-all duration-500",
            navGlass ? "glass-nav" : "bg-transparent"
          )}
          animate={{
            boxShadow: scrolled ? "0 8px 40px rgba(15, 23, 42, 0.08)" : "0 0 0 rgba(0,0,0,0)",
          }}
        >
          <Link href="/">
            <Logo size="sm" variant={navGlass ? "dark" : "light"} showText showTagline={false} className="hidden sm:flex" />
            <Logo size="sm" variant={navGlass ? "dark" : "light"} showText={false} className="sm:hidden" />
          </Link>

          <div className="hidden lg:flex items-center gap-0.5">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "px-4 py-2 text-sm font-semibold rounded-xl transition-all duration-300",
                  pathname === l.href
                    ? navGlass ? "text-[#1E3A5F] bg-[#1E3A5F]/8" : "text-white bg-white/15"
                    : navGlass ? "text-[#64748B] hover:text-[#1E3A5F] hover:bg-[#1E3A5F]/5" : "text-white/75 hover:text-white hover:bg-white/10"
                )}
              >
                {l.label}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-2">
            <Button variant="ghost" asChild className={cn("font-semibold h-9", !navGlass && "text-white hover:bg-white/10 hover:text-white")}>
              <Link href={portalHref} prefetch>
                {session && <LayoutDashboard className="mr-1.5 h-4 w-4" />}
                {portalLabel}
              </Link>
            </Button>
            {!session && (
              <Button variant="ghost" asChild className={cn("font-semibold h-9", !navGlass && "text-white hover:bg-white/10 hover:text-white")}>
                <Link href="/auth/register">Register</Link>
              </Button>
            )}
            <Button asChild className="gradient-gold text-[#0F172A] border-0 h-9 px-5 font-bold hover:opacity-95">
              <Link href="/book">
                Request Service
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <button
            className={cn("lg:hidden p-2 rounded-xl", navGlass ? "hover:bg-[#1E3A5F]/5" : "hover:bg-white/10")}
            onClick={() => setOpen(!open)}
          >
            {open ? <X className={cn("h-5 w-5", navGlass ? "text-[#0F172A]" : "text-white")} /> : <Menu className={cn("h-5 w-5", navGlass ? "text-[#0F172A]" : "text-white")} />}
          </button>
        </motion.nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            className="fixed top-[84px] left-4 right-4 z-40 glass-nav rounded-2xl p-4 lg:hidden shadow-2xl"
          >
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="block px-4 py-3 text-sm font-semibold rounded-xl text-[#0F172A] hover:bg-[#1E3A5F]/5">
                {l.label}
              </Link>
            ))}
            <div className="pt-3 mt-3 border-t border-[#E2E8F0] grid gap-2">
              <Button variant="outline" asChild className="w-full">
                <Link href={portalHref} prefetch>{portalLabel}</Link>
              </Button>
              {!session && (
                <Button variant="outline" asChild className="w-full"><Link href="/auth/register">Register</Link></Button>
              )}
              <Button asChild className="w-full gradient-gold text-[#0F172A] border-0 font-bold"><Link href="/book">Request Service</Link></Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
