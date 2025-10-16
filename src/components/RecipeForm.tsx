'use client';

import { useRecipeStore, type Recipe } from '@/lib/store/recipes';
import { useRouter } from 'next/navigation';
import { useEffect, useState, useTransition } from 'react';

type RecipeInput = Omit<Recipe, 'id' | 'updated_at'> & { id?: string };

/** 입력폼: 추가/수정 공용. 서버액션 없이 store에 직접 반영 */
export default function RecipeForm({ initial }: { initial?: Recipe }) {
  const router = useRouter();
  const store = useRecipeStore();
  const [pending, start] = useTransition();
  const [form, setForm] = useState<RecipeInput>({
    id: initial?.id,
    name: initial?.name ?? '',
    category: initial?.category ?? '',
    cup_size: initial?.cup_size ?? 'M',
    iced: initial?.iced ?? false,
    ingredients: initial?.ingredients ?? '',
    steps: initial?.steps ?? '',
    tools: initial?.tools ?? '',
    tips: initial?.tips ?? '',
  });

  useEffect(() => {
    if (!store.recipes.length) store.load([]);
  }, [store]);

  const onSubmit = () =>
    start(() => {
      if (!form.name.trim()) return alert('메뉴명을 입력하세요');
      if (!form.ingredients.trim() || !form.steps.trim()) return alert('재료/순서를 입력하세요');

      if (form.id) store.update(form as Recipe);
      else {
        const id = store.create(form);
        router.push(`/admin/${id}`);
      }
      router.refresh();
    });

  return (
    <form action={onSubmit} className="space-y-3">
      <div className="grid grid-cols-2 gap-2">
        <label className="space-y-1">
          <span className="text-sm">메뉴명</span>
          <input className="w-full rounded border p-2 text-sm"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </label>
        <label className="space-y-1">
          <span className="text-sm">카테고리</span>
          <input className="w-full rounded border p-2 text-sm"
            value={form.category ?? ''}
            onChange={(e) => setForm({ ...form, category: e.target.value })} />
        </label>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <label className="space-y-1">
          <span className="text-sm">컵 사이즈</span>
          <input className="w-full rounded border p-2 text-sm"
            value={form.cup_size ?? ''}
            onChange={(e) => setForm({ ...form, cup_size: e.target.value })} />
        </label>
        <label className="flex items-end space-x-2">
          <input type="checkbox"
            checked={!!form.iced}
            onChange={(e) => setForm({ ...form, iced: e.target.checked })} />
          <span className="text-sm">아이스</span>
        </label>
      </div>

      <label className="block space-y-1">
        <span className="text-sm">재료(줄바꿈으로 구분)</span>
        <textarea className="h-24 w-full rounded border p-2 text-sm"
          value={form.ingredients}
          onChange={(e) => setForm({ ...form, ingredients: e.target.value })} />
      </label>

      <label className="block space-y-1">
        <span className="text-sm">순서(줄바꿈으로 구분)</span>
        <textarea className="h-28 w-full rounded border p-2 text-sm"
          value={form.steps}
          onChange={(e) => setForm({ ...form, steps: e.target.value })} />
      </label>

      <div className="grid grid-cols-2 gap-2">
        <label className="block space-y-1">
          <span className="text-sm">도구(선택)</span>
          <textarea className="h-16 w-full rounded border p-2 text-sm"
            value={form.tools ?? ''}
            onChange={(e) => setForm({ ...form, tools: e.target.value })} />
        </label>
        <label className="block space-y-1">
          <span className="text-sm">팁(선택)</span>
          <textarea className="h-16 w-full rounded border p-2 text-sm"
            value={form.tips ?? ''}
            onChange={(e) => setForm({ ...form, tips: e.target.value })} />
        </label>
      </div>

      <button className="rounded-md border px-4 py-2 text-sm" disabled={pending} aria-disabled={pending}>
        {pending ? '저장 중…' : '저장'}
      </button>
    </form>
  );
}
