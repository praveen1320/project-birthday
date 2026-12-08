
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import IntroScreen from "./components/IntroScreen";
import BirthdayReveal from "./components/BirthdayReveal";
import CakeCelebration from "./components/CakeCelebration";
import MemoryGallery from "./components/MemoryGallery";
import FinalMessage from "./components/FinalMessage";
import FloatingParticles from "./components/FloatingParticles";
import GoldenCursorTrail from "./components/GoldenCursorTrail";

function App() {
  const [currentScreen, setCurrentScreen] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Create a single audio instance for the entire experience
  useEffect(() => {
    const audio = new Audio("/audio/birthday.mp3");

    audio.loop = true;
    audio.volume = 0.35;
    audio.preload = "auto";

    audioRef.current = audio;

    const handlePause = () => setIsPlaying(false);
    const handlePlay = () => setIsPlaying(true);

    audio.addEventListener("pause", handlePause);
    audio.addEventListener("play", handlePlay);

    return () => {
      audio.pause();
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("play", handlePlay);
      audioRef.current = null;
    };
  }, []);

  // Start music when the surprise is opened
  const handleOpen = async () => {
    setCurrentScreen(1);

    const audio = audioRef.current;

    if (!audio) return;

    try {
      await audio.play();
      setIsPlaying(true);
    } catch (error) {
      console.error("Unable to play background music:", error);
      setIsPlaying(false);
    }
  };

  // Toggle background music
  const toggleMusic = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch (error) {
        console.error("Unable to play background music:", error);
        setIsPlaying(false);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  // Restart the experience
  const handleRestart = () => {
    const audio = audioRef.current;

    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }

    setIsPlaying(false);
    setCurrentScreen(0);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 0:
        return <IntroScreen onOpen={handleOpen} />;

      case 1:
        return (
          <BirthdayReveal
            onContinue={() => setCurrentScreen(2)}
          />
        );

      case 2:
        return (
          <CakeCelebration
            onContinue={() => setCurrentScreen(3)}
          />
        );

      case 3:
        return (
          <MemoryGallery
            onContinue={() => setCurrentScreen(4)}
          />
        );

      case 4:
        return <FinalMessage onRestart={handleRestart} />;

      default:
        return null;
    }
  };

  return (
    <>
      <FloatingParticles />
      <GoldenCursorTrail />

      {currentScreen !== 0 && (
        <button
          onClick={toggleMusic}
          className="fixed right-5 top-5 z-50 border border-[var(--color-accent)] bg-[var(--color-background)]/80 px-4 py-3 text-xs tracking-widest text-[var(--color-accent)] backdrop-blur-sm transition-colors hover:bg-[var(--color-primary)] hover:text-white"
          aria-label={
            isPlaying ? "Pause background music" : "Play background music"
          }
        >
          {isPlaying ? "♫ MUSIC ON" : "♫ MUSIC OFF"}
        </button>
      )}

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={currentScreen}
          initial={{
            opacity: 0,
            filter: "blur(8px)",
          }}
          animate={{
            opacity: 1,
            filter: "blur(0px)",
          }}
          exit={{
            opacity: 0,
            filter: "blur(8px)",
          }}
          transition={{
            duration: 0.7,
            ease: "easeInOut",
          }}
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>
    </>
  );
}

export default App;
