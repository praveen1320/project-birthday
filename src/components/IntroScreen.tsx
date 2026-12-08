
import { motion } from "motion/react";
import { Sparkles } from "lucide-react";

interface IntroScreenProps {
  onOpen: () => void;
}

function IntroScreen({ onOpen }: IntroScreenProps) {
  return (
    <main className="relative flex min-h-screen min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-[var(--color-background)] px-5 py-12 sm:px-8">

      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-primary)] opacity-10 blur-[120px]" />

      {/* Intro Content */}
      <div className="relative z-10 flex w-full max-w-3xl -translate-y-3 flex-col items-center text-center sm:-translate-y-5">

        {/* Top Label */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mb-10 flex items-center gap-3 text-xs tracking-[0.4em] text-[var(--color-accent)] sm:mb-12 sm:text-sm"
        >
          <Sparkles size={16} />
          DECEMBER 10
          <Sparkles size={16} />
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mb-5 font-[var(--font-heading)] text-4xl leading-tight text-[var(--color-text)] sm:text-5xl md:text-7xl"
        >
          A Little Surprise
          <br />
          <span className="italic text-[var(--color-accent)]">
            Awaits You
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mb-14 max-w-lg text-xs leading-7 tracking-wide text-[var(--color-text)]/60 sm:mb-16 sm:text-sm"
        >
          Something special has been prepared for you.
        </motion.p>

        {/* Animated Envelope */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            duration: 1,
            delay: 0.8,
            type: "spring",
            stiffness: 100,
          }}
          whileHover={{ y: -8 }}
          className="relative mb-14 w-72 sm:mb-16 sm:w-96"
        >
          {/* Envelope Body */}
          <div className="relative aspect-[1.5/1] overflow-hidden rounded-md border border-[var(--color-accent)]/40 bg-[var(--color-surface)] shadow-[0_15px_60px_rgba(163,28,27,0.25)]">

            {/* Envelope Inner Detail */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent" />

            {/* Envelope Flap */}
            <div
              className="absolute inset-x-0 top-0 z-10 h-1/2 bg-[var(--color-primary)]"
              style={{
                clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              }}
            />

            {/* Wax Seal */}
            <div className="absolute left-1/2 top-[48%] z-20 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--color-accent)] bg-[var(--color-primary)] shadow-lg sm:h-16 sm:w-16">
              <span className="font-[var(--font-heading)] text-2xl text-[var(--color-accent)]">
                A
              </span>
            </div>

            {/* Envelope Bottom Detail */}
            <div className="absolute bottom-0 left-0 h-0 w-0 border-b-0 border-l-[144px] border-r-[144px] border-t-[112px] border-l-transparent border-r-transparent border-t-[var(--color-primary)]/30 sm:border-l-[192px] sm:border-r-[192px]" />
          </div>
        </motion.div>

        {/* Open Button */}
        <motion.button
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onOpen}
          className="w-100 translate-y-10 justify-center border border-[var(--color-accent)] px-5 text-xs font-medium tracking-[0.25em] text-[var(--color-accent)] transition-colors duration-300 hover:bg-[var(--color-primary)] hover:text-white sm:h-20 sm:px-14 sm:text-sm"
        >
          OPEN YOUR SURPRISE
          <span className="ml-3">♥</span>
        </motion.button>

        {/* Footer */}
        <p className="mt-10 translate-y-15 text-[10px] tracking-[0.3em] text-[var(--color-text)]/40">
          MADE WITH CARE
        </p>

      </div>
    </main>
  );
}

export default IntroScreen;
