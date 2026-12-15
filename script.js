import { games } from "./games.js";

const grid = document.querySelector("#game-grid");
const searchInput = document.querySelector("#game-search");
const filters = document.querySelector("#category-filters");
const count = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
const progressList = document.querySelector("#progress-list");

const filterOptions = [
  { label: "All games", value: "all" },
  { label: "Ready to play", value: "available" },
  { label: "In development", value: "building" },
  { label: "Tabletop", value: "tabletop" },
  ...[...new Set(games.map(game => game.category))].map(category => ({ label: category, value: category }))
];
let activeFilter = "all";

const art = {
  threadline: `<svg viewBox="0 0 720 360" role="img" aria-label="Threadline city rooftops at sunset"><defs><linearGradient id="thread-sky" x2="0" y2="1"><stop stop-color="#102c40"/><stop offset=".65" stop-color="#226077"/><stop offset="1" stop-color="#ff9967"/></linearGradient><linearGradient id="thread-glow" x2="0" y2="1"><stop stop-color="#ffd28b"/><stop offset="1" stop-color="#ff7f68"/></linearGradient></defs><rect width="720" height="360" fill="url(#thread-sky)"/><circle cx="548" cy="95" r="58" fill="url(#thread-glow)" opacity=".9"/><path d="M0 270 78 228 125 247 192 185 260 237 317 170 372 218 446 154 512 226 581 185 720 251V360H0Z" fill="#152d3b"/><path d="M0 296h52v-105h77v105h39V214h68v82h45V175h81v121h46v-83h79v83h42V208h69v88h40v-52h82v116H0Z" fill="#091c2b"/><g fill="#f7b16f" opacity=".82"><path d="M71 214h11v16H71zm28 0h11v16H99zm112 16h11v17h-11zm25 0h11v17h-11zm75-34h12v16h-12zm24 0h12v16h-12zm108 15h12v17h-12zm24 0h12v17h-12zm100 12h12v17h-12zm25 0h12v17h-12z"/></g><path d="M400 0c-23 55-48 88-72 117s-34 43-28 74 38 40 48 60" fill="none" stroke="#b6f0ff" stroke-width="3" stroke-dasharray="7 7" opacity=".9"/><path d="M355 168c-14-16-14-34 1-44 15-11 33-2 33 16v14l18 18-10 11-20-16-5 27-18-4 1-22z" fill="#e8f4ef"/><path d="m353 170-23 20-16-5m59 8 20 18m-52-27-18 33" stroke="#e8f4ef" stroke-width="10" stroke-linecap="round"/><path d="M0 323q88-16 176 0t176 0 176 0 192 0" fill="none" stroke="#57cbe1" stroke-width="3" opacity=".6"/></svg>`,
  "false-trails": `<svg viewBox="0 0 720 360" role="img" aria-label="A winding trail through a mountain forest"><defs><linearGradient id="trail-sky" x2="0" y2="1"><stop stop-color="#482532"/><stop offset=".62" stop-color="#b34c4b"/><stop offset="1" stop-color="#ed9b67"/></linearGradient></defs><rect width="720" height="360" fill="url(#trail-sky)"/><circle cx="530" cy="92" r="53" fill="#f5b66e"/><path d="m0 255 110-135 75 82 116-155 120 177 88-101 112 145v92H0Z" fill="#663442"/><path d="m0 288 130-101 94 45 107-109 125 140 101-83 163 96v84H0Z" fill="#302b36"/><path d="M360 360c-24-54 69-66 39-112-23-34-78-40-53-83 14-25 49-32 58-64" fill="none" stroke="#f6d6a2" stroke-width="30" stroke-linecap="round"/><path d="M360 360c-24-54 69-66 39-112-23-34-78-40-53-83 14-25 49-32 58-64" fill="none" stroke="#fff1cf" stroke-width="3" stroke-dasharray="8 14" stroke-linecap="round"/><g fill="#171f29"><path d="m40 275 24-75 24 75zm14-30h20v30H54zm72 47 27-87 27 87zm16-34h22v34h-22zm406 15 26-82 26 82zm15-35h22v35h-22zm73 55 22-68 22 68z"/></g><path d="M84 360 126 265m-42 95 68-55m360 55-20-95m20 95 61-70" stroke="#b9a07e" stroke-width="4" opacity=".5"/></svg>`,
  "rogue-kingdoms": `<svg viewBox="0 0 720 360" role="img" aria-label="A map of islands and a sailing ship"><defs><linearGradient id="kingdom-sea" x2="0" y2="1"><stop stop-color="#9bc9c4"/><stop offset="1" stop-color="#367d85"/></linearGradient></defs><rect width="720" height="360" fill="url(#kingdom-sea)"/><path d="M0 55q60-24 120 0t120 0 120 0 120 0 120 0 120 0" fill="none" stroke="#d4eee0" stroke-width="3" opacity=".5"/><path d="M0 295q75-32 150 0t150 0 150 0 150 0 120 0" fill="none" stroke="#d4eee0" stroke-width="3" opacity=".55"/><path d="m58 290 43-80 59-20 65 40 11 70zM456 104l47-53 75 23 23 72-46 59-83-18z" fill="#d8bc82" stroke="#34535b" stroke-width="5"/><path d="m92 210 42-35 26 28-24 23zM498 84l39-21 35 30-37 36z" fill="#496e52"/><g transform="translate(255 70)"><path d="M105 25v177" stroke="#302d33" stroke-width="8"/><path d="M99 34Q18 40 28 160h71z" fill="#f3e8cc" stroke="#302d33" stroke-width="5"/><path d="M111 58q77 25 84 103h-84z" fill="#bb343b" stroke="#302d33" stroke-width="5"/><path d="M28 205h184l-33 45H63z" fill="#302d33"/><path d="M23 257q93 24 198 0" fill="none" stroke="#f5e4c7" stroke-width="5" stroke-linecap="round"/></g><path d="M112 92q56 24 112 0t112 0 112 0 112 0" fill="none" stroke="#d7eee4" stroke-width="2" stroke-dasharray="5 10" opacity=".8"/><path d="M588 211 600 174l12 37 37 12-37 12-12 37-12-37-37-12z" fill="#f2d38b" stroke="#34535b" stroke-width="3"/></svg>`
};

const gameArt = (game) => {
  if (game.art === "jag") {
    return `<div class="cover-cover jag-cover"><img src="https://raw.githubusercontent.com/CaptainBensword/JaG/main/assets/jag-logo.svg" alt="JaG logo" loading="lazy"><span class="cover-label">JOY AND GIBBERING</span></div>`;
  }
  if (game.art === "rogue-kingdoms") {
    return `<div class="cover-cover rogue-cover">${art[game.art]}<img src="https://raw.githubusercontent.com/CaptainBensword/roguekingdoms/main/assets/rogue-kingdoms-emblem.svg" alt="Rogue Kingdoms crowned emblem" loading="lazy"><span class="cover-label">THE SHATTERED ISLES</span></div>`;
  }
  return `<div class="cover-cover" style="--cover-bg:${game.coverColor}">${art[game.art]}<span class="cover-label">${game.title}</span></div>`;
};

function safeExternalLink(label, href, className) {
  const link = document.createElement("a");
  link.className = className;
  link.textContent = label;
  link.href = href;
  if (/^https?:/.test(href)) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
  return link;
}

function renderFilters() {
  filters.replaceChildren();
  filterOptions.forEach(option => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter-button" + (activeFilter === option.value ? " active" : "");
    button.textContent = option.label;
    button.setAttribute("aria-pressed", String(activeFilter === option.value));
    button.addEventListener("click", () => {
      activeFilter = option.value;
      renderFilters();
      renderGames();
    });
    filters.append(button);
  });
}

function createCard(game, index) {
  const card = document.createElement("article");
  card.className = "game-card";
  card.style.setProperty("--delay", (index % 4) * 70 + "ms");

  const cover = document.createElement("div");
  cover.className = "game-cover";
  cover.style.setProperty("--cover-bg", game.coverColor);
  cover.innerHTML = gameArt(game);

  const body = document.createElement("div");
  body.className = "game-card-body";

  const meta = document.createElement("div");
  meta.className = "card-meta";
  const category = document.createElement("span");
  category.textContent = game.category;
  const status = document.createElement("span");
  status.className = "game-status " + game.status;
  status.textContent = game.statusLabel;
  meta.append(category, status);

  const title = document.createElement("h3");
  title.textContent = game.title;
  const description = document.createElement("p");
  description.className = "game-description";
  description.textContent = game.description;

  const bottom = document.createElement("div");
  bottom.className = "card-bottom";
  const tags = document.createElement("div");
  tags.className = "game-tags";
  game.tags.slice(0,3).forEach(tag => {
    const chip = document.createElement("span");
    chip.className = "game-tag";
    chip.textContent = tag;
    tags.append(chip);
  });
  bottom.append(tags);

  const links = document.createElement("div");
  links.className = "card-links";
  if (game.playUrl) {
    links.append(safeExternalLink(game.actionLabel, game.playUrl, "card-link"));
  }
  if (game.repoUrl) {
    const label = game.playUrl ? "Project page" : game.actionLabel;
    links.append(safeExternalLink(label, game.repoUrl, "repo-link"));
  }
  bottom.append(links);
  body.append(meta,title,description,bottom);
  card.append(cover,body);
  return card;
}

function renderGames() {
  const query = searchInput.value.trim().toLowerCase();
  const shown = games.filter(game => {
    const matchText = [game.title,game.category,game.description,...game.tags].join(" ").toLowerCase().includes(query);
    const matchFilter = activeFilter === "all"
      || (activeFilter === "available" && game.status === "available")
      || (activeFilter === "building" && game.status === "building")
      || (activeFilter === "tabletop" && game.status === "tabletop")
      || game.category === activeFilter;
    return matchText && matchFilter;
  });
  grid.replaceChildren(...shown.map(createCard));
  count.textContent = shown.length + (shown.length === 1 ? " project" : " projects");
  emptyState.classList.toggle("hidden", shown.length > 0);
}

function renderProgress() {
  const building = games.filter(game => game.status === "building");
  progressList.replaceChildren(...building.map((game,index) => {
    const row = document.createElement("article");
    row.className = "progress-item";
    const number = document.createElement("span");
    number.className = "progress-number";
    number.textContent = String(index+1).padStart(2,"0");
    const info = document.createElement("div");
    info.className = "progress-info";
    const title = document.createElement("strong");
    title.textContent = game.title;
    const description = document.createElement("span");
    description.textContent = game.description;
    info.append(title,description);
    const state = document.createElement("span");
    state.className = "progress-state";
    state.textContent = game.statusLabel;
    row.append(number,info,state);
    return row;
  }));
}

searchInput.addEventListener("input",renderGames);
document.addEventListener("keydown",event => {
  const tag = document.activeElement?.tagName;
  if (event.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA") {
    event.preventDefault();
    searchInput.focus();
  }
  if (event.key === "Escape" && document.activeElement === searchInput) searchInput.blur();
});
renderFilters();
renderGames();
renderProgress();