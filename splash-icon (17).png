import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Animated,
  SafeAreaView,
  ScrollView,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const uid = () => Math.random().toString(36).substring(2, 10);

const STORAGE_KEY = "meowfit_state_v1";
const CLOUD_SHADOW_KEY = "meowfit_cloud_shadow_v1";

const THEMES = [
  {
    id: "midnight",
    name: "Midnight Pulse",
    vibe: "Sharp dark mode with coral and aqua energy.",
    bg: "#10131A",
    panel: "#181D27",
    panel2: "#202737",
    nav: "#0B0F17",
    border: "#313A4D",
    text: "#FFF7ED",
    muted: "#A8B0C2",
    accent: "#FF7A90",
    accent2: "#48D6C8",
    gold: "#F8C84E",
    red: "#EF5B72",
    green: "#5DDB8F",
    input: "#111620",
    messageBg: "#2B2430",
    messageBorder: "#5A4556",
    buttonText: "#FFFFFF",
  },
  {
    id: "rose",
    name: "Rose Circuit",
    vibe: "Warm, sporty, and bright without going sugary.",
    bg: "#171018",
    panel: "#241926",
    panel2: "#332239",
    nav: "#110B13",
    border: "#4B334F",
    text: "#FFF4F8",
    muted: "#CDB8D2",
    accent: "#FF5C8A",
    accent2: "#7DE2D1",
    gold: "#FFD166",
    red: "#F04465",
    green: "#67E8A5",
    input: "#130D16",
    messageBg: "#332033",
    messageBorder: "#674564",
    buttonText: "#FFFFFF",
  },
  {
    id: "steel",
    name: "Emerald Steel",
    vibe: "Clean gym-tech look with confident green highlights.",
    bg: "#0D1514",
    panel: "#15201F",
    panel2: "#1D2B2A",
    nav: "#08100F",
    border: "#2F4441",
    text: "#F2FFF9",
    muted: "#A7BDB8",
    accent: "#2DD4BF",
    accent2: "#A3E635",
    gold: "#FACC15",
    red: "#F87171",
    green: "#4ADE80",
    input: "#0B1211",
    messageBg: "#1F2D20",
    messageBorder: "#425A36",
    buttonText: "#06211E",
  },
  {
    id: "ember",
    name: "Solar Ember",
    vibe: "Bold orange, deep charcoal, and golden rewards.",
    bg: "#15120E",
    panel: "#221D17",
    panel2: "#302820",
    nav: "#0F0C09",
    border: "#4A3D31",
    text: "#FFF7ED",
    muted: "#C4B5A5",
    accent: "#F97316",
    accent2: "#38BDF8",
    gold: "#FBBF24",
    red: "#EF4444",
    green: "#22C55E",
    input: "#120F0C",
    messageBg: "#302417",
    messageBorder: "#694922",
    buttonText: "#FFFFFF",
  },
  {
    id: "daybreak",
    name: "Daybreak Pop",
    vibe: "Light, playful, and crisp for daytime tracking.",
    bg: "#F8FAFC",
    panel: "#FFFFFF",
    panel2: "#EAF1F8",
    nav: "#E6EDF5",
    border: "#C8D4E2",
    text: "#132033",
    muted: "#5D6B7A",
    accent: "#2563EB",
    accent2: "#F43F5E",
    gold: "#D97706",
    red: "#DC2626",
    green: "#16A34A",
    input: "#FFFFFF",
    messageBg: "#FFF7D6",
    messageBorder: "#F2C94C",
    buttonText: "#FFFFFF",
  },
];

const DEFAULT_THEME_ID = "midnight";

const STARTER_WORKOUTS = [
  {
    id: "w1",
    name: "Kitten Push Day",
    exercises: [
      { id: "e1", name: "Bench Press", targetSets: 4, targetReps: "8-10" },
      { id: "e2", name: "Shoulder Press", targetSets: 3, targetReps: "8-12" },
      { id: "e3", name: "Tricep Pushdown", targetSets: 3, targetReps: "10-15" },
    ],
  },
  {
    id: "w2",
    name: "Pounce Legs",
    exercises: [
      { id: "e4", name: "Squat", targetSets: 4, targetReps: "6-10" },
      { id: "e5", name: "Romanian Deadlift", targetSets: 3, targetReps: "8-12" },
      { id: "e6", name: "Calf Raise", targetSets: 4, targetReps: "12-20" },
    ],
  },
];

const CATS = [
  {
    id: "kitten",
    name: "Pocket Kitten",
    emoji: "🐱",
    level: 1,
    cost: 0,
    perk: "Starter buddy",
  },
  {
    id: "tabby",
    name: "Gym Tabby",
    emoji: "😺",
    level: 5,
    cost: 25,
    perk: "+ cute confidence",
  },
  {
    id: "tiger",
    name: "Tiny Tiger",
    emoji: "🐯",
    level: 10,
    cost: 75,
    perk: "Big set energy",
  },
  {
    id: "lion",
    name: "Lift Lion",
    emoji: "🦁",
    level: 20,
    cost: 160,
    perk: "Final boss form",
  },
  {
    id: "panther",
    name: "Night Panther",
    emoji: "🐈‍⬛",
    level: 25,
    cost: 220,
    perk: "Stealth mode focus",
  },
  {
    id: "snowcat",
    name: "Snow Cat",
    emoji: "🐾",
    level: 30,
    cost: 300,
    perk: "Cool under pressure",
  },
  {
    id: "cosmic",
    name: "Cosmic Cat",
    emoji: "✦",
    level: 40,
    cost: 500,
    perk: "Legendary aura",
  },
];

const ACHIEVEMENTS = [
  {
    id: "first_quest",
    name: "First Quest",
    icon: "★",
    description: "Finish your first workout.",
    unlocked: ({ profile }) => profile.completedWorkouts >= 1,
  },
  {
    id: "ten_sets",
    name: "Set Collector",
    icon: "◆",
    description: "Log 10 total sets.",
    unlocked: ({ profile }) => profile.totalSets >= 10,
  },
  {
    id: "streak_three",
    name: "Three-Day Flame",
    icon: "▲",
    description: "Build a 3 day streak.",
    unlocked: ({ profile }) => profile.bestStreak >= 3,
  },
  {
    id: "level_five",
    name: "Tabby Tier",
    icon: "✦",
    description: "Reach level 5.",
    unlocked: ({ level }) => level >= 5,
  },
  {
    id: "cat_unlock",
    name: "Cat Collector",
    icon: "●",
    description: "Unlock a second cat.",
    unlocked: ({ profile }) => profile.unlockedCats.length >= 2,
  },
  {
    id: "full_clear",
    name: "Clean Sweep",
    icon: "■",
    description: "Complete every set in a workout.",
    unlocked: ({ history }) => history.some((item) => item.setsDone >= item.setsTarget),
  },
];

const QUEST_POOLS = {
  easy: [
    {
      title: "Paw Print Primer",
      theme: "Upper body starter",
      xpBonus: 15,
      fishBonus: 1,
      exercises: [
        ["Incline push-ups", 2, "8-12"],
        ["Chair dips", 2, "8-10"],
        ["Plank shoulder taps", 2, "12 total taps"],
      ],
    },
    {
      title: "Kitten Core",
      theme: "Quick core and mobility",
      xpBonus: 15,
      fishBonus: 1,
      exercises: [
        ["Dead bugs", 2, "8 each"],
        ["Glute bridges", 2, "12-15"],
        ["Cat-cow", 2, "10 reps"],
      ],
    },
  ],
  medium: [
    {
      title: "Tabby Tempo",
      theme: "Balanced full body",
      xpBonus: 35,
      fishBonus: 2,
      exercises: [
        ["Push-ups", 3, "8-15"],
        ["Split squats", 3, "10 each"],
        ["Backpack rows", 3, "10-12"],
        ["Mountain climbers", 3, "30 sec"],
      ],
    },
    {
      title: "Whisker Circuit",
      theme: "Strength endurance",
      xpBonus: 35,
      fishBonus: 2,
      exercises: [
        ["Squats", 3, "15-20"],
        ["Pike push-ups", 3, "8-12"],
        ["Walking lunges", 3, "12 each"],
        ["Plank", 3, "30 sec"],
      ],
    },
  ],
  hard: [
    {
      title: "Tiger Trial",
      theme: "High effort strength quest",
      xpBonus: 70,
      fishBonus: 4,
      exercises: [
        ["Push-ups", 5, "10-20"],
        ["Bulgarian split squats", 4, "10 each"],
        ["Chair dips", 4, "12-15"],
        ["Plank shoulder taps", 4, "24 total taps"],
        ["Finisher push-ups", 1, "max"],
      ],
    },
    {
      title: "Lionheart Ladder",
      theme: "Hard full body finisher",
      xpBonus: 70,
      fishBonus: 4,
      exercises: [
        ["Jump squats", 4, "12-15"],
        ["Decline push-ups", 4, "8-12"],
        ["Backpack rows", 4, "10-15"],
        ["Mountain climbers", 4, "40 sec"],
        ["Wall sit", 1, "max"],
      ],
    },
  ],
};

const QUEST_TYPES = [
  {
    id: "easy",
    label: "Easy",
    tagline: "Low pressure, quick win.",
  },
  {
    id: "medium",
    label: "Medium",
    tagline: "Solid work, better rewards.",
  },
  {
    id: "hard",
    label: "Hard",
    tagline: "Big effort, big XP.",
  },
];

const APP_RELEASE = {
  version: "3.0.0",
  subtitle: "Goal-based cat quest workouts.",
};

const DEFAULT_CLOUD_SYNC = {
  enabled: false,
  accountEmail: "",
  lastSyncedAt: null,
  lastSyncStatus: "Not connected",
  lastBackupSize: 0,
};

const GOAL_FOCUS_OPTIONS = [
  {
    id: "auto",
    label: "Auto",
    tagline: "Let the Quest Giver read the goal.",
  },
  {
    id: "strength",
    label: "Strength",
    tagline: "Compound lifts and steady progress.",
  },
  {
    id: "muscle",
    label: "Muscle",
    tagline: "Higher volume and controlled reps.",
  },
  {
    id: "conditioning",
    label: "Conditioning",
    tagline: "Circuits, sweat, and stamina.",
  },
  {
    id: "mobility",
    label: "Mobility",
    tagline: "Recovery, movement, and core.",
  },
];

const GOAL_DAY_OPTIONS = [2, 3, 4, 5];

const GOAL_INTENSITY_OPTIONS = [
  {
    id: "gentle",
    label: "Gentle",
    tagline: "Shorter sessions.",
  },
  {
    id: "balanced",
    label: "Balanced",
    tagline: "Normal training load.",
  },
  {
    id: "spicy",
    label: "Hard",
    tagline: "Extra sets and finishers.",
  },
];

const GOAL_WORKOUT_TEMPLATES = {
  strength: [
    {
      title: "Strength Base",
      theme: "Heavy pattern practice",
      exercises: [
        ["Goblet squats", 4, "6-8"],
        ["Push-ups", 4, "8-12"],
        ["Backpack rows", 4, "8-12"],
        ["Plank", 3, "40 sec"],
      ],
    },
    {
      title: "Lower Power",
      theme: "Leg drive and control",
      exercises: [
        ["Split squats", 4, "8 each"],
        ["Romanian deadlift", 4, "8-10"],
        ["Calf raise", 3, "15-20"],
        ["Wall sit", 2, "max"],
      ],
    },
    {
      title: "Upper Power",
      theme: "Press, pull, brace",
      exercises: [
        ["Pike push-ups", 4, "6-10"],
        ["Chair dips", 3, "8-12"],
        ["Backpack rows", 4, "10-12"],
        ["Dead bugs", 3, "10 each"],
      ],
    },
  ],
  muscle: [
    {
      title: "Hypertrophy Push",
      theme: "Chest, shoulders, triceps",
      exercises: [
        ["Push-ups", 4, "10-15"],
        ["Incline push-ups", 3, "12-15"],
        ["Chair dips", 3, "10-15"],
        ["Plank shoulder taps", 3, "20 total taps"],
      ],
    },
    {
      title: "Hypertrophy Legs",
      theme: "Glutes, quads, calves",
      exercises: [
        ["Squats", 4, "12-20"],
        ["Walking lunges", 3, "12 each"],
        ["Glute bridges", 4, "15-20"],
        ["Calf raise", 4, "15-25"],
      ],
    },
    {
      title: "Back and Core",
      theme: "Pulling volume",
      exercises: [
        ["Backpack rows", 4, "12-15"],
        ["Reverse snow angels", 3, "12-15"],
        ["Dead bugs", 3, "10 each"],
        ["Side plank", 2, "30 sec each"],
      ],
    },
  ],
  conditioning: [
    {
      title: "Sweat Circuit",
      theme: "Full body intervals",
      exercises: [
        ["Mountain climbers", 4, "30 sec"],
        ["Jump squats", 3, "12-15"],
        ["Push-ups", 3, "8-12"],
        ["Plank", 3, "30 sec"],
      ],
    },
    {
      title: "Engine Builder",
      theme: "Stamina and pacing",
      exercises: [
        ["Walking lunges", 4, "12 each"],
        ["Squats", 4, "15-20"],
        ["High knees", 3, "30 sec"],
        ["Wall sit", 2, "max"],
      ],
    },
    {
      title: "Core Cardio",
      theme: "Fast core work",
      exercises: [
        ["Plank shoulder taps", 4, "24 total taps"],
        ["Dead bugs", 3, "12 each"],
        ["Mountain climbers", 4, "35 sec"],
        ["Glute bridges", 3, "15-20"],
      ],
    },
  ],
  mobility: [
    {
      title: "Reset Flow",
      theme: "Mobility and recovery",
      exercises: [
        ["Cat-cow", 2, "10 reps"],
        ["World's greatest stretch", 2, "5 each"],
        ["Glute bridges", 3, "12-15"],
        ["Dead bugs", 2, "8 each"],
      ],
    },
    {
      title: "Core Control",
      theme: "Brace and balance",
      exercises: [
        ["Bird dogs", 3, "8 each"],
        ["Side plank", 2, "25 sec each"],
        ["Hip airplanes", 2, "6 each"],
        ["Light stretching", 1, "10 minutes"],
      ],
    },
    {
      title: "Active Recovery",
      theme: "Low stress movement",
      exercises: [
        ["Easy walk", 1, "15 minutes"],
        ["Hamstring stretch", 2, "30 sec each"],
        ["Couch stretch", 2, "30 sec each"],
        ["Box breathing", 1, "3 minutes"],
      ],
    },
  ],
};

const DEFAULT_PROFILE = {
  xp: 0,
  fish: 0,
  streak: 0,
  bestStreak: 0,
  lastWorkoutDate: null,
  completedWorkouts: 0,
  totalSets: 0,
  selectedCat: "kitten",
  unlockedCats: ["kitten"],
  themeId: DEFAULT_THEME_ID,
  dailyQuests: [],
  dailyQuestGeneratedAt: null,
  cloudSync: { ...DEFAULT_CLOUD_SYNC },
  records: {
    mostSetsWorkout: 0,
    bestWorkoutName: "",
    mostXpWorkout: 0,
    mostFishWorkout: 0,
  },
};

function xpForLevel(level) {
  return Math.max(0, (level - 1) * 100 + Math.max(0, level - 2) * 25);
}

function getLevel(xp) {
  let level = 1;

  while (xp >= xpForLevel(level + 1)) {
    level += 1;
  }

  return level;
}

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function daysBetween(a, b) {
  const first = new Date(`${a}T00:00:00`);
  const second = new Date(`${b}T00:00:00`);
  return Math.round((second - first) / 86400000);
}

function createEmptyWorkout(usedNames = new Set()) {
  return {
    id: null,
    name: generateCatQuestName("Custom Quest", 0, usedNames),
    exercises: [{ id: uid(), name: "", targetSets: 3, targetReps: "" }],
  };
}

const CAT_QUEST_PREFIXES = [
  "Whisker",
  "Pounce",
  "Claw",
  "Tabby",
  "Tiger",
  "Moonpaw",
  "Fierce Fur",
  "Meowgic",
  "Lionheart",
  "Pawprint",
];

const CAT_QUEST_ENDINGS = [
  "Power Quest",
  "Pounce Patrol",
  "Scratch Sprint",
  "Fur-Fueled Trial",
  "Kitty Gauntlet",
  "Tail-Twitch Challenge",
  "Meow Mode Mission",
  "Catnap Crusher",
  "Zoomie Circuit",
  "Nine-Lives Workout",
];

function hashText(text) {
  return String(text || "").split("").reduce((sum, char) => sum + char.charCodeAt(0), 0);
}

function questNameKey(name) {
  return String(name || "").replace(/\s+/g, " ").trim().toLowerCase();
}

function rememberQuestName(usedNames, name) {
  const key = questNameKey(name);

  if (key) {
    usedNames.add(key);
  }

  return usedNames;
}

function reserveQuestName(name, usedNames = new Set()) {
  const baseName = String(name || "Quest").replace(/\s+/g, " ").trim() || "Quest";
  let nextName = baseName;
  let bump = 2;

  while (usedNames.has(questNameKey(nextName))) {
    nextName = `${baseName} ${bump}`;
    bump += 1;
  }

  rememberQuestName(usedNames, nextName);
  return nextName;
}

function generateCatQuestName(seed = "Quest", index = 0, usedNames = new Set()) {
  const base = hashText(seed) + index * 7;
  const prefix = CAT_QUEST_PREFIXES[base % CAT_QUEST_PREFIXES.length];
  const ending =
    CAT_QUEST_ENDINGS[(base + index + String(seed).length) % CAT_QUEST_ENDINGS.length];
  let name = `${prefix} ${ending}`;

  return reserveQuestName(name, usedNames);
}

function inferGoalFocus(goalText) {
  const text = String(goalText || "").toLowerCase();

  if (/mobility|flexibility|stretch|recovery|pain|posture|rest/.test(text)) {
    return "mobility";
  }

  if (/cardio|conditioning|stamina|endurance|fat|lose|weight|sweat/.test(text)) {
    return "conditioning";
  }

  if (/muscle|hypertrophy|size|tone|glute|arms|shoulder|chest/.test(text)) {
    return "muscle";
  }

  return "strength";
}

function resolveGoalFocus(goalText, selectedFocus) {
  return selectedFocus === "auto" ? inferGoalFocus(goalText) : selectedFocus;
}

function goalFocusLabel(focus) {
  return GOAL_FOCUS_OPTIONS.find((item) => item.id === focus)?.label || "Strength";
}

function goalIntensityLabel(intensity) {
  return GOAL_INTENSITY_OPTIONS.find((item) => item.id === intensity)?.label || "Balanced";
}

function adjustGoalExercise(exercise, intensity) {
  const setChange = intensity === "gentle" ? -1 : intensity === "spicy" ? 1 : 0;

  return {
    id: uid(),
    name: exercise[0],
    targetSets: Math.max(Number(exercise[1]) + setChange, 1),
    targetReps: normalizeReps(exercise[2]),
  };
}

function createGoalWorkoutPlan({ goalText, focus, days, intensity, usedNames = new Set() }) {
  const resolvedFocus = resolveGoalFocus(goalText, focus);
  const templates = GOAL_WORKOUT_TEMPLATES[resolvedFocus] || GOAL_WORKOUT_TEMPLATES.strength;
  const safeDays = Math.max(1, Math.min(Number(days) || 3, 5));
  const goal = String(goalText || "").trim();
  const focusLabel = goalFocusLabel(resolvedFocus);
  const intensityLabel = goalIntensityLabel(intensity);
  const xpBase = resolvedFocus === "mobility" ? 10 : resolvedFocus === "conditioning" ? 25 : 30;
  const xpIntensity = intensity === "gentle" ? 5 : intensity === "spicy" ? 25 : 15;
  const fishBonus = intensity === "gentle" ? 1 : intensity === "spicy" ? 3 : 2;

  return Array.from({ length: safeDays }).map((_, index) => {
    const template = templates[index % templates.length];
    const seed = `${goal || focusLabel} ${template.title} ${intensityLabel}`;

    return {
      id: uid(),
      name: generateCatQuestName(`AI ${seed}`, index, usedNames),
      sourceTitle: goal ? `Goal: ${goal.slice(0, 72)}` : `${focusLabel} goal`,
      questDifficulty: "ai",
      questXpBonus: xpBase + xpIntensity + index * 3,
      questFishBonus: fishBonus,
      aiQuest: true,
      customQuest: false,
      dailyQuest: false,
      goalFocus: resolvedFocus,
      goalIntensity: intensity,
      theme: template.theme,
      exercises: template.exercises.map((exercise) =>
        adjustGoalExercise(exercise, intensity)
      ),
    };
  });
}

function normalizeReps(value) {
  return String(value || "")
    .replace(/[–—]/g, "-")
    .replace(/\s+/g, " ")
    .trim();
}

function capitalizeImportedWord(word) {
  const firstLetterIndex = word.search(/[A-Za-z]/);

  if (firstLetterIndex === -1) return word;

  const lettersOnly = word.replace(/[^A-Za-z]/g, "");
  if (lettersOnly.length > 1 && lettersOnly === lettersOnly.toUpperCase()) {
    return word;
  }

  return (
    word.slice(0, firstLetterIndex) +
    word.charAt(firstLetterIndex).toUpperCase() +
    word.slice(firstLetterIndex + 1).toLowerCase()
  );
}

function cleanImportedQuestName(value) {
  return String(value || "")
    .replace(/[–—]/g, "-")
    .replace(/\s*-\s*/g, " ")
    .replace(/\s+/g, " ")
    .replace(/^[\s:]+|[\s:]+$/g, "")
    .trim()
    .split(" ")
    .filter(Boolean)
    .map(capitalizeImportedWord)
    .join(" ");
}

function parseExerciseLine(line) {
  const cleanedLine = line
    .replace(/^[-*•\d.)\s]+/, "")
    .replace(/[–—]/g, "-")
    .replace(/\s+/g, " ")
    .trim();

  const setMatch =
    cleanedLine.match(
      /(\d+)\s*(?:sets?|x)\s*(?:of)?\s*([\d-]+(?:\s*(?:reps?|total\s+taps?|seconds?|secs?|minutes?|mins?|each(?:\s+leg)?))?|to\s+fatigue|fatigue)?/i
    ) ||
    cleanedLine.match(/(\d+)\s*(?:sets?|x)\s*to\s+fatigue/i) ||
    cleanedLine.match(/(\d+)\s*(?:max)\s*(?:sets?|x)?/i);

  if (!setMatch) return null;

  const targetSets = Math.max(parseInt(setMatch[1], 10), 1);
  const afterSets = setMatch[2] ? setMatch[2].replace(/reps?/i, "").trim() : "";
  const maxRepMatch = cleanedLine.match(/(?:max set|max reps?|to failure)/i);
  const repsMatch =
    afterSets ||
    cleanedLine.match(/to\s+fatigue/i)?.[0] ||
    cleanedLine.match(/of\s+([\d-]+\s+total\s+taps?)/i)?.[1] ||
    cleanedLine.match(/([\d-]+\s+total\s+taps?)/i)?.[1] ||
    cleanedLine.match(/of\s+([\d-]+\s+each(?:\s+leg)?)/i)?.[1] ||
    cleanedLine.match(/([\d-]+\s+each(?:\s+leg)?)/i)?.[1] ||
    cleanedLine.match(/of\s+([\d-]+\s*(?:seconds?|secs?|minutes?|mins?))/i)?.[1] ||
    cleanedLine.match(/([\d-]+\s*(?:seconds?|secs?|minutes?|mins?))/i)?.[1] ||
    cleanedLine.match(/of\s+([\d-]+)\s*reps?/i)?.[1] ||
    cleanedLine.match(/([\d-]+)\s*reps?/i)?.[1] ||
    (maxRepMatch ? "max" : "");

  let name = cleanedLine
    .replace(/\bworkout:?$/i, "")
    .replace(/\bfinisher:\s*/i, "")
    .replace(/\bwarm up:\s*/i, "")
    .replace(
      /(\d+)\s*(?:sets?|x)\s*(?:of)?\s*([\d-]+\s*(?:reps?|total\s+taps?|seconds?|secs?|minutes?|mins?|each(?:\s+leg)?)?|to\s+fatigue|fatigue)?/gi,
      ""
    )
    .replace(/(\d+)\s*max\s*(?:sets?|x)?\s*of\s*/i, "")
    .replace(/(?:of\s+)?[\d-]+\s+total\s+taps?/gi, "")
    .replace(/(?:of\s+)?[\d-]+\s+each(?:\s+leg)?/gi, "")
    .replace(/(?:of\s+)?[\d-]+\s*(?:seconds?|secs?|minutes?|mins?)/gi, "")
    .replace(/(?:of\s+)?[\d-]+\s*reps?/gi, "")
    .replace(/\bto fatigue\b/gi, "")
    .replace(/\bto failure\b/gi, "")
    .replace(/[?]+/g, "")
    .replace(/\s*[-:]+\s*$/g, "")
    .trim();

  if (!name && /push-ups?/i.test(cleanedLine)) name = "Push-ups";
  if (!name) name = "Exercise";
  name = cleanImportedQuestName(name);

  return {
    id: uid(),
    name,
    targetSets,
    targetReps: normalizeReps(repsMatch),
  };
}

function parseActivityLine(line) {
  const cleanedLine = line
    .replace(/^[-*•\d.)\s]+/, "")
    .replace(/[–—]/g, "-")
    .replace(/\s+/g, " ")
    .trim();

  if (!cleanedLine || /^(warm up:?|workout:?|optional)$/i.test(cleanedLine)) return null;

  const duration =
    cleanedLine.match(/(\d+\s*-\s*\d+\s*(?:minutes?|mins?|seconds?|secs?))/i)?.[1] ||
    cleanedLine.match(/(\d+\s*-\s*(?:minutes?|mins?|seconds?|secs?))/i)?.[1] ||
    cleanedLine.match(/(\d+\s*(?:minutes?|mins?|seconds?|secs?))/i)?.[1] ||
    cleanedLine.match(/(full rest)/i)?.[1] ||
    cleanedLine.match(/(light stretching only)/i)?.[1] ||
    cleanedLine.match(/(optional easy walk)/i)?.[1] ||
    "";

  if (!duration && !/rest|walk|stretch|cardio|hold|plank/i.test(cleanedLine)) {
    return null;
  }

  let name = cleanedLine
    .replace(/\(.*?\)/g, "")
    .replace(/\boptional\b/gi, "")
    .replace(/\bor\b/gi, "")
    .replace(/\bonly\b/gi, "")
    .replace(/\d+\s*-\s*(?:minutes?|mins?|seconds?|secs?)/gi, "")
    .replace(/\d+\s*-\s*\d+\s*(?:minutes?|mins?|seconds?|secs?)/gi, "")
    .replace(/\d+\s*(?:minutes?|mins?|seconds?|secs?)/gi, "")
    .replace(/[-:]+$/g, "")
    .replace(/[?]+/g, "")
    .trim();

  if (!name && /rest/i.test(cleanedLine)) name = "Rest";
  if (!name) name = "Recovery";

  name = cleanImportedQuestName(name);

  return {
    id: uid(),
    name,
    targetSets: 1,
    targetReps: normalizeReps(duration || "easy"),
  };
}

function parseQuestLines(lines) {
  const skipped = /^(warm up:?|workout:?|day\s+\d+|rest day|active recovery)/i;

  return lines
    .map((line) => line.trim())
    .filter((line) => line && !skipped.test(line))
    .map((line) => parseExerciseLine(line) || parseActivityLine(line))
    .filter(Boolean);
}

function exerciseMeta(exercise) {
  const reps = normalizeReps(exercise.targetReps);
  const repsLabel = reps
    ? /tap|sec|minute|each|fatigue|easy|rest|walk|stretch/i.test(reps)
      ? reps
      : reps.toLowerCase() === "max"
        ? "max reps"
        : `${reps} reps`
    : null;

  return [
    `${exercise.targetSets} ${exercise.targetSets === 1 ? "set" : "sets"}`,
    repsLabel,
  ].filter(Boolean);
}

function workoutSetTotal(workout) {
  return (workout.exercises || []).reduce(
    (sum, exercise) => sum + Math.max(Number(exercise.targetSets) || 0, 0),
    0
  );
}

function workoutRewardPreview(workout) {
  const targetSets = workoutSetTotal(workout);
  const xpBonus = Number(workout.questXpBonus ?? workout.xpBonus) || 0;
  const fishBonus = Number(workout.questFishBonus ?? workout.fishBonus) || 0;
  const xp = 40 + targetSets * 8 + 25 + xpBonus;
  const fish = 3 + Math.floor(targetSets / 3) + 2 + fishBonus;

  return { xp, fish, targetSets };
}

function calculateWorkoutRewards(workout, setsDone, streak) {
  const totalTarget = workoutSetTotal(workout);
  const fullWorkout = setsDone >= totalTarget;
  const streakBonus = Math.min(streak, 7) * 5;
  const xp =
    40 +
    setsDone * 8 +
    streakBonus +
    (fullWorkout ? 25 : 0) +
    (Number(workout.questXpBonus ?? workout.xpBonus) || 0);
  const fish =
    3 +
    Math.floor(setsDone / 3) +
    (fullWorkout ? 2 : 0) +
    (Number(workout.questFishBonus ?? workout.fishBonus) || 0);

  return {
    xp,
    fish,
    fullWorkout,
    totalTarget,
    streakBonus,
  };
}

function pickRandom(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function createQuestOptions() {
  return QUEST_TYPES.map((type) => {
    const picked = pickRandom(QUEST_POOLS[type.id]);

    return {
      ...picked,
      id: uid(),
      difficulty: type.id,
      difficultyLabel: type.label,
      tagline: type.tagline,
      exercises: picked.exercises.map((exercise) => ({
        id: uid(),
        name: exercise[0],
        targetSets: exercise[1],
        targetReps: exercise[2],
      })),
    };
  });
}

function cloneExerciseForQuest(exercise, difficulty) {
  const baseSets = Math.max(Number(exercise.targetSets) || 1, 1);
  const setChange = difficulty === "easy" ? -1 : difficulty === "hard" ? 1 : 0;

  return {
    id: uid(),
    name: exercise.name,
    targetSets: Math.max(baseSets + setChange, 1),
    targetReps: normalizeReps(exercise.targetReps),
  };
}

function createDailyQuestOptions(history, usedNames = new Set()) {
  const lastQuest = history.find((item) => item.workoutSnapshot);
  const source = lastQuest?.workoutSnapshot;

  if (!source?.exercises?.length) {
    return createQuestOptions().map((quest) => ({
      ...quest,
      dailyQuest: true,
      title: generateCatQuestName(`${quest.title} daily`, hashText(quest.title), usedNames),
      sourceWorkoutName: "Starter daily quests",
    }));
  }

  return QUEST_TYPES.map((type, index) => {
    const limit = type.id === "easy" ? 3 : type.id === "medium" ? 4 : 5;
    const exercises = source.exercises
      .slice(0, limit)
      .map((exercise) => cloneExerciseForQuest(exercise, type.id));

    if (type.id === "hard" && exercises.length < 5) {
      exercises.push({
        id: uid(),
        name: "Finisher push-ups",
        targetSets: 1,
        targetReps: "max",
      });
    }

    return {
      id: uid(),
      title: generateCatQuestName(`${source.name} ${type.id} daily`, index, usedNames),
      difficulty: type.id,
      difficultyLabel: type.label,
      tagline: type.tagline,
      theme: `Based on ${source.name}`,
      xpBonus: type.id === "easy" ? 15 : type.id === "medium" ? 35 : 70,
      fishBonus: type.id === "easy" ? 1 : type.id === "medium" ? 2 : 4,
      dailyQuest: true,
      sourceWorkoutName: source.name,
      exercises,
    };
  });
}

function uniquifyQuestTitles(quests, usedNames = new Set()) {
  return (quests || []).map((quest) => ({
    ...quest,
    title: reserveQuestName(quest.title || quest.name || "Quest", usedNames),
  }));
}

function dailyQuestsExpired(generatedAt) {
  if (!generatedAt) return true;
  return Date.now() - new Date(generatedAt).getTime() >= 24 * 60 * 60 * 1000;
}

function makeInitialState() {
  return {
    workouts: STARTER_WORKOUTS,
    profile: {
      ...DEFAULT_PROFILE,
      cloudSync: { ...DEFAULT_CLOUD_SYNC },
      records: { ...DEFAULT_PROFILE.records },
    },
    history: [],
  };
}

function normalizeQuestNamesInState(state) {
  const usedNames = new Set();
  const history = state.history || [];
  history.forEach((item) => rememberQuestName(usedNames, item.workoutName));
  const workouts = (state.workouts || []).map((workout) => ({
    ...workout,
    name: reserveQuestName(workout.name, usedNames),
  }));

  return {
    ...state,
    workouts,
    profile: {
      ...state.profile,
      dailyQuests: uniquifyQuestTitles(state.profile?.dailyQuests, usedNames),
    },
  };
}

function normalizeLoadedState(saved) {
  return normalizeQuestNamesInState({
    workouts: Array.isArray(saved.workouts) ? saved.workouts : STARTER_WORKOUTS,
    profile: {
      ...DEFAULT_PROFILE,
      ...(saved.profile || {}),
      unlockedCats: saved.profile?.unlockedCats || ["kitten"],
      themeId: saved.profile?.themeId || DEFAULT_THEME_ID,
      dailyQuests: Array.isArray(saved.profile?.dailyQuests)
        ? saved.profile.dailyQuests
        : [],
      dailyQuestGeneratedAt: saved.profile?.dailyQuestGeneratedAt || null,
      cloudSync: {
        ...DEFAULT_CLOUD_SYNC,
        ...(saved.profile?.cloudSync || {}),
      },
      records: {
        ...DEFAULT_PROFILE.records,
        ...(saved.profile?.records || {}),
      },
    },
    history: Array.isArray(saved.history) ? saved.history : [],
  });
}

function parseWorkoutPaste(text, usedNames = new Set()) {
  const trimmed = text.trim();
  if (!trimmed) return null;
  const importUsedNames = new Set(usedNames);

  try {
    const parsed = JSON.parse(trimmed);
    const jsonWorkouts = Array.isArray(parsed.workouts) ? parsed.workouts : null;

    if (jsonWorkouts?.length) {
      const branchUsedNames = new Set(importUsedNames);
      const workouts = jsonWorkouts
        .map((workout, index) => {
          const exercises = (workout.exercises || [])
            .filter((exercise) => exercise.name)
            .map((exercise) => ({
              id: uid(),
              name: String(exercise.name).trim(),
              targetSets: Math.max(Number(exercise.targetSets || exercise.sets) || 3, 1),
              targetReps: normalizeReps(exercise.targetReps || exercise.reps),
            }));

          if (!exercises.length) return null;

          return {
            id: uid(),
            name: generateCatQuestName(workout.name || `Day ${index + 1}`, index, branchUsedNames),
            sourceTitle: workout.name || `Day ${index + 1}`,
            questDifficulty: "imported",
            questXpBonus: 0,
            questFishBonus: 0,
            customQuest: true,
            dailyQuest: false,
            exercises,
          };
        })
        .filter(Boolean);

      if (workouts.length) return { type: "batch", workouts };
    }

    const exercises = (parsed.exercises || [])
      .filter((exercise) => exercise.name)
      .map((exercise) => ({
        id: uid(),
        name: String(exercise.name).trim(),
        targetSets: Math.max(Number(exercise.targetSets || exercise.sets) || 3, 1),
        targetReps: normalizeReps(exercise.targetReps || exercise.reps),
      }));

    if (parsed.name && exercises.length) {
      return {
        type: "single",
        workout: {
          id: null,
          name: generateCatQuestName(parsed.name, 0, importUsedNames),
          sourceTitle: String(parsed.name).trim(),
          questDifficulty: "imported",
          questXpBonus: 0,
          questFishBonus: 0,
          customQuest: true,
          dailyQuest: false,
          exercises,
        },
      };
    }
  } catch {}

  const lines = trimmed
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const dayMatches = [...trimmed.matchAll(/(^|\n)\s*(Day\s+\d+\s*[–—-]?.*?)(?=\n|$)/gi)];

  if (dayMatches.length > 1) {
    const branchUsedNames = new Set(importUsedNames);
    const workouts = dayMatches
      .map((match, index) => {
        const start = match.index + match[1].length;
        const end =
          index + 1 < dayMatches.length
            ? dayMatches[index + 1].index
            : trimmed.length;
        const section = trimmed.slice(start, end).trim();
        const sectionLines = section
          .split(/\r?\n/)
          .map((line) => line.trim())
          .filter(Boolean);
        const sourceTitle = sectionLines[0] || `Day ${index + 1}`;
        const exercises = parseQuestLines(sectionLines.slice(1));

        if (!exercises.length) return null;

        return {
          id: uid(),
          name: generateCatQuestName(sourceTitle, index, branchUsedNames),
          sourceTitle,
          questDifficulty: "imported",
          questXpBonus: 0,
          questFishBonus: 0,
          customQuest: true,
          dailyQuest: false,
          exercises,
        };
      })
      .filter(Boolean);

    if (workouts.length) return { type: "batch", workouts };
  }

  const title =
    lines.find((line) => !/(\d+\s*(sets?|x)|\d+\s*max\s*set|warm up|workout:)/i.test(line)) ||
    "Imported Workout";

  const exercises = parseQuestLines(lines);

  if (!exercises.length) return null;

  return {
    type: "single",
    workout: {
      id: null,
      name: generateCatQuestName(title, 0, importUsedNames),
      sourceTitle: title.replace(/^[-*•\d.)\s]+/, "").trim() || "Imported Workout",
      questDifficulty: "imported",
      questXpBonus: 0,
      questFishBonus: 0,
      customQuest: true,
      dailyQuest: false,
      exercises,
    },
  };
}

export default function App() {
  const [screen, setScreen] = useState("home");
  const [workouts, setWorkouts] = useState([]);
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [history, setHistory] = useState([]);
  const [editing, setEditing] = useState(null);
  const [session, setSession] = useState(null);
  const [pasteText, setPasteText] = useState("");
  const [questOptions, setQuestOptions] = useState([]);
  const [backupText, setBackupText] = useState("");
  const [goalText, setGoalText] = useState("");
  const [goalFocus, setGoalFocus] = useState("auto");
  const [goalDays, setGoalDays] = useState(3);
  const [goalIntensity, setGoalIntensity] = useState("balanced");
  const [goalPlan, setGoalPlan] = useState([]);
  const [customQuestImportOpen, setCustomQuestImportOpen] = useState(false);
  const [questSectionsOpen, setQuestSectionsOpen] = useState({
    daily: true,
    giver: false,
    creator: false,
  });
  const [message, setMessage] = useState("");
  const [loaded, setLoaded] = useState(false);
  const rewardPulse = useRef(new Animated.Value(1)).current;

  const level = getLevel(profile.xp);
  const selectedCat = CATS.find((cat) => cat.id === profile.selectedCat) || CATS[0];
  const theme = THEMES.find((item) => item.id === profile.themeId) || THEMES[0];
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const nextLevelXp = xpForLevel(level + 1);
  const currentLevelXp = xpForLevel(level);
  const levelProgress = profile.xp - currentLevelXp;
  const levelTarget = nextLevelXp - currentLevelXp;
  const progressPercent = Math.min(100, (levelProgress / levelTarget) * 100);
  const achievements = useMemo(
    () =>
      ACHIEVEMENTS.map((achievement) => ({
        ...achievement,
        earned: achievement.unlocked({ profile, history, level }),
      })),
    [profile, history, level]
  );

  const totalSessionSets = useMemo(() => {
    if (!session) return 0;
    return Object.values(session.sets).reduce((sum, count) => sum + count, 0);
  }, [session]);

  const totalSessionTarget = useMemo(() => {
    if (!session) return 0;
    return workoutSetTotal(session.workout);
  }, [session]);

  useEffect(() => {
    loadState();
  }, []);

  useEffect(() => {
    if (loaded) {
      saveState();
    }
  }, [loaded, workouts, profile, history]);

  useEffect(() => {
    if (screen === "generate" && loaded) {
      ensureDailyQuests();
    }
  }, [screen, loaded]);

  async function loadState() {
    try {
      const saved = await AsyncStorage.getItem(STORAGE_KEY);
      const nextState = saved ? normalizeLoadedState(JSON.parse(saved)) : makeInitialState();

      setWorkouts(nextState.workouts);
      setProfile(nextState.profile);
      setHistory(nextState.history);
    } catch {
      const fallback = makeInitialState();
      setWorkouts(fallback.workouts);
      setProfile(fallback.profile);
      setHistory(fallback.history);
    } finally {
      setLoaded(true);
    }
  }

  async function saveState() {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ workouts, profile, history })
      );
    } catch {}
  }

  function showMessage(text) {
    setMessage(text);
  }

  function createUsedQuestNameSet(options = {}) {
    const {
      includeWorkouts = true,
      includeDailyQuests = true,
      includeQuestOptions = true,
      includeGoalPlan = true,
      includeHistory = true,
      excludeWorkoutId = null,
      excludeQuestId = null,
    } = options;
    const usedNames = new Set();

    if (includeWorkouts) {
      workouts.forEach((workout) => {
        if (workout.id !== excludeWorkoutId) {
          rememberQuestName(usedNames, workout.name);
        }
      });
    }

    if (includeDailyQuests) {
      (profile.dailyQuests || []).forEach((quest) => {
        if (quest.id !== excludeQuestId) {
          rememberQuestName(usedNames, quest.title || quest.name);
        }
      });
    }

    if (includeQuestOptions) {
      questOptions.forEach((quest) => {
        if (quest.id !== excludeQuestId) {
          rememberQuestName(usedNames, quest.title || quest.name);
        }
      });
    }

    if (includeGoalPlan) {
      goalPlan.forEach((workout) => rememberQuestName(usedNames, workout.name));
    }

    if (includeHistory) {
      history.forEach((item) => rememberQuestName(usedNames, item.workoutName));
    }

    return usedNames;
  }

  function ensureDailyQuests(force = false) {
    const shouldRefresh =
      force ||
      !profile.dailyQuests?.length ||
      dailyQuestsExpired(profile.dailyQuestGeneratedAt);

    if (!shouldRefresh) {
      const usedNames = createUsedQuestNameSet({
        includeDailyQuests: false,
        includeQuestOptions: false,
      });
      const dailyQuests = uniquifyQuestTitles(profile.dailyQuests, usedNames);
      const renamed = dailyQuests.some(
        (quest, index) => quest.title !== profile.dailyQuests[index]?.title
      );

      setQuestOptions(dailyQuests);

      if (renamed) {
        setProfile((prev) => ({
          ...prev,
          dailyQuests,
        }));
      }

      return;
    }

    const dailyQuests = createDailyQuestOptions(history, createUsedQuestNameSet());

    setQuestOptions(dailyQuests);
    setProfile((prev) => ({
      ...prev,
      dailyQuests,
      dailyQuestGeneratedAt: new Date().toISOString(),
    }));
  }

  function playRewardAnimation() {
    rewardPulse.setValue(1);
    Animated.sequence([
      Animated.spring(rewardPulse, {
        toValue: 1.08,
        friction: 3,
        tension: 90,
        useNativeDriver: true,
      }),
      Animated.spring(rewardPulse, {
        toValue: 1,
        friction: 4,
        tension: 70,
        useNativeDriver: true,
      }),
    ]).start();
  }

  function openCreate(workout = null) {
    setEditing(
      workout
        ? JSON.parse(JSON.stringify(workout))
        : createEmptyWorkout(createUsedQuestNameSet())
    );
    setScreen("create");
    showMessage("");
  }

  function saveWorkout() {
    const cleaned = editing.exercises
      .filter((exercise) => exercise.name.trim())
      .map((exercise) => ({
        id: exercise.id || uid(),
        name: exercise.name.trim(),
        targetSets: Math.max(Number(exercise.targetSets) || 1, 1),
        targetReps: normalizeReps(exercise.targetReps),
      }));

    if (!cleaned.length) {
      showMessage("Add at least one exercise.");
      return;
    }

    const usedNames = createUsedQuestNameSet({ excludeWorkoutId: editing.id });
    const workoutName = editing.name.trim()
      ? reserveQuestName(editing.name.trim(), usedNames)
      : generateCatQuestName("Custom Quest", 0, usedNames);

    const workout = {
      id: editing.id || uid(),
      name: workoutName,
      sourceTitle: editing.sourceTitle,
      questDifficulty: editing.questDifficulty || "custom",
      questXpBonus: Number(editing.questXpBonus) || 0,
      questFishBonus: Number(editing.questFishBonus) || 0,
      customQuest: !!editing.customQuest || editing.questDifficulty === "imported",
      dailyQuest: !!editing.dailyQuest && editing.questDifficulty !== "imported",
      exercises: cleaned,
    };

    if (editing.id) {
      setWorkouts((prev) =>
        prev.map((item) => (item.id === workout.id ? workout : item))
      );
    } else {
      setWorkouts((prev) => [...prev, workout]);
    }

    setScreen("home");
    showMessage("Workout saved.");
  }

  function deleteWorkout(id) {
    setWorkouts((prev) => prev.filter((workout) => workout.id !== id));
    showMessage("Workout deleted.");
  }

  function addExercise() {
    setEditing((prev) => ({
      ...prev,
      exercises: [
        ...prev.exercises,
        { id: uid(), name: "", targetSets: 3, targetReps: "" },
      ],
    }));
  }

  function removeExercise(index) {
    setEditing((prev) => ({
      ...prev,
      exercises:
        prev.exercises.length === 1
          ? prev.exercises
          : prev.exercises.filter((_, itemIndex) => itemIndex !== index),
    }));
  }

  function updateExercise(index, patch) {
    setEditing((prev) => {
      const exercises = [...prev.exercises];
      exercises[index] = { ...exercises[index], ...patch };
      return { ...prev, exercises };
    });
  }

  function startSession(workout) {
    const sets = {};

    workout.exercises.forEach((exercise) => {
      sets[exercise.id] = 0;
    });

    setSession({ workout, sets, startedAt: new Date().toISOString() });
    setScreen("session");
    showMessage("");
  }

  function logSet(id) {
    setSession((prev) => {
      const exercise = prev.workout.exercises.find((item) => item.id === id);
      if (!exercise || prev.sets[id] >= exercise.targetSets) return prev;

      return {
        ...prev,
        sets: {
          ...prev.sets,
          [id]: prev.sets[id] + 1,
        },
      };
    });
  }

  function undoSet(id) {
    setSession((prev) => {
      if (prev.sets[id] <= 0) return prev;

      return {
        ...prev,
        sets: {
          ...prev.sets,
          [id]: prev.sets[id] - 1,
        },
      };
    });
  }

  function finishSession() {
    if (!session) return;

    const setsDone = Object.values(session.sets).reduce((sum, count) => sum + count, 0);
    const workoutSnapshot = {
      ...session.workout,
      exercises: session.workout.exercises.map((exercise) => ({ ...exercise })),
    };
    const date = todayKey();
    const lastDate = profile.lastWorkoutDate;
    const dateGap = lastDate ? daysBetween(lastDate, date) : null;
    const nextStreak =
      lastDate === date ? profile.streak : dateGap === 1 ? profile.streak + 1 : 1;
    const rewards = calculateWorkoutRewards(session.workout, setsDone, nextStreak);
    const earnedXp = rewards.xp;
    const earnedFish = rewards.fish;
    const oldLevel = getLevel(profile.xp);
    const newXp = profile.xp + earnedXp;
    const newLevel = getLevel(newXp);

    setProfile((prev) => ({
      ...prev,
      xp: newXp,
      fish: prev.fish + earnedFish,
      streak: nextStreak,
      bestStreak: Math.max(prev.bestStreak, nextStreak),
      lastWorkoutDate: date,
      completedWorkouts: prev.completedWorkouts + 1,
      totalSets: prev.totalSets + setsDone,
      records: {
        ...prev.records,
        mostSetsWorkout: Math.max(prev.records?.mostSetsWorkout || 0, setsDone),
        bestWorkoutName:
          setsDone > (prev.records?.mostSetsWorkout || 0)
            ? session.workout.name
            : prev.records?.bestWorkoutName || "",
        mostXpWorkout: Math.max(prev.records?.mostXpWorkout || 0, earnedXp),
        mostFishWorkout: Math.max(prev.records?.mostFishWorkout || 0, earnedFish),
      },
    }));

    setHistory((prev) => [
      {
        id: uid(),
        date,
        completedAt: new Date().toLocaleString(),
        workoutName: session.workout.name,
        setsDone,
        setsTarget: rewards.totalTarget,
        xp: earnedXp,
        fish: earnedFish,
        fullWorkout: rewards.fullWorkout,
        catName: selectedCat.name,
        catEmoji: selectedCat.emoji,
        questDifficulty: session.workout.questDifficulty,
        workoutSnapshot,
      },
      ...prev.slice(0, 24),
    ]);

    setWorkouts((prev) => prev.filter((workout) => workout.id !== session.workout.id));
    setSession(null);
    setScreen("home");
    playRewardAnimation();
    showMessage(
      newLevel > oldLevel
        ? `Level up! +${earnedXp} XP and +${earnedFish} 🐟.`
        : `Workout complete: +${earnedXp} XP and +${earnedFish} 🐟.`
    );
  }

  function importWorkout() {
    const parsed = parseWorkoutPaste(pasteText, createUsedQuestNameSet());

    if (!parsed) {
      showMessage("Paste a workout with lines like: Squat 4x8.");
      return;
    }

    setPasteText("");

    if (parsed.type === "batch") {
      setWorkouts((prev) => [...parsed.workouts, ...prev]);
      setScreen("home");
      showMessage(`${parsed.workouts.length} custom cat quests imported.`);
      return;
    }

    setEditing(parsed.workout);
    setScreen("create");
    showMessage("Imported. Review it, then save.");
  }

  function generateGoalPlan() {
    const nextPlan = createGoalWorkoutPlan({
      goalText,
      focus: goalFocus,
      days: goalDays,
      intensity: goalIntensity,
      usedNames: createUsedQuestNameSet({ includeGoalPlan: false }),
    });
    const resolvedFocus = resolveGoalFocus(goalText, goalFocus);

    setGoalPlan(nextPlan);
    showMessage(
      `${nextPlan.length} ${goalFocusLabel(resolvedFocus).toLowerCase()} workouts generated.`
    );
  }

  function addGoalWorkout(planWorkout) {
    const usedNames = createUsedQuestNameSet({ includeGoalPlan: false });
    const workout = {
      ...planWorkout,
      id: uid(),
      name: reserveQuestName(planWorkout.name, usedNames),
      exercises: planWorkout.exercises.map((exercise) => ({
        ...exercise,
        id: uid(),
      })),
    };

    setWorkouts((prev) => [workout, ...prev]);
    setGoalPlan((prev) => prev.filter((item) => item.id !== planWorkout.id));
    showMessage(`${workout.name} added.`);
  }

  function addAllGoalWorkouts() {
    if (!goalPlan.length) {
      showMessage("Generate a plan first.");
      return;
    }

    const usedNames = createUsedQuestNameSet({ includeGoalPlan: false });
    const workoutsToAdd = goalPlan.map((planWorkout) => ({
      ...planWorkout,
      id: uid(),
      name: reserveQuestName(planWorkout.name, usedNames),
      exercises: planWorkout.exercises.map((exercise) => ({
        ...exercise,
        id: uid(),
      })),
    }));

    setWorkouts((prev) => [...workoutsToAdd, ...prev]);
    setGoalPlan([]);
    setScreen("home");
    showMessage(`${workoutsToAdd.length} Quest Giver quests added.`);
  }

  function addGeneratedQuest(quest) {
    const usedNames = createUsedQuestNameSet({
      excludeQuestId: quest.id,
    });
    const workout = {
      id: uid(),
      name: reserveQuestName(quest.title, usedNames),
      questDifficulty: quest.difficulty,
      questXpBonus: quest.xpBonus,
      questFishBonus: quest.fishBonus,
      dailyQuest: !!quest.dailyQuest,
      sourceDailyQuestId: quest.dailyQuest ? quest.id : null,
      sourceWorkoutName: quest.sourceWorkoutName,
      exercises: quest.exercises.map((exercise) => ({
        ...exercise,
        id: uid(),
      })),
    };

    setWorkouts((prev) => [workout, ...prev]);
    if (quest.dailyQuest) {
      const remainingDailyQuests = questOptions.filter((item) => item.id !== quest.id);
      setQuestOptions(remainingDailyQuests);
      setProfile((prev) => ({
        ...prev,
        dailyQuests: remainingDailyQuests,
      }));
    }
    setScreen("home");
    showMessage(
      `${workout.name} added. Complete it for +${quest.xpBonus} bonus XP.`
    );
  }

  function repeatQuest(item) {
    if (!item.workoutSnapshot?.exercises?.length) {
      showMessage("This older history item cannot be repeated.");
      return;
    }

    const usedNames = createUsedQuestNameSet();
    const repeatedQuest = {
      ...item.workoutSnapshot,
      id: uid(),
      name: generateCatQuestName(`${item.workoutName} repeat ${Date.now()}`, 0, usedNames),
      sourceTitle: `Repeat of ${item.workoutName}`,
      repeatedFrom: item.id,
      dailyQuest: false,
      exercises: item.workoutSnapshot.exercises.map((exercise) => ({
        ...exercise,
        id: uid(),
      })),
    };

    setWorkouts((prev) => [repeatedQuest, ...prev]);
    setScreen("home");
    showMessage(`${repeatedQuest.name} added from history.`);
  }

  function createBackupText() {
    const backup = JSON.stringify(
      {
        version: 3,
        appVersion: APP_RELEASE.version,
        exportedAt: new Date().toISOString(),
        workouts,
        profile,
        history,
      },
      null,
      2
    );

    setBackupText(backup);
    showMessage("Backup created. Keep this text somewhere safe.");
  }

  function updateCloudSync(patch) {
    setProfile((prev) => ({
      ...prev,
      cloudSync: {
        ...DEFAULT_CLOUD_SYNC,
        ...(prev.cloudSync || {}),
        ...patch,
      },
    }));
  }

  function toggleCloudSync() {
    const enabled = !profile.cloudSync?.enabled;

    updateCloudSync({
      enabled,
      lastSyncStatus: enabled ? "Ready" : "Paused",
    });
    showMessage(enabled ? "Cloud Sync ready." : "Cloud Sync paused.");
  }

  async function syncNow() {
    const cloudSync = {
      ...DEFAULT_CLOUD_SYNC,
      ...(profile.cloudSync || {}),
    };

    if (!cloudSync.enabled) {
      showMessage("Turn on Cloud Sync first.");
      return;
    }

    if (!cloudSync.accountEmail.trim()) {
      showMessage("Add an email before syncing.");
      return;
    }

    const syncedAt = new Date().toISOString();
    const nextCloudSync = {
      ...cloudSync,
      lastSyncedAt: syncedAt,
      lastSyncStatus: "Sync copy saved",
    };
    const snapshot = {
      version: 3,
      appVersion: APP_RELEASE.version,
      exportedAt: syncedAt,
      workouts,
      profile: {
        ...profile,
        cloudSync: nextCloudSync,
      },
      history,
    };
    const serialized = JSON.stringify(snapshot);

    try {
      await AsyncStorage.setItem(CLOUD_SHADOW_KEY, serialized);
      updateCloudSync({
        ...nextCloudSync,
        lastBackupSize: serialized.length,
      });
      setBackupText(JSON.stringify(snapshot, null, 2));
      showMessage("Sync copy saved for your account.");
    } catch {
      updateCloudSync({ lastSyncStatus: "Sync failed" });
      showMessage("Sync copy could not be saved.");
    }
  }

  async function restoreSyncCopy() {
    try {
      const saved = await AsyncStorage.getItem(CLOUD_SHADOW_KEY);

      if (!saved) {
        showMessage("No sync copy found yet.");
        return;
      }

      const nextState = normalizeLoadedState(JSON.parse(saved));
      setWorkouts(nextState.workouts);
      setProfile(nextState.profile);
      setHistory(nextState.history);
      setBackupText(JSON.stringify(JSON.parse(saved), null, 2));
      showMessage("Sync copy restored.");
    } catch {
      showMessage("Sync copy could not be restored.");
    }
  }

  function restoreBackupText() {
    try {
      const parsed = JSON.parse(backupText);
      const nextState = normalizeLoadedState(parsed);

      setWorkouts(nextState.workouts);
      setProfile(nextState.profile);
      setHistory(nextState.history);
      showMessage("Backup imported.");
    } catch {
      showMessage("That backup text could not be read.");
    }
  }

  function unlockCat(cat) {
    if (profile.unlockedCats.includes(cat.id)) {
      setProfile((prev) => ({ ...prev, selectedCat: cat.id }));
      showMessage(`${cat.name} is your workout buddy.`);
      return;
    }

    if (level < cat.level) {
      showMessage(`Reach level ${cat.level} to unlock ${cat.name}.`);
      return;
    }

    if (profile.fish < cat.cost) {
      showMessage(`${cat.name} needs ${cat.cost} 🐟.`);
      return;
    }

    setProfile((prev) => ({
      ...prev,
      fish: prev.fish - cat.cost,
      selectedCat: cat.id,
      unlockedCats: [...prev.unlockedCats, cat.id],
    }));
    showMessage(`${cat.name} unlocked.`);
  }

  function selectTheme(themeId) {
    const nextTheme = THEMES.find((item) => item.id === themeId);
    if (!nextTheme) return;

    setProfile((prev) => ({
      ...prev,
      themeId,
    }));
    showMessage(`${nextTheme.name} applied.`);
  }

  function toggleQuestSection(section) {
    setQuestSectionsOpen((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  }

  function renderQuestDropdown(section, title, subtitle, children) {
    const expanded = questSectionsOpen[section];

    return (
      <View style={styles.dropdownBlock}>
        <Pressable
          style={[styles.dropdownTab, expanded && styles.dropdownTabOpen]}
          onPress={() => {
            if (section === "daily" && !expanded) {
              ensureDailyQuests();
            }
            toggleQuestSection(section);
          }}
        >
          <View style={styles.cardTitleWrap}>
            <Text style={styles.dropdownTitle}>{title}</Text>
            <Text style={styles.dropdownSubtitle}>{subtitle}</Text>
          </View>
          <Text style={styles.dropdownChevron}>{expanded ? "-" : "+"}</Text>
        </Pressable>

        {expanded && <View style={styles.dropdownContent}>{children}</View>}
      </View>
    );
  }

  function renderQuestCreator() {
    return (
      <View style={styles.card}>
        <Text style={styles.workoutTitle}>Custom Quest</Text>
        <Text style={styles.mutedText}>
          Build your own quest or import a saved workout plan.
        </Text>
        <View style={styles.row}>
          <Pressable style={styles.primaryButtonInline} onPress={() => openCreate()}>
            <Text style={styles.primaryButtonText}>Create Quest</Text>
          </Pressable>
          <Pressable
            style={styles.secondaryButton}
            onPress={() => setCustomQuestImportOpen((prev) => !prev)}
          >
            <Text style={styles.secondaryButtonText}>
              {customQuestImportOpen ? "Hide Import" : "Import Quest"}
            </Text>
          </Pressable>
        </View>

        {customQuestImportOpen && (
          <View style={styles.importPanel}>
            <Text style={styles.fieldLabel}>Import Quest</Text>
            <Text style={styles.mutedText}>
              Paste one workout or a full 7, 14, or 30 day plan.
            </Text>
            <TextInput
              style={[styles.input, styles.bigInput]}
              multiline
              placeholder={"Example:\nFull Body\nSquat 4x8\nBench Press 3 sets\nRow 3x10"}
              placeholderTextColor="#7E8798"
              value={pasteText}
              onChangeText={setPasteText}
            />
            <Pressable style={styles.primaryButton} onPress={importWorkout}>
              <Text style={styles.primaryButtonText}>Import and Review</Text>
            </Pressable>
          </View>
        )}
      </View>
    );
  }

  function renderQuestGiver() {
    return (
      <>
        <View style={styles.card}>
          <Text style={styles.workoutTitle}>Goal</Text>
          <TextInput
            style={[styles.input, styles.goalInput]}
            multiline
            placeholder="Example: Build stronger legs, train 3 days a week, and keep sessions under 40 minutes."
            placeholderTextColor="#7E8798"
            value={goalText}
            onChangeText={setGoalText}
          />

          <Text style={styles.fieldLabel}>Focus</Text>
          <View style={styles.optionGrid}>
            {GOAL_FOCUS_OPTIONS.map((option) => {
              const selected = goalFocus === option.id;

              return (
                <Pressable
                  key={option.id}
                  style={[styles.optionButton, selected && styles.optionButtonActive]}
                  onPress={() => setGoalFocus(option.id)}
                >
                  <Text
                    style={[
                      styles.optionButtonText,
                      selected && styles.optionButtonTextActive,
                    ]}
                  >
                    {option.label}
                  </Text>
                  <Text
                    style={[
                      styles.optionHint,
                      selected && styles.optionHintActive,
                    ]}
                  >
                    {option.tagline}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Text style={styles.fieldLabel}>Training Days</Text>
          <View style={styles.optionGrid}>
            {GOAL_DAY_OPTIONS.map((days) => {
              const selected = goalDays === days;

              return (
                <Pressable
                  key={days}
                  style={[styles.optionButton, selected && styles.optionButtonActive]}
                  onPress={() => setGoalDays(days)}
                >
                  <Text
                    style={[
                      styles.optionButtonText,
                      selected && styles.optionButtonTextActive,
                    ]}
                  >
                    {days} days
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Text style={styles.fieldLabel}>Intensity</Text>
          <View style={styles.optionGrid}>
            {GOAL_INTENSITY_OPTIONS.map((option) => {
              const selected = goalIntensity === option.id;

              return (
                <Pressable
                  key={option.id}
                  style={[styles.optionButton, selected && styles.optionButtonActive]}
                  onPress={() => setGoalIntensity(option.id)}
                >
                  <Text
                    style={[
                      styles.optionButtonText,
                      selected && styles.optionButtonTextActive,
                    ]}
                  >
                    {option.label}
                  </Text>
                  <Text
                    style={[
                      styles.optionHint,
                      selected && styles.optionHintActive,
                    ]}
                  >
                    {option.tagline}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Pressable style={styles.primaryButton} onPress={generateGoalPlan}>
            <Text style={styles.primaryButtonText}>Generate Quests</Text>
          </Pressable>
        </View>

        {!!goalPlan.length && (
          <Pressable style={styles.addExerciseButton} onPress={addAllGoalWorkouts}>
            <Text style={styles.addExerciseButtonText}>Add All Quest Giver Quests</Text>
          </Pressable>
        )}

        {goalPlan.map((workout) => {
          const rewardPreview = workoutRewardPreview(workout);

          return (
            <View key={workout.id} style={[styles.questCard, styles.aiQuestCard]}>
              <Text style={styles.aiBanner}>QUEST GIVER</Text>
              <View style={styles.questHeader}>
                <View style={styles.cardTitleWrap}>
                  <Text style={styles.questDifficulty}>
                    {goalFocusLabel(workout.goalFocus)} - {goalIntensityLabel(workout.goalIntensity)}
                  </Text>
                  <Text style={styles.questName}>{workout.name}</Text>
                  <Text style={styles.mutedText}>
                    {workout.theme} - {workout.sourceTitle}
                  </Text>
                </View>
                <View style={styles.questRewardBox}>
                  <Text style={styles.questRewardText}>+{rewardPreview.xp}</Text>
                  <Text style={styles.questRewardLabel}>XP</Text>
                </View>
              </View>

              {workout.exercises.map((exercise) => (
                <View key={exercise.id} style={styles.exerciseRow}>
                  <Text style={styles.exerciseName}>{exercise.name}</Text>
                  <View style={styles.chipRow}>
                    {exerciseMeta(exercise).map((item) => (
                      <Text key={item} style={styles.metaChip}>
                        {item}
                      </Text>
                    ))}
                  </View>
                </View>
              ))}

              <View style={styles.chipRow}>
                <Text style={styles.rewardChip}>
                  Worth {rewardPreview.xp}+ XP
                </Text>
                <Text style={styles.rewardChip}>
                  {rewardPreview.fish} fish on full clear
                </Text>
              </View>

              <Pressable style={styles.primaryButton} onPress={() => addGoalWorkout(workout)}>
                <Text style={styles.primaryButtonText}>Add Quest</Text>
              </Pressable>
            </View>
          );
        })}
      </>
    );
  }

  function renderShell(children) {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.header}>
            <Text style={styles.logo}>Meow Fit</Text>
            <Text style={styles.logoMeta}>
              {selectedCat.emoji} Level {level}
            </Text>
          </View>

          <Animated.View
            style={[styles.heroPanel, { transform: [{ scale: rewardPulse }] }]}
          >
            <View style={styles.catBubble}>
              <Text style={styles.catEmoji}>{selectedCat.emoji}</Text>
            </View>
            <View style={styles.heroCopy}>
              <Text style={styles.heroTitle}>{selectedCat.name}</Text>
              <Text style={styles.heroText}>
                {profile.xp} XP • {profile.fish} 🐟 • {profile.streak} 🔥 streak
              </Text>
              <View style={styles.progressTrack}>
                <View style={[styles.progressFill, { width: `${progressPercent}%` }]} />
              </View>
              <Text style={styles.smallText}>
                {levelProgress} / {levelTarget} XP to level {level + 1}
              </Text>
            </View>
          </Animated.View>

          <View style={styles.tabBar}>
            {[
              ["home", "Workouts"],
              ["generate", "Quests"],
              ["awards", "Awards"],
              ["shop", "Cats"],
              ["history", "History"],
              ["settings", "Settings"],
            ].map(([id, label]) => (
              <Pressable
                key={id}
                style={[styles.tabButton, screen === id && styles.activeTab]}
                onPress={() => {
                  if (id === "generate") {
                    ensureDailyQuests();
                  }
                  setScreen(id);
                  showMessage("");
                }}
              >
                <Text style={[styles.tabText, screen === id && styles.activeTabText]}>
                  {label}
                </Text>
              </Pressable>
            ))}
          </View>

          {!!message && <Text style={styles.message}>{message}</Text>}

          {children}
        </ScrollView>
      </SafeAreaView>
    );
  }

  if (screen === "home") {
    return renderShell(
      <>
        <View style={styles.statsGrid}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{profile.completedWorkouts}</Text>
            <Text style={styles.statLabel}>Workouts</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{profile.totalSets}</Text>
            <Text style={styles.statLabel}>Sets</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{profile.bestStreak}</Text>
            <Text style={styles.statLabel}>Best streak</Text>
          </View>
        </View>

        {workouts.map((workout) => {
          const rewardPreview = workoutRewardPreview(workout);
          const isAiQuest = !!workout.aiQuest || workout.questDifficulty === "ai";
          const isCustomQuest = !!workout.customQuest || workout.questDifficulty === "imported";
          const isDailyQuest = !!workout.dailyQuest && !isCustomQuest && !isAiQuest;

          return (
            <View key={workout.id} style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={styles.cardTitleWrap}>
                  <Text style={styles.workoutTitle}>{workout.name}</Text>
                  {isDailyQuest && (
                    <Text style={styles.dailyBanner}>DAILY QUEST</Text>
                  )}
                  {isAiQuest && (
                    <Text style={styles.aiBanner}>QUEST GIVER</Text>
                  )}
                  {isCustomQuest && (
                    <Text style={styles.customBanner}>CUSTOM QUEST</Text>
                  )}
                  {!!workout.sourceTitle && (
                    <Text style={styles.mutedText}>from {workout.sourceTitle}</Text>
                  )}
                  <Text style={styles.mutedText}>
                    {workout.exercises.length} moves • {rewardPreview.targetSets} sets
                  </Text>
                  <Text style={styles.rewardText}>
                    Worth {rewardPreview.xp}+ XP • {rewardPreview.fish} 🐟
                  </Text>
                </View>
                <Text style={styles.badge}>+{rewardPreview.xp} XP</Text>
              </View>

              {workout.exercises.map((exercise) => (
                <View key={exercise.id} style={styles.exerciseRow}>
                  <Text style={styles.exerciseName}>{exercise.name}</Text>
                  <View style={styles.chipRow}>
                    {exerciseMeta(exercise).map((item) => (
                      <Text key={item} style={styles.metaChip}>
                        {item}
                      </Text>
                    ))}
                  </View>
                </View>
              ))}

              <View style={styles.row}>
                <Pressable style={styles.editButton} onPress={() => openCreate(workout)}>
                  <Text style={styles.editButtonText}>Edit Quest</Text>
                </Pressable>
                <Pressable style={styles.dangerButton} onPress={() => deleteWorkout(workout.id)}>
                  <Text style={styles.lightButtonText}>Delete</Text>
                </Pressable>
              </View>

              <Pressable style={styles.primaryButton} onPress={() => startSession(workout)}>
                <Text style={styles.primaryButtonText}>Start Quest</Text>
              </Pressable>
            </View>
          );
        })}

      </>
    );
  }

  if (screen === "shop") {
    return renderShell(
      <>
        <Text style={styles.sectionTitle}>Cat Companions</Text>
        {CATS.map((cat) => {
          const unlocked = profile.unlockedCats.includes(cat.id);
          const affordable = profile.fish >= cat.cost;
          const levelReady = level >= cat.level;
          const selected = profile.selectedCat === cat.id;

          return (
            <View key={cat.id} style={[styles.card, selected && styles.selectedCard]}>
              <View style={styles.catRow}>
                <Text style={styles.shopCat}>{cat.emoji}</Text>
                <View style={styles.cardTitleWrap}>
                  <Text style={styles.workoutTitle}>{cat.name}</Text>
                  <Text style={styles.mutedText}>
                    Level {cat.level} • {cat.cost} 🐟 • {cat.perk}
                  </Text>
                </View>
              </View>

              <Pressable
                style={[
                  styles.primaryButton,
                  (!levelReady || (!affordable && !unlocked)) && styles.lockedButton,
                ]}
                onPress={() => unlockCat(cat)}
              >
                <Text style={styles.primaryButtonText}>
                  {selected ? "Selected" : unlocked ? "Choose Cat" : "Unlock Cat"}
                </Text>
              </Pressable>
            </View>
          );
        })}
      </>
    );
  }

  if (screen === "generate") {
    return renderShell(
      <>
        <Text style={styles.questTitle}>QUESTS</Text>
        {renderQuestDropdown(
          "daily",
          "Daily Quests",
          "Refreshes every 24 hours from recent workouts.",
          questOptions.map((quest) => (
          <View key={quest.id} style={[styles.questCard, styles[`${quest.difficulty}Quest`]]}>
            <Text style={styles.dailyBanner}>DAILY QUEST</Text>
            <View style={styles.questHeader}>
              <View style={styles.cardTitleWrap}>
                <Text style={styles.questDifficulty}>{quest.difficultyLabel}</Text>
                <Text style={styles.questName}>{quest.title}</Text>
                <Text style={styles.mutedText}>{quest.theme} • {quest.tagline}</Text>
              </View>
              <View style={styles.questRewardBox}>
                <Text style={styles.questRewardText}>
                  +{workoutRewardPreview(quest).xp}
                </Text>
                <Text style={styles.questRewardLabel}>XP</Text>
              </View>
            </View>

            {quest.exercises.map((exercise) => (
              <View key={exercise.id} style={styles.exerciseRow}>
                <Text style={styles.exerciseName}>{exercise.name}</Text>
                <View style={styles.chipRow}>
                  {exerciseMeta(exercise).map((item) => (
                    <Text key={item} style={styles.metaChip}>
                      {item}
                    </Text>
                  ))}
                </View>
              </View>
            ))}

            <View style={styles.chipRow}>
              <Text style={styles.rewardChip}>
                Worth {workoutRewardPreview(quest).xp}+ XP
              </Text>
              <Text style={styles.rewardChip}>
                {workoutRewardPreview(quest).fish} 🐟 on full clear
              </Text>
            </View>

            <Pressable style={styles.primaryButton} onPress={() => addGeneratedQuest(quest)}>
              <Text style={styles.primaryButtonText}>Add Quest</Text>
            </Pressable>
          </View>
        )))}

        {renderQuestDropdown(
          "giver",
          "Quest Giver",
          "Generate quests from a training goal.",
          renderQuestGiver()
        )}

        {renderQuestDropdown(
          "creator",
          "Quest Creator",
          "Create a custom quest by hand.",
          renderQuestCreator()
        )}
      </>
    );
  }

  if (screen === "awards") {
    const earnedCount = achievements.filter((item) => item.earned).length;

    return renderShell(
      <>
        <Text style={styles.sectionTitle}>Achievements</Text>
        <Text style={styles.settingsIntro}>
          {earnedCount} / {ACHIEVEMENTS.length} badges unlocked.
        </Text>

        <View style={styles.badgeGrid}>
          {achievements.map((achievement) => (
            <View
              key={achievement.id}
              style={[styles.achievementCard, !achievement.earned && styles.lockedCard]}
            >
              <Text style={styles.achievementIcon}>{achievement.icon}</Text>
              <Text style={styles.achievementTitle}>{achievement.name}</Text>
              <Text style={styles.achievementText}>{achievement.description}</Text>
              <Text style={styles.achievementStatus}>
                {achievement.earned ? "Unlocked" : "Locked"}
              </Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Personal Records</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{profile.records?.mostSetsWorkout || 0}</Text>
            <Text style={styles.statLabel}>Most sets</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{profile.records?.mostXpWorkout || 0}</Text>
            <Text style={styles.statLabel}>Best XP</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{profile.records?.mostFishWorkout || 0}</Text>
            <Text style={styles.statLabel}>Best fish</Text>
          </View>
        </View>
        {!!profile.records?.bestWorkoutName && (
          <Text style={styles.recordNote}>
            Best set quest: {profile.records.bestWorkoutName}
          </Text>
        )}
      </>
    );
  }

  if (screen === "import") {
    return renderShell(
      <View style={styles.card}>
        <Text style={styles.workoutTitle}>Paste Workout</Text>
        <Text style={styles.mutedText}>
          Paste one workout or a full 7, 14, or 30 day plan. Meow Fit will split
          Day sections into custom cat quests with exercise names, sets, and reps.
        </Text>

        <TextInput
          style={[styles.input, styles.bigInput]}
          multiline
          placeholder={"Example:\nFull Body\nSquat 4x8\nBench Press 3 sets\nRow 3x10"}
          placeholderTextColor="#7E8798"
          value={pasteText}
          onChangeText={setPasteText}
        />

        <Pressable style={styles.primaryButton} onPress={importWorkout}>
          <Text style={styles.primaryButtonText}>Import and Review</Text>
        </Pressable>
      </View>
    );
  }

  if (screen === "history") {
    return renderShell(
      <>
        <Text style={styles.sectionTitle}>Quest Log</Text>
        {!history.length && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🐾</Text>
            <Text style={styles.emptyText}>Finish a workout to start your log.</Text>
          </View>
        )}

        {history.map((item) => (
          <View key={item.id} style={styles.card}>
            <View style={styles.historyHeader}>
              <Text style={styles.workoutTitle}>{item.workoutName}</Text>
              <Text style={styles.historyCat}>{item.catEmoji || selectedCat.emoji}</Text>
            </View>
            <Text style={styles.mutedText}>
              {item.completedAt || item.date} • {item.setsDone}/{item.setsTarget} sets
            </Text>
            <View style={styles.chipRow}>
              <Text style={styles.metaChip}>
                {item.fullWorkout ? "Full clear" : "Partial quest"}
              </Text>
              <Text style={styles.metaChip}>{item.catName || "Cat companion"}</Text>
            </View>
            <Text style={styles.rewardText}>+{item.xp} XP • +{item.fish} 🐟</Text>
            <Pressable
              style={styles.addExerciseButton}
              onPress={() => repeatQuest(item)}
            >
              <Text style={styles.addExerciseButtonText}>Repeat Quest</Text>
            </Pressable>
          </View>
        ))}
      </>
    );
  }

  if (screen === "settings") {
    return renderShell(
      <>
        <Text style={styles.sectionTitle}>App Theme</Text>
        <Text style={styles.settingsIntro}>
          Pick the look that makes the app feel best to train with.
        </Text>

        {THEMES.map((item) => {
          const selected = item.id === theme.id;

          return (
            <Pressable
              key={item.id}
              style={[styles.themeCard, selected && styles.selectedCard]}
              onPress={() => selectTheme(item.id)}
            >
              <View style={styles.themeHeader}>
                <View style={styles.cardTitleWrap}>
                  <Text style={styles.workoutTitle}>{item.name}</Text>
                  <Text style={styles.mutedText}>{item.vibe}</Text>
                </View>
                <Text style={[styles.themeStatus, selected && styles.themeStatusActive]}>
                  {selected ? "Active" : "Use"}
                </Text>
              </View>

              <View style={styles.swatchRow}>
                {[item.bg, item.panel2, item.accent, item.accent2, item.gold].map(
                  (color) => (
                    <View
                      key={color}
                      style={[
                        styles.swatch,
                        { backgroundColor: color, borderColor: item.border },
                      ]}
                    />
                  )
                )}
              </View>
            </Pressable>
          );
        })}

        <Text style={styles.sectionTitle}>Cloud Sync</Text>
        <View style={styles.card}>
          <View style={styles.historyHeader}>
            <View style={styles.cardTitleWrap}>
              <Text style={styles.workoutTitle}>
                {profile.cloudSync?.enabled ? "Sync On" : "Sync Off"}
              </Text>
              <Text style={styles.mutedText}>
                {profile.cloudSync?.lastSyncStatus || "Not connected"}
              </Text>
            </View>
            <Text style={styles.themeStatus}>
              {profile.cloudSync?.lastSyncedAt ? "Saved" : "Ready"}
            </Text>
          </View>

          <TextInput
            style={styles.input}
            keyboardType="email-address"
            autoCapitalize="none"
            placeholder="Account email"
            placeholderTextColor="#7E8798"
            value={profile.cloudSync?.accountEmail || ""}
            onChangeText={(text) =>
              updateCloudSync({
                accountEmail: text,
                lastSyncStatus: profile.cloudSync?.enabled ? "Ready" : "Not connected",
              })
            }
          />

          {!!profile.cloudSync?.lastSyncedAt && (
            <Text style={styles.mutedText}>
              Last sync copy: {new Date(profile.cloudSync.lastSyncedAt).toLocaleString()}
            </Text>
          )}

          <View style={styles.row}>
            <Pressable style={styles.secondaryButton} onPress={toggleCloudSync}>
              <Text style={styles.secondaryButtonText}>
                {profile.cloudSync?.enabled ? "Pause Sync" : "Turn On Sync"}
              </Text>
            </Pressable>
            <Pressable style={styles.primaryButtonInline} onPress={syncNow}>
              <Text style={styles.primaryButtonText}>Sync Now</Text>
            </Pressable>
          </View>

          <Pressable style={styles.addExerciseButton} onPress={restoreSyncCopy}>
            <Text style={styles.addExerciseButtonText}>Restore Sync Copy</Text>
          </Pressable>
        </View>

        <Text style={styles.sectionTitle}>Backup</Text>
        <Text style={styles.settingsIntro}>
          Create a backup copy for safekeeping or paste an existing backup to restore.
        </Text>

        <Pressable style={styles.primaryButton} onPress={createBackupText}>
          <Text style={styles.primaryButtonText}>Create Backup Text</Text>
        </Pressable>

        <TextInput
          style={[styles.input, styles.bigInput]}
          multiline
          placeholder="Backup text appears here. Paste backup text here to restore."
          placeholderTextColor="#7E8798"
          value={backupText}
          onChangeText={setBackupText}
        />

        <Pressable style={styles.addExerciseButton} onPress={restoreBackupText}>
          <Text style={styles.addExerciseButtonText}>Import Backup Text</Text>
        </Pressable>

        <Text style={styles.sectionTitle}>About Meow Fit</Text>
        <View style={styles.card}>
          <Text style={styles.workoutTitle}>
            Version {APP_RELEASE.version}
          </Text>
          <Text style={styles.mutedText}>{APP_RELEASE.subtitle}</Text>
          <View style={styles.chipRow}>
            <Text style={styles.metaChip}>Quest Giver</Text>
            <Text style={styles.metaChip}>Sync Ready</Text>
            <Text style={styles.metaChip}>Offline Backup</Text>
            <Text style={styles.metaChip}>Clean Quest Tags</Text>
          </View>
        </View>
      </>
    );
  }

  if (screen === "create") {
    const editingReward = workoutRewardPreview(editing);

    return (
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.formContent}>
          <Text style={styles.eyebrow}>WORKOUT BUILDER</Text>
          <Text style={styles.title}>{editing.id ? "Edit Quest" : "New Quest"}</Text>
          <View style={styles.rewardPreviewCard}>
            <Text style={styles.rewardPreviewTitle}>Estimated full clear</Text>
            <Text style={styles.rewardPreviewValue}>
              {editingReward.xp}+ XP • {editingReward.fish} 🐟
            </Text>
            <Text style={styles.mutedText}>
              Streak bonuses are added when you finish the workout.
            </Text>
          </View>
          {!!message && <Text style={styles.message}>{message}</Text>}

          <TextInput
            style={styles.input}
            placeholder="Workout name"
            placeholderTextColor="#7E8798"
            value={editing.name}
            onChangeText={(text) => setEditing({ ...editing, name: text })}
          />

          {editing.exercises.map((exercise, index) => (
            <View key={exercise.id} style={styles.exerciseEditor}>
              <TextInput
                style={[styles.input, styles.exerciseNameInput]}
                placeholder="Exercise"
                placeholderTextColor="#7E8798"
                value={exercise.name}
                onChangeText={(text) => updateExercise(index, { name: text })}
              />
              <TextInput
                keyboardType="numeric"
                style={[styles.input, styles.setsInput]}
                value={String(exercise.targetSets)}
                onChangeText={(text) =>
                  updateExercise(index, { targetSets: parseInt(text, 10) || 1 })
                }
              />
              <TextInput
                style={[styles.input, styles.repsInput]}
                placeholder="Reps"
                placeholderTextColor="#7E8798"
                value={exercise.targetReps || ""}
                onChangeText={(text) => updateExercise(index, { targetReps: text })}
              />
              <Pressable style={styles.miniButton} onPress={() => removeExercise(index)}>
                <Text style={styles.lightButtonText}>×</Text>
              </Pressable>
            </View>
          ))}

          <Pressable style={styles.addExerciseButton} onPress={addExercise}>
            <Text style={styles.addExerciseButtonText}>+ Add Exercise</Text>
          </Pressable>

          <Pressable style={styles.primaryButton} onPress={saveWorkout}>
            <Text style={styles.primaryButtonText}>Save Quest</Text>
          </Pressable>

          <Pressable
            style={[styles.dangerButton, styles.stackedButton]}
            onPress={() => setScreen("home")}
          >
            <Text style={styles.lightButtonText}>Cancel</Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    );
  }

  if (screen === "session") {
    const sessionReward = workoutRewardPreview(session.workout);

    return (
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.formContent}>
          <Text style={styles.eyebrow}>ACTIVE QUEST</Text>
          <Text style={styles.title}>{session.workout.name}</Text>

          <View style={styles.heroPanel}>
            <Text style={styles.catEmoji}>{selectedCat.emoji}</Text>
            <View style={styles.heroCopy}>
              <Text style={styles.heroTitle}>
                {totalSessionSets} / {totalSessionTarget} sets
              </Text>
              <Text style={styles.heroText}>Each logged set earns XP when you finish.</Text>
              <Text style={styles.rewardText}>
                Full clear: {sessionReward.xp}+ XP • {sessionReward.fish} 🐟
              </Text>
            </View>
          </View>

          {session.workout.exercises.map((exercise) => (
            <View key={exercise.id} style={styles.card}>
              <Text style={styles.workoutTitle}>{exercise.name}</Text>
              <View style={styles.chipRow}>
                {exerciseMeta(exercise).map((item) => (
                  <Text key={item} style={styles.metaChip}>
                    {item}
                  </Text>
                ))}
              </View>
              <Text style={styles.progressText}>
                {session.sets[exercise.id]} / {exercise.targetSets} sets
              </Text>

              <View style={styles.row}>
                <Pressable style={styles.secondaryButton} onPress={() => undoSet(exercise.id)}>
                  <Text style={styles.secondaryButtonText}>Undo</Text>
                </Pressable>
                <Pressable style={styles.primaryButtonInline} onPress={() => logSet(exercise.id)}>
                  <Text style={styles.primaryButtonText}>Log Set</Text>
                </Pressable>
              </View>
            </View>
          ))}

          <Pressable style={styles.primaryButton} onPress={finishSession}>
            <Text style={styles.primaryButtonText}>Finish Quest</Text>
          </Pressable>

          <Pressable
            style={styles.ghostButton}
            onPress={() => {
              setSession(null);
              setScreen("home");
            }}
          >
            <Text style={styles.ghostButtonText}>Leave without rewards</Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return null;
}

function makeStyles(T) {
  return StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: T.bg,
  },
  scrollContent: {
    padding: 18,
    paddingBottom: 34,
  },
  formContent: {
    padding: 18,
    paddingBottom: 34,
  },
  header: {
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
    paddingTop: 4,
  },
  eyebrow: {
    color: T.accent2,
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 0,
    marginBottom: 4,
  },
  logo: {
    color: T.gold,
    fontSize: 42,
    fontWeight: "900",
    textAlign: "center",
    textShadowColor: T.accent,
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 12,
  },
  logoMeta: {
    color: T.accent2,
    fontSize: 14,
    fontWeight: "900",
    marginTop: 2,
    textAlign: "center",
  },
  title: {
    color: T.text,
    fontSize: 30,
    fontWeight: "900",
    marginBottom: 16,
  },
  heroPanel: {
    backgroundColor: T.panel,
    borderColor: T.border,
    borderWidth: 1,
    borderRadius: 18,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  catBubble: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: T.panel2,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  catEmoji: {
    fontSize: 50,
  },
  heroCopy: {
    flex: 1,
  },
  heroTitle: {
    color: T.text,
    fontSize: 20,
    fontWeight: "900",
    marginBottom: 4,
  },
  heroText: {
    color: T.muted,
    fontSize: 13,
    marginBottom: 10,
  },
  progressTrack: {
    height: 10,
    backgroundColor: T.nav,
    borderRadius: 5,
    overflow: "hidden",
    marginBottom: 6,
  },
  progressFill: {
    height: "100%",
    backgroundColor: T.accent2,
    borderRadius: 5,
  },
  smallText: {
    color: T.muted,
    fontSize: 12,
  },
  tabBar: {
    flexDirection: "row",
    flexWrap: "wrap",
    backgroundColor: T.nav,
    borderColor: T.border,
    borderWidth: 1,
    borderRadius: 12,
    padding: 4,
    marginBottom: 14,
  },
  tabButton: {
    width: "25%",
    paddingVertical: 9,
    alignItems: "center",
    borderRadius: 9,
  },
  activeTab: {
    backgroundColor: T.panel2,
  },
  tabText: {
    color: T.muted,
    fontSize: 10,
    fontWeight: "800",
  },
  activeTabText: {
    color: T.text,
  },
  message: {
    color: T.gold,
    backgroundColor: T.messageBg,
    borderColor: T.messageBorder,
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    marginBottom: 14,
    fontWeight: "700",
  },
  statsGrid: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 14,
  },
  statBox: {
    flex: 1,
    backgroundColor: T.panel,
    borderColor: T.border,
    borderWidth: 1,
    borderRadius: 14,
    padding: 12,
  },
  statValue: {
    color: T.text,
    fontSize: 22,
    fontWeight: "900",
  },
  statLabel: {
    color: T.muted,
    fontSize: 12,
    marginTop: 2,
  },
  sectionTitle: {
    color: T.text,
    fontSize: 22,
    fontWeight: "900",
    marginBottom: 12,
    marginTop: 8,
  },
  dropdownBlock: {
    marginBottom: 12,
  },
  dropdownTab: {
    backgroundColor: T.panel,
    borderColor: T.border,
    borderWidth: 1,
    borderRadius: 14,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  dropdownTabOpen: {
    borderColor: T.accent2,
    backgroundColor: T.panel2,
  },
  dropdownTitle: {
    color: T.text,
    fontSize: 18,
    fontWeight: "900",
    marginBottom: 3,
  },
  dropdownSubtitle: {
    color: T.muted,
    fontSize: 12,
    lineHeight: 17,
  },
  dropdownChevron: {
    color: T.accent2,
    fontSize: 24,
    fontWeight: "900",
    minWidth: 28,
    textAlign: "center",
  },
  dropdownContent: {
    marginTop: 10,
  },
  card: {
    backgroundColor: T.panel,
    borderColor: T.border,
    borderWidth: 1,
    borderRadius: 16,
    padding: 15,
    marginBottom: 14,
  },
  selectedCard: {
    borderColor: T.accent2,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
    marginBottom: 10,
  },
  cardTitleWrap: {
    flex: 1,
  },
  workoutTitle: {
    color: T.text,
    fontSize: 18,
    fontWeight: "900",
    marginBottom: 4,
  },
  mutedText: {
    color: T.muted,
    fontSize: 13,
    lineHeight: 18,
  },
  exercise: {
    color: T.text,
    fontSize: 14,
    marginBottom: 6,
  },
  exerciseRow: {
    backgroundColor: T.input,
    borderColor: T.border,
    borderWidth: 1,
    borderRadius: 12,
    padding: 10,
    marginBottom: 8,
  },
  exerciseName: {
    color: T.text,
    fontSize: 14,
    fontWeight: "800",
    marginBottom: 8,
  },
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 7,
  },
  metaChip: {
    color: T.accent2,
    backgroundColor: T.panel2,
    borderColor: T.border,
    borderWidth: 1,
    borderRadius: 9,
    overflow: "hidden",
    paddingHorizontal: 9,
    paddingVertical: 5,
    fontSize: 12,
    fontWeight: "900",
  },
  badge: {
    color: "#10131A",
    backgroundColor: T.gold,
    borderRadius: 8,
    paddingHorizontal: 9,
    paddingVertical: 5,
    fontWeight: "900",
    alignSelf: "flex-start",
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    gap: 10,
    marginTop: 10,
  },
  primaryButton: {
    backgroundColor: T.accent,
    borderRadius: 12,
    padding: 13,
    alignItems: "center",
    marginTop: 10,
  },
  primaryButtonInline: {
    flex: 1,
    backgroundColor: T.accent,
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
  },
  primaryButtonText: {
    color: T.buttonText,
    fontWeight: "900",
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: T.panel2,
    borderColor: T.border,
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
  },
  secondaryButtonText: {
    color: T.text,
    fontWeight: "800",
  },
  editButton: {
    flex: 1,
    backgroundColor: T.panel2,
    borderColor: T.accent2,
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
  },
  editButtonText: {
    color: T.accent2,
    fontWeight: "900",
  },
  addExerciseButton: {
    backgroundColor: T.panel2,
    borderColor: T.accent2,
    borderWidth: 1,
    borderRadius: 14,
    padding: 13,
    alignItems: "center",
    marginTop: 4,
  },
  addExerciseButtonText: {
    color: T.accent2,
    fontWeight: "900",
  },
  dangerButton: {
    flex: 1,
    backgroundColor: T.red,
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
  },
  stackedButton: {
    marginTop: 10,
  },
  ghostButton: {
    padding: 13,
    alignItems: "center",
  },
  ghostButtonText: {
    color: T.muted,
    fontWeight: "800",
  },
  lightButtonText: {
    color: "white",
    fontWeight: "900",
  },
  lockedButton: {
    backgroundColor: "#4B5563",
  },
  settingsIntro: {
    color: T.muted,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 14,
  },
  themeCard: {
    backgroundColor: T.panel,
    borderColor: T.border,
    borderWidth: 1,
    borderRadius: 16,
    padding: 15,
    marginBottom: 14,
  },
  themeHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    marginBottom: 13,
  },
  themeStatus: {
    color: T.text,
    backgroundColor: T.panel2,
    borderColor: T.border,
    borderWidth: 1,
    borderRadius: 9,
    overflow: "hidden",
    paddingHorizontal: 10,
    paddingVertical: 6,
    fontSize: 12,
    fontWeight: "900",
  },
  themeStatusActive: {
    color: T.buttonText,
    backgroundColor: T.accent,
    borderColor: T.accent,
  },
  swatchRow: {
    flexDirection: "row",
    gap: 8,
  },
  swatch: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
  },
  fieldLabel: {
    color: T.accent2,
    fontSize: 12,
    fontWeight: "900",
    marginTop: 16,
    marginBottom: 8,
  },
  optionGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  optionButton: {
    width: "48%",
    backgroundColor: T.panel2,
    borderColor: T.border,
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
  },
  optionButtonActive: {
    backgroundColor: T.accent,
    borderColor: T.accent,
  },
  optionButtonText: {
    color: T.text,
    fontWeight: "900",
  },
  optionButtonTextActive: {
    color: T.buttonText,
  },
  optionHint: {
    color: T.muted,
    fontSize: 11,
    lineHeight: 15,
    marginTop: 5,
    textAlign: "center",
  },
  optionHintActive: {
    color: T.buttonText,
  },
  questTitle: {
    color: T.gold,
    fontSize: 36,
    fontWeight: "900",
    letterSpacing: 0,
    marginBottom: 8,
    textShadowColor: T.accent,
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 12,
  },
  questCard: {
    backgroundColor: T.panel,
    borderColor: T.gold,
    borderWidth: 1,
    borderRadius: 18,
    padding: 15,
    marginBottom: 16,
  },
  aiQuestCard: {
    borderColor: T.accent2,
  },
  easyQuest: {
    borderColor: T.green,
  },
  mediumQuest: {
    borderColor: T.gold,
  },
  hardQuest: {
    borderColor: T.red,
  },
  questHeader: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 12,
  },
  questDifficulty: {
    color: T.gold,
    fontSize: 12,
    fontWeight: "900",
    marginBottom: 4,
  },
  questName: {
    color: T.text,
    fontSize: 20,
    fontWeight: "900",
    marginBottom: 4,
  },
  questRewardBox: {
    minWidth: 64,
    backgroundColor: T.messageBg,
    borderColor: T.gold,
    borderWidth: 1,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    padding: 10,
  },
  questRewardText: {
    color: T.gold,
    fontSize: 20,
    fontWeight: "900",
  },
  questRewardLabel: {
    color: T.muted,
    fontSize: 11,
    fontWeight: "900",
  },
  rewardChip: {
    color: T.gold,
    backgroundColor: T.messageBg,
    borderColor: T.messageBorder,
    borderWidth: 1,
    borderRadius: 9,
    overflow: "hidden",
    paddingHorizontal: 9,
    paddingVertical: 5,
    fontSize: 12,
    fontWeight: "900",
  },
  dailyBanner: {
    color: "#EFF6FF",
    backgroundColor: "#2563EB",
    borderColor: "#60A5FA",
    borderWidth: 1,
    borderRadius: 9,
    overflow: "hidden",
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 5,
    fontSize: 11,
    fontWeight: "900",
    marginBottom: 8,
  },
  aiBanner: {
    color: T.buttonText,
    backgroundColor: T.accent,
    borderColor: T.accent2,
    borderWidth: 1,
    borderRadius: 9,
    overflow: "hidden",
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 5,
    fontSize: 11,
    fontWeight: "900",
    marginBottom: 8,
  },
  customBanner: {
    color: "#10131A",
    backgroundColor: T.gold,
    borderColor: T.gold,
    borderWidth: 1,
    borderRadius: 9,
    overflow: "hidden",
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 5,
    fontSize: 11,
    fontWeight: "900",
    marginBottom: 8,
  },
  badgeGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 16,
  },
  achievementCard: {
    width: "48%",
    backgroundColor: T.panel,
    borderColor: T.accent2,
    borderWidth: 1,
    borderRadius: 16,
    padding: 13,
    minHeight: 150,
  },
  lockedCard: {
    borderColor: T.border,
    opacity: 0.62,
  },
  achievementIcon: {
    color: T.gold,
    fontSize: 26,
    fontWeight: "900",
    marginBottom: 8,
  },
  achievementTitle: {
    color: T.text,
    fontSize: 15,
    fontWeight: "900",
    marginBottom: 5,
  },
  achievementText: {
    color: T.muted,
    fontSize: 12,
    lineHeight: 17,
    flex: 1,
  },
  achievementStatus: {
    color: T.accent2,
    fontSize: 12,
    fontWeight: "900",
    marginTop: 9,
  },
  recordNote: {
    color: T.gold,
    backgroundColor: T.messageBg,
    borderColor: T.messageBorder,
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    fontWeight: "900",
    marginBottom: 14,
  },
  historyHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },
  historyCat: {
    fontSize: 28,
  },
  catRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  shopCat: {
    fontSize: 44,
  },
  rewardText: {
    color: T.gold,
    fontWeight: "900",
    marginTop: 8,
  },
  rewardPreviewCard: {
    backgroundColor: T.messageBg,
    borderColor: T.messageBorder,
    borderWidth: 1,
    borderRadius: 14,
    padding: 13,
    marginBottom: 14,
  },
  rewardPreviewTitle: {
    color: T.muted,
    fontSize: 12,
    fontWeight: "900",
    marginBottom: 4,
  },
  rewardPreviewValue: {
    color: T.gold,
    fontSize: 22,
    fontWeight: "900",
    marginBottom: 4,
  },
  emptyState: {
    backgroundColor: T.panel,
    borderColor: T.border,
    borderWidth: 1,
    borderRadius: 16,
    padding: 22,
    alignItems: "center",
  },
  emptyEmoji: {
    fontSize: 42,
    marginBottom: 8,
  },
  emptyText: {
    color: T.muted,
    textAlign: "center",
  },
  input: {
    backgroundColor: T.input,
    borderColor: T.border,
    borderWidth: 1,
    borderRadius: 12,
    color: T.text,
    padding: 12,
    marginBottom: 10,
  },
  bigInput: {
    minHeight: 170,
    textAlignVertical: "top",
    marginTop: 14,
  },
  goalInput: {
    minHeight: 112,
    textAlignVertical: "top",
  },
  exerciseEditor: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    alignItems: "flex-start",
  },
  exerciseNameInput: {
    flex: 1,
  },
  setsInput: {
    width: 68,
    textAlign: "center",
  },
  repsInput: {
    width: 92,
    textAlign: "center",
  },
  miniButton: {
    width: 42,
    height: 46,
    borderRadius: 12,
    backgroundColor: T.red,
    alignItems: "center",
    justifyContent: "center",
  },
  progressText: {
    color: T.accent2,
    fontWeight: "900",
    marginTop: 2,
  },
  });
}