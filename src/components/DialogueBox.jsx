import { useEffect, useRef } from 'react';
import { profile } from '../data/profile.js';
import { sprites } from './Player.jsx';
export default function DialogueBox({
  message,
  onNext,
  children,
  speaker = profile.firstName,
  action = 'Continue'
}) {
  const button = useRef(null);
  useEffect(() => {
    button.current?.focus({
      preventScroll: true
    });
  }, [message]);
  return <section className="dialogue-box pixel-card" aria-label={`${speaker} says`}>
    <div className="dialogue-portrait"><img src={sprites.yash} alt="" /></div>
    <div className="dialogue-content"><span className="dialogue-speaker">{speaker}</span><p aria-live="polite">{message}</p>{children || <button ref={button} className="dialogue-next" onClick={onNext}>{action} <kbd>ENTER</kbd></button>}</div>
  </section>;
}
