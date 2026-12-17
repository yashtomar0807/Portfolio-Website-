import { useEffect, useRef, useState } from 'react';
import { findPath, distance } from './movement.js';
import { STATIONS } from './world.js';
export default function useGuide(onArrive) {
  const [guide, setGuide] = useState({
    x: 320,
    y: 300,
    facing: 'down',
    moving: false
  });
  const route = useRef([]),
    destination = useRef(null),
    arrive = useRef(onArrive),
    guideRef = useRef(guide);
  arrive.current = onArrive;
  guideRef.current = guide;
  useEffect(() => {
    let frame,
      previous = 0;
    const tick = now => {
      const dt = Math.min((now - (previous || now)) / 1000, .04);
      previous = now;
      const target = route.current[0];
      if (target) {
        const p = guideRef.current,
          length = distance(p, target),
          amount = 140 * dt;
        if (length <= amount) {
          route.current.shift();
          const next = {
            ...p,
            ...target,
            moving: route.current.length > 0
          };
          guideRef.current = next;
          setGuide(next);
          if (!route.current.length) {
            const id = destination.current;
            destination.current = null;
            arrive.current(id);
          }
        } else {
          const dx = target.x - p.x,
            dy = target.y - p.y;
          const next = {
            x: p.x + dx / length * amount,
            y: p.y + dy / length * amount,
            moving: true,
            facing: Math.abs(dx) > Math.abs(dy) ? dx > 0 ? 'right' : 'left' : dy > 0 ? 'down' : 'up'
          };
          guideRef.current = next;
          setGuide(next);
        }
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);
  const cancel = () => {
    route.current = [];
    destination.current = null;
    setGuide(g => ({
      ...g,
      moving: false
    }));
  };
  const reset = () => {
    route.current = [];
    destination.current = null;
    const initial = {
      x: 320,
      y: 300,
      facing: 'down',
      moving: false
    };
    guideRef.current = initial;
    setGuide(initial);
  };
  const start = id => {
    destination.current = id;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const next = {
        ...STATIONS[id],
        facing: 'up',
        moving: false
      };
      guideRef.current = next;
      setGuide(next);
      destination.current = null;
      arrive.current(id);
      return;
    }
    route.current = findPath(guideRef.current, STATIONS[id]);
    if (!route.current.length) {
      destination.current = null;
      arrive.current(id);
    }
  };
  return {
    guide,
    start,
    cancel,
    reset
  };
}
