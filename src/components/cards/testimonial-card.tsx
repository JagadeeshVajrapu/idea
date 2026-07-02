"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface TestimonialCardProps {
  name: string;
  role: string;
  content: string;
  avatar: string;
  rating: number;
}

export function TestimonialCard({ name, role, content, avatar, rating }: TestimonialCardProps) {
  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.3 }}>
      <Card className="h-full border-0 shadow-md shadow-slate-200/50">
        <CardContent className="p-6">
          <Quote className="h-8 w-8 text-[#38BDF8]/40 mb-4" />
          <p className="text-slate-600 text-sm leading-relaxed mb-6">{content}</p>
          <div className="flex items-center gap-1 mb-4">
            {Array.from({ length: rating }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              <AvatarFallback className="bg-[#0F4C81] text-white text-sm font-medium">
                {avatar}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold text-slate-900 text-sm">{name}</p>
              <p className="text-xs text-slate-500">{role}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
