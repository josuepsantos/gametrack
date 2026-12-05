// IDs da Steam corrigidos e adicionados para títulos da biblioteca original.
steamCoverIds["Disco Elysium"] = 632470;
steamCoverIds["007 First Light"] = 3768760;
steamCoverIds["PRAGMATA"] = 3357650;
steamCoverIds["CONTROL Resonant"] = 3669870;

// Artes diretas para jogos cujo arquivo de capa não segue o padrão antigo
// library_600x900.jpg da Steam.
const gtCoverImageOverrides = {
  3768760:
    "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3768760/be65391533f072e79699be70ef2d47b7b2ac57ee/header_alt_assets_5.jpg?t=1796125511",
  3669870:
    "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3669870/1e0c76e4253d347bb1304c3f213570251d924edf/header.jpg?t=1795010502",
  3357650:
    "https://upload.wikimedia.org/wikipedia/commons/f/fb/Pragmata_cover.jpg",
  "007 first light":
    "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3768760/be65391533f072e79699be70ef2d47b7b2ac57ee/header_alt_assets_5.jpg?t=1796125511",
  "control resonant":
    "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3669870/1e0c76e4253d347bb1304c3f213570251d924edf/header.jpg?t=1795010502",
  pragmata:
    "https://upload.wikimedia.org/wikipedia/commons/f/fb/Pragmata_cover.jpg",
};

const GT_THEME_STORAGE_KEY = "gametrackThemeV4";
const GT_THEME_OPTIONS = ["auto", "light", "day", "night"];
function applyResolvedGameTheme(preference) {
  const systemDark = window.matchMedia?.(
    "(prefers-color-scheme: dark)",
  ).matches;
  document.documentElement.dataset.theme =
    preference === "auto" ? (systemDark ? "night" : "light") : preference;
  document.documentElement.dataset.themePreference = preference;
  const picker = document.getElementById("theme-select");
  if (picker) picker.value = preference;
}
function setGameTheme(theme) {
  const chosen = GT_THEME_OPTIONS.includes(theme) ? theme : "auto";
  applyResolvedGameTheme(chosen);
  try {
    localStorage.setItem(GT_THEME_STORAGE_KEY, chosen);
  } catch (e) {}
}
(function initGameTheme() {
  let saved = "auto";
  try {
    saved = localStorage.getItem(GT_THEME_STORAGE_KEY) || "auto";
  } catch (e) {}
  if (!GT_THEME_OPTIONS.includes(saved))
    saved = ["carbon", "mono", "slate", "forest", "ember", "ocean"].includes(
      saved,
    )
      ? "night"
      : "auto";
  applyResolvedGameTheme(saved);
  const media = window.matchMedia?.("(prefers-color-scheme: dark)");
  media?.addEventListener?.("change", () => {
    if (document.documentElement.dataset.themePreference === "auto")
      applyResolvedGameTheme("auto");
  });
})();

function gameCoverSources(g) {
  if (!g) return [];
  const sources = [];
  if (coverCache[g.title]) sources.push(coverCache[g.title]);
  if (g.coverUrl) sources.push(String(g.coverUrl).trim());
  const appId = String(g.steamAppId || steamCoverIds[g.title] || "");
  const normalizedTitle = String(g.title || "")
    .trim()
    .toLocaleLowerCase("pt-BR")
    .replace(/\s+/g, " ");
  const imageOverride =
    g.coverImageOverride ||
    gtCoverImageOverrides[appId] ||
    gtCoverImageOverrides[normalizedTitle];
  if (imageOverride) sources.push(String(imageOverride).trim());
  if (g.headerImage) sources.push(String(g.headerImage).trim());
  const id = g.steamAppId || steamCoverIds[g.title];
  if (id) {
    const cdns = [
      "https://cdn.cloudflare.steamstatic.com/steam/apps/",
      "https://cdn.akamai.steamstatic.com/steam/apps/",
    ];
    cdns.forEach((base) => {
      sources.push(base + id + "/library_600x900.jpg");
      sources.push(base + id + "/library_600x900_2x.jpg");
      sources.push(base + id + "/header.jpg");
      sources.push(base + id + "/capsule_616x353.jpg");
      sources.push(base + id + "/capsule_231x87.jpg");
    });
  }
  return [...new Set(sources.filter(Boolean))];
}
function gameImage(g) {
  return gameCoverSources(g)[0] || "";
}
function gameCinematicSources(g) {
  if (!g) return [];
  const sources = [];
  if (g.cinematicImageUrl) sources.push(String(g.cinematicImageUrl).trim());
  const appId = String(g.steamAppId || steamCoverIds[g.title] || "");
  if (appId) {
    for (const base of [
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/",
      "https://cdn.akamai.steamstatic.com/steam/apps/",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/",
    ])
      sources.push(
        `${base}${appId}/header.jpg`,
        `${base}${appId}/capsule_616x353.jpg`,
        `${base}${appId}/library_hero.jpg`,
      );
  }
  if (g.headerImage) sources.push(String(g.headerImage));
  if (g.coverUrl) sources.push(String(g.coverUrl));
  return [...new Set(sources.filter(Boolean))];
}
games.forEach((game) => {
  game.coverImageUrl = game.coverImageUrl || gameImage(game) || null;
  game.cinematicImageUrl =
    game.cinematicImageUrl || gameCinematicSources(game)[0] || null;
  game.imageSource =
    game.imageSource || (game.cinematicImageUrl ? "Steam Store" : null);
  game.imageAlt = game.imageAlt || `Cena de ${game.title}`;
});
async function fetchWikipediaGameCover(g) {
  if (!g) return "";
  if (coverCache[g.title]) return coverCache[g.title];
  const page =
    (typeof wikipediaGamePages !== "undefined" &&
      wikipediaGamePages[g.title]) ||
    g.title;
  try {
    const endpoint =
      "https://en.wikipedia.org/w/api.php?action=query&titles=" +
      encodeURIComponent(page) +
      "&prop=pageimages&format=json&pithumbsize=900&origin=*";
    const response = await fetch(endpoint, { mode: "cors" });
    if (!response.ok) throw new Error("Wikipedia request failed");
    const data = await response.json();
    const pages = Object.values(data.query?.pages || {});
    const source =
      pages.find((x) => x.thumbnail?.source)?.thumbnail?.source || "";
    if (source) coverCache[g.title] = source;
    return source;
  } catch (error) {
    return "";
  }
}
function gtFindGameForImage(img) {
  const direct =
    img.dataset.gameIndex ||
    img.closest("[data-game-index]")?.dataset.gameIndex;
  if (direct !== undefined && direct !== "" && games[Number(direct)])
    return games[Number(direct)];
  const row = img.closest(".backlog-row");
  if (row) {
    const match = (row.getAttribute("onclick") || "").match(
      /selectGame\((\d+)\)/,
    );
    if (match && games[Number(match[1])]) return games[Number(match[1])];
  }
  const alt = img.getAttribute("alt") || "";
  const title = alt.replace(/^Capa de\s*/i, "").trim();
  if (title) {
    const match = games.find((g) => g.title === title);
    if (match) return match;
  }
  if (img.id === "game-cover" && games[selected]) return games[selected];
  const dashboardActive = img.closest(".continue-art");
  if (dashboardActive) {
    const h = img
      .closest(".continue-card")
      ?.querySelector("h4")
      ?.textContent?.trim();
    if (h) return games.find((g) => g.title === h) || null;
  }
  return null;
}
function gtShowCoverFallback(img) {
  img.style.display = "none";
  const parent = img.parentElement;
  const fallback = parent?.querySelector(
    ".cover-initials,.backlog-cover-fallback,.continue-cover-fallback,.stat-cover-fallback,#cover-fallback",
  );
  if (fallback) {
    fallback.hidden = false;
    fallback.style.display = fallback.id === "cover-fallback" ? "flex" : "grid";
  }
}
async function handleGameCoverError(img, gameOrIndex) {
  if (!img || !img.isConnected) return;
  const g =
    typeof gameOrIndex === "number"
      ? games[gameOrIndex]
      : gameOrIndex || gtFindGameForImage(img);
  if (!g) {
    gtShowCoverFallback(img);
    return;
  }
  const sources = gameCoverSources(g);
  let attempt = Number(img.dataset.gtCoverAttempt || 0);
  // Tenta, em sequência, a capa vertical, a capa vertical alternativa e artes horizontais da Steam.
  if (attempt + 1 < sources.length) {
    img.dataset.gtCoverAttempt = String(attempt + 1);
    img.style.display = "block";
    img.src = sources[attempt + 1];
    return;
  }
  if (img.dataset.gtWikiResolved === "1") {
    gtShowCoverFallback(img);
    return;
  }
  if (img.dataset.gtWikiPending === "1") return;
  img.dataset.gtWikiPending = "1";
  const wiki = await fetchWikipediaGameCover(g);
  img.dataset.gtWikiPending = "0";
  if (wiki && img.isConnected) {
    img.dataset.gtWikiResolved = "1";
    img.style.display = "block";
    img.src = wiki;
    return;
  }
  gtShowCoverFallback(img);
}
function gtBindCoverImages(root = document) {
  if (!root || !root.querySelectorAll) return;
  root.querySelectorAll("img").forEach((img) => {
    if (img.dataset.gtCoverBound === "1") return;
    const g = gtFindGameForImage(img);
    if (!g) return;
    const parent = img.parentElement;
    if (
      parent?.classList.contains("backlog-row-art") &&
      !parent.querySelector(".backlog-cover-fallback")
    ) {
      const f = document.createElement("span");
      f.className = "backlog-cover-fallback";
      f.textContent = initials(g.title);
      parent.prepend(f);
    }
    if (
      parent?.classList.contains("continue-art") &&
      !parent.querySelector(".continue-cover-fallback")
    ) {
      const f = document.createElement("span");
      f.className = "continue-cover-fallback";
      f.textContent = initials(g.title);
      parent.prepend(f);
    }
    img.dataset.gtCoverBound = "1";
    // Remove onerror legados que escondiam a imagem antes de tentar fontes alternativas.
    img.removeAttribute("onerror");
    img.addEventListener("error", () => handleGameCoverError(img, g));
    const sources = gameCoverSources(g);
    const current = img.getAttribute("src") || "";
    let index = sources.findIndex((src) => src === current || src === img.src);
    img.dataset.gtCoverAttempt = String(Math.max(0, index));
    // Em imagens inseridas por HTML, o erro pode acontecer antes deste listener.
    // Detecta esse caso (comum em imagens já armazenadas no cache do navegador).
    if (img.complete && img.naturalWidth === 0) {
      img.dataset.gtCoverAttempt = String(Math.max(0, index));
      handleGameCoverError(img, g);
    }
  });
}
function loadCover(g) {
  const img = document.getElementById("game-cover"),
    fallback = document.getElementById("cover-fallback");
  if (!img || !fallback || !g) return;
  fallback.textContent = g.title;
  fallback.style.display = "flex";
  img.style.display = "none";
  img.removeAttribute("onerror");
  img.dataset.gtCoverBound = "1";
  img.dataset.gtCoverAttempt = "0";
  img.dataset.gtWikiResolved = "0";
  img.onload = () => {
    img.style.display = "block";
    fallback.style.display = "none";
  };
  img.onerror = () => handleGameCoverError(img, g);
  const source = gameImage(g);
  if (source) {
    img.src = source;
    img.style.display = "block";
  } else {
    handleGameCoverError(img, g);
  }
}

// Reaplica os handlers de capa após cada renderização de tela.
const gtRenderListV3Base = renderList;
renderList = function () {
  gtRenderListV3Base();
  gtBindCoverImages(document.getElementById("library-view"));
};
const gtRenderBacklogV3Base = renderBacklog;
renderBacklog = function () {
  gtRenderBacklogV3Base();
  gtBindCoverImages(document.getElementById("backlog-view"));
};
const gtRenderDashboardV3Base = renderDashboard;
renderDashboard = function () {
  gtRenderDashboardV3Base();
  gtBindCoverImages(document.getElementById("dashboard-view"));
};

function gtStatHighlightCard(g, label, detail) {
  if (!g) return "";
  const index = games.indexOf(g);
  if (index < 0) return "";
  const src = gameImage(g);
  return `<button type="button" class="stat-highlight" data-game-index="${index}" onclick="selectGame(${index})"><span class="stat-highlight-cover"><span class="stat-cover-fallback">${escapeHtml(initials(g.title))}</span>${src ? `<img src="${escapeHtml(src)}" alt="Capa de ${escapeHtml(g.title)}" loading="lazy" data-game-index="${index}">` : ""}</span><span class="stat-highlight-copy"><small>${escapeHtml(label)}</small><strong>${escapeHtml(g.title)}</strong><em>${escapeHtml(detail)}</em></span></button>`;
}
const gtRenderAnalyticsV3Base = renderAnalytics;
renderAnalytics = function () {
  gtRenderAnalyticsV3Base();
  const root = document.getElementById("stats-view");
  if (!root) return;
  const mostPlayed = games
    .filter((g) => totalHoursForGame(g) > 0)
    .sort((a, b) => totalHoursForGame(b) - totalHoursForGame(a))[0];
  const bestRated = games
    .filter((g) => Number(g.userRating) > 0)
    .sort(
      (a, b) =>
        Number(b.userRating) - Number(a.userRating) ||
        totalHoursForGame(b) - totalHoursForGame(a),
    )[0];
  const recentCompleted = games
    .filter((g) => status(g) === "Zerado")
    .map((g) => ({
      g,
      date:
        [
          ...(g.completionHistory || []).map((x) => x.date || ""),
          g.completionDate || "",
        ]
          .filter(Boolean)
          .sort()
          .slice(-1)[0] || "",
    }))
    .sort((a, b) => b.date.localeCompare(a.date))[0]?.g;
  const nextBacklog = games
    .filter((g) => status(g) === "Não iniciado")
    .sort(
      (a, b) =>
        ({ Alta: 0, Média: 1, Baixa: 2 })[priorityOf(a)] -
          { Alta: 0, Média: 1, Baixa: 2 }[priorityOf(b)] ||
        gtParseHours(a.campaign) - gtParseHours(b.campaign),
    )[0];
  const items = [];
  const used = new Set();
  const add = (g, label, detail) => {
    if (g && !used.has(g.title)) {
      used.add(g.title);
      items.push(gtStatHighlightCard(g, label, detail));
    }
  };
  add(
    mostPlayed,
    "MAIS TEMPO REGISTRADO",
    format(totalHoursForGame(mostPlayed || {})) + " jogadas",
  );
  add(
    bestRated,
    "MELHOR AVALIADO",
    bestRated ? `${bestRated.userRating}/5 na sua avaliação` : "",
  );
  add(
    recentCompleted,
    "CONCLUSÃO MAIS RECENTE",
    recentCompleted?.completionDate
      ? `Concluído em ${formatDate(recentCompleted.completionDate)}`
      : "Jogo concluído",
  );
  add(
    nextBacklog,
    "PRÓXIMO DO BACKLOG",
    nextBacklog
      ? `Prioridade ${priorityOf(nextBacklog).toLowerCase()} · ${nextBacklog.campaign || "Duração a confirmar"}`
      : "",
  );
  if (items.length) {
    root.insertAdjacentHTML(
      "beforeend",
      `<div class="stat-highlights-heading"><div><h3>Jogos em destaque</h3><p>Atalhos visuais para os títulos que mais contam na sua jornada.</p></div></div><div class="stat-highlights">${items.join("")}</div>`,
    );
    gtBindCoverImages(root);
  }
};

// Renderiza novamente as telas que já foram criadas antes desta camada complementar.
gtBindCoverImages(document);
renderAnalytics();
