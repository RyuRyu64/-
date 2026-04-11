'use client';

import { FormEvent, useMemo, useState } from 'react';
import AdviceCard from '@/components/AdviceCard';
import ResultCard from '@/components/ResultCard';
import { calculateNutrition } from '@/utils/nutrition';
import {
  ActivityLevel,
  BodyType,
  Gender,
  Goal,
  NutritionResult,
  UserInput,
} from '@/types/nutrition';

const GOAL_OPTIONS: { value: Goal; label: string }[] = [
  { value: 'muscle_gain', label: '筋肉増強' },
  { value: 'fat_loss', label: '脂肪燃焼' },
  { value: 'maintenance', label: '体型維持' },
];

const ACTIVITY_OPTIONS: { value: ActivityLevel; label: string }[] = [
  { value: 'low', label: '低い（座り時間が長い）' },
  { value: 'slightly_low', label: 'やや低い（通学・歩行はあるが運動少なめ）' },
  { value: 'moderate', label: '普通（週1〜3回運動）' },
  { value: 'high', label: '高い（週4回以上運動）' },
  { value: 'very_high', label: 'とても高い（高頻度トレーニング）' },
];

const BODY_TYPE_OPTIONS: { value: BodyType; label: string }[] = [
  { value: 'slim', label: '細身' },
  { value: 'average', label: '普通' },
  { value: 'solid', label: 'がっしり' },
  { value: 'high_body_fat', label: '体脂肪多め' },
];

type FormValues = {
  gender: Gender;
  age: string;
  heightCm: string;
  weightKg: string;
  activityLevel: ActivityLevel;
  exerciseHabit: string;
  goal: Goal;
  bodyFatPercentage: string;
  estimatedMuscleMassKg: string;
  bodyType: BodyType;
};

type Errors = Partial<Record<keyof FormValues, string>>;

const DEFAULT_VALUES: FormValues = {
  gender: 'male',
  age: '30',
  heightCm: '170',
  weightKg: '65',
  activityLevel: 'moderate',
  exerciseHabit: '週2回の筋トレ',
  goal: 'maintenance',
  bodyFatPercentage: '',
  estimatedMuscleMassKg: '',
  bodyType: 'average',
};

const numberInRange = (
  value: string,
  fieldName: string,
  min: number,
  max: number,
  required = true,
): string | undefined => {
  if (!value && !required) {
    return undefined;
  }
  if (!value) {
    return `${fieldName}は必須です`;
  }

  const num = Number(value);
  if (Number.isNaN(num)) {
    return `${fieldName}は数値で入力してください`;
  }
  if (num < min || num > max) {
    return `${fieldName}は${min}〜${max}の範囲で入力してください`;
  }
  return undefined;
};

const toUserInput = (values: FormValues): UserInput => {
  const input: UserInput = {
    gender: values.gender,
    age: Number(values.age),
    heightCm: Number(values.heightCm),
    weightKg: Number(values.weightKg),
    activityLevel: values.activityLevel,
    exerciseHabit: values.exerciseHabit,
    goal: values.goal,
  };

  if (values.bodyFatPercentage) {
    input.bodyFatPercentage = Number(values.bodyFatPercentage);
  }
  if (values.estimatedMuscleMassKg) {
    input.estimatedMuscleMassKg = Number(values.estimatedMuscleMassKg);
  }
  if (values.bodyType) {
    input.bodyType = values.bodyType;
  }

  return input;
};

export default function NutritionForm() {
  const [values, setValues] = useState<FormValues>(DEFAULT_VALUES);
  const [errors, setErrors] = useState<Errors>({});
  const [result, setResult] = useState<NutritionResult | null>(
    calculateNutrition(toUserInput(DEFAULT_VALUES)),
  );

  const hasErrors = useMemo(() => Object.keys(errors).length > 0, [errors]);

  const validate = (form: FormValues): Errors => {
    const nextErrors: Errors = {};

    nextErrors.age = numberInRange(form.age, '年齢', 12, 100);
    nextErrors.heightCm = numberInRange(form.heightCm, '身長', 120, 230);
    nextErrors.weightKg = numberInRange(form.weightKg, '体重', 30, 250);
    nextErrors.bodyFatPercentage = numberInRange(
      form.bodyFatPercentage,
      '体脂肪率',
      3,
      70,
      false,
    );
    nextErrors.estimatedMuscleMassKg = numberInRange(
      form.estimatedMuscleMassKg,
      '推定筋肉量',
      10,
      200,
      false,
    );

    if (!form.exerciseHabit.trim()) {
      nextErrors.exerciseHabit = '運動習慣を入力してください';
    }

    return Object.fromEntries(
      Object.entries(nextErrors).filter(([, value]) => value),
    ) as Errors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setResult(null);
      return;
    }

    const input = toUserInput(values);
    setResult(calculateNutrition(input));
  };

  const updateField = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200"
      >
        <h2 className="text-xl font-semibold text-slate-800">入力フォーム</h2>
        <p className="mt-1 text-sm text-slate-600">必須項目を入力して計算してください。</p>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">性別 *</label>
            <div className="flex gap-4 rounded-lg border border-slate-200 p-3">
              {([
                { value: 'male', label: '男性' },
                { value: 'female', label: '女性' },
              ] as const).map((item) => (
                <label key={item.value} className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    name="gender"
                    value={item.value}
                    checked={values.gender === item.value}
                    onChange={(e) => updateField('gender', e.target.value as Gender)}
                    className="h-4 w-4 accent-cyan-600"
                  />
                  {item.label}
                </label>
              ))}
            </div>
          </div>

          <FormNumberField
            label="年齢"
            required
            value={values.age}
            error={errors.age}
            onChange={(value) => updateField('age', value)}
          />

          <FormNumberField
            label="身長(cm)"
            required
            value={values.heightCm}
            error={errors.heightCm}
            onChange={(value) => updateField('heightCm', value)}
          />

          <FormNumberField
            label="体重(kg)"
            required
            value={values.weightKg}
            error={errors.weightKg}
            onChange={(value) => updateField('weightKg', value)}
          />

          <FormSelectField
            label="活動量"
            value={values.activityLevel}
            onChange={(value) => updateField('activityLevel', value as ActivityLevel)}
            options={ACTIVITY_OPTIONS}
          />

          <FormSelectField
            label="目的"
            value={values.goal}
            onChange={(value) => updateField('goal', value as Goal)}
            options={GOAL_OPTIONS}
          />

          <div className="md:col-span-2">
            <label className="mb-1 block text-sm font-medium text-slate-700">運動習慣 *</label>
            <input
              value={values.exerciseHabit}
              onChange={(e) => updateField('exerciseHabit', e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none ring-cyan-300 transition focus:ring"
              placeholder="例: 週2回の筋トレ"
            />
            {errors.exerciseHabit && (
              <p className="mt-1 text-sm text-rose-600">{errors.exerciseHabit}</p>
            )}
          </div>
        </div>

        <details className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <summary className="cursor-pointer text-sm font-medium text-slate-700">
            詳細設定を開く（任意）
          </summary>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <FormNumberField
              label="体脂肪率(%)"
              value={values.bodyFatPercentage}
              error={errors.bodyFatPercentage}
              onChange={(value) => updateField('bodyFatPercentage', value)}
            />
            <FormNumberField
              label="推定筋肉量(kg)"
              value={values.estimatedMuscleMassKg}
              error={errors.estimatedMuscleMassKg}
              onChange={(value) => updateField('estimatedMuscleMassKg', value)}
            />
            <FormSelectField
              label="体型"
              value={values.bodyType}
              onChange={(value) => updateField('bodyType', value as BodyType)}
              options={BODY_TYPE_OPTIONS}
            />
          </div>
        </details>

        <button
          type="submit"
          className="mt-6 w-full rounded-lg bg-cyan-600 px-4 py-3 font-medium text-white transition hover:bg-cyan-700"
        >
          計算する
        </button>

        {hasErrors && (
          <p className="mt-3 text-sm text-rose-600">
            入力内容にエラーがあります。各項目を確認してください。
          </p>
        )}
      </form>

      {result && (
        <>
          <ResultCard result={result} />
          <AdviceCard goal={values.goal} />
        </>
      )}
    </div>
  );
}

type FormNumberFieldProps = {
  label: string;
  value: string;
  required?: boolean;
  error?: string;
  onChange: (value: string) => void;
};

function FormNumberField({
  label,
  value,
  required,
  error,
  onChange,
}: FormNumberFieldProps) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-slate-700">
        {label} {required ? '*' : '(任意)'}
      </label>
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none ring-cyan-300 transition focus:ring"
      />
      {error && <p className="mt-1 text-sm text-rose-600">{error}</p>}
    </div>
  );
}

type SelectOption = { value: string; label: string };

type FormSelectFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
};

function FormSelectField({ label, value, onChange, options }: FormSelectFieldProps) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-slate-700">{label} *</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none ring-cyan-300 transition focus:ring"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
