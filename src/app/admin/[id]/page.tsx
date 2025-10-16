'use client';

import { useParams } from 'next/navigation';
import { useEffect, useMemo } from 'react';
import { initialRecipes } from '@/lib/mock';
import { useRecipeStore } from '@/lib/store/recipes';
import RecipeForm from '@/components/RecipeForm';

export default function EditPage() {
  const { id } = useParams<{ id: string }>();
  const store = useRecipeStore();

  // 최초 진입 시 로드
  useEffect(() => {
    if (!store.recipes.length) store.load(initialRecipes as any);
  }, [store]);

  const target = useMemo(() => store.get(id), [store, id]);

  return (
    <main className="mx-auto max-w-3xl p-4">
      <h1 className="mb-4 text-xl font-semibold">레시피 수정</h1>
      {target ? <RecipeForm initial={target} /> : <p>대상을 찾을 수 없습니다.</p>}
    </main>
  );
}
