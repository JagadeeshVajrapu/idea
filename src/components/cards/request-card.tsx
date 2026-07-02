"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/status-badge";
import type { RequestStatus } from "@/lib/types/requests";

interface RequestCardProps {
  id: string;
  service: string;
  date: string;
  location: string;
  status: RequestStatus;
  description?: string;
}

export function RequestCard({ id, service, date, location, status, description }: RequestCardProps) {
  return (
    <motion.div whileHover={{ scale: 1.01 }} transition={{ duration: 0.2 }}>
      <Card className="border-0 shadow-sm hover:shadow-md transition-shadow">
        <CardContent className="p-5">
          <div className="flex items-start justify-between mb-3">
            <div>
              <p className="text-xs font-mono text-slate-400 mb-1">{id}</p>
              <h4 className="font-semibold text-slate-900">{service}</h4>
            </div>
            <StatusBadge status={status} />
          </div>
          {description && (
            <p className="text-sm text-slate-500 mb-3 line-clamp-1">{description}</p>
          )}
          <div className="flex items-center gap-4 text-xs text-slate-500 mb-4">
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              {date}
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              {location}
            </span>
          </div>
          <Button variant="ghost" size="sm" className="text-[#0F4C81] p-0 h-auto hover:bg-transparent">
            View Details
            <ArrowRight className="ml-1 h-3.5 w-3.5" />
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
