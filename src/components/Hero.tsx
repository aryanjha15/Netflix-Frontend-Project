import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Info } from "lucide-react";
import { getHeroMovies } from "@/data/movies";
import type { Movie } from "@/data/movies";

interface HeroProps {
  onMoreInfo: (m: Movie) => void;
}

export default function Hero({ onMoreInfo }: HeroProps) {
  const heroMovies = getHeroMovies();
  const [current, setCurrent] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (heroMovies.length <= 1) return;
    const interval = setInterval(() => {
      setCurrent((c) => (c + 1) % heroMovies.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [heroMovies.length]);

  const movie = heroMovies[current];

  return (
    <div className="relative w-full h-[85vh] min-h-[500px] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={movie.id}
          className="absolute inset-0"
          style={{ background: movie.heroGradient || movie.gradient }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        />
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/30 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#141414]/70 via-transparent to-transparent" />

      <AnimatePresence mode="wait">
        {loaded && (
          <motion.div
            key={movie.id + "-content"}
            className="absolute bottom-[18%] left-6 md:left-16 max-w-md md:max-w-lg"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[#E50914] text-xs font-bold tracking-widest uppercase">
                N Series
              </span>
              {movie.genres.slice(0, 2).map((g) => (
                <span key={g} className="text-[#bcbcbc] text-xs">
                  • {g}
                </span>
              ))}
            </div>

            <h1 className="text-4xl md:text-6xl font-black text-white leading-none tracking-tight mb-3 drop-shadow-2xl">
              {movie.title}
            </h1>

            <div className="flex items-center gap-3 mb-4 text-sm">
              <span className="text-green-400 font-semibold">98% Match</span>
              <span className="text-[#e5e5e5]">{movie.year}</span>
              <span className="border border-[#777] text-[#bcbcbc] text-xs px-1.5 py-0.5 rounded">
                {movie.rating}
              </span>
            </div>

            <p className="text-[#e5e5e5] text-sm md:text-base leading-relaxed mb-6 line-clamp-3">
              {movie.description}
            </p>

            <div className="flex items-center gap-3">
              <motion.button
                className="flex items-center gap-2 bg-white text-black px-6 py-2.5 rounded-md font-bold text-sm hover:bg-white/90 transition-colors"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                <Play size={18} fill="black" /> Play
              </motion.button>
              <motion.button
                className="flex items-center gap-2 bg-[rgba(109,109,110,0.7)] text-white px-6 py-2.5 rounded-md font-bold text-sm hover:bg-[rgba(109,109,110,0.5)] transition-colors backdrop-blur-sm"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onMoreInfo(movie)}
              >
                <Info size={18} /> More Info
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {heroMovies.length > 1 && (
        <div className="absolute bottom-6 right-6 flex gap-1.5">
          {heroMovies.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === current ? "bg-white w-5" : "bg-white/40 w-2"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
