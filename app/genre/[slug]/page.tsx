import prisma from "../../../lib/prisma";
import MovieCard from "../../../components/MovieCard";
import { notFound } from "next/navigation";
import Link from "next/link";

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}

interface Movie {
  id: string;
  title: string;
  slug: string;
  posterUrl: string | null;
  rating?: number | null;
  year?: number | null;
  category?: { name: string; slug: string } | null;
}

export default async function GenrePage({ params, searchParams }: PageProps) {
  const resolvedParams = await params;
  const resolvedSearch = await searchParams;
  const rawSlug = resolvedParams?.slug || "";
  const slug = decodeURIComponent(rawSlug);
  const page = Number(resolvedSearch.page) || 1;
  const pageSize = 20;

  // ค้นหาหมวดหมู่จาก slug ในฐานข้อมูล
  const category = await prisma.category.findUnique({
    where: { slug },
  });

  if (!category) {
    notFound();
  }

  // ดึงข้อมูลหนังตาม categoryId พร้อมระบบแบ่งหน้า
  const [movies, totalMovies] = await Promise.all([
    prisma.movie.findMany({
      where: { categoryId: category.id },
      include: { category: true },
      skip: (page - 1) * pageSize,
      take: pageSize,
      orderBy: { createdAt: "desc" },
    }),
    prisma.movie.count({ where: { categoryId: category.id } }),
  ]);

  const totalPages = Math.ceil(totalMovies / pageSize);

  return (
    <main className="max-w-6xl mx-auto px-4 py-8 min-h-screen text-gray-100 space-y-8">
      <div className="theme-section flex flex-col gap-2">
        <h1 className="text-2xl md:text-3xl font-extrabold text-white">
          หมวดหมู่: {category.name}
        </h1>
        <p className="text-xs md:text-sm text-gray-400">
          พบภาพยนตร์ทั้งหมด {totalMovies} เรื่อง
        </p>
      </div>

      {movies.length === 0 ? (
        <div className="theme-panel text-center py-20 rounded-2xl text-gray-400">
          ยังไม่มีภาพยนตร์ในหมวดหมู่นี้
        </div>
      ) : (
        <div className="grid grid-cols-4 md:grid-cols-4 lg:grid-cols-5 gap-2 md:gap-6">
          {movies.map((movie: Movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-3 mt-12">
          {page > 1 && (
            <Link
              href={`/genre/${slug}?page=${page - 1}`}
              className="theme-chip px-4 py-2 rounded-xl text-sm font-medium transition-all"
            >
              ก่อนหน้า
            </Link>
          )}
          <span className="theme-chip-active px-4 py-2 rounded-xl text-sm font-bold">
            หน้า {page} จาก {totalPages}
          </span>
          {page < totalPages && (
            <Link
              href={`/genre/${slug}?page=${page + 1}`}
              className="theme-chip px-4 py-2 rounded-xl text-sm font-medium transition-all"
            >
              ถัดไป
            </Link>
          )}
        </div>
      )}
    </main>
  );
}