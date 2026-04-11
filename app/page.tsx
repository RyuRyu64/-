import NutritionForm from '@/components/NutritionForm';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-100 py-10">
      <div className="mx-auto max-w-4xl space-y-6 px-4 sm:px-6">
        <header className="space-y-2">
          <h1 className="text-3xl font-bold text-slate-900">
            1日に必要な栄養素を推定するアプリ
          </h1>
          <p className="text-slate-600">
            身体情報と目的に合わせて、維持カロリー・目標カロリー・PFCバランスを推定します。
          </p>
        </header>

        <NutritionForm />
      </div>
    </main>
  );
}
