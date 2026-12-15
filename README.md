# Glen

Glen is Talon's game library: a place to find projects, learn what each one is about, and launch the games that are ready.

## What's in the library

The catalogue lives in `games.js`. It currently includes JaG, False Trails, Rogue Kingdoms, and Threadline. Only projects with a confirmed playable URL receive an active Play link.

## Add or update a game

Add an object to the `games` array in `games.js`:

```js
{
  id: "my-game",
  title: "My Game",
  category: "Adventure",
  description: "A clear description of what the player does and why it is fun.",
  tags: ["exploration", "story"],
  status: "building",
  playUrl: "",
  repoUrl: "https://github.com/CaptainBensword/my-game",
  accent: "#b52b32",
  artwork: "my-game"
}
```

Use a unique ID. Set `status: "ready"` and provide a real `playUrl` only after the game is published. Otherwise use `status: "building"` and leave `playUrl` empty. Artwork is defined in the `artwork` map in `script.js`; add a hand-made SVG illustration there for each new catalogue entry.

## Design notes

- Warm paper, ink, crimson, and amber palette.
- Original vector scenes for each game rather than generic placeholder cards.
- Responsive layout, search, category filters, and a featured playable game.
- Motion is restrained and respects reduced-motion preferences.
- No account, tracking, or backend is required.

## Local development

This is a static site using native JavaScript modules. Serve the folder with any local static web server. No package installation or build step is needed.

## Publishing

GitHub Pages deploys the root of the `main` branch through the workflow in `.github/workflows/pages.yml`.