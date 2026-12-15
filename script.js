import { games } from "./games.js";

const grid = document.querySelector("#game-grid");
const searchInput = document.querySelector("#game-search");
const filters = document.querySelector("#category-filters");
const count = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
const featured = document.querySelector("#featured-game");
const projectCount = document.querySelector("#project-count");

const categories = ["All games", ...new Set(games.map(game => game.category))];
let activeCategory = "All games";

const artwork = {
  jag: `<svg viewBox="0 0 360 280" role="img" aria-label="Orange sound waves and a microphone"><defs><linearGradient id="jagbg" x2="0" y2="1"><stop stop-color="#ffc66c"/><stop offset="1" stop-color="#e65c35"/></linearGradient></defs><rect width="360" height="280" fill="url(#jagbg)"/><circle cx="180" cy="135" r="104" fill="none" stroke="#fff0c2" stroke-width="2" opacity=".45"/><circle cx="180" cy="135" r="76" fill="none" stroke="#fff0c2" stroke-width="2" opacity=".5"/><path d="M28 143h25l13-33 17 75 20-112 22 145 22-95 17 44 20-58 20 42 20-22h27" fill="none" stroke="#632b35" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><rect x="164" y="60" width="32" height="92" rx="16" fill="#32272c" stroke="#fff0c2" stroke-width="4"/><path d="M149 126v17a31 31 0 0 0 62 0v-17M180 174v26m-20 0h40" fill="none" stroke="#fff0c2" stroke-width="5" stroke-linecap="round"/><circle cx="285" cy="52" r="7" fill="#fff0c2"/><path d="m70 38 7 16 16 7-16 7-7 16-7-16-16-7 16-7z" fill="#fff0c2"/></svg>`,
  "false-trails": `<svg viewBox="0 0 360 280" role="img" aria-label="A winding path through a red mountain pass"><defs><linearGradient id="ftsky" x2="0" y2="1"><stop stop-color="#f5b66b"/><stop offset="1" stop-color="#b63c42"/></linearGradient></defs><rect width="360" height="280" fill="url(#ftsky)"/><circle cx="255" cy="68" r="39" fill="#ffe6a8"/><path d="M0 190 82 83l45 60 66-91 95 112 39-43 33 69v90H0z" fill="#85343f"/><path d="m0 218 94-78 55 53 73-75 138 95v67H0z" fill="#442c37"/><path d="M178 280c-17-48 32-55 15-89-13-26-44-29-23-62 11-18 31-24 38-43" fill="none" stroke="#f4d49b" stroke-width="19" stroke-linecap="round"/><path d="M178 280c-17-48 32-55 15-89-13-26-44-29-23-62 11-18 31-24 38-43" fill="none" stroke="#fff0c9" stroke-width="2" stroke-dasharray="5 10"/><path d="m35 216 19-44 20 44m-10-20v20m218-4 18-42 19 42m-10-18v18" fill="none" stroke="#22272c" stroke-width="7" stroke-linecap="round"/></svg>`,
  "rogue-kingdoms": `<svg viewBox="0 0 360 280" role="img" aria-label="A pirate ship sailing between island fortresses"><defs><linearGradient id="rksea" x2="0" y2="1"><stop stop-color="#8bc2bd"/><stop offset="1" stop-color="#286b79"/></linearGradient></defs><rect width="360" height="280" fill="url(#rksea)"/><circle cx="275" cy="55" r="32" fill="#f5d18d"/><path d="M0 205q40-18 80 0t80 0 80 0 80 0 80 0v75H0z" fill="#174d5b"/><path d="m28 210 46-58 43 58z" fill="#d4a76c"/><path d="m40 165 34-42 32 42z" fill="#3c6457"/><path d="M205 204h112l-20 30h-70z" fill="#332b31"/><path d="M252 70v132m0-122-52 83h52m4-68 48 68h-48" fill="none" stroke="#332b31" stroke-width="6"/><path d="M248 78q-44 8-43 76h43z" fill="#f5e7c7" stroke="#332b31" stroke-width="3"/><path d="M258 96q38 12 44 58h-44z" fill="#b6383b" stroke="#332b31" stroke-width="3"/><path d="M20 245q25-10 50 0t50 0 50 0 50 0 50 0 50 0 50 0" fill="none" stroke="#d2e8d7" stroke-width="3" opacity=".8"/></svg>`,
  threadline: `<svg viewBox="0 0 360 280" role="img" aria-label="A hero swinging between a city skyline"><defs><linearGradient id="thsky" x2="0" y2="1"><stop stop-color="#f8c875"/><stop offset="1" stop-color="#ed8c54"/></linearGradient></defs><rect width="360" height="280" fill="url(#thsky)"/><circle cx="275" cy="57" r="35" fill="#fff0c5"/><path d="M0 175h42v-58h35v58h29V91h42v84h26v-44h44v44h31v-75h40v75h31v105H0z" fill="#34414b"/><path d="M0 206h360" stroke="#f4b96a" stroke-width="4"/><path d="M182 22q-35 58-6 100t-18 65" fill="none" stroke="#fff3d4" stroke-width="3" stroke-dasharray="5 5"/><circle cx="176" cy="119" r="10" fill="#b52b32"/><path d="m176 129-13 27m13-27 18 18m-31-18-13 15m44 3 9 17" stroke="#f6d6a1" stroke-width="8" stroke-linecap="round"/><path d="M177 118 198 67" stroke="#fff3d4" stroke-width="3"/></svg>`
};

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

function renderFeatured() {
  const game = games.find(item => item.status === "ready" && item.playUrl);
  if (!game) {
    featured.hidden = true;
    return;
  }
  const art = document.createElement("div");
  art.className = "featured-art";
  art.innerHTML = artwork[game.artwork] || "";
  const copy = document.createElement("div");
  copy.className = "featured-copy";
  const meta = document.createElement("span");
  meta.className = "featured-meta";
  meta.textContent = "READY TO PLAY · " + game.category;
  const title = document.createElement("h3");
  title.textContent = game.title;
  const description = document.createElement("p");
  description.textContent = game.description;
  const link = makeLink("Open " + game.title, game.playUrl, "featured-play");
  copy.append(meta, title, description, link);
  featured.replaceChildren(art, copy);
}

function renderFilters() {
  filters.replaceChildren();
  categories.forEach(category => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter-button" + (category === activeCategory ? " active" : "");
    button.textContent = category;
    button.setAttribute("aria-pressed", String(category === activeCategory));
    button.addEventListener("click", () => {
      activeCategory = category;
      renderFilters();
      renderGames();
    });
    filters.append(button);
  });
}

function createGameCard(game, index) {
  const card = document.createElement("article");
  card.className = "game-card";
  card.style.setProperty("--delay", (index % 4) * 75 + "ms");

  const art = document.createElement("div");
  art.className = "game-art";
  art.style.setProperty("--art-bg", game.accent);
  art.innerHTML = artwork[game.artwork] || "";

  const body = document.createElement("div");
  body.className = "game-card-body";
  const meta = document.createElement("div");
  meta.className = "card-meta";
  const category = document.createElement("span");
  category.className = "card-category";
  category.textContent = game.category;
  const status = document.createElement("span");
  status.className = "status " + (game.status === "ready" ? "status-ready" : "status-wip");
  status.textContent = game.status === "ready" ? "Ready to play" : "In development";
  meta.append(category, status);

  const title = document.createElement("h3");
  title.textContent = game.title;
  const description = document.createElement("p");
  description.className = "game-description";
  description.textContent = game.description;
  const tags = document.createElement("div");
  tags.className = "game-details";
  (game.tags || []).slice(0, 3).forEach(tag => {
    const chip = document.createElement("span");
    chip.className = "game-tag";
    chip.textContent = tag;
    tags.append(chip);
  });

  const actions = document.createElement("div");
  actions.className = "card-actions";
  if (game.playUrl) {
    actions.append(makeLink("Play game", game.playUrl, "play-button"));
  } else {
    const pending = document.createElement("span");
    pending.className = "play-button disabled";
    pending.textContent = "Not released yet";
    actions.append(pending);
  }
  if (game.repoUrl) actions.append(makeLink("Project page", game.repoUrl, "details-link"));
  body.append(meta, title, description, tags, actions);
  card.append(art, body);
  return card;
}

function renderGames() {
  const query = searchInput.value.trim().toLowerCase();
  const visibleGames = games.filter(game => {
    const matchesCategory = activeCategory === "All games" || game.category === activeCategory;
    const searchable = [game.title, game.description, game.category, ...(game.tags || [])].join(" ").toLowerCase();
    return matchesCategory && searchable.includes(query);
  });
  grid.replaceChildren(...visibleGames.map(createGameCard));
  count.textContent = visibleGames.length + (visibleGames.length === 1 ? " game" : " games");
  emptyState.classList.toggle("hidden", visibleGames.length > 0);
}

searchInput.addEventListener("input", renderGames);
document.addEventListener("keydown", event => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
  if (event.key === "Escape" && document.activeElement === searchInput) searchInput.blur();
});
projectCount.textContent = String(games.length).padStart(2, "0");
renderFeatured();
renderFilters();
renderGames();