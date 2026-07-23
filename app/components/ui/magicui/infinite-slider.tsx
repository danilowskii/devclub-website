"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function InfiniteSlider({
  children,
  gap = 16,
  duration = 40,
  durationOnHover = 80,
  reverse = false,
  className,
}: {
  children: React.ReactNode;
  gap?: number;
  duration?: number;
  durationOnHover?: number;
  reverse?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("flex overflow-hidden", className)}>
      <motion.div
        className="flex w-max"
        style={{ gap: `${gap}px` }}
        initial={{ x: reverse ? "-50%" : 0 }}
        animate={{ x: reverse ? 0 : "-50%" }}
        transition={{
          duration,
          ease: "linear",
          repeat: Infinity,
        }}
        whileHover={{ animationDuration: `${durationOnHover}s` }}
      >
        {children}
        {children}
      </motion.div>
    </div>
  );
}
