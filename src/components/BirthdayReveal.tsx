
import { motion } from "motion/react";
import { Sparkles, ArrowRight } from "lucide-react";

interface BirthdayRevealProps {
  onContinue: () => void;
}

function BirthdayReveal({ onContinue }: BirthdayRevealProps) {
  return (
    <main className="relative flex min-h-screen min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-[var(--color-background)] px-5 py-12 text-center sm:px-8">

      {/* Background glow */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 0.15, scale: 1 }}
        transition={{ duration: 1.5 }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-primary)] blur-[120px]"
      />

      {/* Birthday content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 mx-auto w-full max-w-4xl -translate-y-4 sm:-translate-y-6"
      >
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          <Sparkles
            className="mx-auto mb-8 text-[var(--color-accent)]"
            size={38}
          />
        </motion.div>

        <p className="mb-6 text-xs tracking-[0.45em] text-[var(--color-accent)] sm:text-sm">
          A DAY MADE FOR YOU
        </p>

        <h1 className="font-[var(--font-heading)] text-5xl leading-tight text-[var(--color-text)] sm:text-7xl md:text-8xl">
          Happy Birthday,
          <br />
          <span className="italic text-[var(--color-accent)]">
            Akshaya!
          </span>
        </h1>

        <p className="mx-auto mt-8 max-w-xl text-sm leading-8 text-[var(--color-text)]/70 sm:text-base md:text-lg sm:translate-x-40">
          May your day be filled with beautiful moments, genuine smiles,
          and everything that makes you happy.
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onContinue}
          className="mx-auto h-10 w-50 justify-center mt-14 translate-y-8 sm:translate-x-80 sm:translate-y-10 flex items-center gap-3 border border-[var(--color-accent)] px-10 py-5 text-xs tracking-[0.25em] text-[var(--color-accent)] transition-colors hover:bg-[var(--color-primary)] hover:text-white sm:mt-16"
        >
          LET'S CELEBRATE
          <ArrowRight size={16} />
        </motion.button>
      </motion.div>
    </main>
  );
}

export default BirthdayReveal;
