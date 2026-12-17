import { useCallback, useEffect, useRef, useState } from 'react';
import { setSound } from '../assets/game/audio.js';
import theme from '../assets/game/aspertia-city.mp3';

export default function MusicToggle() {
  const [enabled, setEnabled] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const music = useRef(null);
  const wantsSound = useRef(true);
  const playing = useRef(false);
  const starting = useRef(false);
  const request = useRef(0);

  const start = useCallback(async (automatic = false) => {
    const track = music.current;
    if (!track || !wantsSound.current || playing.current || starting.current) return;
    const currentRequest = ++request.current;
    starting.current = true;
    setPending(true);
    setError('');
    track.volume = 0.25;
    try {
      await track.play();
      if (currentRequest !== request.current) return;
      playing.current = true;
      setEnabled(true);
      void setSound(true);
    } catch {
      if (currentRequest !== request.current) return;
      track.pause();
      playing.current = false;
      setEnabled(false);
      void setSound(false);
      // Autoplay denial is expected: retry on the next real click or key press.
      if (!automatic) setError('Music could not play. Try enabling sound again.');
    } finally {
      if (currentRequest === request.current) {
        starting.current = false;
        setPending(false);
      }
    }
  }, []);

  useEffect(() => {
    const track = music.current;
    const onInteraction = event => {
      if (event.target.closest?.('.sound-toggle')) return;
      if (event.type === 'keydown' && (event.repeat || event.ctrlKey || event.metaKey || event.altKey || ['Escape', 'Shift', 'Control', 'Alt', 'Meta'].includes(event.key))) return;
      if (wantsSound.current && !playing.current) void start(true);
    };
    document.addEventListener('click', onInteraction, true);
    document.addEventListener('keydown', onInteraction, true);
    void start(true);
    return () => {
      document.removeEventListener('click', onInteraction, true);
      document.removeEventListener('keydown', onInteraction, true);
      request.current++;
      starting.current = false;
      playing.current = false;
      track?.pause();
      void setSound(false);
    };
  }, [start]);

  const toggle = () => {
    if (playing.current || starting.current) {
      // Keep an explicit mute in effect through later clicks and game restarts.
      wantsSound.current = false;
      request.current++;
      music.current?.pause();
      playing.current = false;
      starting.current = false;
      setEnabled(false);
      setPending(false);
      setError('');
      void setSound(false);
    } else {
      wantsSound.current = true;
      void start();
    }
  };

  return <>
    <audio ref={music} src={theme} loop preload="none" />
    <button className="sound-toggle" onClick={toggle} aria-busy={pending} aria-pressed={enabled} aria-label={pending ? 'Cancel sound' : enabled ? 'Mute sound' : 'Enable sound'} title={error || 'Aspertia City — Pokémon Black 2 & White 2'}>
      <svg width="17" height="17" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3 7v6h4l5 4V3L7 7H3Z" stroke="currentColor" strokeWidth="1.5" />{enabled ? <path d="M15 5q6 5 0 10m0-7q2 2 0 4" stroke="currentColor" strokeWidth="1.5" /> : <path d="m15 8 4 4m0-4-4 4" stroke="currentColor" strokeWidth="1.5" />}</svg>
      <span>Sound {pending ? 'starting' : enabled ? 'on' : 'off'}</span>
    </button>
    <span className="sr-only" role="status">{error}</span>
  </>;
}
