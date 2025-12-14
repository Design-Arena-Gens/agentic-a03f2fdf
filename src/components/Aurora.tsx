"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const GRADIENTS = [
  {
    initial: { x: -200, y: -120, scale: 1 },
    animate: { x: 120, y: 60, scale: 1.2 },
    color: "from-[#31d7ff]/40 via-[#7047ff]/50 to-[#e45cff]/30",
  },
  {
    initial: { x: 150, y: -160, scale: 1.2 },
    animate: { x: -100, y: 120, scale: 1 },
    color: "from-[#ff9b3f]/30 via-[#ff3fd1]/40 to-[#31d7ff]/20",
  },
  {
    initial: { x: -80, y: 130, scale: 0.8 },
    animate: { x: 160, y: -100, scale: 1.15 },
    color: "from-[#56f6ff]/20 via-[#2bff88]/30 to-[#31d7ff]/20",
  },
];

type AuroraProps = {
  className?: string;
};

export function Aurora({ className }: AuroraProps) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(22,33,62,0.5),_transparent_60%)]" />
      {GRADIENTS.map((gradient, index) => (
        <motion.span
          key={index}
          className={cn(
            "absolute h-[520px] w-[520px] rounded-full blur-[160px]",
            `bg-gradient-to-br ${gradient.color}`,
          )}
          initial={gradient.initial}
          animate={gradient.animate}
          transition={{
            repeat: Infinity,
            repeatType: "reverse",
            duration: 18 + index * 4,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
