"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import * as Icons from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface FeatureCardProps {
  title: string;
  description: string;
  icon: string;
}

export function FeatureCard({ title, description, icon }: FeatureCardProps) {
  const IconComponent = Icons[icon as keyof typeof Icons] as LucideIcon;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="h-full border-0 shadow-md shadow-slate-200/50 hover:shadow-lg transition-shadow duration-300 group">
        <CardContent className="p-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F4C81] to-[#38BDF8] mb-4 group-hover:scale-110 transition-transform duration-300">
            {IconComponent && <IconComponent className="h-6 w-6 text-white" />}
          </div>
          <h3 className="text-lg font-semibold text-slate-900 mb-2">{title}</h3>
          <p className="text-sm text-slate-500 leading-relaxed">{description}</p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
