import { profile } from "@/lib/profile";

export function Footer() {
  return (
    <footer className="mx-auto mt-24 w-full max-w-5xl px-4 pb-12 text-center text-xs uppercase tracking-[0.35em] text-white/40 sm:px-6 lg:px-8">
      <p>
        © {new Date().getFullYear()} {profile.name}. Crafted for tomorrow’s
        explorers.
      </p>
    </footer>
  );
}
