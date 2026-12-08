
import { useEffect, useState } from "react";

interface Particle {
  id: number;
  x: number;
  y: number;
}

function GoldenCursorTrail() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Disable the effect on touch-based devices
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let particleId = 0;
    let lastMove = 0;

    const handleMouseMove = (event: MouseEvent) => {
      const now = Date.now();

      // Avoid creating too many particles
      if (now - lastMove < 35) return;
      lastMove = now;

      const id = ++particleId;

      setParticles((prev) => [
        ...prev.slice(-18),
        {
          id,
          x: event.clientX,
          y: event.clientY,
        },
      ]);

      window.setTimeout(() => {
        setParticles((prev) => prev.filter((particle) => particle.id !== id));
      }, 650);
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[100]" aria-hidden="true">
      {particles.map((particle) => (
        <span
          key={particle.id}
          className="gold-cursor-particle"
          style={{
            left: particle.x,
            top: particle.y,
          }}
        />
      ))}
    </div>
  );
}

export default GoldenCursorTrail;
