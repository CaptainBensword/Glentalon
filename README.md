# Glen

Glen is Talon's game launcher: one place to browse and open games made by Talon.

## Project structure

- `index.html` — launcher page and layout
- `style.css` — responsive visual design
- `script.js` — search, category filters, and game-card rendering
- `games.js` — the game catalog; add new games here

## Add a game

Open `games.js` and add an object to the `games` array:

```js
{
  id: "my-game",
  title: "My Game",
  category: "Adventure",
  description: "A short description of the game.",
  tags: ["fantasy", "action"],
  symbol: "M",
  artLabel: "YOUR GAME",
  accent: "#b94a52",
  playUrl: "https://example.com/my-game/",
  repoUrl: "https://github.com/CaptainBensword/my-game"
}
```

Use a unique `id`. Set `playUrl` to the published game URL to enable its Play button. If the game is not ready, leave `playUrl` as an empty string; the card will show **In development** and link to its repository when `repoUrl` is supplied.

Categories are generated from the catalog, and search checks titles, descriptions, categories, and tags. No launcher code changes are needed when adding a normal game.

## Local development

This is a static site using native JavaScript modules. You can serve the project with any local static web server. No build step or package installation is required.

## Publishing

The repository can be published with GitHub Pages from the root of the `main` branch. If a custom domain or project subpath is used later, keep game URLs in `games.js` pointed at their actual published locations.
