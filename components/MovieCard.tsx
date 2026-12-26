"use client";
import { useState } from "react";
import Link from "next/link";

interface Movie {
  slug: string;
  posterUrl?: string | null;
  title: string;
  year?: number | null;
  category?: {
    name: string;
  } | null;
}

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  const [hasError, setHasError] = useState(false);

  // เช็กว่าเป็นรูปที่ไม่สมบูรณ์ เช่น เป็น placeholder, โหลดไม่ขึ้น หรือพัง
  const isInvalidPoster =
    !movie.posterUrl ||
    movie.posterUrl.includes("placeholder") ||
    hasError;

  return (
    <Link
      href={`/movie/${movie.slug}`}
      className="theme-movie-card group relative rounded-lg md:rounded-2xl overflow-hidden transition-all duration-300 block"
    >
      <div className="relative aspect-[2/3] overflow-hidden bg-neutral-950 flex items-center justify-center">
        {!isInvalidPoster ? (
          <img
            src={movie.posterUrl!}
            alt={movie.title}
            onError={() => setHasError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          /* การ์ดสำรองกรณีไม่มีรูปภาพหรือรูปเสีย */
          <div className="w-full h-full flex flex-col items-center justify-center p-1.5 md:p-3 bg-gradient-to-br from-neutral-900 to-neutral-950 text-center">
            <span className="text-lg md:text-3xl mb-1 md:mb-2">🎬</span>
            <span className="text-[10px] md:text-xs text-[#f0d78c] font-bold line-clamp-2">
              {movie.title}
            </span>
          </div>
        )}
      </div>

      <div className="p-1.5 md:p-3.5 space-y-1 md:space-y-1.5">
        <h3 className="text-[10px] md:text-sm font-semibold text-gray-200 truncate group-hover:text-[#f0d78c] transition-colors">
          {movie.title}
        </h3>
        <div className="flex justify-between items-center gap-1 text-[10px] md:text-xs text-gray-400">
          <span className="font-medium shrink-0">{movie.year || "-"}</span>
          <span className="hidden md:inline bg-black/40 px-2 py-0.5 rounded-md text-[10px] text-[#d7dde6] border border-[#d4af37]/20 truncate">
            {movie.category?.name || "ทั่วไป"}
          </span>
        </div>
      </div>
    </Link>
  );
}