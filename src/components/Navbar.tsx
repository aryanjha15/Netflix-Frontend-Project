import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, Search, ChevronDown, Menu, X } from "lucide-react";

interface NavbarProps {
  onSearchOpen: () => void;
}

const NAV_LINKS = [
  "Home",
  "Shows",
  "Movies",
  "Games",
  "New & Popular",
  "My List",
  "Browse by Languages",
];

export default function Navbar({ onSearchOpen }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-[800] transition-all duration-500"
        style={{
          background: scrolled
            ? "#141414"
            : "linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, transparent 100%)",
          backdropFilter: scrolled ? "blur(8px)" : "none",
        }}
      >
        <div className="flex items-center justify-between px-4 md:px-12 py-4">
          <div className="flex items-center gap-8">
            <a href="/" className="text-[#E50914] text-2xl md:text-3xl font-black tracking-widest select-none">
              NETFLIX
            </a>
            <div className="hidden md:flex items-center gap-5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link}
                  href="#"
                  className="text-[#e5e5e5] hover:text-white text-sm transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={onSearchOpen}
              className="text-[#e5e5e5] hover:text-white transition-colors"
            >
              <Search size={20} />
            </button>
            <button className="text-[#e5e5e5] hover:text-white transition-colors">
              <Bell size={20} />
            </button>
            <div className="hidden md:flex items-center gap-1 cursor-pointer group">
              <div className="w-8 h-8 rounded bg-[#E50914] flex items-center justify-center text-white text-xs font-bold">
                U
              </div>
              <ChevronDown
                size={14}
                className="text-white group-hover:rotate-180 transition-transform duration-200"
              />
            </div>
            <button
              className="md:hidden text-white"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-[850] bg-[#141414]"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.25 }}
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#2a2a2a]">
              <span className="text-[#E50914] text-2xl font-black tracking-widest">
                NETFLIX
              </span>
              <button
                onClick={() => setMobileOpen(false)}
                className="text-white"
              >
                <X size={26} />
              </button>
            </div>
            <div className="flex flex-col py-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link}
                  href="#"
                  onClick={() => setMobileOpen(false)}
                  className="px-8 py-4 text-lg text-[#e5e5e5] hover:text-white hover:bg-[#222] transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
