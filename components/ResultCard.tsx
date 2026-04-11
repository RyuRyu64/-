import { NutritionResult } from '@/types/nutrition';

type ResultCardProps = {
  result: NutritionResult;
};

const metricCardClass =
  'rounded-xl border border-slate-200 bg-white p-4 shadow-sm';

export default function ResultCard({ result }: ResultCardProps) {
  return (
    <section className="rounded-2xl bg-slate-50 p-6 shadow-sm ring-1 ring-slate-200">
      <h2 className="text-xl font-semibold text-slate-800">計算結果</h2>
      <p className="mt-1 text-sm text-slate-600">
        1日の推定カロリーと栄養素目安です。
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className={metricCardClass}>
          <p className="text-sm text-slate-500">推定維持カロリー</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {result.maintenanceCalories} kcal
          </p>
        </div>

        <div className={metricCardClass}>
          <p className="text-sm text-slate-500">目標摂取カロリー</p>
          <p className="mt-1 text-2xl font-bold text-cyan-700">
            {result.targetCalories} kcal
          </p>
        </div>

        <div className={metricCardClass}>
          <p className="text-sm text-slate-500">水分目安</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {result.hydrationLiters} L
          </p>
        </div>

        <div className={metricCardClass}>
          <p className="text-sm text-slate-500">食物繊維目安</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{result.fiberTarget}</p>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h3 className="text-sm font-medium text-slate-600">PFCバランス</h3>
        <div className="mt-3 grid gap-3 md:grid-cols-3">
          <MacroItem label="たんぱく質" value={`${result.macros.proteinG} g`} />
          <MacroItem label="脂質" value={`${result.macros.fatG} g`} />
          <MacroItem label="炭水化物" value={`${result.macros.carbsG} g`} />
        </div>
      </div>
    </section>
  );
}

function MacroItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-slate-100 bg-slate-50 p-4 text-center">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-1 text-xl font-semibold text-slate-800">{value}</p>
    </div>
  );
}
