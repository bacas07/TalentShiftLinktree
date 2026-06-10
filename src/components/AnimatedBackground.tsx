import { motion } from 'framer-motion';
import { useMemo } from 'react';

interface HexagonProps {
  size: number;
  x: number;
  y: number;
  duration: number;
  delay: number;
  opacity: number;
}

interface ParticleProps {
  x: number;
  y: number;
  duration: number;
  delay: number;
  size: number;
}

function Hexagon({ size, x, y, duration, delay, opacity }: HexagonProps) {
  return (
    <motion.div
      className="hexagon"
      style={{ width: size, height: size, left: `${x}%`, top: `${y}%` }}
      animate={{
        y: [0, -30, 0],
        rotate: [0, 60, 0],
        opacity: [opacity, opacity * 1.5, opacity],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <polygon points="50 1, 95 25, 95 75, 50 99, 5 75, 5 25" />
      </svg>
    </motion.div>
  );
}

function Particle({ x, y, duration, delay, size }: ParticleProps) {
  return (
    <motion.div
      className="particle"
      style={{ left: `${x}%`, top: `${y}%`, width: size, height: size }}
      animate={{
        opacity: [0, 1, 0],
        scale: [0.5, 1.2, 0.5],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  );
}

export default function AnimatedBackground() {
  const hexagons = useMemo<HexagonProps[]>(() => {
    const items: HexagonProps[] = [];
    for (let i = 0; i < 18; i++) {
      items.push({
        size: Math.random() * 60 + 30,
        x: Math.random() * 100,
        y: Math.random() * 100,
        duration: Math.random() * 8 + 6,
        delay: Math.random() * 4,
        opacity: Math.random() * 0.06 + 0.02,
      });
    }
    return items;
  }, []);

  const particles = useMemo<ParticleProps[]>(() => {
    const items: ParticleProps[] = [];
    for (let i = 0; i < 25; i++) {
      items.push({
        x: Math.random() * 100,
        y: Math.random() * 100,
        duration: Math.random() * 4 + 2,
        delay: Math.random() * 5,
        size: Math.random() * 3 + 2,
      });
    }
    return items;
  }, []);

  return (
    <div className="animated-bg">
      {hexagons.map((hex, i) => (
        <Hexagon key={`hex-${i}`} {...hex} />
      ))}
      {particles.map((p, i) => (
        <Particle key={`particle-${i}`} {...p} />
      ))}
    </div>
  );
}
