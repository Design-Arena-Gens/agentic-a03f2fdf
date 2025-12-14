"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/lib/profile";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex min-h-[90vh] flex-col justify-center gap-12 px-4 pb-24 pt-36 sm:px-8 lg:px-10"
    >
      <motion.div
        className="max-w-3xl space-y-8 text-white"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-white/60">
          {profile.location}
        </p>
        <h1 className="text-balance text-4xl font-light leading-tight tracking-tight sm:text-5xl lg:text-6xl">
          Crafting immersive futures through{" "}
          <span className="font-semibold text-transparent bg-gradient-to-r from-[#56f6ff] via-[#ff54d4] to-[#ffe174] bg-clip-text">
            empathetic technology
          </span>
          .
        </h1>
        <p className="max-w-2xl text-lg text-white/70 sm:text-xl">
          {profile.bio}
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="#about"
            className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-br from-white/90 via-white/80 to-white/60 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-black transition hover:shadow-[0_10px_35px_rgba(255,255,255,0.45)]"
          >
            About me
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-[1px] group-hover:translate-x-[3px]" />
          </Link>
          <Link
            href="#expertise"
            className="inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white transition hover:border-white hover:bg-white/10"
          >
            Capabilities
          </Link>
        </div>
      </motion.div>

      <div className="grid gap-6 sm:grid-cols-3">
        {profile.highlights.map((highlight) => (
          <motion.div
            key={highlight.label}
            className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 text-white/80 backdrop-blur-2xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-white/50">
              {highlight.label}
            </p>
            <p className="mt-4 text-4xl font-semibold text-white">
              {highlight.value}
            </p>
            <p className="mt-2 text-sm text-white/60">{highlight.caption}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
