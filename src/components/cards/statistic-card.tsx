"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { AnimatedCounter } from "@/components/ui/animated-counter";

interface StatisticCardProps {
  label: string;
  value: number;
  suffix?: string;
  icon?: LucideIcon;
  trend?: string;
}

export function StatisticCard({ label, value, suffix = "+", icon: Icon, trend }: StatisticCardProps) {
  return (
    <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
      <Card className="border-0 shadow-md shadow-slate-200/50 bg-white overflow-hidden">
        <CardContent className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">{label}</p>
              <p className="text-3xl font-bold text-[#0F4C81]">
                <AnimatedCounter value={value} suffix={suffix} />
              </p>
              {trend && (
                <p className="text-xs text-[#10B981] mt-1 font-medium">{trend}</p>
              )}
            </div>
            {Icon && (
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0F4C81]/10">
                <Icon className="h-6 w-6 text-[#0F4C81]" />
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
