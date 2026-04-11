import { Goal } from '@/types/nutrition';

const ADVICE_MAP: Record<Goal, string[]> = {
  muscle_gain: [
    'たんぱく質を1日3〜5回に分けて摂る',
    '炭水化物を極端に減らさない',
    'トレーニング後はたんぱく質と炭水化物を補給',
  ],
  fat_loss: [
    'カロリーを削りすぎない',
    'たんぱく質を優先する',
    '甘い飲料や間食を見直す',
    '食物繊維を増やす',
  ],
  maintenance: [
    '摂取と消費のバランスを意識する',
    '食事時間を安定させる',
    'たんぱく質不足を避ける',
  ],
};

const GOAL_LABEL: Record<Goal, string> = {
  muscle_gain: '筋肉増強',
  fat_loss: '脂肪燃焼',
  maintenance: '体型維持',
};

type AdviceCardProps = {
  goal: Goal;
};

export default function AdviceCard({ goal }: AdviceCardProps) {
  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
      <h2 className="text-xl font-semibold text-slate-800">目的別アドバイス</h2>
      <p className="mt-1 text-sm text-slate-600">
        現在の目的: <span className="font-medium text-cyan-700">{GOAL_LABEL[goal]}</span>
      </p>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">
        {ADVICE_MAP[goal].map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
