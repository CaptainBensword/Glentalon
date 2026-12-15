# Glen

Glen is Talon's game library. It brings together playable browser games, tabletop projects, and games still in development.

## Current catalogue

- **Threadline** — 3D city-swinging browser game. Play at https://captainbensword.github.io/MolesGoHome/
- **JaG** — browser mini-game hub with Re-Gibber and Time Warp Scan. Play at https://captainbensword.github.io/JaG/
- **Rogue Kingdoms** — pirate-fantasy tabletop strategy game with its rules and learning site at https://captainbensword.github.io/roguekingdoms/
- **False Trails** — first-person fantasy RPG in development.

## Updating the catalogue

The catalogue is in `games.js`. Every entry has a category, description, tags, status, artwork key, and relevant links. Only entries with a verified public destination should receive a playable URL. For a project that is still being built, leave `playUrl` empty and add its repository URL.

Artwork is drawn or sourced per project in `script.js`. Use a project's actual emblem or a deliberate illustration that reflects its real gameplay. Do not use a generic letter tile or a made-up screenshot.

## Design and behaviour

- Glen's identity uses charcoal, warm paper, crimson, and amber.
- Game-specific artwork uses the project's own visual identity.
- Search and category filters are generated from the catalogue.
- Projects in development are listed separately from playable games.
- The layout adapts to smaller screens and respects reduced-motion preferences.
- No account, tracking, or backend is required.

## Local development

This is a static site using native JavaScript modules. Serve the folder with any local static web server. No package installation or build step is required.

## Publishing

GitHub Pages deploys the root of the `main` branch through `.github/workflows/pages.yml`.