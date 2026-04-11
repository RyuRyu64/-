import {
  ActivityLevel,
  Goal,
  MacroNutrients,
  NutritionResult,
  UserInput,
} from '@/types/nutrition';

const ACTIVITY_FACTORS: Record<ActivityLevel, number> = {
  low: 1.2,
  slightly_low: 1.375,
  moderate: 1.55,
  high: 1.725,
  very_high: 1.9,
};

const GOAL_CALORIE_ADJUSTMENT: Record<Goal, number> = {
  muscle_gain: 250,
  fat_loss: -300,
  maintenance: 0,
};

const MACRO_MULTIPLIERS: Record<Goal, { protein: number; fat: number }> = {
  muscle_gain: { protein: 2.0, fat: 0.8 },
  fat_loss: { protein: 2.0, fat: 0.7 },
  maintenance: { protein: 1.6, fat: 0.8 },
};

const KCAL_PER_GRAM = {
  protein: 4,
  carbs: 4,
  fat: 9,
};

const FIBER_TARGET_BASE = {
  min: 20,
  max: 25,
};

export const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);

const round = (value: number): number => Math.round(value);

export const calculateLeanBodyMass = (
  weightKg: number,
  bodyFatPercentage: number,
): number => {
  const safeBodyFat = clamp(bodyFatPercentage, 0, 70);
  return weightKg * (1 - safeBodyFat / 100);
};

export const calculateBmrWithBodyFat = (
  weightKg: number,
  bodyFatPercentage: number,
): number => {
  const leanBodyMassKg = calculateLeanBodyMass(weightKg, bodyFatPercentage);
  return 370 + 21.6 * leanBodyMassKg;
};

export const calculateBmrWithoutBodyFat = ({
  gender,
  age,
  heightCm,
  weightKg,
}: UserInput): number => {
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
  return gender === 'male' ? base + 5 : base - 161;
};

export const calculateBmr = (input: UserInput): number => {
  if (typeof input.bodyFatPercentage === 'number') {
    return calculateBmrWithBodyFat(input.weightKg, input.bodyFatPercentage);
  }
  return calculateBmrWithoutBodyFat(input);
};

export const calculateMaintenanceCalories = (
  bmr: number,
  activityLevel: ActivityLevel,
): number => bmr * ACTIVITY_FACTORS[activityLevel];

export const calculateTargetCalories = (
  maintenanceCalories: number,
  goal: Goal,
): number => maintenanceCalories + GOAL_CALORIE_ADJUSTMENT[goal];

export const calculateMacros = (
  targetCalories: number,
  weightKg: number,
  goal: Goal,
): MacroNutrients => {
  const proteinG = weightKg * MACRO_MULTIPLIERS[goal].protein;
  const fatG = weightKg * MACRO_MULTIPLIERS[goal].fat;

  const usedCalories =
    proteinG * KCAL_PER_GRAM.protein + fatG * KCAL_PER_GRAM.fat;
  const carbsCalories = Math.max(targetCalories - usedCalories, 0);
  const carbsG = carbsCalories / KCAL_PER_GRAM.carbs;

  return {
    proteinG: round(proteinG),
    fatG: round(fatG),
    carbsG: round(carbsG),
  };
};

export const calculateHydrationLiters = (weightKg: number): number =>
  Number((weightKg * 0.035).toFixed(2));

export const getFiberTarget = (): string =>
  `${FIBER_TARGET_BASE.min}〜${FIBER_TARGET_BASE.max}g`;

export const calculateNutrition = (input: UserInput): NutritionResult => {
  const bmr = calculateBmr(input);
  const maintenanceCalories = calculateMaintenanceCalories(bmr, input.activityLevel);
  const targetCalories = calculateTargetCalories(maintenanceCalories, input.goal);

  return {
    bmr: round(bmr),
    maintenanceCalories: round(maintenanceCalories),
    targetCalories: round(targetCalories),
    macros: calculateMacros(targetCalories, input.weightKg, input.goal),
    hydrationLiters: calculateHydrationLiters(input.weightKg),
    fiberTarget: getFiberTarget(),
  };
};
