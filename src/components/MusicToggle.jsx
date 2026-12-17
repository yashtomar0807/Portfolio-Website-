import { useEffect, useRef, useState } from 'react';
import { setSound } from '../assets/game/audio.js';
import theme from '../assets/game/aspertia-city.mp3';

export default function MusicToggle() {
  const [enabled, setEnabled] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const music = useRef(null);

  useEffect(() => {
    const track = music.current;
    return () => {
      track?.pause();
      void setSound(false);
    };
  }, []);

  const toggle = async () => {
    if (pending) return;
    setPending(true);
    setError('');
    try {
      if (enabled) {
        music.current.pause();
        setEnabled(false);
        await setSound(false);
      } else {
        music.current.volume = 0.25;
        // Start both within the click gesture so mobile browsers permit playback.
        await Promise.all([music.current.play(), setSound(true)]);
        setEnabled(true);
      }
    } catch {
      music.current?.pause();
      await setSound(false);
      setEnabled(false);
      setError('Music could not play. Try enabling sound again.');
    } finally {
      setPending(false);
    }
  };

  return <>
    <audio ref={music} src={theme} loop preload="none" />
    <button className="sound-toggle" onClick={toggle} disabled={pending} aria-busy={pending} aria-pressed={enabled} aria-label={enabled ? 'Mute sound' : 'Enable sound'} title={error || 'Aspertia City — Pokémon Black 2 & White 2'}>
    <svg width="17" height="17" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3 7v6h4l5 4V3L7 7H3Z" stroke="currentColor" strokeWidth="1.5" />{enabled ? <path d="M15 5q6 5 0 10m0-7q2 2 0 4" stroke="currentColor" strokeWidth="1.5" /> : <path d="m15 8 4 4m0-4-4 4" stroke="currentColor" strokeWidth="1.5" />}</svg>
    <span>Sound {enabled ? 'on' : 'off'}</span>
    </button>
    <span className="sr-only" role="status">{error}</span>
  </>;
}
