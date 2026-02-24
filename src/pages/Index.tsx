import { motion, AnimatePresence } from "framer-motion";
import { Heart, ChevronRight, ChevronLeft } from "lucide-react";
import { useState, useCallback } from "react";
import { images, pageData } from "@/data/images";
import FloatingHearts from "@/components/FloatingHearts";
import img from "@/assets/img.png";

const LandingPage = ({ onStart }: { onStart: () => void }) => (
  <motion.div
    className="min-h-screen flex items-center justify-center relative cursor-pointer overflow-hidden"
    onClick={onStart}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0, scale: 0.95 }}
    transition={{ duration: 0.6 }}
  >
    <div className="absolute inset-0">
      <img src={img} alt="Birthday background" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-background/50 backdrop-blur-[3px]" />
    </div>

    <div className="relative z-10 text-center px-6">
      <motion.div
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="mb-8"
      >
        <Heart className="w-16 h-16 text-primary mx-auto" fill="currentColor" />
      </motion.div>

      <motion.h1
        className="font-display text-5xl md:text-7xl font-bold text-gradient-romantic mb-6"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        Happy Birthday
      </motion.h1>
      <motion.h2
        className="font-display text-3xl md:text-5xl text-foreground/80 italic mb-8"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        My Love ♥
      </motion.h2>

      <motion.p
        className="font-body text-lg text-muted-foreground"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0.5, 1] }}
        transition={{ delay: 1.2, duration: 2, repeat: Infinity }}
      >
        Tap anywhere to begin ✨
      </motion.p>
    </div>
  </motion.div>
);

const PhotoPage = ({
  page,
  pageIndex,
  totalPages,
  onNext,
  onPrev,
}: {
  page: (typeof pageData)[number];
  pageIndex: number;
  totalPages: number;
  onNext: () => void;
  onPrev: () => void;
}) => (
  <motion.div
    className="min-h-screen flex flex-col bg-gradient-soft"
    initial={{ opacity: 0, x: 60 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -60 }}
    transition={{ duration: 0.5 }}
  >
    {/* Header */}
    <div className="pt-10 pb-4 px-6 text-center">
      <motion.p
        className="text-gold font-body text-sm tracking-[0.3em] uppercase mb-2"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {page.subtitle}
      </motion.p>
      <motion.h2
        className="font-display text-3xl md:text-4xl text-gradient-romantic"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        {page.title}
      </motion.h2>
    </div>

    {/* Images Grid */}
    <div className="flex-1 flex items-center justify-center px-4 py-6">
      <div className="grid grid-cols-3 gap-3 md:gap-6 max-w-4xl w-full">
        {page.images.map((imgIndex, i) => (
          <motion.div
            key={imgIndex}
            className="rounded-2xl overflow-hidden shadow-romantic aspect-[2/3]"
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.3 + i * 0.15, duration: 0.5 }}
            whileHover={{ scale: 1.03, y: -4 }}
          >
            <img
              src={images[imgIndex]}
              alt={`Memory ${imgIndex + 1}`}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </motion.div>
        ))}
      </div>
    </div>

    {/* Message */}
    <motion.p
      className="text-center font-body text-lg md:text-xl text-foreground/80 italic px-8 pb-4 max-w-2xl mx-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.8 }}
    >
      "{page.message}"
    </motion.p>

    {/* Navigation */}
    <div className="flex items-center justify-between px-6 pb-8">
      <button
        onClick={onPrev}
        className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent text-accent-foreground font-body text-sm hover:shadow-romantic transition-all duration-300 hover:scale-105"
      >
        <ChevronLeft className="w-4 h-4" /> Back
      </button>

      <span className="font-body text-muted-foreground text-sm">
        {pageIndex} / {totalPages - 2}
      </span>

      <button
        onClick={onNext}
        className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground font-body text-sm shadow-romantic hover:shadow-gold transition-all duration-300 hover:scale-105"
      >
        Next <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  </motion.div>
);

const FinalPage = ({ onRestart }: { onRestart: () => void }) => (
  <motion.div
    className="min-h-screen flex items-center justify-center bg-gradient-soft relative overflow-hidden"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.8 }}
  >
    <div className="text-center px-6 max-w-2xl relative z-10">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
      >
        <Heart className="w-20 h-20 text-primary mx-auto mb-8" fill="currentColor" />
      </motion.div>

      <motion.h1
        className="font-display text-5xl md:text-7xl font-bold text-gradient-romantic mb-8"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        Happy Birthday! 🎉
      </motion.h1>

      <motion.p
        className="font-body text-xl md:text-2xl text-foreground/80 leading-relaxed mb-6"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        Until I can celebrate with you in person, know that you are loved beyond any distance.
      </motion.p>

      <motion.p
        className="font-display text-3xl text-gradient-romantic italic mb-10"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.1 }}
      >
        I can't wait to finally meet you ♥
      </motion.p>

      <motion.button
        onClick={onRestart}
        className="px-8 py-3 rounded-full bg-accent text-accent-foreground font-body text-sm tracking-widest uppercase shadow-romantic hover:shadow-gold transition-all duration-500 hover:scale-105"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        View Again ♥
      </motion.button>
    </div>
  </motion.div>
);

const Index = () => {
  const [currentPage, setCurrentPage] = useState(0);

  const goNext = useCallback(() => {
    setCurrentPage((p) => Math.min(p + 1, pageData.length - 1));
  }, []);

  const goPrev = useCallback(() => {
    setCurrentPage((p) => Math.max(p - 1, 0));
  }, []);

  const page = pageData[currentPage];

  return (
    <main className="min-h-screen bg-background overflow-hidden">
      <FloatingHearts />
      <AnimatePresence mode="wait">
        {currentPage === 0 && (
          <LandingPage key="landing" onStart={goNext} />
        )}
        {currentPage > 0 && currentPage < pageData.length - 1 && (
          <PhotoPage
            key={`page-${currentPage}`}
            page={page}
            pageIndex={currentPage}
            totalPages={pageData.length}
            onNext={goNext}
            onPrev={goPrev}
          />
        )}
        {currentPage === pageData.length - 1 && (
          <FinalPage key="final" onRestart={() => setCurrentPage(0)} />
        )}
      </AnimatePresence>
    </main>
  );
};

export default Index;
