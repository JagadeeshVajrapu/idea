"use client";

import { motion } from "framer-motion";

export function Loader({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const sizes = { sm: "h-6 w-6", md: "h-10 w-10", lg: "h-14 w-14" };

  return (
    <div className="flex items-center justify-center">
      <motion.div
        className={`${sizes[size]} rounded-full border-2 border-[#0F4C81]/20 border-t-[#0F4C81]`}
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}
