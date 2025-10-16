'use client';
import type { Recipe } from '@/lib/store/recipes';
import Image from 'next/image';

// 줄바꿈 → 목록 처리
const lines = (s?: string) => (s ?? '').split(/\r?\n/).filter(Boolean);

/** 보기: 현장 출력용으로 정보만 명확하게 표시 */
export default function RecipeViewer({ recipe }: { recipe: Recipe }) {
  return (
    <article className="rounded-2xl border p-6">
      <header className="mb-4">
        <h2 className="text-2xl font-bold">{recipe.name}</h2>
        <p className="text-sm text-gray-500">
          {recipe.category || '기타'} · {recipe.cup_size || '사이즈 미정'} · {recipe.iced ? '아이스' : '핫'}
          {recipe.updated_at ? ` · 업데이트 ${new Date(recipe.updated_at).toLocaleString()}` : ''}
        </p>
      </header>
 
        {/* 비주얼: 이미지가 있을 때만 렌더링 */}
 {recipe.image && (
  <section className="mb-4">
    <h3 className="mb-1 text-base font-semibold">비주얼</h3>

    {/* 원하는 비율로 감싸는 박스 (예: 3:2) */}
    <div className="relative overflow-hidden rounded-2xl border aspect-[3/2]">
      <Image
        src={recipe.image}       // '/images/americano.jpg'
        alt={recipe.name}
        fill
        style={{ objectFit: 'cover' }}   // 비율 유지 + 잘라내기
        sizes="(min-width: 768px) 640px, 100vw"
        quality={90}
        priority
      />
    </div>
  </section>
)}
<div>
      <section className="mb-4">
        <h3 className="mb-1 text-base font-semibold">재료</h3>
        <ul className="list-disc space-y-0.5 pl-5">
          {lines(recipe.ingredients).map((li, i) => <li key={i}>{li}</li>)}
        </ul>
      </section>

      <section className="mb-4">
        <h3 className="mb-1 text-base font-semibold">순서</h3>
        <ol className="list-decimal space-y-0.5 pl-5">
          {lines(recipe.steps).map((li, i) => <li key={i}>{li}</li>)}
        </ol>
      </section>

      {!!recipe.tools && (
        <section className="mb-4">
          <h3 className="mb-1 text-base font-semibold">도구</h3>
          <ul className="list-disc space-y-0.5 pl-5">
            {lines(recipe.tools).map((li, i) => <li key={i}>{li}</li>)}
          </ul>
        </section>
      )}

      {!!recipe.tips && (
        <section>
          <h3 className="mb-1 text-base font-semibold">팁</h3>
          <div className="rounded-md bg-yellow-50 p-3 text-sm leading-relaxed">
            {recipe.tips}
          </div>
        </section>
      )}</div>

    </article>
  );
}
