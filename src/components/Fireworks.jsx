
import { useEffect } from 'react';
import confetti from 'canvas-confetti';

export default function Fireworks() {
  useEffect(() => {
    const duration = 5000;
    const end = Date.now() + duration;

    const colors = [
      '#ff85b3',
      '#ffb6d9',
      '#c8b6ff',
      '#ffd700',
      '#ffffff',
    ];

    const heart = confetti.shapeFromPath({
      path: 'M10 3 C5 -2 -3 4 10 16 C23 4 15 -2 10 3 Z',
    });

    const interval = setInterval(() => {
      if (Date.now() >= end) {
        clearInterval(interval);
        return;
      }

      confetti({
        particleCount: 30,
        startVelocity: 35,
        spread: 100,
        ticks: 120,
        gravity: 0.8,
        colors,
        shapes: ['circle', 'square', heart],
        origin: {
          x: 0.1 + Math.random() * 0.2,
          y: 0.3 + Math.random() * 0.3,
        },
        disableForReducedMotion: true,
      });

      confetti({
        particleCount: 30,
        startVelocity: 35,
        spread: 100,
        ticks: 120,
        gravity: 0.8,
        colors,
        shapes: ['circle', 'square', heart],
        origin: {
          x: 0.7 + Math.random() * 0.2,
          y: 0.3 + Math.random() * 0.3,
        },
        disableForReducedMotion: true,
      });
    }, 450);

    return () => clearInterval(interval);
  }, []);

  return null;
}
