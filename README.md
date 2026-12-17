# Yash Tomar — A Developer’s Adventure

A frontend-only React + Vite portfolio built as a small, top-down Pokémon-style RPG. No game engine, backend, analytics, external asset requests, or API keys.

## Run

Requires Node.js 18 or newer. Dependencies are already installed in this checkout.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Create a production build with `npm run build`; serve that build with `npm run preview`.

## The adventure

1. Press Start to enter fullscreen, choose Red, Leaf, Brendan, or May, and enter a name. Browsers that do not allow native fullscreen use a layout that fills the browser window.
2. Walk north along the path into the single red-roofed house.
3. Approach the bed from below or the right and press E, Enter, or the mobile A button.
4. Yash wakes up, greets you by name, and offers a tour.
5. Choose About me, Projects, Skills, or Contact. Yash walks around the furniture to the photo, computer, bookshelf, or mailbox and explains the section. Continue to open its panel.
6. Close the panel to return to the guide menu, or choose Just look around and explore. You can inspect the room objects directly after waking Yash.

The header’s **Skip game, view portfolio** button opens all four portfolio sections immediately, without requiring a character or name. The brand returns to the title; starting a new adventure resets the sleeping guide.

Clicking a project card or its **Visit website** link opens its live demo in a new tab: [Grubpit](https://grubpit.vercel.app/) and [Dhappa](https://dhappa-two.vercel.app/). The separate **View on GitHub** links open the source repositories. Both website URLs live in `src/data/profile.js`.

## Controls and accessibility

- **Desktop:** WASD or arrow keys to move; E or Enter to interact; Escape to close dialogue or panels.
- **Touch:** hold the D-pad; tap A to interact or advance dialogue. The camera follows the visitor and the guide’s tour.
- Character choices use native radio buttons, with Tab and arrow key support. Forms and all panels have keyboard controls and visible focus styles.
- The header stays visible. Hidden game controls become inert while portfolio panels are open.
- **Exit fullscreen** returns to the page without losing game progress. **Fullscreen** enters it again. Returning to the title exits fullscreen. Browser Escape controls remain available; in the browser-window fallback, Escape exits expanded play when no dialogue or panel is open.
- Music is enabled by default. The page tries to play the supplied Aspertia City soundtrack automatically; if the browser blocks audible autoplay, the first click, tap, or key press starts it. The track loops at 25% volume alongside short UI effects. Muting pauses the music and keeps it off through subsequent interactions and game restarts; enabling sound resumes it.
- Reduced-motion preferences disable decorative and walking animations and move the guide directly to the chosen station.
- Collision blocks the house, pond, trees, room walls, bed, desk, bookshelf, mailbox, and plant. Movement uses elapsed time, normalized diagonals, and sliding along obstacles.

## Files

```text
src/
  App.jsx                       # Game state and screen flow
  data/
    profile.js                  # All personal facts, projects, skills, and links
    dialogue.js                 # Guide speech and interaction prompts
  game/
    world.js                    # World coordinates, stations, and colliders
    movement.js                 # Pure collision, movement, and pathfinding
    useMovement.js              # Keyboard/touch input and movement loop
    useGuide.js                 # Guide routes, animation, cancellation, reset
    useGameFullscreen.js        # Native fullscreen, browser-window fallback, exit
  components/
    GameMap.jsx                 # Outdoor and indoor map layers
    Player.jsx                  # Four selectable trainers and player rendering
    Guide.jsx                   # Sleeping/awake custom Yash sprite
    TitleScreen.jsx
    CharacterSelect.jsx
    DialogueBox.jsx
    PortfolioPanel.jsx          # Portfolio shell and navigation
    Panels.jsx                  # About, Projects, Skills, and Contact
    MobileControls.jsx
    MusicToggle.jsx             # Background music and sound-effects toggle
  assets/game/                  # All SVG art, fonts, icons, and audio code
    generate_assets.py          # Optional SVG/pixel-font source generator
    FONT-LICENSE.txt            # Local Lato font license
    aspertia-city.mp3           # Supplied Pokémon background soundtrack
  styles/global.css
tests/game.test.js              # Collision and guide-route checks
```

The original starter’s unused panel components remain available in `src/components/`; the active portfolio panels are in `Panels.jsx`.

## Content and artwork

Personal content and project links were transcribed from the supplied resume. Skill percentages and additional projects are deliberately absent. Update `src/data/profile.js` to edit the portfolio; update `src/data/dialogue.js` to edit the guide’s speech.

Background music is the supplied **Aspertia City — Pokémon Black 2 & White 2** MP3, stored at `src/assets/game/aspertia-city.mp3`. Replace this file to change the soundtrack. Looping, initial volume, and playback are configured in `src/components/MusicToggle.jsx`; music starts automatically when the browser allows it, or on the first visitor interaction. The sound button can mute or resume it.

All game artwork is hand-drawn SVG, including the outdoor map, interior, Pokémon trainer redrawings, Pikachu, Bulbasaur, Poké Ball motif, and the custom black-haired, bearded guide in a grey jacket. Fonts and assets are bundled locally. The optional asset generator requires Python and FontTools; it is not used by the build. Pokémon names and characters belong to their respective owners; this is an unofficial fan-inspired portfolio.

## Checks

```sh
npm test
npm run build
```

The tests check walkable spawns and entrances, collisions, sliding movement, reachability between every guide station, and route segments around furniture. Builds were checked after each of the five implementation stages. Desktop flow, name personalization, guided project opening, direct portfolio access, all section tabs, responsive layouts, and touch input were also checked in the browser.
# Portfolio-Website-
