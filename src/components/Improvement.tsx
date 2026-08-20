import Image from "next/image";

import { images, improvementTips } from "@/lib/data";

export function Improvement() {
  return (
    <section id="improve" className="section-padding bg-white/5">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl lg:order-2">
            <Image
              src={images.skills}
              alt="Soccer player practicing ball skills"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="lg:order-1">
            <span className="mb-3 inline-block rounded-full bg-pitch-light/20 px-4 py-1 text-sm font-semibold text-pitch-grass">
              Level Up
            </span>
            <h2 className="font-display text-4xl tracking-wide md:text-5xl">Improve Your Game</h2>
            <p className="mt-4 text-white/70">
              Talent gets you noticed. Hard work and smart training keep you there. Focus on these
              four areas every week.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {improvementTips.map((section) => (
            <div
              key={section.title}
              className="rounded-2xl border border-white/10 bg-pitch-dark/50 p-6"
            >
              <h3 className="text-lg font-bold text-gold">{section.title}</h3>
              <ul className="mt-4 space-y-3">
                {section.tips.map((tip) => (
                  <li key={tip} className="flex gap-3 text-sm text-white/70">
                    <span className="mt-1 shrink-0 text-pitch-grass">▸</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
