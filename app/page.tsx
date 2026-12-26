import prisma from "../lib/prisma";
import MovieCard from "../components/MovieCard";
import Link from "next/link";

export const dynamic = 'force-dynamic';
export const revalidate = 0;

interface PageProps {
  searchParams: Promise<{ q?: string; page?: string; category?: string }>;
}

interface Category {
  id: string;
  name: string;
}

interface Movie {
  id: string;
  title: string;
  slug: string;
  posterUrl: string | null;
  bannerUrl?: string | null;
  description?: string | null;
  rating?: number | null;
  year?: number | null;
  views?: number;
  category?: { name: string } | null;
}

export default async function Home({ searchParams }: PageProps) {
  const resolvedParams = await searchParams;
  const query = resolvedParams.q || "";
  const selectedCategory = resolvedParams.category || "";
  const page = Number(resolvedParams.page) || 1;
  const pageSize = 20;

  // สร้างเงื่อนไขการค้นหาและกรองหมวดหมู่
  const whereClause: any = {};
  if (query) {
    whereClause.title = { contains: query, mode: "insensitive" };
  }
  if (selectedCategory) {
    whereClause.categoryId = selectedCategory;
  }

  let categories: Category[] = [];
  let movies: Movie[] = [];
  let totalMovies = 0;
  let heroMovie: Movie | null = null;
  let popularMovies: Movie[] = [];
  let loadError = "";

  try {
    categories = await prisma.category.findMany();
    movies = await prisma.movie.findMany({
      where: whereClause,
      include: { category: true },
      skip: (page - 1) * pageSize,
      take: pageSize,
      orderBy: { createdAt: "desc" },
    });
    totalMovies = await prisma.movie.count({ where: whereClause });
    if (page === 1 && !query && !selectedCategory) {
      heroMovie = await prisma.movie.findFirst({
        orderBy: { createdAt: "desc" },
      });
      popularMovies = await prisma.movie.findMany({
        orderBy: { views: "desc" },
        take: 5,
        include: { category: true },
      });
    }
  } catch (err) {
    console.error("Home page database error:", err);
    const code = err && typeof err === "object" && "code" in err ? String(err.code) : "";
    loadError = code
      ? `โหลดรายการหนังไม่สำเร็จ (${code})`
      : "โหลดรายการหนังไม่สำเร็จ กรุณารีเฟรชอีกครั้ง";
  }

  const totalPages = Math.ceil(totalMovies / pageSize);

  return (
    <div className="pb-16 min-h-screen text-gray-100">
      {/* ส่วน Hero Banner (แสดงเฉพาะหน้าแรกสุด) */}
      {heroMovie && (
        <div className="relative w-full h-[50vh] md:h-[65vh] max-h-[650px] bg-[#070708] border-b border-[#d4af37]/15 overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src={heroMovie.bannerUrl || heroMovie.posterUrl || 'https://via.placeholder.com/1280x720'} 
              alt={heroMovie.title}
              className="w-full h-full object-cover opacity-50 blur-[0.5px] scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070708] via-[#070708]/70 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#070708]/80 via-[#070708]/25 to-transparent" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_38%,rgba(212,175,55,0.16),transparent_52%)]" />
          </div>
          
          <div className="absolute bottom-0 left-0 w-full p-6 md:p-12">
            <div className="max-w-6xl mx-auto flex flex-col items-start gap-3 md:gap-4">
              <span className="bg-[#d4af37]/10 text-[#f0d78c] border border-[#d4af37]/35 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase backdrop-blur-md">
                ★ แนะนำล่าสุด
              </span>
              <h1 className="text-2xl md:text-5xl font-extrabold text-white drop-shadow-lg line-clamp-1">
                {heroMovie.title}
              </h1>
              <p className="text-xs md:text-sm text-gray-300 max-w-2xl line-clamp-2 leading-relaxed">
                {heroMovie.description || 'ไม่มีคำอธิบายเกี่ยวกับหนังเรื่องนี้'}
              </p>
              <Link 
                href={`/movie/${heroMovie.slug}`}
                className="theme-gold-btn mt-2 inline-flex items-center gap-2 px-7 py-3 rounded-xl font-bold text-sm transition-all hover:scale-105 active:scale-95"
              >
                ▶ รับชมภาพยนตร์
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* ส่วนหลักของหน้าเว็บ */}
      <main className="max-w-6xl mx-auto px-4 mt-8 md:mt-12 space-y-12">
        
        {/* แถบเลือกหมวดหมู่ (Genre Filter Pills) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <Link
            href="/"
            className={`px-4 py-2 rounded-xl text-xs md:text-sm font-semibold whitespace-nowrap transition-all border ${
              !selectedCategory 
                ? "theme-chip-active font-bold" 
                : "theme-chip"
            }`}
          >
            🔥 ทั้งหมด
          </Link>
          {categories.map((cat: Category) => (
            <Link
              key={cat.id}
              href={`/?category=${cat.id}`}
              className={`px-4 py-2 rounded-xl text-xs md:text-sm font-semibold whitespace-nowrap transition-all border ${
                selectedCategory === cat.id 
                  ? "theme-chip-active font-bold" 
                  : "theme-chip"
              }`}
            >
              {cat.name}
            </Link>
          ))}
        </div>

        {/* โซนภาพยนตร์ยอดนิยม (แสดงเฉพาะหน้าแรกเมื่อไม่ได่ค้นหาหรือเลือกหมวดหมู่) */}
        {!query && !selectedCategory && popularMovies.length > 0 && (
          <section className="space-y-4">
            <div className="theme-section flex items-center justify-between">
              <h2 className="text-lg md:text-2xl font-bold text-white tracking-wide">
                🔥 ภาพยนตร์ยอดนิยม
              </h2>
            </div>
            <div className="grid grid-cols-4 md:grid-cols-5 gap-2 md:gap-6">
              {popularMovies.map((movie: Movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </section>
        )}

        {/* โซนรายการหนังทั้งหมด / ผลการค้นหาและกรองหมวดหมู่ */}
        <div className="space-y-6">
          <div className="theme-section flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-white tracking-wide">
                {query ? `ผลการค้นหา: "${query}"` : selectedCategory ? "ภาพยนตร์ตามหมวดหมู่" : "ภาพยนตร์มาใหม่"}
              </h2>
              <span className="text-xs md:text-sm text-gray-400">
                {loadError || `พบทั้งหมด ${totalMovies} เรื่อง`}
              </span>
            </div>

            {/* ช่องค้นหาพรีเมียม */}
            <form method="GET" className="w-full md:w-80">
              {selectedCategory && <input type="hidden" name="category" value={selectedCategory} />}
              <div className="relative">
                <input
                  type="text"
                  name="q"
                  defaultValue={query}
                  placeholder="ค้นหาชื่อภาพยนตร์..."
                  className="theme-input w-full px-4 py-2.5 rounded-xl text-sm text-white placeholder-gray-500 transition-all"
                />
              </div>
            </form>
          </div>

          {movies.length === 0 ? (
            <div className="theme-panel text-center py-20 rounded-2xl text-gray-400">
              ไม่พบข้อมูลภาพยนตร์ในหมวดหมู่นี้
            </div>
          ) : (
            <div className="grid grid-cols-4 md:grid-cols-4 lg:grid-cols-5 gap-2 md:gap-6">
              {movies.map((movie: Movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          )}

          {/* ปุ่มเปลี่ยนหน้า Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-3 mt-12">
              {page > 1 && (
                <a
                  href={`/?${selectedCategory ? `category=${selectedCategory}&` : ''}q=${encodeURIComponent(query)}&page=${page - 1}`}
                  className="theme-chip px-4 py-2 rounded-xl text-sm font-medium transition-all"
                >
                  ก่อนหน้า
                </a>
              )}
              <span className="theme-chip-active px-4 py-2 rounded-xl text-sm font-bold">
                หน้า {page} จาก {totalPages}
              </span>
              {page < totalPages && (
                <a
                  href={`/?${selectedCategory ? `category=${selectedCategory}&` : ''}q=${encodeURIComponent(query)}&page=${page + 1}`}
                  className="theme-chip px-4 py-2 rounded-xl text-sm font-medium transition-all"
                >
                  ถัดไป
                </a>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}