'use client';

import { useEffect } from 'react';
import { initialRecipes } from '@/lib/mock';
import { useRecipeStore } from '@/lib/store/recipes';
import RecipeRow from '@/components/RecipeRow';
import RecipeForm from '@/components/RecipeForm';

/** 관리자: 로컬스토리지 기반 CRUD 시작점 */
export default function AdminPage() {
  const store = useRecipeStore();

  // 최초 진입 시 한번 로드(로컬스토리지 있으면 유지, 없으면 목데이터)
  useEffect(() => {
    if (!store.recipes.length) store.load(initialRecipes as any);
  }, [store]);

  return (
    <main className="mx-auto max-w-6xl p-4">
      <h1 className="mb-4 text-xl font-semibold">레시피 편집</h1>
      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-2xl border p-4">
          <h2 className="mb-3 text-base font-medium">목록</h2>
          <ul className="divide-y">
            {store.recipes.map((r) => <RecipeRow key={r.id} recipe={r} />)}
          </ul>
        </section>

        <section className="rounded-2xl border p-4">
          <h2 className="mb-3 text-base font-medium">새 레시피</h2>
          <RecipeForm />
        </section>
      </div>
    </main>
  );
}
