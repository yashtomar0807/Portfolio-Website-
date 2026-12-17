import Player from './Player.jsx';
import { profile } from '../data/profile.js';
export default function Guide({
  awake,
  position
}) {
  if (awake) return <Player position={position} character="yash" label={profile.firstName} className="guide" />;
  return <>
    <Player position={{
      x: 249,
      y: 222,
      facing: 'down'
    }} character="yash" className="sleeping-guide" />
    <span className="sleep-blanket" aria-hidden="true" />
    <span className="sleep-bubble" role="img" aria-label={`${profile.firstName} is asleep`}>Z<span>z</span><small>z</small></span>
  </>;
}
