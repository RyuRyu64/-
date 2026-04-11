export type Gender = 'male' | 'female';

export type Goal = 'muscle_gain' | 'fat_loss' | 'maintenance';

export type ActivityLevel =
  | 'low'
  | 'slightly_low'
  | 'moderate'
  | 'high'
  | 'very_high';

export type BodyType = 'slim' | 'average' | 'solid' | 'high_body_fat';

export interface UserInput {
  gender: Gender;
  age: number;
  heightCm: number;
  weightKg: number;
  activityLevel: ActivityLevel;
  exerciseHabit: string;
  goal: Goal;
  bodyFatPercentage?: number;
  estimatedMuscleMassKg?: number;
  bodyType?: BodyType;
}

export interface MacroNutrients {
  proteinG: number;
  fatG: number;
  carbsG: number;
}

export interface NutritionResult {
  bmr: number;
  maintenanceCalories: number;
  targetCalories: number;
  macros: MacroNutrients;
  hydrationLiters: number;
  fiberTarget: string;
}
