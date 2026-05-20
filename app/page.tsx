import Link from "next/link";
import { listSubmissions } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function Home() {
  let submissions: Awaited<ReturnType<typeof listSubmissions>> = [];
  let dbError: string | null = null;
  try {
    submissions = await listSubmissions();
  } catch (e) {
    console.error("listSubmissions failed", e);
    dbError =
      "데이터베이스에 연결할 수 없습니다. 잠시 후 새로고침해 주세요.";
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-semibold tracking-tight">
          수강생 작품 갤러리
        </h1>
        <p className="text-neutral-500 mt-2">
          오늘 강의에서 만든 작품들을 모았습니다. 카드를 클릭하면 작품으로
          이동합니다.
        </p>
      </div>

      {dbError ? (
        <div className="text-sm text-red-600 border border-red-200 rounded-lg p-4">
          {dbError}
        </div>
      ) : submissions.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-neutral-300 rounded-lg">
          <p className="text-neutral-500">아직 등록된 작품이 없어요.</p>
          <Link
            href="/submit"
            className="inline-block mt-4 text-sm rounded-full border border-neutral-900 px-4 py-1.5 hover:bg-neutral-900 hover:text-white transition"
          >
            첫 작품 등록하기
          </Link>
        </div>
      ) : (
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {submissions.map((s) => (
            <li key={s.id}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full border border-neutral-200 rounded-lg p-5 hover:border-neutral-900 hover:-translate-y-0.5 transition"
              >
                <div className="text-xs text-neutral-500 mb-1">{s.name}</div>
                <div className="font-medium text-lg leading-snug mb-2 line-clamp-2">
                  {s.title}
                </div>
                {s.description ? (
                  <p className="text-sm text-neutral-600 line-clamp-2">
                    {s.description}
                  </p>
                ) : null}
                <div className="text-xs text-neutral-400 mt-4 truncate">
                  {s.url}
                </div>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
