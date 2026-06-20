import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Play, Plus, ThumbsUp } from "lucide-react";
import type { Movie } from "@/data/movies";

interface MovieModalProps {
  movie: Movie | null;
  onClose: () => void;
}

const CAST: Record<string, string[]> = {};

function getCast(id: string) {
  if (!CAST[id]) {
    const names = [
      "Emma Clarke",
      "James Whitmore",
      "Sofia Reyes",
      "Liam Park",
      "Natalie Voss",
      "Daniel Okafor",
      "Priya Sharma",
      "Marcus Holt",
      "Aiko Tanaka",
      "Chris Mercer",
    ];
    CAST[id] = [...names].sort(() => Math.random() - 0.5).slice(0, 5);
  }
  return CAST[id];
}

export default function MovieModal({ movie, onClose }: MovieModalProps) {
  useEffect(() => {
    document.body.style.overflow = movie ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [movie]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <AnimatePresence>
      {movie && (
        <motion.div
          className="fixed inset-0 z-[1000] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl bg-[#181818] shadow-2xl"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.85, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div
              className="relative h-64 w-full rounded-t-xl overflow-hidden"
              style={{ background: movie.heroGradient || movie.gradient }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-transparent" />

              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#181818] flex items-center justify-center hover:bg-[#2a2a2a] transition-colors"
              >
                <X size={18} className="text-white" />
              </button>

              <div className="absolute bottom-4 left-6">
                <h2 className="text-3xl font-black text-white tracking-tight drop-shadow-lg">
                  {movie.title}
                </h2>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-green-400 font-semibold text-sm">
                  98% Match
                </span>
                <span className="text-[#e5e5e5] text-sm">{movie.year}</span>
                <span className="border border-[#555] text-[#bcbcbc] text-xs px-1.5 py-0.5 rounded">
                  {movie.rating}
                </span>
                <span className="border border-[#555] text-[#bcbcbc] text-xs px-1.5 py-0.5 rounded">
                  HD
                </span>
              </div>

              <div className="flex gap-2 flex-wrap">
                {movie.genres.map((g) => (
                  <span
                    key={g}
                    className="text-xs text-[#bcbcbc] bg-[#2a2a2a] px-2.5 py-1 rounded-full"
                  >
                    {g}
                  </span>
                ))}
              </div>

              <p className="text-[#e5e5e5] text-sm leading-relaxed">
                {movie.description}
              </p>

              <div className="flex gap-3 pt-2">
                <button className="flex items-center gap-2 bg-white text-black px-5 py-2.5 rounded-md font-semibold text-sm hover:bg-white/90 transition-colors">
                  <Play size={16} fill="black" /> Play
                </button>
                <button className="flex items-center gap-2 bg-[#2a2a2a] text-white border border-[#555] px-4 py-2.5 rounded-md font-semibold text-sm hover:bg-[#3a3a3a] transition-colors">
                  <Plus size={16} /> My List
                </button>
                <button className="w-10 h-10 rounded-full border border-[#555] flex items-center justify-center hover:border-white transition-colors">
                  <ThumbsUp size={16} className="text-white" />
                </button>
              </div>

              <div className="pt-2 border-t border-[#2a2a2a]">
                <p className="text-[#bcbcbc] text-xs mb-1">
                  <span className="text-white font-semibold">Cast: </span>
                  {getCast(movie.id).join(", ")}
                </p>
                <p className="text-[#bcbcbc] text-xs">
                  <span className="text-white font-semibold">Genres: </span>
                  {movie.genres.join(", ")}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
