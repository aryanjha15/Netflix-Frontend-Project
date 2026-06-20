import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X } from "lucide-react";
import { movies } from "@/data/movies";
import type { Movie } from "@/data/movies";

interface SearchOverlayProps {
  query: string;
  onChange: (q: string) => void;
  onClose: () => void;
  onSelectMovie: (m: Movie) => void;
}

export default function SearchOverlay({
  query,
  onChange,
  onClose,
  onSelectMovie,
}: SearchOverlayProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const results = query.trim()
    ? movies.filter(
        (m) =>
          m.title.toLowerCase().includes(query.toLowerCase()) ||
          m.genres.some((g) =>
            g.toLowerCase().includes(query.toLowerCase())
          )
      )
    : [];

  return (
    <div className="fixed inset-0 z-[900]" onClick={onClose}>
      <div className="absolute inset-x-0 top-0 bg-[#141414]/95 backdrop-blur-md border-b border-[#2a2a2a]">
        <div
          className="flex items-center gap-3 px-6 py-4 max-w-4xl mx-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <Search size={20} className="text-[#e5e5e5] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Titles, people, genres"
            className="flex-1 bg-transparent text-white text-lg outline-none placeholder:text-[#777]"
          />
          <button
            onClick={onClose}
            className="text-[#e5e5e5] hover:text-white transition-colors"
          >
            <X size={22} />
          </button>
        </div>

        <AnimatePresence>
          {query.trim() && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="px-6 pb-6 max-w-4xl mx-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {results.length === 0 ? (
                <div className="py-8 text-center text-[#777] text-sm">
                  No results for "
                  <span className="text-white">{query}</span>"
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-[60vh] overflow-y-auto">
                  {results.map((movie) => (
                    <button
                      key={movie.id}
                      onClick={() => {
                        onSelectMovie(movie);
                        onClose();
                      }}
                      className="relative rounded-md overflow-hidden aspect-video hover:scale-105 transition-transform duration-200 cursor-pointer"
                    >
                      <div
                        className="absolute inset-0"
                        style={{ background: movie.gradient }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        <div className="absolute bottom-2 left-2 right-2">
                          <p className="text-white text-xs font-bold line-clamp-2 drop-shadow">
                            {movie.title}
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
