import { useEffect, useRef } from 'react';
import { profile, sections } from '../data/profile.js';
import { AboutPanel, ProjectsPanel, SkillsPanel, ContactPanel } from './Panels.jsx';
import PixelIcon from '../assets/game/Icons.jsx';
import { sprites } from './Player.jsx';
const content = {
  about: AboutPanel,
  projects: ProjectsPanel,
  skills: SkillsPanel,
  contact: ContactPanel
};
export default function PortfolioPanel({
  active,
  onSelect,
  onClose,
  onMenu
}) {
  const section = sections.find(s => s.id === active),
    Content = content[active],
    heading = useRef(null);
  useEffect(() => {
    heading.current?.focus({
      preventScroll: true
    });
  }, [active]);
  return <section className="portfolio-overlay" aria-label="Portfolio">
    <aside className="portfolio-sidebar"><div className="profile-portrait"><img src={sprites.yash} alt={`${profile.name}, with swept black hair, a beard, and a grey jacket`} /></div><h2>{profile.name}</h2><p>{profile.role}</p><span className="profile-location"><PixelIcon name="globe" size={12} /> {profile.location}</span><nav aria-label="Portfolio sections">{sections.map(s => <button aria-current={s.id === active ? 'page' : undefined} onClick={() => onSelect(s.id)} key={s.id}><PixelIcon name={s.icon} size={16} />{s.label}<span className="nav-marker">{s.id === active ? '◆' : ''}</span></button>)}</nav><p className="sidebar-note">A little more about<br />the person behind the pixels.</p></aside>
    <div className="portfolio-main"><div className="panel-toolbar"><span><PixelIcon name={section.icon} size={15} />{section.object.toUpperCase()}</span><button onClick={onClose} aria-label="Close portfolio panel"><PixelIcon name="close" size={13} /></button></div><div className="panel-scroll" key={active}><span className="eyebrow">{active === 'about' ? 'MEET THE DEVELOPER' : active === 'projects' ? 'FROM IDEA TO REALITY' : active === 'skills' ? 'THE ADVENTURE TOOLKIT' : 'LET’S CONNECT'}</span><h2 tabIndex={-1} ref={heading}>{section.label}<span className="heading-period">.</span></h2><Content /></div><div className="panel-footer"><button className="text-button" onClick={onClose}>Back to adventure</button>{onMenu && <button className="text-button" onClick={onMenu}>Talk to {profile.firstName}</button>}<span><kbd>ESC</kbd> to close</span></div></div>
  </section>;
}
