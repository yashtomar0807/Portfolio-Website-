import { useCallback, useEffect, useRef, useState } from 'react';

const fullscreenElement = () => document.fullscreenElement || document.webkitFullscreenElement;

export default function useGameFullscreen() {
  const container = useRef(null);
  const nativeActive = useRef(false);
  const [expanded, setExpanded] = useState(false);

  const enter = useCallback(() => {
    setExpanded(true);
    const element = container.current;
    if (!element || fullscreenElement()) return;
    const request = element.requestFullscreen || element.webkitRequestFullscreen;
    try {
      // Called directly from Start/submit so the browser's user gesture is retained.
      // The expanded layout also works when native fullscreen is unavailable.
      const pending = request?.call(element);
      pending?.catch(() => {});
    } catch {
      // Keep the browser-window layout when native fullscreen is blocked.
    }
  }, []);

  const exit = useCallback(() => {
    setExpanded(false);
    if (fullscreenElement() !== container.current) return;
    const leave = document.exitFullscreen || document.webkitExitFullscreen;
    try {
      const pending = leave?.call(document);
      pending?.catch(() => {});
    } catch {
      // The visitor can always leave native fullscreen through browser controls.
    }
  }, []);

  useEffect(() => {
    const changed = () => {
      const active = fullscreenElement() === container.current;
      if (nativeActive.current && !active) setExpanded(false);
      nativeActive.current = active;
    };
    document.addEventListener('fullscreenchange', changed);
    document.addEventListener('webkitfullscreenchange', changed);
    return () => {
      document.removeEventListener('fullscreenchange', changed);
      document.removeEventListener('webkitfullscreenchange', changed);
    };
  }, []);

  useEffect(() => {
    if (!expanded) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [expanded]);

  return { container, expanded, enter, exit };
}
