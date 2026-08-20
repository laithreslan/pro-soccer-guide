"use client";

import { useState } from "react";
import Image from "next/image";
import { Clock, Calendar } from "lucide-react";

import { images, trainingPlans, AgeGroup } from "@/lib/data";

export function TrainingPlans() {
  const [selected, setSelected] = useState<AgeGroup>("12-14");
  const plan = trainingPlans.find((p) => p.ageGroup === selected)!;

  return (
    <section id="training" className="section-padding">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <span className="mb-3 inline-block rounded-full bg-gold/20 px-4 py-1 text-sm font-semibold text-gold">
            Training Plans
          </span>
          <h2 className="font-display text-4xl tracking-wide md:text-5xl">
            Train for Your Age Group
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-white/70">
            Pick your age to see how many hours to train, what to focus on, and a sample weekly
            schedule.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {trainingPlans.map((p) => (
            <button
              key={p.ageGroup}
              onClick={() => setSelected(p.ageGroup)}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all ${
                selected === p.ageGroup
                  ? "bg-gold text-pitch-dark"
                  : "bg-white/10 text-white/70 hover:bg-white/20"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src={images.training}
                alt="Soccer training session"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <Clock className="h-5 w-5 text-gold" />
                <p className="mt-2 text-xs text-white/50">Weekly Hours</p>
                <p className="text-lg font-bold">{plan.weeklyHours}</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <Calendar className="h-5 w-5 text-gold" />
                <p className="mt-2 text-xs text-white/50">Sessions</p>
                <p className="text-lg font-bold">{plan.sessionsPerWeek}</p>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="font-bold text-gold">Focus Areas</h3>
              <ul className="mt-3 space-y-2">
                {plan.focus.map((f) => (
                  <li key={f} className="flex gap-2 text-sm text-white/70">
                    <span className="text-pitch-grass">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="mb-4 text-lg font-bold">Sample Weekly Schedule</h3>
            <div className="overflow-hidden rounded-2xl border border-white/10">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10 bg-white/5">
                    <th className="px-4 py-3 text-left font-semibold text-gold">Day</th>
                    <th className="px-4 py-3 text-left font-semibold text-gold">Activity</th>
                    <th className="px-4 py-3 text-right font-semibold text-gold">Duration</th>
                  </tr>
                </thead>
                <tbody>
                  {plan.sampleWeek.map((row, i) => (
                    <tr
                      key={row.day}
                      className={i % 2 === 0 ? "bg-white/[0.02]" : "bg-transparent"}
                    >
                      <td className="px-4 py-3 font-medium">{row.day}</td>
                      <td className="px-4 py-3 text-white/70">{row.activity}</td>
                      <td className="px-4 py-3 text-right text-white/50">{row.duration}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
