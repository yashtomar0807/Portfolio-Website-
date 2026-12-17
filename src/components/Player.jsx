import red from '../assets/game/red.svg';
import leaf from '../assets/game/leaf.svg';
import brendan from '../assets/game/brendan.svg';
import may from '../assets/game/may.svg';
import yash from '../assets/game/yash.svg';
export const characters = [{
  id: 'red',
  name: 'Red',
  description: 'The classic adventurer',
  src: red
}, {
  id: 'leaf',
  name: 'Leaf',
  description: 'A curious explorer',
  src: leaf
}, {
  id: 'brendan',
  name: 'Brendan',
  description: 'Ready for a new route',
  src: brendan
}, {
  id: 'may',
  name: 'May',
  description: 'An adventure awaits',
  src: may
}];
export const sprites = {
  red,
  leaf,
  brendan,
  may,
  yash
};
export default function Player({
  position,
  character = 'red',
  label,
  className = ''
}) {
  return <div className={`actor ${position.moving ? 'is-walking' : ''} facing-${position.facing || 'down'} ${className}`} style={{
    left: `${position.x / 9.6}%`,
    top: `${position.y / 6}%`,
    zIndex: Math.round(position.y)
  }}>
    <span className="actor-shadow" />
    <img draggable="false" src={sprites[character]} alt={label || character} />
    {label && <span className="actor-label">{label}</span>}
  </div>;
}
