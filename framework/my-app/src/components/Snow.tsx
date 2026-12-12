import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { useAuthStore } from '../store/authStore';

interface Flake {
  id: number;
  left: number;
  size: number;
  opacity: number;
  duration: number;
  delay: number;
}

let nextId = 0;

const makeFlake = (delay = 0): Flake => ({
  id: nextId++,
  left: Math.random() * 100,
  size: 10 + Math.random() * 16,
  opacity: 0.4 + Math.random() * 0.6,
  duration: 5 + Math.random() * 7,
  delay,
});

/** Снежинки на фоне + снегопад после успешного входа */
export function Snow(): ReactNode {
  const [flakes, setFlakes] = useState<Flake[]>([]);

  const addFlakes = useCallback((count: number): void => {
    const added = Array.from({ length: count }, (_, i) => makeFlake(i * 0.06));
    setFlakes((current) => [...current, ...added]);
  }, []);

  // Лёгкий фоновый снег
  useEffect(() => {
    const timer = setInterval(() => {
      addFlakes(1);
    }, 700);
    return () => {
      clearInterval(timer);
    };
  }, [addFlakes]);

  // Снегопад, когда пользователь вошёл
  useEffect(
    () =>
      useAuthStore.subscribe((state, prev) => {
        if (state.user && !prev.user) addFlakes(40);
      }),
    [addFlakes],
  );

  const removeFlake = (id: number): void => {
    setFlakes((current) => current.filter((flake) => flake.id !== id));
  };

  return (
    <div className="snow" aria-hidden="true">
      {flakes.map((flake) => (
        <span
          key={flake.id}
          className="snowflake"
          style={{
            left: `${String(flake.left)}vw`,
            fontSize: `${String(flake.size)}px`,
            opacity: flake.opacity,
            animationDuration: `${String(flake.duration)}s`,
            animationDelay: `${String(flake.delay)}s`,
          }}
          onAnimationEnd={() => {
            removeFlake(flake.id);
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
}
