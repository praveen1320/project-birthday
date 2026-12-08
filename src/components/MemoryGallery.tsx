
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Heart, ChevronLeft, ChevronRight } from "lucide-react";

const memories = [
  {
    id: 1,
    title: "Smiles that light up the world",
    image: "/memories/Achu_7.jpeg",
  },
  {
    id: 2,
    title: "Happy moments that warm the heart",
    image: "/memories/Achu_1.jpeg",
  },
  {
    id: 3,
    title: "Cheers to another year around the sun",
    image: "/memories/Achu_8.jpeg",
  },
  {
    id: 4,
    title: "A Little Happiness that means a lot",
    image: "/memories/Achu_2.jpg",
  },
  {
    id: 5,
    title: "Moments that never been forgotten",
    image: "/memories/Achu_3.jpg",
  },
  {
    id: 6,
    title: "The moment that closest to the heart",
    image: "/memories/Achu_4.jpg",
  },
  {
    id: 7,
    title: "Memories that dont wanna forget",
    image: "/memories/Achu_5.jpg",
  },
  {
    id: 8,
    title: "Moment that makes you smile",
    image: "/memories/Achu_6.jpg",
  },
];

function MemoryGallery({
  onContinue,
}: {
  onContinue: () => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [loadedImages, setLoadedImages] = useState<number[]>([]);

  const currentMemory = memories[activeIndex];
  const isCurrentLoaded = loadedImages.includes(activeIndex);

  // Preload all six images
  useEffect(() => {
    memories.forEach((memory, index) => {
      const img = new Image();

      img.onload = () => {
        setLoadedImages((prev) =>
          prev.includes(index) ? prev : [...prev, index]
        );
      };

      img.onerror = () => {
        console.error(`Failed to load image: ${memory.image}`);
      };

      img.src = memory.image;

      if (img.complete && img.naturalWidth > 0) {
        setLoadedImages((prev) =>
          prev.includes(index) ? prev : [...prev, index]
        );
      }
    });
  }, []);

  const previousPhoto = () => {
    setActiveIndex((prev) =>
      prev === 0 ? memories.length - 1 : prev - 1
    );
  };

  const nextPhoto = () => {
    setActiveIndex((prev) => (prev + 1) % memories.length);
  };

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#090807] px-4 py-8 sm:px-8">

      {/* Ambient golden spotlight */}
      <div className="pointer-events-none absolute left-1/2 top-[43%] h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-accent)] opacity-[0.09] blur-[120px]" />

      {/* Subtle red ambient glow */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-72 w-96 -translate-x-1/2 rounded-full bg-[var(--color-primary)] opacity-[0.10] blur-[110px]" />

      {/* Gallery heading */}
      <div className="absolute left-1/2 top-8 z-20 w-full -translate-x-1/2 text-center">
        <p className="text-[10px] tracking-[0.4em] text-[var(--color-accent)]">
          A COLLECTION OF MOMENTS
        </p>

        <h2 className="mt-2 font-[var(--font-heading)] text-3xl text-[var(--color-text)] sm:text-4xl">
          Little Memories
        </h2>
      </div>

      {/* Main gallery */}
      <div className="relative z-10 flex w-full max-w-6xl flex-col items-center">

        {/* Image viewer */}
        <div className="relative flex h-[65vh] w-full items-center justify-center sm:h-[72vh]">

          {/* Loading indicator */}
          {!isCurrentLoaded && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4">
              <div className="h-9 w-9 animate-spin rounded-full border-2 border-[var(--color-accent)]/30 border-t-[var(--color-accent)]" />

              <p className="text-[10px] tracking-[0.25em] text-[var(--color-accent)]">
                LOADING MEMORY...
              </p>
            </div>
          )}

          {/* Cinematic photo */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentMemory.id}
              initial={{
                opacity: 0,
                scale: 0.94,
                filter: "blur(12px)",
              }}
              animate={{
                opacity: isCurrentLoaded ? 1 : 0,
                scale: 1,
                filter: "blur(0px)",
              }}
              exit={{
                opacity: 0,
                scale: 0.97,
                filter: "blur(8px)",
              }}
              transition={{
                duration: 0.65,
                ease: "easeInOut",
              }}
              className="relative flex h-full max-h-[58vh] max-w-[85%] items-center justify-center sm:max-w-[80%]"
            >
              {/* Golden frame and ambient glow */}
              <div className="absolute -inset-[3px] rounded-sm border border-[var(--color-accent)]/50 shadow-[0_0_15px_rgba(201,166,107,0.18),0_0_45px_rgba(201,166,107,0.10)]" />

              {/* Photo */}
              <img
                src={currentMemory.image}
                alt={currentMemory.title}
                onLoad={() => {
                  setLoadedImages((prev) =>
                    prev.includes(activeIndex)
                      ? prev
                      : [...prev, activeIndex]
                  );
                }}
                className="relative block h-full max-h-[58vh] w-auto max-w-full object-contain shadow-[0_15px_50px_rgba(0,0,0,0.6)]"
              />
            </motion.div>
          </AnimatePresence>

          {/* Previous button */}
          <button
            onClick={previousPhoto}
            aria-label="Previous photo"
            className="absolute left-1 top-1/2 z-20 -translate-y-1/2 rounded-full border border-[var(--color-accent)]/40 bg-black/60 p-3 text-[var(--color-accent)] backdrop-blur-sm transition-all duration-300 hover:border-[var(--color-accent)] hover:bg-[var(--color-primary)] sm:left-5"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Next button */}
          <button
            onClick={nextPhoto}
            aria-label="Next photo"
            className="absolute right-1 top-1/2 z-20 -translate-y-1/2 rounded-full border border-[var(--color-accent)]/40 bg-black/60 p-3 text-[var(--color-accent)] backdrop-blur-sm transition-all duration-300 hover:border-[var(--color-accent)] hover:bg-[var(--color-primary)] sm:right-5"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Photo information */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentMemory.id + "-caption"}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4 }}
            className="mt-3 px-4 text-center"
          >
            <p className="text-xs tracking-[0.3em] text-[var(--color-accent)]">
              MEMORY {String(activeIndex + 1).padStart(2, "0")} / 08
            </p>

            <h3 className="mt-2 font-[var(--font-heading)] text-2xl text-[var(--color-text)] sm:text-3xl">
              {currentMemory.title}
            </h3>

            <Heart
              className="mx-auto mt-3 text-[var(--color-primary)]"
              size={19}
            />
          </motion.div>
        </AnimatePresence>

        {/* Navigation indicators */}
        <div className="mt-5 flex items-center gap-3">
          {memories.map((memory, index) => (
            <button
              key={memory.id}
              onClick={() => setActiveIndex(index)}
              aria-label={`View photo ${index + 1}`}
              aria-current={activeIndex === index ? "true" : undefined}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? "w-8 bg-[var(--color-accent)] shadow-[0_0_10px_rgba(201,166,107,0.6)]"
                  : "w-2 bg-white/30 hover:bg-white/60"
              }`}
            />
          ))}
        </div>

        {/* Continue button */}
        <button
          onClick={onContinue}
          className="mt-8 h-10 w-80 translate-y-10 rounded-full border border-[var(--color-accent)] px-8 py-3 text-xs tracking-[0.2em] text-[var(--color-accent)] transition duration-300 hover:bg-[var(--color-primary)] hover:text-white"
        >
          READ A LITTLE NOTE
        </button>
      </div>
    </main>
  );
}

export default MemoryGallery;
