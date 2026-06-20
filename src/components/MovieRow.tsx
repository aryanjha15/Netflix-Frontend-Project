import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import MovieCard from "./MovieCard";
import type { Movie } from "@/data/movies";

interface MovieRowProps {
  title: string;
  movies: Movie[];
  onMoreInfo: (m: Movie) => void;
  showProgress?: boolean;
}

const PROGRESS: Record<string, number> = {};

export default function MovieRow({
  title,
  movies,
  onMoreInfo,
  showProgress,
}: MovieRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(true);
  const [hoveringRow, setHoveringRow] = useState(false);

  const scroll = (dir: "left" | "right") => {
    const el = rowRef.current;
    if (!el) return;
    el.scrollBy({
      left:
        dir === "left"
          ? -(el.clientWidth * 0.75)
          : el.clientWidth * 0.75,
      behavior: "smooth",
    });
  };

  const handleScroll = () => {
    const el = rowRef.current;
    if (!el) return;
    setShowLeft(el.scrollLeft > 10);
    setShowRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  };

  const handleWheel = (e: React.WheelEvent) => {
    const el = rowRef.current;
    if (!el || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    e.preventDefault();
    el.scrollLeft += e.deltaY;
  };

  if (!movies.length) return null;

  return (
    <div
      className="mb-8"
      onMouseEnter={() => setHoveringRow(true)}
      onMouseLeave={() => setHoveringRow(false)}
    >
      <h2 className="text-white text-base md:text-lg font-bold px-4 md:px-12 mb-3 tracking-wide inline-flex items-center gap-2 group/title cursor-pointer hover:text-[#e5e5e5] transition-colors">
        {title}
        <span className="text-[#54b9c5] text-xs font-semibold opacity-0 group-hover/title:opacity-100 transition-opacity flex items-center gap-0.5">
          Explore All <ChevronRight size={12} />
        </span>
      </h2>

      <div className="relative">
        {hoveringRow && showLeft && (
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-0 bottom-0 z-40 w-10 md:w-14 bg-gradient-to-r from-[#141414]/80 to-transparent flex items-center justify-center hover:from-[#141414] transition-all"
          >
            <ChevronLeft size={28} className="text-white drop-shadow" />
          </button>
        )}

        <div
          ref={rowRef}
          className="flex gap-2 overflow-x-auto hide-scrollbar px-4 md:px-12 py-6"
          onScroll={handleScroll}
          onWheel={handleWheel}
          style={{ scrollSnapType: "x mandatory" }}
        >
          {movies.map((movie, i) => {
            if (showProgress && !PROGRESS[movie.id]) {
              PROGRESS[movie.id] = Math.floor(Math.random() * 80) + 10;
            }
            return (
              <div key={movie.id} style={{ scrollSnapAlign: "start" }}>
                <MovieCard
                  movie={movie}
                  onMoreInfo={onMoreInfo}
                  isFirst={i === 0}
                  isLast={i === movies.length - 1}
                  progress={showProgress ? PROGRESS[movie.id] : undefined}
                />
              </div>
            );
          })}
        </div>

        {hoveringRow && showRight && (
          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-0 bottom-0 z-40 w-10 md:w-14 bg-gradient-to-l from-[#141414]/80 to-transparent flex items-center justify-center hover:from-[#141414] transition-all"
          >
            <ChevronRight size={28} className="text-white drop-shadow" />
          </button>
        )}
      </div>
    </div>
  );
}
