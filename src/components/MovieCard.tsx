import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Plus, ThumbsUp, Info } from "lucide-react";
import type { Movie } from "@/data/movies";

interface MovieCardProps {
  movie: Movie;
  onMoreInfo: (m: Movie) => void;
  isFirst?: boolean;
  isLast?: boolean;
  progress?: number;
}

export default function MovieCard({
  movie,
  onMoreInfo,
  isFirst,
  isLast,
  progress,
}: MovieCardProps) {
  const [hovered, setHovered] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = () => {
    timeoutRef.current = setTimeout(() => setHovered(true), 300);
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setHovered(false);
  };

  const expandDirection = isLast ? "right" : isFirst ? "left" : "center";
  const originX = expandDirection === "right" ? 1 : expandDirection === "left" ? 0 : 0.5;

  return (
    <motion.div
      className="relative flex-shrink-0 w-[160px] sm:w-[180px] md:w-[200px] cursor-pointer rounded overflow-hidden"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="aspect-video rounded overflow-hidden relative"
        style={{ background: movie.gradient }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute bottom-2 left-2 right-2">
          <p className="text-white text-xs font-bold leading-tight line-clamp-2 drop-shadow">
            {movie.title}
          </p>
        </div>
        {typeof progress === "number" && (
          <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#333]">
            <div
              className="h-full bg-[#E50914]"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
      </div>

      <AnimatePresence>
        {hovered && (
          <motion.div
            className="absolute z-50 rounded-md overflow-hidden shadow-2xl border border-[#2a2a2a]"
            style={{
              background: movie.gradient,
              width: 240,
              originX,
              top: "50%",
              left:
                expandDirection === "left"
                  ? 0
                  : expandDirection === "right"
                    ? "auto"
                    : "50%",
              right: expandDirection === "right" ? 0 : "auto",
              x: expandDirection === "center" ? "-50%" : 0,
              y: "-50%",
            }}
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1.15, opacity: 1 }}
            exit={{ scale: 0.85, opacity: 0 }}
            transition={{ duration: 0.18, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div
              className="relative aspect-video"
              style={{ background: movie.gradient }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3">
                <p className="text-white text-sm font-black drop-shadow">
                  {movie.title}
                </p>
              </div>
            </div>

            <div className="bg-[#181818] p-3 space-y-2">
              <div className="flex items-center gap-2">
                <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center hover:bg-white/90 transition-colors">
                  <Play size={14} fill="black" className="text-black" />
                </button>
                <button className="w-8 h-8 rounded-full border border-[#555] flex items-center justify-center hover:border-white transition-colors">
                  <Plus size={14} className="text-white" />
                </button>
                <button className="w-8 h-8 rounded-full border border-[#555] flex items-center justify-center hover:border-white transition-colors">
                  <ThumbsUp size={13} className="text-white" />
                </button>
                <button
                  onClick={() => onMoreInfo(movie)}
                  className="w-8 h-8 rounded-full border border-[#555] flex items-center justify-center hover:border-white transition-colors ml-auto"
                >
                  <Info size={14} className="text-white" />
                </button>
              </div>

              <div className="flex items-center gap-2 text-xs">
                <span className="text-green-400 font-semibold">98% Match</span>
                <span className="border border-[#555] text-[#bcbcbc] px-1 py-0.5 rounded text-[10px]">
                  {movie.rating}
                </span>
                <span className="text-[#bcbcbc]">{movie.year}</span>
              </div>

              <div className="flex gap-1 flex-wrap">
                {movie.genres.slice(0, 3).map((g, i) => (
                  <span key={g} className="text-[#bcbcbc] text-[10px]">
                    {i > 0 && <span className="mr-1 text-[#555]">•</span>}
                    {g}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
