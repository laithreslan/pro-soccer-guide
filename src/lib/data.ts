export type AgeGroup = "8-11" | "12-14" | "15-17" | "18+";

export interface ChecklistItem {
  id: string;
  label: string;
  time?: string;
  category: "morning" | "school" | "training" | "recovery" | "evening";
}

export interface TrainingPlan {
  ageGroup: AgeGroup;
  label: string;
  weeklyHours: string;
  sessionsPerWeek: string;
  focus: string[];
  sampleWeek: { day: string; activity: string; duration: string }[];
}

export const images = {
  hero: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1600&q=80",
  training: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=800&q=80",
  nutrition: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80",
  sleep: "https://images.unsplash.com/photo-1541781777433-94e8e4e4838f?w=800&q=80",
  proPath: "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=800&q=80",
  skills: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800&q=80",
  recovery: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80",
  team: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=800&q=80"
};

export const proPathSteps = [
  {
    step: 1,
    title: "Master the Basics",
    description:
      "Before anything else, you need excellent first touch, passing, dribbling, and shooting. Pros spend thousands of hours on fundamentals before they ever get scouted."
  },
  {
    step: 2,
    title: "Join a Competitive Club",
    description:
      "Play at the highest level available in your area. Academy teams, regional leagues, and state competitions expose you to scouts and better competition."
  },
  {
    step: 3,
    title: "Train Every Single Day",
    description:
      "Club training is not enough. Pros train 1–2 extra hours daily on skills, fitness, and video study. Consistency over years beats talent alone."
  },
  {
    step: 4,
    title: "Get Scouted & Trial",
    description:
      "Attend open trials, showcase tournaments, and send highlight reels to academies. Many pro clubs run identification days — search for them in your region."
  },
  {
    step: 5,
    title: "Sign with an Academy",
    description:
      "Academy contracts (ages 9–21) are the main pathway to professional football. You'll get elite coaching, nutrition support, and a direct route to the first team."
  },
  {
    step: 6,
    title: "Turn Pro",
    description:
      "Earn a professional contract through academy graduation, lower-league performance, or standout trials. Less than 1% make it — but daily discipline gives you the best chance."
  }
];

export const improvementTips = [
  {
    title: "Ball Mastery",
    tips: [
      "10 minutes of juggling every day builds touch and confidence",
      "Use both feet — weak foot drills should be 30% of skill work",
      "Practice receiving under pressure with a wall or rebounder"
    ]
  },
  {
    title: "Physical Development",
    tips: [
      "Sprint training 2× per week (10–20m bursts, full recovery)",
      "Core strength prevents injuries and improves balance",
      "Agility ladder and cone drills improve change of direction"
    ]
  },
  {
    title: "Mental Game",
    tips: [
      "Watch pro matches and pause to study player positioning",
      "Visualise yourself performing before games and training",
      "Keep a training journal — note what worked and what to fix"
    ]
  },
  {
    title: "Match Performance",
    tips: [
      "Scan the field before receiving the ball — always know your options",
      "Communicate constantly: call for the ball, organise defence",
      "Play simple when tired; take risks when fresh and in space"
    ]
  }
];

export const trainingPlans: TrainingPlan[] = [
  {
    ageGroup: "8-11",
    label: "Ages 8–11 (Foundation)",
    weeklyHours: "6–8 hours",
    sessionsPerWeek: "3–4 sessions",
    focus: [
      "Fun and love for the game",
      "Basic ball control and coordination",
      "Small-sided games (4v4, 5v5)",
      "General athletic movement (running, jumping, balance)"
    ],
    sampleWeek: [
      { day: "Monday", activity: "Club training — skills & small-sided games", duration: "60 min" },
      { day: "Tuesday", activity: "Rest or light play (park kickabout)", duration: "30 min" },
      { day: "Wednesday", activity: "Club training — passing & movement", duration: "60 min" },
      { day: "Thursday", activity: "Home skills: juggling, dribbling cones", duration: "20 min" },
      { day: "Friday", activity: "Club training or school sport", duration: "60 min" },
      { day: "Saturday", activity: "Match day", duration: "60–90 min" },
      { day: "Sunday", activity: "Complete rest — recovery & family time", duration: "—" }
    ]
  },
  {
    ageGroup: "12-14",
    label: "Ages 12–14 (Development)",
    weeklyHours: "10–12 hours",
    sessionsPerWeek: "5–6 sessions",
    focus: [
      "Technical skills under pressure",
      "Speed and agility development",
      "Tactical awareness (positions, shape)",
      "Strength basics (bodyweight only)"
    ],
    sampleWeek: [
      { day: "Monday", activity: "Club training — technical & tactical", duration: "90 min" },
      { day: "Tuesday", activity: "Sprint & agility session + ball work", duration: "45 min" },
      { day: "Wednesday", activity: "Club training — match preparation", duration: "90 min" },
      { day: "Thursday", activity: "Home skills + core strength circuit", duration: "40 min" },
      { day: "Friday", activity: "Club training — set pieces & shape", duration: "90 min" },
      { day: "Saturday", activity: "Match day", duration: "90 min" },
      { day: "Sunday", activity: "Light recovery jog or yoga + stretching", duration: "30 min" }
    ]
  },
  {
    ageGroup: "15-17",
    label: "Ages 15–17 (Pre-Professional)",
    weeklyHours: "14–18 hours",
    sessionsPerWeek: "6–7 sessions",
    focus: [
      "Position-specific training",
      "Strength & conditioning (gym intro)",
      "Video analysis and tactical study",
      "Competing at highest youth level available"
    ],
    sampleWeek: [
      { day: "Monday", activity: "Club training + gym (lower body)", duration: "2.5 hrs" },
      { day: "Tuesday", activity: "Individual skills + sprint intervals", duration: "60 min" },
      { day: "Wednesday", activity: "Club training — tactical & physical", duration: "2 hrs" },
      { day: "Thursday", activity: "Gym (upper body) + recovery session", duration: "90 min" },
      { day: "Friday", activity: "Club training — match prep", duration: "2 hrs" },
      { day: "Saturday", activity: "Match day (league or cup)", duration: "2 hrs" },
      { day: "Sunday", activity: "Active recovery: swim, bike, or yoga", duration: "45 min" }
    ]
  },
  {
    ageGroup: "18+",
    label: "Ages 18+ (Professional Track)",
    weeklyHours: "20–25 hours",
    sessionsPerWeek: "6–8 sessions + gym",
    focus: [
      "Peak physical conditioning",
      "Advanced tactical systems",
      "Recovery protocols (ice baths, physio, sleep)",
      "Highlight reel and agent/network building"
    ],
    sampleWeek: [
      { day: "Monday", activity: "Team training + gym + video review", duration: "4 hrs" },
      { day: "Tuesday", activity: "Team training (high intensity)", duration: "2 hrs" },
      { day: "Wednesday", activity: "Recovery session + individual skills", duration: "90 min" },
      { day: "Thursday", activity: "Team training + gym", duration: "3 hrs" },
      { day: "Friday", activity: "Team training — tactical walkthrough", duration: "2 hrs" },
      { day: "Saturday", activity: "Match day", duration: "3 hrs" },
      { day: "Sunday", activity: "Full recovery: sleep, nutrition, light stretch", duration: "—" }
    ]
  }
];

export const nutritionGuide = {
  dailyMacros: [
    { nutrient: "Carbohydrates", amount: "5–7g per kg body weight", why: "Fuel for training and matches — pasta, rice, oats, fruit" },
    { nutrient: "Protein", amount: "1.4–1.8g per kg body weight", why: "Muscle repair — chicken, fish, eggs, Greek yogurt, beans" },
    { nutrient: "Fats", amount: "0.8–1g per kg body weight", why: "Hormones & energy — avocado, nuts, olive oil, salmon" },
    { nutrient: "Water", amount: "2.5–3.5 litres daily", why: "Dehydration drops performance by up to 20%" }
  ],
  mealPlan: [
    {
      meal: "Breakfast (7:00 AM)",
      items: ["Oats with banana & honey", "2 eggs or Greek yogurt", "Glass of water + orange juice"],
      note: "Eat 2–3 hours before morning training if possible"
    },
    {
      meal: "Pre-Training Snack (3:30 PM)",
      items: ["Banana or energy bar", "Small handful of nuts", "500ml water"],
      note: "30–60 minutes before training starts"
    },
    {
      meal: "Post-Training (6:00 PM)",
      items: ["Protein shake or chocolate milk", "Rice or sweet potato", "Grilled chicken or fish", "Mixed vegetables"],
      note: "Eat within 30–45 minutes after training for best recovery"
    },
    {
      meal: "Dinner (7:30 PM)",
      items: ["Lean protein (steak, tofu, or fish)", "Complex carbs (pasta, quinoa)", "Large salad or steamed veg"],
      note: "Keep it balanced — don't skip carbs on training days"
    }
  ],
  foodsToAvoid: [
    "Fast food and fried food (slows recovery)",
    "Sugary drinks and excessive sweets (energy crashes)",
    "Heavy meals right before training (causes cramps)",
    "Alcohol (destroys sleep quality and recovery)",
    "Skipping meals (you can't perform on empty)"
  ],
  matchDayTips: [
    "Eat a carb-rich meal 3–4 hours before kickoff",
    "Stay hydrated — sip water, don't chug",
    "Halftime: banana or sports drink if playing 90 minutes",
    "Avoid trying new foods on match day"
  ]
};

export const sleepGuide = {
  hoursByAge: [
    { age: "8–11 years", hours: "10–11 hours", bedtime: "8:30–9:00 PM" },
    { age: "12–14 years", hours: "9–10 hours", bedtime: "9:00–9:30 PM" },
    { age: "15–17 years", hours: "8–10 hours", bedtime: "9:30–10:30 PM" },
    { age: "18+ years", hours: "8–9 hours", bedtime: "10:00–11:00 PM" }
  ],
  tips: [
    "No screens 30–60 minutes before bed — blue light disrupts melatonin",
    "Keep your room cool (18–20°C) and completely dark",
    "Same bedtime every night, even on weekends",
    "Avoid caffeine after 2 PM (energy drinks, coffee, cola)",
    "A warm shower 30 minutes before bed helps you fall asleep faster",
    "Use sleep as a training tool — growth hormone releases during deep sleep"
  ],
  recoverySchedule: [
    { time: "After training", action: "Cool down stretch (10 min) + shower + protein snack" },
    { time: "2 hrs before bed", action: "No more food — light reading or stretching only" },
    { time: "1 hr before bed", action: "Phone away, dim lights, prepare kit for tomorrow" },
    { time: "Bedtime", action: "8–11 hours of uninterrupted sleep" }
  ]
};

export const routinesByAge: Record<AgeGroup, ChecklistItem[]> = {
  "8-11": [
    { id: "wake", label: "Wake up & make bed", time: "7:00 AM", category: "morning" },
    { id: "breakfast", label: "Eat a healthy breakfast", time: "7:15 AM", category: "morning" },
    { id: "school", label: "Finish school / homework", time: "3:00 PM", category: "school" },
    { id: "snack", label: "Pre-training snack (fruit)", time: "3:30 PM", category: "training" },
    { id: "training", label: "Training or skills practice", time: "4:00 PM", category: "training" },
    { id: "shower", label: "Shower & change", time: "5:30 PM", category: "recovery" },
    { id: "dinner", label: "Eat dinner with family", time: "6:00 PM", category: "evening" },
    { id: "pack", label: "Pack bag for tomorrow", time: "7:30 PM", category: "evening" },
    { id: "bed", label: "In bed — lights out", time: "8:30 PM", category: "evening" }
  ],
  "12-14": [
    { id: "wake", label: "Wake up & hydrate (500ml water)", time: "6:30 AM", category: "morning" },
    { id: "breakfast", label: "High-carb breakfast (oats/eggs)", time: "6:45 AM", category: "morning" },
    { id: "school", label: "Finish school & homework", time: "3:30 PM", category: "school" },
    { id: "snack", label: "Pre-training snack", time: "4:00 PM", category: "training" },
    { id: "training", label: "Club training or gym session", time: "4:30 PM", category: "training" },
    { id: "stretch", label: "Post-training stretch (10 min)", time: "6:30 PM", category: "recovery" },
    { id: "dinner", label: "Protein-rich dinner", time: "7:00 PM", category: "evening" },
    { id: "skills", label: "Extra ball work (20 min)", time: "7:45 PM", category: "evening" },
    { id: "journal", label: "Write in training journal", time: "8:30 PM", category: "evening" },
    { id: "bed", label: "In bed — no phone", time: "9:30 PM", category: "evening" }
  ],
  "15-17": [
    { id: "wake", label: "Wake up & morning mobility", time: "6:00 AM", category: "morning" },
    { id: "breakfast", label: "Full breakfast + hydration", time: "6:20 AM", category: "morning" },
    { id: "school", label: "School + complete all homework", time: "3:00 PM", category: "school" },
    { id: "snack", label: "Pre-training fuel (banana + nuts)", time: "3:30 PM", category: "training" },
    { id: "training", label: "Club training + gym if scheduled", time: "4:00 PM", category: "training" },
    { id: "recovery", label: "Ice bath / foam roll / stretch", time: "6:30 PM", category: "recovery" },
    { id: "dinner", label: "Recovery meal (protein + carbs)", time: "7:15 PM", category: "evening" },
    { id: "video", label: "Watch 15 min of match footage", time: "8:00 PM", category: "evening" },
    { id: "prep", label: "Prepare kit & plan tomorrow", time: "9:00 PM", category: "evening" },
    { id: "bed", label: "Sleep — 9+ hours", time: "10:00 PM", category: "evening" }
  ],
  "18+": [
    { id: "wake", label: "Wake up & weigh-in / hydration check", time: "5:30 AM", category: "morning" },
    { id: "breakfast", label: "Performance breakfast", time: "6:00 AM", category: "morning" },
    { id: "gym", label: "Morning gym or team training", time: "7:00 AM", category: "training" },
    { id: "meal2", label: "Post-session meal + recovery shake", time: "9:30 AM", category: "recovery" },
    { id: "study", label: "Video analysis / tactical study", time: "11:00 AM", category: "school" },
    { id: "lunch", label: "Balanced lunch (carbs + protein)", time: "12:30 PM", category: "morning" },
    { id: "rest", label: "Afternoon rest or nap (20 min)", time: "2:00 PM", category: "recovery" },
    { id: "training2", label: "Second training session or skills", time: "4:00 PM", category: "training" },
    { id: "dinner", label: "Recovery dinner", time: "7:00 PM", category: "evening" },
    { id: "prep", label: "Prepare for tomorrow + stretch", time: "9:00 PM", category: "evening" },
    { id: "bed", label: "In bed — 8–9 hours sleep", time: "10:30 PM", category: "evening" }
  ]
};

export const categoryLabels: Record<ChecklistItem["category"], string> = {
  morning: "Morning",
  school: "School & Study",
  training: "Training",
  recovery: "Recovery",
  evening: "Evening"
};

export const categoryColors: Record<ChecklistItem["category"], string> = {
  morning: "bg-amber-500/20 border-amber-500/40 text-amber-200",
  school: "bg-blue-500/20 border-blue-500/40 text-blue-200",
  training: "bg-pitch-light/20 border-pitch-light/40 text-pitch-grass",
  recovery: "bg-purple-500/20 border-purple-500/40 text-purple-200",
  evening: "bg-indigo-500/20 border-indigo-500/40 text-indigo-200"
};
