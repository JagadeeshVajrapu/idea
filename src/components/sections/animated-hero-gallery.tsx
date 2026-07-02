"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { heroGalleryImages, heroMainPortrait } from "@/lib/media/images";

export function AnimatedHeroGallery() {
  const sideImages = heroGalleryImages.filter((img) => !img.featured).slice(0, 5);

  return (
    <>
      {/* Desktop — professional portrait + service grid (Snabbit-style) */}
      <div className="relative hidden lg:block h-[520px]">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="absolute left-0 top-0 w-[52%] h-[88%] rounded-3xl overflow-hidden border-2 border-white/25 shadow-2xl glow-premium"
        >
          <Image
            src={heroMainPortrait}
            alt="Verified professional service provider"
            fill
            className="object-cover object-top"
            priority
            sizes="(max-width: 1024px) 0vw, 480px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/40 via-transparent to-transparent" />
        </motion.div>

        <div className="absolute right-0 top-0 w-[46%] grid grid-cols-2 gap-3">
          {sideImages.slice(0, 4).map((img, i) => (
            <motion.div
              key={img.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.08 }}
              className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/20 shadow-lg"
            >
              <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="180px" />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="absolute bottom-0 right-0 w-[70%] flex gap-3"
        >
          {sideImages.slice(4, 5).map((img) => (
            <div key={img.label} className="relative flex-1 h-24 rounded-xl overflow-hidden border border-white/15 shadow-lg">
              <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="200px" />
            </div>
          ))}
        </motion.div>

        <div className="absolute bottom-20 left-4 bg-white/95 backdrop-blur-sm rounded-xl px-4 py-3 shadow-xl border border-[#E2E8F0]">
          <p className="text-xs font-bold text-[#C5A572] uppercase tracking-wider">Verified professionals</p>
          <p className="text-sm font-semibold text-[#0F172A]">Daily & monthly plans available</p>
        </div>
      </div>

      {/* Mobile / tablet — single strong portrait */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="lg:hidden relative mx-auto max-w-sm w-full aspect-[4/5] rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl mt-4"
      >
        <Image
          src={heroMainPortrait}
          alt="Professional service provider"
          fill
          className="object-cover object-top"
          priority
          sizes="(max-width: 768px) 90vw, 400px"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/50 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <p className="text-white font-bold text-sm">Trusted professionals · Daily & monthly booking</p>
        </div>
      </motion.div>
    </>
  );
}
