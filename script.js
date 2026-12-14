import { games } from "./games.js";

const grid = document.querySelector("#game-grid");
const searchInput = document.querySelector("#game-search");
const filters = document.querySelector("#category-filters");
const count = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");

const categories = ["All", ...new Set(games.map(game => game.category))];
let activeCategory = "All";

function makeLink(label, href, className) {
  const link = document.createElement("a");
  link.className = className;
  link.textContent = label;
  link.href = href;
  if (/^https?:/.test(href)) {
    link.target = "_blank";
    link.rel = "noreferrer";
  }
  return link;
}

function renderFilters() {
  filters.replaceChildren();
  categories.forEach(category => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter-button" + (category === activeCategory ? " active" : "");
    button.dataset.category = category;
    button.textContent = category === "All" ? "All games" : category;
    button.setAttribute("aria-pressed", String(category === activeCategory));
    button.addEventListener("click", () => {
      activeCategory = category;
      renderFilters();
      renderGames();
    });
    filters.append(button);
  });
}

function createGameCard(game) {
  const card = document.createElement("article");
  card.className = "game-card";

  const art = document.createElement("div");
  art.className = "game-art";
  art.style.setProperty("--game-accent", game.accent || "#a9434c");
  art.setAttribute("aria-hidden", "true");

  const symbol = document.createElement("span");
  symbol.className = "game-symbol";
  symbol.textContent = game.symbol || game.title.slice(0, 1);
  art.append(symbol);

  const artLabel = document.createElement("span");
  artLabel.className = "art-label";
  artLabel.textContent = game.artLabel || game.category;
  art.append(artLabel);

  const body = document.createElement("div");
  body.className = "game-card-body";

  const meta = document.createElement("div");
  meta.className = "card-meta";
  const category = document.createElement("span");
  category.textContent = game.category;
  const status = document.createElement("span");
  status.className = "status " + (game.playUrl ? "status-ready" : "status-wip");
  status.textContent = game.playUrl ? "Ready to play" : "In development";
  meta.append(category, status);

  const title = document.createElement("h3");
  title.textContent = game.title;
  const description = document.createElement("p");
  description.className = "game-description";
  description.textContent = game.description;

  const actions = document.createElement("div");
  actions.className = "card-actions";
  if (game.playUrl) {
    actions.append(makeLink("Play game", game.playUrl, "play-button"));
  } else {
    const disabled = document.createElement("span");
    disabled.className = "play-button disabled";
    disabled.textContent = "Not ready yet";
    actions.append(disabled);
  }
  if (game.repoUrl) actions.append(makeLink("Project details ↗", game.repoUrl, "details-link"));

  body.append(meta, title, description, actions);
  card.append(art, body);
  return card;
}

function renderGames() {
  const query = searchInput.value.trim().toLowerCase();
  const visibleGames = games.filter(game => {
    const matchesCategory = activeCategory === "All" || game.category === activeCategory;
    const searchable = [game.title, game.description, game.category, ...(game.tags || [])].join(" ").toLowerCase();
    return matchesCategory && searchable.includes(query);
  });

  grid.replaceChildren(...visibleGames.map(createGameCard));
  count.textContent = `${visibleGames.length} ${visibleGames.length === 1 ? "game" : "games"}`;
  emptyState.classList.toggle("hidden", visibleGames.length > 0);
}

searchInput.addEventListener("input", renderGames);
renderFilters();
renderGames();
