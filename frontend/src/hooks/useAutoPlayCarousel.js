import { useEffect, useState } from 'react';

export function useAutoPlayCarousel(count, interval = 4000) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing || count === 0) return undefined;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), interval);
    return () => clearInterval(id);
  }, [count, playing, interval]);

  return {
    index, playing,
    next: () => setIndex((i) => (i + 1) % count),
    prev: () => setIndex((i) => (i - 1 + count) % count),
    set: setIndex,
    toggle: () => setPlaying((p) => !p),
  };
}
