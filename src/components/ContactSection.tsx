"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/lib/profile";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative mx-auto mt-28 w-full max-w-4xl overflow-hidden rounded-[48px] border border-white/10 bg-gradient-to-br from-[#1b1f3a]/90 via-[#151a32]/95 to-[#0d101f]/95 px-8 py-16 text-white shadow-[0_25px_80px_rgba(10,14,35,0.6)]"
    >
      <motion.div
        className="space-y-6"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-white/50">
          Collaborations
        </p>
        <h2 className="text-balance text-3xl font-semibold leading-tight sm:text-4xl">
          Ready to co-create the next frontier?
        </h2>
        <p className="max-w-2xl text-lg text-white/70">
          Let&apos;s architect the experiences people will talk about in a
          decade. I partner with visionary teams to launch prototypes, design
          speculative narratives, and align innovation with integrity.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link
            href={`mailto:${profile.primaryEmail}`}
            className="group inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-black transition hover:bg-white/90"
          >
            Start a conversation
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-[1px] group-hover:translate-x-[3px]" />
          </Link>
          {profile.socialLinks.map((social) => (
            <Link
              key={social.label}
              href={social.href}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white/80 transition hover:border-white hover:text-white"
              target="_blank"
              rel="noreferrer"
            >
              {social.label}
            </Link>
          ))}
        </div>
      </motion.div>
      <div className="pointer-events-none absolute -left-32 -top-24 h-64 w-64 rounded-full bg-gradient-to-br from-[#56f6ff]/30 via-[#ff3fd1]/25 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-64 w-64 rounded-full bg-gradient-to-tr from-[#ffe174]/25 via-transparent to-[#56f6ff]/15 blur-3xl" />
    </section>
  );
}
