import Image from "next/image";

import { images } from "@/lib/data";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-16">
      <Image
        src={images.hero}
        alt="Soccer player on a professional pitch"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-pitch-dark/80 via-pitch-dark/60 to-pitch-dark" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center md:px-8">
        <span className="mb-4 inline-block rounded-full border border-gold/40 bg-gold/10 px-4 py-1 text-sm font-semibold text-gold">
          The Complete Guide
        </span>
        <h1 className="font-display text-5xl leading-none tracking-wide md:text-7xl lg:text-8xl">
          BECOME A
          <br />
          <span className="text-gold">PRO SOCCER</span>
          <br />
          PLAYER
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-white/80 md:text-xl">
          Training plans by age, nutrition guides, sleep routines, and a daily checklist to keep
          you on track. Everything you need to reach the professional level.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="#checklist"
            className="rounded-full bg-gold px-8 py-4 font-bold text-pitch-dark transition hover:bg-gold/90"
          >
            Start Your Daily Checklist
          </a>
          <a
            href="#path"
            className="rounded-full border border-white/30 px-8 py-4 font-medium transition hover:border-white/60 hover:bg-white/5"
          >
            See the Pro Path
          </a>
        </div>
      </div>
    </section>
  );
}
