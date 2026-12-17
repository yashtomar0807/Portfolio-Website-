import { useEffect, useRef, useState } from 'react';
import { moveWithCollision } from './movement.js';
export const MOVE_KEYS = {
  ArrowUp: [0, -1],
  w: [0, -1],
  ArrowDown: [0, 1],
  s: [0, 1],
  ArrowLeft: [-1, 0],
  a: [-1, 0],
  ArrowRight: [1, 0],
  d: [1, 0]
};
export const isTyping = target => /INPUT|TEXTAREA|SELECT/.test(target?.tagName) || target?.isContentEditable;
export default function useMovement(scene, enabled) {
  const [player, setPlayer] = useState({
    x: 660,
    y: 460,
    facing: 'down',
    moving: false
  });
  const keys = useRef(new Set()),
    enabledRef = useRef(enabled);
  enabledRef.current = enabled;
  useEffect(() => {
    const down = e => {
      if (isTyping(e.target)) return;
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (MOVE_KEYS[key] && enabledRef.current) {
        e.preventDefault();
        keys.current.add(key);
      }
    };
    const up = e => keys.current.delete(e.key.length === 1 ? e.key.toLowerCase() : e.key);
    const clear = () => keys.current.clear();
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    window.addEventListener('blur', clear);
    document.addEventListener('visibilitychange', clear);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
      window.removeEventListener('blur', clear);
      document.removeEventListener('visibilitychange', clear);
    };
  }, []);
  useEffect(() => {
    keys.current.clear();
  }, [enabled, scene]);
  useEffect(() => {
    let frame,
      last = 0;
    const tick = now => {
      const delta = Math.min((now - (last || now)) / 1000, .04);
      last = now;
      let dx = 0,
        dy = 0;
      if (enabledRef.current) keys.current.forEach(key => {
        const m = MOVE_KEYS[key];
        if (m) {
          dx += m[0];
          dy += m[1];
        }
      });
      const length = Math.hypot(dx, dy);
      setPlayer(p => {
        if (!length) return p.moving ? {
          ...p,
          moving: false
        } : p;
        const next = moveWithCollision(p, dx / length * 150 * delta, dy / length * 150 * delta, scene);
        return {
          ...next,
          moving: next.x !== p.x || next.y !== p.y,
          facing: Math.abs(dx) > Math.abs(dy) ? dx > 0 ? 'right' : 'left' : dy > 0 ? 'down' : 'up'
        };
      });
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [scene]);
  const press = (key, pressed) => pressed ? keys.current.add(key) : keys.current.delete(key);
  return {
    player,
    setPlayer,
    press
  };
}
