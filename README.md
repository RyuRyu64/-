# 栄養素推定Webアプリ（Next.js + TypeScript + Tailwind CSS）

ユーザーの身体情報と目的に応じて、1日に必要な栄養素の目安を算出するシンプルなSPA風アプリです。

## 機能概要

- 必須入力: 性別、年齢、身長、体重、活動量、運動習慣、目的
- 任意入力（詳細設定）: 体脂肪率、推定筋肉量、体型
- 出力:
  - 推定維持カロリー
  - 目標摂取カロリー
  - たんぱく質 / 脂質 / 炭水化物
  - 水分目安
  - 食物繊維目安
  - 目的別アドバイス
- 入力バリデーションとエラー表示

## セットアップ

```bash
npm install
npm run dev
```

ブラウザで `http://localhost:3000` を開いて確認します。

## 計算ロジック

ロジックは `utils/nutrition.ts` に分離しています。

- 基礎代謝(BMR)
  - 体脂肪率あり: 除脂肪体重ベース（Katch-McArdle）
  - 体脂肪率なし: 年齢・性別・身長・体重ベース（Mifflin-St Jeor）
- 総消費カロリー: `BMR × 活動係数`
- 目的別目標カロリー
  - 筋肉増強: `維持 + 250kcal`
  - 脂肪燃焼: `維持 - 300kcal`
  - 体型維持: `維持と同じ`
- PFC
  - 目的ごとにたんぱく質・脂質を体重係数で固定し、残りを炭水化物へ配分
- 水分目安: `体重 × 0.035L`
- 食物繊維: `20〜25g`（将来拡張しやすいよう定数化）

## ディレクトリ構成

- `app/page.tsx`
- `components/NutritionForm.tsx`
- `components/ResultCard.tsx`
- `components/AdviceCard.tsx`
- `utils/nutrition.ts`
- `types/nutrition.ts`
