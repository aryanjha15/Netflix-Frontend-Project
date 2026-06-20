import { motion } from "framer-motion";

export default function LoadingBar() {
  return (
    <motion.div
      className="fixed top-0 left-0 h-1 bg-gradient-to-r from-[#E50914] to-[#ff6b6b] z-[999]"
      initial={{ width: "0%" }}
      animate={{ width: "100%" }}
      transition={{ duration: 2, ease: "easeInOut" }}
    />
  );
}
