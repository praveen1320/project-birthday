
import { motion } from "motion/react";
import { Heart, Sparkles, Star, Flower2, RotateCcw } from "lucide-react";

interface FinalMessageProps {
  onRestart: () => void;
}

const wishes = [
  {
    title: "Endless Happiness",
    description: "May every day bring you a reason to smile.",
    icon: <Heart size={25} />,
  },
  {
    title: "Dreams & Success",
    description: "May you achieve everything you've been working towards.",
    icon: <Star size={25} />,
  },
  {
    title: "Beautiful Memories",
    description: "May life surprise you with countless beautiful moments.",
    icon: <Flower2 size={25} />,
  },
];

function FinalMessage({ onRestart }: FinalMessageProps) {
  return (
    <main className="relative flex min-h-screen min-h-[100svh] flex-col items-center sm:translate-y-40 overflow-hidden bg-[var(--color-background)] px-5 py-16 text-center sm:px-8">

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <Sparkles
          className="mx-auto mb-5 text-[var(--color-accent)]"
          size={32}
        />

        <p className="text-xs tracking-[0.4em] text-[var(--color-accent)]">
          A LITTLE SOMETHING FOR YOU
        </p>

        <h1 className="mt-4 font-[var(--font-heading)] text-4xl text-[var(--color-text)] sm:text-6xl">
          My Wishes for You
        </h1>
      </motion.div>

      <div className="mt-10 grid sm:translate-y-10 w-full max-w-3xl gap-5 sm:mt-12 sm:grid-cols-3">
        {wishes.map((wish, index) => (
          <motion.div
            key={wish.title}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + index * 0.2, duration: 0.6 }}
            whileHover={{ y: -5 }}
            className="rounded-2xl  border border-[var(--color-accent)]/20 bg-[var(--color-surface)] p-6"
          >
            <div className="mb-4 flex justify-center text-[var(--color-accent)]">
              {wish.icon}
            </div>

            <h2 className="font-[var(--font-heading)] text-2xl text-[var(--color-text)]">
              {wish.title}
            </h2>

            <p className="mt-3 text-sm leading-7 text-[var(--color-text)]/70">
              {wish.description}
            </p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 1 }}
        className="mt-12 max-w-2xl sm:mt-14 sm:translate-y-10"
      >
        <div className="mx-auto mb-6 h-px w-20 bg-[var(--color-accent)]/50" />

        <h2 className="font-[var(--font-heading)] text-3xl text-[var(--color-accent)] sm:text-4xl sm:translate-y-5">
          Happy Birthday, Akshaya!
        </h2>

        <p className="mt-6 text-sm leading-8 text-[var(--color-text)]/80 sm:text-base sm:translate-y-5">
          Thank you for being the wonderful person you are. I genuinely wish
          you endless happiness, good health, success, and all the beautiful
          things life has to offer. May this year be one of your best yet.
          Keep shining, keep smiling, and enjoy every moment.
        </p>

        <Heart
          className="mx-auto mt-8 text-[var(--color-primary)]"
          size={25}
          fill="currentColor"
        />

        <p className="mt-4 text-xs tracking-[0.3em] text-[var(--color-accent)]">
          WITH BEST WISHES ❤️
        </p>
      </motion.div>

      <motion.button
        onClick={onRestart}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="mt-12 sm:translate-y-15 h-10 w-100 justify-center flex items-center gap-3 rounded-full border border-[var(--color-accent)]/60 px-7 py-4 text-xs tracking-[0.2em] text-[var(--color-accent)] transition hover:bg-[var(--color-primary)] hover:text-white"
      >
        <RotateCcw size={15} />
        REPLAY THE SURPRISE
      </motion.button>

    </main>
  );
}

export default FinalMessage;
