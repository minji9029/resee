import RecipeViewer from '@/components/RecipeViewer';
import Link from 'next/link';
import { initialRecipes } from '@/lib/mock';

// 서버 구성 없이, 쿼리의 id가 없으면 첫 레시피를 선택
export default function Page({ searchParams }: { searchParams: { id?: string } }) {
  const currentId = searchParams.id ?? initialRecipes[0]?.id ?? null;
  const current = initialRecipes.find(r => r.id === currentId) ?? null;

  return (
    <main className="mx-auto grid max-w-6xl grid-cols-3 gap-4 p-4 md:grid-cols-1">
       {/* 상단 : 보기 */}
      <section className="md:col-span-2">
        {current ? (
          <RecipeViewer recipe={current as any} />
        ) : (
          <div className="rounded-2xl border p-6 text-sm text-gray-500">
            레시피가 없습니다.
          </div>
        )}
      </section>
      
      {/* 하단 : 목록 */}
      <aside className="rounded-2xl border p-3 md:col-span-1">
        <div className="mb-3 flex items-center justify-between">
          <h1 className="text-lg font-semibold">메뉴 목록</h1>
          <Link className="rounded-md border px-2 py-1 text-sm" href="/admin">편집</Link>
        </div>
        <ul className="space-y-1">
          {initialRecipes.map((r) => (
            <li key={r.id}>
              <Link
                className={`block rounded-md px-2 py-1 text-sm hover:bg-gray-100 ${currentId===r.id ? 'bg-gray-100 font-medium' : ''}`}
                href={`/?id=${r.id}`}
              >
                {r.name}{r.category ? ` · ${r.category}` : ''}
              </Link>
            </li>
          ))}
        </ul>
      </aside>

     
    </main>
  );
}
