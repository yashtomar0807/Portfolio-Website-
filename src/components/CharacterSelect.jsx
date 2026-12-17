import { useState } from 'react';
import { characters } from './Player.jsx';
export default function CharacterSelect({
  onBegin,
  onBack
}) {
  const [character, setCharacter] = useState('red'),
    [name, setName] = useState('');
  return <section className="setup-overlay" aria-labelledby="choose-title">
    <form className="setup-card pixel-card" onSubmit={e => {
      e.preventDefault();
      if (name.trim()) onBegin(character, name.trim());
    }}>
      <span className="eyebrow">A NEW FACE IN TOWN</span>
      <h2 id="choose-title">Who’s going adventuring?</h2>
      <p>Pick your trainer. Make this story yours.</p>
      <fieldset className="character-grid"><legend className="sr-only">Choose your playable character</legend>
        {characters.map(c => <label className={`character-option ${character === c.id ? 'selected' : ''}`} key={c.id}>
          <input type="radio" name="character" value={c.id} checked={character === c.id} onChange={() => setCharacter(c.id)} />
          <span className="character-preview"><img src={c.src} alt={c.description} /></span><strong>{c.name}</strong>
          <span className="selection-marker" aria-hidden="true">{character === c.id ? '◆' : '◇'}</span>
        </label>)}
      </fieldset>
      <label className="name-label" htmlFor="visitor-name">And what should we call you?</label>
      <input id="visitor-name" autoFocus className="name-input" value={name} onChange={e => setName(e.target.value)} required maxLength={20} placeholder="Your name" autoComplete="given-name" />
      <div className="setup-actions"><button type="button" className="text-button" onClick={onBack}>Back</button><button className="primary-button" disabled={!name.trim()} type="submit">Let’s explore</button></div>
    </form>
  </section>;
}
