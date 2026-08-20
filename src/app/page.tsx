import { Hero } from "@/components/Hero";
import { ProPath } from "@/components/ProPath";
import { Improvement } from "@/components/Improvement";
import { TrainingPlans } from "@/components/TrainingPlans";
import { Nutrition } from "@/components/Nutrition";
import { Sleep } from "@/components/Sleep";
import { DailyChecklist } from "@/components/DailyChecklist";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <ProPath />
      <Improvement />
      <TrainingPlans />
      <Nutrition />
      <Sleep />
      <DailyChecklist />
    </main>
  );
}
