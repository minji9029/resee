'use client';

import Link from 'next/link';
import { useTransition } from 'react';
import { useRecipeStore, type Recipe } from '@/lib/store/recipes';

/** 목록 행: 수정 이동 + 삭제 */
export default function RecipeRow({ recipe }: { recipe: Recipe }) {
  const store = useRecipeStore();
  const [pending, start] = useTransition();

  return (
    <li className="flex items-center justify-between py-2 text-sm">
      <span className="truncate">
        {recipe.name} {recipe.category ? `· ${recipe.category}` : ''} {recipe.iced ? '· 아이스' : ''}
      </span>
      <div className="space-x-2">
        <Link className="rounded border px-2 py-0.5" href={`/admin/${recipe.id}`}>수정</Link>
        <button
          className="rounded border px-2 py-0.5"
          onClick={() => start(() => store.remove(recipe.id))}
          disabled={pending}
          aria-disabled={pending}
        >
          {pending ? '삭제 중…' : '삭제'}
        </button>
      </div>
    </li>
  );
}
