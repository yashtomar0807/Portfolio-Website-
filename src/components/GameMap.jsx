import outdoor from '../assets/game/outdoor.svg';
import indoor from '../assets/game/indoor.svg';
import tree from '../assets/game/tree.svg';
import pikachu from '../assets/game/pikachu.svg';
import bulbasaur from '../assets/game/bulbasaur.svg';
import { TREES } from '../game/world.js';
export default function GameMap({
  scene,
  children,
  title = false,
  camera = {
    x: 660
  }
}) {
  return <div className={`game-map ${scene} ${title ? 'title-map' : 'playing-map'}`} style={{
    '--camera-x': `${camera.x / 960 * 832}px`,
    '--camera-ratio': camera.x / 960,
    '--camera-y-ratio': (camera.y ?? 460) / 600
  }} aria-label={scene === 'outdoor' ? 'A tree-lined garden with a pond, a path, and one red-roofed house' : 'A cozy room with a bed, photo frame, computer, bookshelf, and mailbox'}>
    <img className="map-art" src={scene === 'outdoor' ? outdoor : indoor} alt="" draggable="false" />
    {scene === 'outdoor' && <>
      {TREES.map((t, i) => <img key={i} className="map-tree" src={tree} alt="" draggable="false" style={{
        left: `${t.x / 9.6}%`,
        top: `${t.y / 6}%`,
        zIndex: t.y + 93
      }} />)}
      <img className="pokemon pika" src={pikachu} alt="Pikachu in the garden" />
      <img className="pokemon bulba" src={bulbasaur} alt="Bulbasaur in the tall grass" />
      <span className="water-glint" aria-hidden="true" />
    </>}
    {children}
  </div>;
}
