import { profile } from '../data/profile.js';
import { dialogue } from '../data/dialogue.js';
import pokeball from '../assets/game/pokeball.svg';
export default function TitleScreen({
  onStart
}) {
  return <section className="title-overlay" aria-labelledby="adventure-title">
    <div className="title-copy">
      <div className="edition"><span />{profile.site.edition}</div>
      <h2 id="adventure-title">{profile.site.title.map(t => <span key={t}>{t}</span>)}</h2>
      <p className="title-intro">{profile.site.intro}</p>
      <p className="title-description">{profile.site.titleDescription}</p>
      <button className="start-button" onClick={onStart}><img src={pokeball} alt="" />Press Start<span className="start-triangle" aria-hidden="true">▶</span></button>
      <p className="title-note">{dialogue.titleHint}</p>
    </div>
    <div className="map-pin"><span className="pixel-spark">✦</span> {profile.firstName}'s place</div>
    <div className="title-bottom"><span className="tiny-pokeball" /> A NEW ADVENTURE AWAITS <span>EST. 2026</span></div>
  </section>;
}
