import Image from "next/image";
import { Moon, Clock } from "lucide-react";

import { images, sleepGuide } from "@/lib/data";

export function Sleep() {
  return (
    <section id="sleep" className="section-padding">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src={images.sleep}
              alt="Athlete resting and recovering"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div>
            <span className="mb-3 inline-block rounded-full bg-indigo-500/20 px-4 py-1 text-sm font-semibold text-indigo-300">
              Recovery
            </span>
            <h2 className="font-display text-4xl tracking-wide md:text-5xl">
              Sleep & Recovery
            </h2>
            <p className="mt-4 text-white/70">
              Sleep is when your body builds muscle, repairs tissue, and consolidates skills you
              learned in training. Skipping sleep is like skipping training.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {sleepGuide.hoursByAge.map((row) => (
            <div
              key={row.age}
              className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center"
            >
              <Moon className="mx-auto h-6 w-6 text-indigo-300" />
              <p className="mt-3 text-sm text-white/50">{row.age}</p>
              <p className="mt-1 text-2xl font-bold text-gold">{row.hours}</p>
              <p className="mt-1 text-xs text-white/40">Bed by {row.bedtime}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="text-xl font-bold">Sleep Tips for Athletes</h3>
            <ul className="mt-4 space-y-3">
              {sleepGuide.tips.map((tip) => (
                <li key={tip} className="flex gap-3 rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-white/70">
                  <span className="shrink-0 text-indigo-300">💤</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold">Evening Recovery Routine</h3>
            <div className="mt-4 space-y-3">
              {sleepGuide.recoverySchedule.map((item) => (
                <div
                  key={item.time}
                  className="flex gap-4 rounded-xl border border-white/10 bg-white/5 p-4"
                >
                  <div className="flex shrink-0 items-center gap-1 text-sm font-semibold text-gold">
                    <Clock className="h-4 w-4" />
                    {item.time}
                  </div>
                  <p className="text-sm text-white/70">{item.action}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 relative overflow-hidden rounded-2xl">
          <Image
            src={images.recovery}
            alt="Athlete doing recovery exercises"
            width={1200}
            height={400}
            className="h-48 w-full object-cover md:h-64"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-pitch-dark/60">
            <p className="max-w-lg px-4 text-center text-lg font-medium">
              &ldquo;Recovery is not rest from training — recovery <em>is</em> training.&rdquo;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
