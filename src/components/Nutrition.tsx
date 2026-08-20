import Image from "next/image";
import { AlertTriangle, CheckCircle } from "lucide-react";

import { images, nutritionGuide } from "@/lib/data";

export function Nutrition() {
  return (
    <section id="nutrition" className="section-padding bg-white/5">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="mb-3 inline-block rounded-full bg-pitch-light/20 px-4 py-1 text-sm font-semibold text-pitch-grass">
              Fuel Your Body
            </span>
            <h2 className="font-display text-4xl tracking-wide md:text-5xl">
              Nutrition & Diet
            </h2>
            <p className="mt-4 text-white/70">
              You cannot out-train a bad diet. What you eat directly affects your speed,
              endurance, recovery, and focus on the pitch.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src={images.nutrition}
              alt="Healthy meal for athletes"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {nutritionGuide.dailyMacros.map((macro) => (
            <div
              key={macro.nutrient}
              className="rounded-2xl border border-white/10 bg-pitch-dark/50 p-5"
            >
              <h3 className="font-bold text-gold">{macro.nutrient}</h3>
              <p className="mt-1 text-lg font-semibold">{macro.amount}</p>
              <p className="mt-2 text-sm text-white/60">{macro.why}</p>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <h3 className="text-2xl font-bold">Sample Match-Day Meal Plan</h3>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {nutritionGuide.mealPlan.map((meal) => (
              <div
                key={meal.meal}
                className="rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                <h4 className="font-bold text-pitch-grass">{meal.meal}</h4>
                <ul className="mt-3 space-y-1">
                  {meal.items.map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-white/70">
                      <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-pitch-grass" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-xs text-white/40">{meal.note}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-6">
            <h3 className="flex items-center gap-2 font-bold text-red-300">
              <AlertTriangle className="h-5 w-5" />
              Foods to Avoid
            </h3>
            <ul className="mt-4 space-y-2">
              {nutritionGuide.foodsToAvoid.map((food) => (
                <li key={food} className="text-sm text-white/60">
                  ✕ {food}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-pitch-grass/20 bg-pitch-grass/5 p-6">
            <h3 className="flex items-center gap-2 font-bold text-pitch-grass">
              <CheckCircle className="h-5 w-5" />
              Match Day Tips
            </h3>
            <ul className="mt-4 space-y-2">
              {nutritionGuide.matchDayTips.map((tip) => (
                <li key={tip} className="text-sm text-white/60">
                  ✓ {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
