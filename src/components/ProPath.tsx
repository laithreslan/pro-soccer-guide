import Image from "next/image";

import { images, proPathSteps } from "@/lib/data";

export function ProPath() {
  return (
    <section id="path" className="section-padding">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="mb-3 inline-block rounded-full bg-gold/20 px-4 py-1 text-sm font-semibold text-gold">
              The Journey
            </span>
            <h2 className="font-display text-4xl tracking-wide md:text-5xl">
              How to Become a Professional
            </h2>
            <p className="mt-4 text-white/70">
              Less than 1% of youth players turn professional. But with the right plan, daily
              discipline, and years of consistent work, you give yourself the best possible chance.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src={images.proPath}
              alt="Soccer team celebrating on the pitch"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {proPathSteps.map((step) => (
            <div
              key={step.step}
              className="group rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-gold/30 hover:bg-white/10"
            >
              <span className="font-display text-5xl text-gold/30 transition group-hover:text-gold/60">
                {String(step.step).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-xl font-bold">{step.title}</h3>
              <p className="mt-2 text-sm text-white/60">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
