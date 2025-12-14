"use client";

import { motion } from "framer-motion";
import { profile } from "@/lib/profile";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative z-10 mx-auto mt-24 w-full max-w-5xl rounded-[44px] border border-white/10 bg-white/[0.02] px-6 py-16 backdrop-blur-2xl sm:px-10 lg:px-14"
    >
      <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <motion.div
          className="space-y-6 text-white"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-xs font-semibold uppercase tracking-[0.35em] text-white/50">
            Introduction
          </span>
          <h2 className="text-balance text-3xl font-semibold leading-snug sm:text-4xl">
            About {profile.name}
          </h2>
          <p className="text-lg leading-relaxed text-white/70">
            I weave speculative storytelling into tangible prototypes, building
            pathways between what&apos;s possible today and what should exist
            tomorrow. My work spans adaptive environments, conversational AI
            companions, and haptic feedback experiments that keep people at the
            center of the future we&apos;re designing.
          </p>
          <p className="text-lg leading-relaxed text-white/70">
            From orchestrating multi-sensory installations to architecting
            ethical AI systems, my north star is crafting experiences that are
            audacious, responsible, and irresistibly humane.
          </p>
        </motion.div>

        <motion.div
          className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.03] to-transparent p-8 text-white/70"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <p className="text-sm font-semibold uppercase tracking-[0.4em] text-white/50">
            Core Focus
          </p>
          <ul className="mt-6 space-y-4 text-base leading-relaxed">
            {profile.expertise.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-white/5 bg-white/[0.03] px-4 py-3 text-white/80"
              >
                <span className="mt-1 inline-flex size-1.5 rounded-full bg-gradient-to-br from-[#56f6ff] to-[#ff3fd1]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
