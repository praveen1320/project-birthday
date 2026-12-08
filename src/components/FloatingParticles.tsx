
function FloatingParticles() {
  const particles = Array.from({ length: 100 }, (_, i) => ({
    id: i,
    left: `${(i * 37 + 13) % 100}%`,
    size: `${1 + (i % 5)}px`,
    delay: `${(i * 0.8) % 12}s`,
    duration: `${10 + (i % 8)}s`,
    opacity: 0.3 + (i % 5) * 0.12,
  }));

  return (
    <div
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
      aria-hidden="true"
    >
      {particles.map((particle) => (
        <span
          key={particle.id}
          className="golden-particle absolute bottom-[-10px] rounded-full bg-[var(--color-accent)]"
          style={{
            left: particle.left,
            width: particle.size,
            height: particle.size,
            animationDelay: particle.delay,
            animationDuration: particle.duration,
            opacity: particle.opacity,
          }}
        />
      ))}
    </div>
  );
}

export default FloatingParticles;
