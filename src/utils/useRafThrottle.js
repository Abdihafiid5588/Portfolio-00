import { useCallback, useRef } from 'react';

export default function useRafThrottle(callback, fps = 60) {
  const frame = useRef(0);
  const last = useRef(0);
  const delay = 1000 / fps;

  return useCallback((...args) => {
    const now = performance.now();
    const run = () => {
      last.current = now;
      callback(...args);
      frame.current = 0;
    };
    if (!frame.current && now - last.current >= delay) {
      frame.current = requestAnimationFrame(run);
    }
  }, [callback, delay]);
}
