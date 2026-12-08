
import { useState } from "react";
import { motion } from "motion/react";
import confetti from "canvas-confetti";

interface CakeCelebrationProps {
  onContinue: () => void;
}

function CakeCelebration({ onContinue }: CakeCelebrationProps) {
  const [candlesBlown, setCandlesBlown] = useState(false);

  const handleBlowCandles = () => {
    if (candlesBlown) return;

    setCandlesBlown(true);

    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#a31c1b", "#c9a66b", "#f5e6d3"],
    });
  };

  return (
    <main className=" flex min-h-screen min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-[var(--color-background)] px-5 py-12 text-center sm:px-8">

      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-primary)] opacity-[0.08] blur-[120px]" />

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full"
      >
        <p className="mb-3 text-xs tracking-[0.4em] text-[var(--color-accent)]">
          MAKE A WISH
        </p>

        <h2 className="mx-auto max-w-3xl font-[var(--font-heading)] text-4xl leading-tight text-[var(--color-text)] sm:text-5xl md:text-6xl translate-x-140 sm:translate-x-140">
          A little wish, just for you
        </h2>

        <p className="mt-4 h-10 text-sm text-[var(--color-text)]/60 sm:text-base">
          Close your eyes and make a beautiful wish.
        </p>
      </motion.div>

      {/* Cake */}
      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
        className="relative z-10 mt-12 flex flex-col items-center sm:mt-14"
      >
        {/* Candles */}
        <div className="mb-1 flex h-16 items-end justify-center gap-6">
          {[1, 2, 3].map((candle) => (
            <div key={candle} className="relative flex flex-col items-center">
              {!candlesBlown && (
                <motion.div
                  animate={{ scale: [1, 1.2, 0.9, 1] }}
                  transition={{
                    duration: 0.7,
                    repeat: Infinity,
                    delay: candle * 0.1,
                  }}
                  className="mb-1 h-4 w-3 rounded-full bg-[var(--color-accent)] shadow-[0_0_15px_#c9a66b]"
                />
              )}

              <div className="h-12 w-2 rounded-sm bg-gradient-to-b from-pink-200 to-red-400" />
            </div>
          ))}
        </div>

        {/* Cake top */}
        <div className="relative z-10 h-9 w-60 rounded-t-full border-b-4 border-[#d8b98a] bg-[#f5e6d3] sm:w-72" />

        {/* Cake body */}
        <div className="relative h-28 w-64 rounded-b-xl border-b-4 border-[#8b1717] bg-[var(--color-primary)] shadow-xl sm:h-32 sm:w-80">
          <div className="absolute inset-x-0 top-6 border-t border-white/20" />
          <div className="absolute inset-x-0 top-14 border-t border-white/20" />

          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-[var(--font-heading)] font-bold text-3xl text-[var(--color-accent)]">
            HAPPY BIRTHDAY ACHU
          </div>
        </div>

        {/* Cake plate */}
        <div className="h-3 w-72 rounded-full bg-[var(--color-accent)] shadow-md sm:w-88" />
      </motion.div>

      {/* Blow candles button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleBlowCandles}
        disabled={candlesBlown}
className="relative z-10 mt-15 w-80 h-10 translate-y-8 border border-[var(--color-accent)] px-8 py-4 text-xs tracking-[0.2em] text-[var(--color-accent)] transition-colors hover:bg-[var(--color-primary)] hover:text-white disabled:cursor-default disabled:opacity-60 sm:mt-24 sm:translate-y-10"      >
        {candlesBlown ? "MAKE YOUR WISH ✨" : "BLOW OUT THE CANDLES"}
      </motion.button>

      {/* Birthday wish after blowing candles */}
      {candlesBlown && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 mt-8 flex translate-y-10 flex-col items-center sm:translate-y-14"
        >
          <p className="font-[var(--font-heading)] text-2xl italic text-[var(--color-accent)] sm:text-3xl">
            May all your wishes come true! ❤️
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onContinue}
            className="mt-8 h-10 w-60 justify-center border border-[var(--color-accent)] px-8 py-4 text-xs tracking-[0.2em] text-[var(--color-accent)] transition-colors hover:bg-[var(--color-primary)] hover:text-white translate-y-10 sm:translate-y-10"
          >
            VIEW OUR MEMORIES →
          </motion.button>
        </motion.div>
      )}
    </main>
  );
}

export default CakeCelebration;
