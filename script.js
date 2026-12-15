const GAMES = [
  {
    id:"jag", title:"JaG", category:"Mini-games", status:"available", statusLabel:"PLAYABLE",
    format:"Browser mini-game collection", tagline:"Joy and Gibbering",
    short:"A playful collection of strange little challenges, quick experiments, and games best shared with friends.",
    description:"JaG is a growing arcade of browser experiments. Speak a phrase backwards in Re-Gibber, then try the classic Time Warp Scan camera effect. It is built for quick rounds, silly results, and passing the keyboard around.",
    tags:["Party","Arcade","Camera","Microphone"], actionLabel:"Play JaG",
    playUrl:"https://captainbensword.github.io/JaG/", repoUrl:"https://github.com/CaptainBensword/JaG",
    features:[["Re-Gibber","Hear a phrase, say it backwards, and compare your attempt."],["Time Warp Scan","Use a moving scan line to create the familiar stretched-camera effect."],["Quick rounds","Small experiments that are easy to jump into without a long setup."]]
  },
  {
    id:"false-trails", title:"False Trails", category:"Adventure", status:"building", statusLabel:"IN DEVELOPMENT",
    format:"First-person fantasy RPG", tagline:"The road never tells the whole story.",
    short:"A first-person fantasy RPG set in a world of villages, distant roads, and stories worth uncovering.",
    description:"Begin in a living market village, meet the people who call it home, and venture beyond the familiar roads. False Trails is being built as a full fantasy RPG, with exploration, encounters, and a long journey toward earning the title of DungeonLord.",
    tags:["Fantasy","RPG","Exploration","First-person"], repoUrl:"https://github.com/CaptainBensword/False-Trail",
    features:[["A world to explore","Start with a market village and follow its roads out into the wider fantasy world."],["People and places","Discover local stories through the villagers, shops, landmarks, and places you visit."],["Earn your title","The long-term goal is to grow from a newcomer into a DungeonLord."]]
  },
  {
    id:"rogue-kingdoms", title:"Rogue Kingdoms", category:"Strategy", status:"tabletop", statusLabel:"TABLETOP GAME",
    format:"Pirate-fantasy strategy board game", tagline:"Build. Defend. Conquer.",
    short:"A territory-control strategy game across the Shattered Isles. Expand your kingdom, claim outposts, and command your forces.",
    description:"Rogue Kingdoms is a pirate-fantasy tabletop strategy game. Players compete across the Shattered Isles, capturing outposts, commanding armies, and building a kingdom that can hold its ground. The rules and learning site are available online.",
    tags:["Tabletop","Strategy","Pirates","Kingdoms"], actionLabel:"Read the rules",
    playUrl:"https://captainbensword.github.io/roguekingdoms/", repoUrl:"https://github.com/CaptainBensword/roguekingdoms",
    features:[["Claim territory","Capture outposts and turn scattered islands into a connected kingdom."],["Command your forces","Position armies carefully and protect the places that matter."],["Compete for the lead","Build your score through expansion, control, and smart decisions."]]
  },
  {
    id:"threadline", title:"Threadline", category:"Action", status:"available", statusLabel:"PLAYABLE",
    format:"3D traversal adventure", tagline:"Find the line. Weave the way.",
    short:"A 3D traversal game with two different routes through a broken world: rooftop momentum or bridges woven between floating islands.",
    description:"Threadline now has two ways through. City Run Classic is the original rooftop traversal game: build speed, zip toward anchors, and collect the relays. The Loom is a new floating-island adventure where you choose two glowing anchors, weave a bridge between them, and walk the thread to reach the next island.",
    tags:["3D","Traversal","Movement","Exploration"], actionLabel:"Play Threadline",
    playUrl:"https://captainbensword.github.io/MolesGoHome/", repoUrl:"https://github.com/CaptainBensword/MolesGoHome",
    features:[["City Run Classic","Build momentum across a rooftop city, zip between anchors, and recover five relays."],["The Loom","Connect floating islands by choosing two anchors and weaving a glowing bridge between them."],["Two ways through","One focuses on speed and rooftop movement; the other is about planning a route and making your own path."]]
  }
];

const icon = {
  "false-trails": '<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="31"/><circle cx="40" cy="40" r="23" class="dash"/><path d="M40 5v13m0 44v13M5 40h13m44 0h13"/><path d="m40 18 7 22-7 7-7-7 7-22Z" class="accent"/><path d="M40 63c-12-10-9-18 2-25 10-7 12-13 4-20" class="road"/></svg>',
  "rogue-kingdoms": '<svg viewBox="0 0 80 80" aria-hidden="true"><path d="m40 8 7 13 15-7-4 17 14 9-17 4-3 17-13-13-14 11 3-17-16-7 17-4 7-23Z" class="accent"/><path d="M12 57q12-7 24 0t24 0 8 0v14H12Z" class="sea"/><path d="M23 53h35l-7 10H30l-7-10Zm17-28v28m0-22L27 49m13-20 13 20" class="ship"/></svg>',
  "threadline": '<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="62" cy="17" r="9" class="sun"/><path d="M5 61h11V42h12v19h8V31h13v30h8V43h12v18h6v13H5Z" class="city"/><path d="M8 4c7 21 24 24 37 35s18 18 15 29" class="thread"/><circle cx="44" cy="38" r="3" class="sun"/><path d="m44 42-5 9 8 5 6-8m-14 3-7 9m7-9 2 10 8 6" class="person"/></svg>'
};

function artMarkup(game) {
  if (game.id === "jag") return '<div class="cover-art art-jag"><div class="jag-burst"></div><img src="https://raw.githubusercontent.com/CaptainBensword/JaG/main/assets/jag-logo.svg" alt="JaG logo" loading="lazy"><span class="art-caption">JOY AND GIBBERING</span></div>';
  if (game.id === "false-trails") return '<div class="cover-art art-false"><span class="art-caption">THE ROAD GOES ON</span></div>';
  if (game.id === "threadline") return '<div class="cover-art art-thread"><div class="thread-scene"><svg viewBox="0 0 600 260" aria-hidden="true"><path d="M0 216h45v-94h65v94h28V88h84v128h35V54h79v162h28v-98h73v98h30V76h87v140h46v44H0Z" fill="#122b3a"/><path d="M0 216h45v-94h65v94h28V88h84v128h35V54h79v162h28v-98h73v98h30V76h87v140h46" fill="none" stroke="#5eb3b6" stroke-width="3"/><path d="M220 0c32 42 77 45 121 73 44 28 63 68 47 116" fill="none" stroke="#b7f3e9" stroke-width="3" stroke-dasharray="7 8"/><circle cx="342" cy="82" r="7" fill="#f2bc73"/><path d="m342 91-10 27 16 12 14-19m-27 8-17 20m17-20 4 27 15 13" fill="none" stroke="#f2bc73" stroke-width="8" stroke-linecap="round"/></svg></div><span class="art-caption">KEEP YOUR MOMENTUM</span></div>';
  return '<div class="cover-art art-rogue"><div class="rogue-scene"><svg viewBox="0 0 600 260" aria-hidden="true"><path d="M0 0h600v260H0Z" fill="#164959"/><path d="M0 46q60-22 120 0t120 0 120 0 120 0 120 0" fill="none" stroke="#a8d2c5" stroke-width="3" opacity=".55"/><path d="m50 204 40-84 54-23 62 36 9 71Zm330-94 53-66 75 29 36 72-47 49-85-20Z" fill="#cbb483" stroke="#f0ddb1" stroke-width="4"/><path d="m94 119 45-21 28 26-25 23zM432 86l42-20 27 31-37 29z" fill="#4d765a"/><g transform="translate(214 15)"><path d="M88 15v159" stroke="#f3e7c9" stroke-width="7"/><path d="M82 24Q17 35 26 143h56Z" fill="#f4e7ca" stroke="#2a3038" stroke-width="5"/><path d="M96 43q65 21 72 100H96Z" fill="#b9333d" stroke="#2a3038" stroke-width="5"/><path d="M24 178h150l-24 32H54Z" fill="#272a32" stroke="#e5c78b" stroke-width="4"/></g><path d="M0 224q80-18 160 0t160 0 160 0 120 0" fill="none" stroke="#c6e4d7" stroke-width="4"/></svg></div><span class="art-caption">THE SHATTERED ISLES</span></div>';
}

function makeLink(label, href, className, external) {
  const a = document.createElement("a");
  a.className = className;
  a.href = href;
  a.textContent = label;
  if (external) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
  return a;
}

function makeCard(game, index) {
  const card = document.createElement("article");
  card.className = "game-card reveal";
  card.style.setProperty("--delay", (index * 80) + "ms");
  const cover = document.createElement("div");
  cover.className = "game-cover";
  cover.innerHTML = artMarkup(game);
  if (game.id !== "jag") {
    const mark = document.createElement("span");
    mark.className = "game-mark mark-" + game.id;
    mark.innerHTML = icon[game.id];
    cover.append(mark);
  }
  const content = document.createElement("div");
  content.className = "card-body";
  const meta = document.createElement("div");
  meta.className = "card-meta";
  const category = document.createElement("span");
  category.textContent = game.category;
  const status = document.createElement("span");
  status.className = "status status-" + game.status;
  status.textContent = game.statusLabel;
  meta.append(category, status);
  const title = document.createElement("h3");
  title.textContent = game.title;
  const desc = document.createElement("p");
  desc.className = "card-description";
  desc.textContent = game.short;
  const tags = document.createElement("div");
  tags.className = "tags";
  game.tags.slice(0,3).forEach(label => { const tag=document.createElement("span"); tag.textContent=label; tags.append(tag); });
  const actions = document.createElement("div");
  actions.className = "card-actions";
  actions.append(makeLink("View page", "games/" + game.id + "/", "card-link", false));
  if (game.playUrl) actions.append(makeLink(game.id === "rogue-kingdoms" ? "Read rules ↗" : "Play ↗", game.playUrl, "card-play", true));
  else actions.append(makeLink("Project ↗", game.repoUrl, "card-play", true));
  content.append(meta,title,desc,tags,actions);
  card.append(cover,content);
  return card;
}

function setupHome() {
  const grid = document.querySelector("#game-grid");
  const search = document.querySelector("#game-search");
  const filters = document.querySelector("#filters");
  const count = document.querySelector("#result-count");
  const empty = document.querySelector("#empty-state");
  const options = [{label:"All games",value:"all"},{label:"Playable",value:"available"},{label:"In development",value:"building"},{label:"Tabletop",value:"tabletop"}];
  let active = "all";

  function renderFilters() {
    filters.replaceChildren();
    options.forEach(option => {
      const button=document.createElement("button");
      button.type="button";
      button.className="filter" + (active===option.value ? " selected" : "");
      button.textContent=option.label;
      button.setAttribute("aria-pressed",String(active===option.value));
      button.addEventListener("click",()=>{active=option.value;renderFilters();renderGames();});
      filters.append(button);
    });
  }
  function renderGames() {
    const term=search.value.trim().toLowerCase();
    const visible=GAMES.filter(game => (active==="all" || game.status===active) && [game.title,game.category,game.tagline,game.short,game.description,...game.tags].join(" ").toLowerCase().includes(term));
    grid.replaceChildren(...visible.map(makeCard));
    count.textContent=visible.length + (visible.length===1 ? " game" : " games");
    empty.classList.toggle("hidden",visible.length!==0);
    watchReveals(grid);
  }
  search.addEventListener("input",renderGames);
  document.addEventListener("keydown",event=>{
    if(event.key==="/" && !["INPUT","TEXTAREA"].includes(document.activeElement.tagName)){event.preventDefault();search.focus();}
    if(event.key==="Escape" && document.activeElement===search){search.value="";search.blur();renderGames();}
  });
  const sideLinks=[...document.querySelectorAll(".side-link")];
  const sections=sideLinks.map(link=>document.querySelector(link.getAttribute("href"))).filter(Boolean);
  if("IntersectionObserver" in window){
    const navObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting) sideLinks.forEach(link=>link.classList.toggle("active",link.getAttribute("href")==="#"+entry.target.id));
    }),{rootMargin:"-25% 0px -65% 0px"});
    sections.forEach(section=>navObserver.observe(section));
  }
  renderFilters();renderGames();
}

function setupDetail() {
  const game=GAMES.find(item=>item.id===document.body.dataset.game);
  if(!game){window.location.replace("../../");return;}
  document.title=game.title+" — Glen";
  document.querySelector('meta[name="description"]').content=game.short;
  const title=document.querySelector("#detail-title");
  title.textContent=game.title;
  document.querySelector("#detail-meta").textContent=game.category.toUpperCase()+"  /  "+game.statusLabel;
  document.querySelector("#detail-tagline").textContent=game.tagline;
  document.querySelector("#detail-description").textContent=game.description;
  const mark=document.querySelector("#detail-mark");
  if(game.id==="jag"){mark.innerHTML='<img src="https://raw.githubusercontent.com/CaptainBensword/JaG/main/assets/jag-logo.svg" alt="JaG logo" class="jag-detail-mark">';}
  else mark.innerHTML=icon[game.id];
  const scene=document.querySelector("#detail-scene");
  scene.className="detail-scene detail-scene-"+game.id;
  if(game.id==="threadline") scene.innerHTML='<svg viewBox="0 0 800 430" aria-hidden="true"><path d="M0 330h70V182h92v148h48V120h128v210h55V77h125v253h62V152h96v178h75V98h102v332H0Z" fill="#102738"/><path d="M0 330h70V182h92v148h48V120h128v210h55V77h125v253h62V152h96v178h75V98h102" fill="none" stroke="#5ca9ad" stroke-width="5"/><path d="M175 0c43 71 115 78 183 125s91 91 70 174" fill="none" stroke="#b6f4e9" stroke-width="5" stroke-dasharray="12 12"/><circle cx="359" cy="123" r="10" fill="#f2bd76"/></svg>';
  else if(game.id==="rogue-kingdoms") scene.innerHTML=artMarkup(game);
  else if(game.id==="false-trails") scene.classList.add("scene-false");
  else scene.innerHTML='<img src="https://raw.githubusercontent.com/CaptainBensword/JaG/main/assets/jag-logo.svg" alt="">';
  const actions=document.querySelector("#detail-actions");
  if(game.playUrl) actions.append(makeLink(game.actionLabel||"Open game",game.playUrl,"button button-primary",true));
  else {const note=document.createElement("span");note.className="state-note";note.textContent="This project is still being built";actions.append(note);}
  actions.append(makeLink("View on GitHub",game.repoUrl,"button button-outline",true));
  const facts=document.querySelector("#detail-facts");
  [["Status",game.statusLabel],["Format",game.format],["Genre",game.category]].forEach(([label,value])=>{
    const item=document.createElement("div");item.className="fact";
    const caption=document.createElement("span");caption.textContent=label;
    const data=document.createElement("strong");data.textContent=value;
    item.append(caption,data);facts.append(item);
  });
  const featureHost=document.querySelector("#detail-features");
  game.features.forEach((feature,index)=>{
    const article=document.createElement("article");article.className="feature reveal";
    const num=document.createElement("span");num.className="feature-number";num.textContent="0"+(index+1);
    const heading=document.createElement("h3");heading.textContent=feature[0];
    const text=document.createElement("p");text.textContent=feature[1];
    article.append(num,heading,text);featureHost.append(article);
  });
  const more=document.querySelector("#more-games");
  GAMES.filter(item=>item.id!==game.id).forEach(item=>more.append(makeLink(item.title,"../"+item.id+"/","more-link",false)));
}

let observer;
function watchReveals(root=document){
  const targets=root.querySelectorAll(".reveal:not(.shown)");
  if(!("IntersectionObserver" in window)){targets.forEach(item=>item.classList.add("shown"));return;}
  if(!observer) observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add("shown");observer.unobserve(entry.target);}
  }),{threshold:.12,rootMargin:"0px 0px -24px 0px"});
  targets.forEach(target=>observer.observe(target));
}

if(document.body.dataset.view==="detail") setupDetail(); else setupHome();
watchReveals();