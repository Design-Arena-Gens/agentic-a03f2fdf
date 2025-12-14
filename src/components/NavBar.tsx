"use client";

import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { profile } from "@/lib/profile";
import { cn } from "@/lib/utils";

export function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-6 sm:px-8">
      <nav className="relative flex w-full max-w-5xl items-center justify-between rounded-full border border-white/10 bg-white/5 px-5 py-3 backdrop-blur-xl dark:border-white/5 dark:bg-black/60">
        <Link
          href="#top"
          className="text-sm font-semibold uppercase tracking-[0.3em] text-white/80 transition hover:text-white"
        >
          {profile.name}
        </Link>
        <div className="hidden items-center gap-6 md:flex">
          <NavLinks className="flex gap-6 text-sm font-medium text-white/70" />
          <Link
            href={`mailto:${profile.primaryEmail}`}
            className="group inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold uppercase tracking-wide text-black transition hover:bg-white"
          >
            <span>Connect</span>
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-[2px] group-hover:translate-x-[2px]" />
          </Link>
        </div>
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full border border-white/10 p-2 text-white/80 transition hover:border-white/30 hover:text-white md:hidden"
          onClick={() => setOpen((state) => !state)}
          aria-label="Toggle navigation"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>

        <div
          className={cn(
            "absolute inset-x-0 top-full mt-2 origin-top rounded-3xl border border-white/10 bg-black/80 p-6 backdrop-blur-xl transition-all md:hidden",
            open
              ? "scale-y-100 opacity-100"
              : "pointer-events-none scale-y-75 opacity-0",
          )}
        >
          <NavLinks className="grid gap-4 text-sm uppercase tracking-wide text-white/70" />
          <Link
            href={`mailto:${profile.primaryEmail}`}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white/90 px-5 py-3 text-sm font-semibold uppercase tracking-wide text-black transition hover:bg-white"
          >
            <span>Connect</span>
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </nav>
    </header>
  );
}

function NavLinks({ className }: { className?: string }) {
  return (
    <div className={className}>
      <Link href="#about" className="transition hover:text-white">
        About
      </Link>
      <Link href="#expertise" className="transition hover:text-white">
        Expertise
      </Link>
      <Link href="#timeline" className="transition hover:text-white">
        Journey
      </Link>
      <Link href="#contact" className="transition hover:text-white">
        Contact
      </Link>
    </div>
  );
}
