import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronUp } from "lucide-react";
import { movies } from "@/data/movies";
import type { Movie } from "@/data/movies";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MovieRow from "@/components/MovieRow";
import MovieModal from "@/components/MovieModal";
import SearchOverlay from "@/components/SearchOverlay";
import LoadingBar from "@/components/LoadingBar";

const CATEGORIES = [
  "Trending Now",
  "Popular on Netflix",
  "Top Picks for You",
  "Action Movies",
  "Anime",
  "Continue Watching",
];

export default function Browse() {
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    document.title = "Netflix";
    document.documentElement.classList.add("dark");
  }, []);

  useEffect(() => {
    const handler = () => setShowBackToTop(window.scrollY > 400);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleCloseSearch = () => {
    setSearchOpen(false);
    setSearchQuery("");
  };

  return (
    <div className="min-h-screen bg-[#141414] text-white overflow-x-hidden">
      <LoadingBar />
      <Navbar onSearchOpen={() => setSearchOpen(true)} />

      <AnimatePresence>
        {searchOpen && (
          <SearchOverlay
            query={searchQuery}
            onChange={setSearchQuery}
            onClose={handleCloseSearch}
            onSelectMovie={(m) => {
              setSelectedMovie(m);
              handleCloseSearch();
            }}
          />
        )}
      </AnimatePresence>

      <Hero onMoreInfo={setSelectedMovie} />

      <div className="relative z-10 -mt-16 pb-16">
        {CATEGORIES.map((category) => (
          <MovieRow
            key={category}
            title={category}
            movies={movies.filter((m) => m.category === category)}
            onMoreInfo={setSelectedMovie}
            showProgress={category === "Continue Watching"}
          />
        ))}
      </div>

      <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />

      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-8 right-8 z-[700] w-11 h-11 rounded-full bg-[#E50914] flex items-center justify-center shadow-2xl hover:bg-[#c40812] transition-colors"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            data-testid="back-to-top"
          >
            <ChevronUp size={22} className="text-white" />
          </motion.button>
        )}
      </AnimatePresence>

      <footer className="border-t border-[#2a2a2a] px-4 md:px-16 py-10 text-[#777] text-xs">
        <div className="max-w-4xl">
          <div className="flex gap-6 flex-wrap mb-6">
            {[
              "Audio Description",
              "Help Centre",
              "Gift Cards",
              "Media Centre",
              "Investor Relations",
              "Jobs",
              "Terms of Use",
              "Privacy",
              "Legal Notices",
              "Cookie Preferences",
              "Corporate Information",
              "Contact Us",
            ].map((item) => (
              <a
                key={item}
                href="#"
                className="hover:underline hover:text-[#bcbcbc] transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
          <p className="text-[#555]">Netflix Clone © 2024</p>
        </div>
      </footer>
    </div>
  );
}
