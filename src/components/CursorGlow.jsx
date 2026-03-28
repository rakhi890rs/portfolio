import { useEffect, useState } from "react";

const CursorGlow = () => {
  const [stars, setStars] = useState([]);
  const [bursts, setBursts] = useState([]);
  const [trail, setTrail] = useState([]);

  useEffect(() => {
    const handleMove = (e) => {
      const x = e.clientX;
      const y = e.clientY;

      const newStar = {
        id: Date.now() + Math.random(),
        x,
        y,
        size: Math.random() * 10 + 8,
      };

      setStars((prev) => [...prev.slice(-12), newStar]);

      setTrail((prev) => [...prev.slice(-18), { x, y, id: Date.now() + Math.random() }]);

      setTimeout(() => {
        setStars((prev) => prev.filter((star) => star.id !== newStar.id));
      }, 700);
    };

    const handleClick = (e) => {
      const x = e.clientX;
      const y = e.clientY;

      const burstId = Date.now() + Math.random();

      const burstParticles = Array.from({ length: 8 }, (_, i) => ({
        id: `${burstId}-${i}`,
        x,
        y,
        angle: (Math.PI * 2 * i) / 8,
        distance: 30 + Math.random() * 20,
        size: 10 + Math.random() * 6,
      }));

      setBursts((prev) => [...prev, ...burstParticles]);

      setTimeout(() => {
        setBursts((prev) =>
          prev.filter((particle) => !String(particle.id).startsWith(String(burstId)))
        );
      }, 700);
    };

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("click", handleClick);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("click", handleClick);
    };
  }, []);

  return (
    <>
      {/* trailing line */}
      <svg className="pointer-events-none fixed inset-0 z-[9998] w-full h-full">
        {trail.slice(1).map((point, index) => {
          const prev = trail[index];
          if (!prev) return null;

          return (
            <line
              key={point.id}
              x1={prev.x}
              y1={prev.y}
              x2={point.x}
              y2={point.y}
              stroke="url(#trailGradient)"
              strokeWidth="2"
              strokeLinecap="round"
              opacity={index / trail.length}
            />
          );
        })}

        <defs>
          <linearGradient id="trailGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#c084fc" />
            <stop offset="100%" stopColor="#f472b6" />
          </linearGradient>
        </defs>
      </svg>

      {/* move stars */}
      {stars.map((star) => (
        <span
          key={star.id}
          className="pointer-events-none fixed z-[9999] animate-[sparkleFade_0.7s_ease-out_forwards]"
          style={{
            left: star.x - star.size / 2,
            top: star.y - star.size / 2,
            width: `${star.size}px`,
            height: `${star.size}px`,
          }}
        >
          <svg viewBox="0 0 24 24" fill="url(#starGradient)" className="w-full h-full drop-shadow-[0_0_10px_rgba(192,132,252,0.9)]">
            <defs>
              <linearGradient id="starGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#c084fc" />
                <stop offset="100%" stopColor="#f472b6" />
              </linearGradient>
            </defs>
            <path d="M12 2.5l2.3 6.2 6.2 2.3-6.2 2.3L12 19.5l-2.3-6.2-6.2-2.3 6.2-2.3L12 2.5z" />
          </svg>
        </span>
      ))}

      {/* click burst */}
      {bursts.map((particle) => {
        const dx = Math.cos(particle.angle) * particle.distance;
        const dy = Math.sin(particle.angle) * particle.distance;

        return (
          <span
            key={particle.id}
            className="pointer-events-none fixed z-[9999] animate-[burstFade_0.7s_ease-out_forwards]"
            style={{
              left: particle.x,
              top: particle.y,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              transform: `translate(${dx}px, ${dy}px)`,
            }}
          >
            <svg viewBox="0 0 24 24" fill="url(#burstGradient)" className="w-full h-full drop-shadow-[0_0_12px_rgba(244,114,182,0.9)]">
              <defs>
                <linearGradient id="burstGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#c084fc" />
                  <stop offset="100%" stopColor="#f472b6" />
                </linearGradient>
              </defs>
              <path d="M12 2.5l2.3 6.2 6.2 2.3-6.2 2.3L12 19.5l-2.3-6.2-6.2-2.3 6.2-2.3L12 2.5z" />
            </svg>
          </span>
        );
      })}
    </>
  );
};

export default CursorGlow;
