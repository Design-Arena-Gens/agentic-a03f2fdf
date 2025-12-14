"use client";

import { motion } from "framer-motion";
import { profile } from "@/lib/profile";

export function TimelineSection() {
  return (
    <section
      id="timeline"
      className="relative mx-auto mt-24 w-full max-w-5xl px-4 sm:px-6 lg:px-10"
    >
      <motion.div
        className="rounded-[44px] border border-white/10 bg-white/[0.02] px-6 py-14 backdrop-blur-2xl sm:px-10"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-120px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-white/50">
              Trajectory
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">
              Journey through futures work
            </h2>
          </div>
          <p className="max-w-lg text-sm leading-relaxed text-white/60">
            Each chapter refines how I translate complex futures into experiences
            people can feel today.
          </p>
        </div>

        <div className="mt-10 grid gap-6">
          {profile.timeline.map((entry, index) => (
            <motion.article
              key={entry.year}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.05] via-transparent to-white/[0.02] p-6 text-white/75"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: 0.1 * index }}
            >
              <span className="text-xs font-semibold uppercase tracking-[0.4em] text-white/40">
                {entry.year}
              </span>
              <h3 className="mt-3 text-2xl font-semibold text-white">
                {entry.title}
              </h3>
              <p className="text-sm uppercase tracking-[0.15em] text-white/50">
                {entry.org}
              </p>
              <p className="mt-4 text-base leading-relaxed text-white/70">
                {entry.description}
              </p>
              <span className="pointer-events-none absolute -top-20 -right-16 h-48 w-48 rounded-full bg-gradient-to-br from-[#56f6ff]/20 via-[#ff3fd1]/20 to-transparent blur-3xl" />
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
