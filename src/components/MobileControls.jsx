export default function MobileControls({
  onMove,
  onAction,
  canMove,
  canAct
}) {
  const direction = (key, label, symbol, className) => <button className={`dpad-button ${className}`} aria-label={`Move ${label}`} disabled={!canMove} onPointerDown={e => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    onMove(key, true);
  }} onPointerUp={() => onMove(key, false)} onPointerCancel={() => onMove(key, false)} onLostPointerCapture={() => onMove(key, false)} onKeyDown={e => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      onMove(key, true);
    }
  }} onKeyUp={e => {
    if (e.key === ' ' || e.key === 'Enter') onMove(key, false);
  }} onBlur={() => onMove(key, false)}>{symbol}</button>;
  return <div className="mobile-controls" aria-label="Touch game controls"><div className="dpad">{direction('ArrowUp', 'up', '▲', 'dpad-up')}{direction('ArrowLeft', 'left', '◀', 'dpad-left')}<span className="dpad-center" />{direction('ArrowRight', 'right', '▶', 'dpad-right')}{direction('ArrowDown', 'down', '▼', 'dpad-down')}</div><span className="mobile-control-note">A little adventure.<br />One step at a time.</span><div className="action-control"><button aria-label="Interact or continue dialogue" className="action-button" onClick={onAction} disabled={!canAct}>A</button><span>INTERACT</span></div></div>;
}
