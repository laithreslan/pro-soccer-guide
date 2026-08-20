"use client";

import { useEffect, useState } from "react";
import { Check, RotateCcw } from "lucide-react";

import {
  AgeGroup,
  categoryColors,
  categoryLabels,
  ChecklistItem,
  routinesByAge
} from "@/lib/data";

const STORAGE_KEY = "pro-soccer-checklist";

function getTodayKey() {
  return new Date().toISOString().split("T")[0];
}

export function DailyChecklist() {
  const [ageGroup, setAgeGroup] = useState<AgeGroup>("12-14");
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [mounted, setMounted] = useState(false);

  const routine: ChecklistItem[] = routinesByAge[ageGroup];
  const todayKey = getTodayKey();
  const storageId = `${STORAGE_KEY}-${ageGroup}-${todayKey}`;

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem(storageId);
    if (saved) {
      try {
        setChecked(JSON.parse(saved));
      } catch {
        setChecked({});
      }
    } else {
      setChecked({});
    }
  }, [storageId]);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem(storageId, JSON.stringify(checked));
    }
  }, [checked, storageId, mounted]);

  const toggle = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const reset = () => {
    setChecked({});
    localStorage.removeItem(storageId);
  };

  const completed = routine.filter((item) => checked[item.id]).length;
  const total = routine.length;
  const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

  const categories = ["morning", "school", "training", "recovery", "evening"] as const;

  if (!mounted) {
    return (
      <section id="checklist" className="section-padding bg-pitch-dark">
        <div className="mx-auto max-w-3xl animate-pulse rounded-2xl bg-white/5 h-96" />
      </section>
    );
  }

  return (
    <section id="checklist" className="section-padding bg-gradient-to-b from-pitch-dark to-pitch-green/20">
      <div className="mx-auto max-w-3xl">
        <div className="mb-10 text-center">
          <span className="mb-3 inline-block rounded-full bg-gold/20 px-4 py-1 text-sm font-semibold text-gold">
            Daily Routine
          </span>
          <h2 className="font-display text-4xl tracking-wide md:text-5xl">Your Daily Checklist</h2>
          <p className="mt-3 text-white/70">
            Tick off each task as you complete it. Your progress saves automatically and resets each day.
          </p>
        </div>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {(["8-11", "12-14", "15-17", "18+"] as AgeGroup[]).map((age) => (
              <button
                key={age}
                onClick={() => setAgeGroup(age)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  ageGroup === age
                    ? "bg-gold text-pitch-dark"
                    : "bg-white/10 text-white/70 hover:bg-white/20"
                }`}
              >
                Ages {age}
              </button>
            ))}
          </div>
          <button
            onClick={reset}
            className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white/70 transition hover:bg-white/20"
          >
            <RotateCcw className="h-4 w-4" />
            Reset today
          </button>
        </div>

        <div className="mb-8">
          <div className="mb-2 flex justify-between text-sm">
            <span className="text-white/70">
              {completed} of {total} completed
            </span>
            <span className="font-semibold text-gold">{progress}%</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-pitch-light to-gold transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="space-y-6">
          {categories.map((cat) => {
            const items = routine.filter((item) => item.category === cat);
            if (items.length === 0) return null;

            return (
              <div key={cat}>
                <h3
                  className={`mb-3 inline-block rounded-lg border px-3 py-1 text-xs font-bold uppercase tracking-wider ${categoryColors[cat]}`}
                >
                  {categoryLabels[cat]}
                </h3>
                <ul className="space-y-2">
                  {items.map((item) => {
                    const isChecked = !!checked[item.id];
                    return (
                      <li key={item.id}>
                        <button
                          onClick={() => toggle(item.id)}
                          className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition-all ${
                            isChecked
                              ? "border-pitch-grass/40 bg-pitch-grass/10 opacity-70"
                              : "border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10"
                          }`}
                        >
                          <span
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 transition-all ${
                              isChecked
                                ? "border-pitch-grass bg-pitch-grass text-pitch-dark"
                                : "border-white/30"
                            }`}
                          >
                            {isChecked && <Check className="h-4 w-4" strokeWidth={3} />}
                          </span>
                          <div className="flex-1">
                            <span
                              className={`font-medium ${isChecked ? "line-through text-white/50" : "text-white"}`}
                            >
                              {item.label}
                            </span>
                          </div>
                          {item.time && (
                            <span className="shrink-0 text-sm text-white/40">{item.time}</span>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>

        {progress === 100 && (
          <div className="mt-8 rounded-2xl border border-gold/40 bg-gold/10 p-6 text-center">
            <p className="text-2xl font-bold text-gold">All done for today!</p>
            <p className="mt-1 text-white/70">
              Champions are built one day at a time. Rest well and come back tomorrow.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
