import { useState, useEffect, useCallback } from 'react';
import GameMap from './components/GameMap.jsx';
import Player from './components/Player.jsx';
import Guide from './components/Guide.jsx';
import TitleScreen from './components/TitleScreen.jsx';
import CharacterSelect from './components/CharacterSelect.jsx';
import DialogueBox from './components/DialogueBox.jsx';
import MusicToggle from './components/MusicToggle.jsx';
import MobileControls from './components/MobileControls.jsx';
import { playSound } from './assets/game/audio.js';
import PortfolioPanel from './components/PortfolioPanel.jsx';
import useMovement, { isTyping } from './game/useMovement.js';
import useGuide from './game/useGuide.js';
import useGameFullscreen from './game/useGameFullscreen.js';
import { distance } from './game/movement.js';
import { SPAWN, DOOR, EXIT, BED, STATIONS } from './game/world.js';
import { profile, sections } from './data/profile.js';
import { dialogue } from './data/dialogue.js';
import pokeball from './assets/game/pokeball.svg';
export default function App() {
  const { container, expanded, enter: enterFullscreen, exit: exitFullscreen } = useGameFullscreen();
  const [phase, setPhase] = useState('title'),
    [scene, setScene] = useState('outdoor');
  const [character, setCharacter] = useState('red'),
    [name, setName] = useState('');
  const [awake, setAwake] = useState(false),
    [message, setMessage] = useState(null),
    [tour, setTour] = useState(null);
  const [panel, setPanel] = useState(null),
    [guidedPanel, setGuidedPanel] = useState(false);
  const {
    player,
    setPlayer,
    press
  } = useMovement(scene, phase === 'play' && !message && !tour && !panel);
  const {
    guide,
    start: startGuide,
    cancel: cancelGuide,
    reset: resetGuide
  } = useGuide(id => {
    setTour(null);
    setMessage({
      text: dialogue[id],
      kind: 'station',
      id
    });
  });
  const menu = () => setMessage({
    text: dialogue.menu,
    kind: 'menu'
  });
  const changeScene = useCallback(next => {
    playSound('door');
    setScene(next);
    setPlayer({
      ...SPAWN[next],
      facing: next === 'indoor' ? 'up' : 'down',
      moving: false
    });
  }, [setPlayer]);
  useEffect(() => {
    if (phase !== 'play' || message || tour || panel) return;
    if (scene === 'outdoor' && distance(player, DOOR) < 23) changeScene('indoor');
    if (scene === 'indoor' && distance(player, EXIT) < 19) changeScene('outdoor');
  }, [player, scene, phase, message, tour, panel, changeScene]);
  const candidates = scene === 'outdoor' ? [{
    id: 'door',
    point: DOOR,
    radius: 61,
    label: dialogue.door
  }, {
    id: 'sign',
    point: {
      x: 832,
      y: 375
    },
    radius: 51,
    label: 'Read sign'
  }, {
    id: 'pikachu',
    point: {
      x: 409,
      y: 412
    },
    radius: 46,
    label: 'Say hello'
  }, {
    id: 'bulbasaur',
    point: {
      x: 260,
      y: 511
    },
    radius: 44,
    label: 'Say hello'
  }] : [{
    id: 'exit',
    point: EXIT,
    radius: 40,
    label: dialogue.exit
  }, {
    id: 'guide',
    point: awake ? guide : BED,
    radius: 73,
    label: awake ? dialogue.talk : dialogue.sleep
  }, ...Object.entries(STATIONS).map(([id, p]) => ({
    id,
    point: p,
    radius: 55,
    label: dialogue.inspect(p.label)
  }))];
  const nearby = candidates.filter(c => distance(player, c.point) < c.radius).sort((a, b) => distance(player, a.point) - distance(player, b.point))[0];
  const advance = () => {
    if (message?.kind === 'station') {
      setPanel(message.id);
      setGuidedPanel(true);
      setMessage(null);
    } else if (message?.kind === 'wake') menu();else setMessage(null);
  };
  const selectSection = id => {
    playSound();
    setMessage(null);
    setTour(id);
    startGuide(id);
  };
  const interact = () => {
    playSound();
    if (message) {
      if (message.kind !== 'menu') advance();
      return;
    }
    if (!nearby || tour) return;
    if (nearby.id === 'door') return changeScene('indoor');
    if (nearby.id === 'exit') return changeScene('outdoor');
    if (nearby.id === 'guide') {
      if (awake) menu();else {
        setAwake(true);
        setMessage({
          text: dialogue.wake(name),
          kind: 'wake'
        });
      }
    } else if (STATIONS[nearby.id]) {
      if (!awake) setMessage({
        text: dialogue.asleep,
        kind: 'notice'
      });else selectSection(nearby.id);
    } else setMessage({
      text: dialogue[nearby.id],
      kind: 'notice'
    });
  };
  const closePanel = () => {
    setPanel(null);
    if (guidedPanel) menu();
    setGuidedPanel(false);
  };
  const close = () => {
    if (panel) {
      closePanel();
      return;
    }
    ;
    setMessage(null);
    setTour(null);
    cancelGuide();
    if (phase === 'select') {
      setPhase('title');
      exitFullscreen();
    } else if (expanded && !message && !tour) exitFullscreen();
  };
  const resetAdventure = () => {
    setAwake(false);
    setMessage(null);
    setTour(null);
    setPanel(null);
    setGuidedPanel(false);
    resetGuide();
    setScene('outdoor');
    setPlayer({
      ...SPAWN.outdoor,
      facing: 'down',
      moving: false
    });
  };
  const startAdventure = () => {
    enterFullscreen();
    setPhase('select');
  };
  useEffect(() => {
    const keydown = e => {
      if (e.key === 'Escape') {
        close();
        return;
      }
      if (isTyping(e.target) || e.repeat || panel) return;
      if (e.target.closest?.('button, a, label') && (e.key === 'Enter' || e.key === ' ')) return;
      if (['Enter', 'e', 'E'].includes(e.key)) {
        e.preventDefault();
        if (phase === 'title') startAdventure();else if (phase === 'play') interact();
      }
    };
    window.addEventListener('keydown', keydown);
    return () => window.removeEventListener('keydown', keydown);
  });
  return <div ref={container} className={`app-shell${expanded ? ' is-game-fullscreen' : ''}`}>
    <header className="site-header"><a className="brand" href="#" onClick={e => {
        e.preventDefault();
        resetAdventure();
        exitFullscreen();
        setPhase('title');
      }} aria-label={`${profile.name} home`}><img src={pokeball} alt="" /><span>YASH<span className="brand-dot">.</span></span></a><span className="header-note">A developer. A world to explore.</span><div className="header-actions"><MusicToggle />{phase !== 'title' && <button className="fullscreen-toggle" onClick={expanded ? exitFullscreen : enterFullscreen} aria-pressed={expanded}>{expanded ? 'Exit fullscreen' : 'Fullscreen'}</button>}<button className="skip-button" onClick={() => {
          setPanel('about');
          setGuidedPanel(false);
          setMessage(null);
          setTour(null);
          cancelGuide();
        }}>Skip game, view portfolio</button></div></header>
    <main>
      <section className="intro-row"><div><p className="eyebrow"><span className="green-dash" />{profile.site.eyebrow}</p><h1>{profile.site.headline}</h1></div><p className="intro-description">{profile.site.description}</p></section>
      <section className="game-console" aria-label="Playable portfolio">
        <div className="console-top"><span><span className="location-icon">⌖</span> {scene === 'outdoor' ? 'PALLET TOWN' : `${profile.firstName.toUpperCase()}’S ROOM`}<span className="location-separator">/</span><span className="area-label">{scene === 'outdoor' ? 'A QUIET CORNER' : 'MAKE YOURSELF AT HOME'}</span></span><span className="live-label"><i /> {phase === 'play' ? name.toUpperCase() : 'YOUR ADVENTURE STARTS HERE'}</span></div>
        <div className="viewport" tabIndex={phase === 'play' && !panel ? 0 : -1} aria-label="Game area: use WASD or arrow keys to move, E or Enter to interact">
          <div className="game-layer" inert={panel ? '' : undefined} aria-hidden={panel ? true : undefined}>
          <GameMap scene={scene} title={phase === 'title'} camera={tour || message?.kind === 'station' ? guide : player}><Player position={player} character={character} label={phase === 'play' ? name : undefined} />{scene === 'indoor' && <Guide awake={awake} position={guide} />}</GameMap>
          {phase === 'title' && <TitleScreen onStart={startAdventure} />}
          {phase === 'select' && <CharacterSelect onBack={() => {setPhase('title');exitFullscreen();}} onBegin={(c, n) => {
              enterFullscreen();
              resetAdventure();
              setCharacter(c);
              setName(n);
              setPhase('play');
              playSound('start');
            }} />}
          {phase === 'play' && !message && !panel && <div className="quest-note"><span className="quest-icon">{tour ? '◆' : '!'}</span><span><small>{tour ? 'FOLLOW THE GUIDE' : scene === 'outdoor' ? 'YOUR FIRST QUEST' : awake ? 'MAKE YOURSELF AT HOME' : 'A SLEEPY DEVELOPER'}</small>{tour ? dialogue.follow : scene === 'outdoor' ? dialogue.outside : awake ? dialogue.menu : dialogue.inside}</span></div>}
          {phase === 'play' && nearby && !message && !tour && !panel && <button className="interact-prompt" onClick={interact}><kbd>E</kbd>{nearby.label}</button>}
          {message && <DialogueBox message={message.text} onNext={advance} action={message.kind === 'station' ? 'View section' : 'Continue'}>{message.kind === 'menu' && <nav className="dialogue-menu" aria-label="Choose a portfolio section">{sections.map((s, i) => <button autoFocus={i === 0} key={s.id} onClick={() => selectSection(s.id)}>{s.label}<span>{s.object}</span></button>)}<button className="explore-option" onClick={() => setMessage({
                  text: dialogue.explore,
                  kind: 'notice'
                })}>Just look around<span>Go at your own pace</span></button></nav>}</DialogueBox>}
          {phase === 'play' && awake && scene === 'indoor' && !message && !tour && !panel && <button className="room-menu-button" onClick={menu}>Guide menu</button>}
          </div>
        {panel && <PortfolioPanel active={panel} onSelect={setPanel} onClose={closePanel} onMenu={awake && scene === 'indoor' ? () => {
            setPanel(null);
            menu();
          } : undefined} />}
        </div>
        <div className="console-controls"><div className="controls-group"><span className="control-hint"><span className="key-cluster"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd></span><span>or arrow keys to move</span></span><span className="control-hint"><kbd>E</kbd><span>interact</span></span><span className="control-hint"><kbd>ESC</kbd><span>close</span></span></div><span className="pace-note">Take your time. There’s no timer.</span></div>
      {phase === 'play' && !panel && <MobileControls onMove={press} onAction={interact} canMove={!message && !tour} canAct={!tour && message?.kind !== 'menu'} />}
      </section>
      <div className="below-game"><span><span className="small-star">✧</span> {profile.site.footer}</span><span>REACT + A LITTLE PIXEL MAGIC</span></div>
    </main>
    <footer className="site-footer"><span>© 2026 {profile.name}</span><span>From a blank screen to a little world.</span><a href={`mailto:${profile.email}`}>Say hello</a></footer>
  </div>;
}
