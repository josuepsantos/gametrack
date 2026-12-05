// Camada funcional complementar: sessões, metas, recomendação e avaliação pessoal.
const GT_GOALS_KEY = "gametrackGoalsV2";
let gtGoals = { yearlyCompletions: 12, weeklyHours: 5 };
try {
  gtGoals = {
    ...gtGoals,
    ...JSON.parse(localStorage.getItem(GT_GOALS_KEY) || "{}"),
  };
} catch (e) {}
let gtBacklogTime = "todos",
  gtBacklogPlatform = "todas",
  gtActivityFilter = "todas";
function gtSaveGoals() {
  try {
    localStorage.setItem(GT_GOALS_KEY, JSON.stringify(gtGoals));
  } catch (e) {}
}
function gtSessionList() {
  return games
    .flatMap((g, gi) =>
      (Array.isArray(g.sessionLog) ? g.sessionLog : []).map((s, si) => ({
        ...s,
        gameTitle: g.title,
        gameIndex: gi,
        sessionIndex: si,
      })),
    )
    .sort(
      (a, b) =>
        (b.date || "").localeCompare(a.date || "") ||
        (b.createdAt || 0) - (a.createdAt || 0),
    );
}
function gtParseHours(text) {
  const match = String(text || "").match(/[\d]+(?:[,.][\d]+)?/);
  return match ? Number(match[0].replace(",", ".")) : 0;
}
function gtDateToday() {
  return localISODate();
}
function gtStartOfWeek(d = new Date()) {
  const date = new Date(d);
  const day = (date.getDay() + 6) % 7;
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() - day);
  return date;
}
function gtWeeklyHours() {
  const start = gtStartOfWeek();
  const startISO = new Date(start.getTime() - start.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
  return gtSessionList()
    .filter((s) => s.date >= startISO)
    .reduce((sum, s) => sum + (Number(s.minutes) || 0) / 60, 0);
}
function gtYearCompletions() {
  const year = String(new Date().getFullYear());
  return games.reduce((sum, g) => {
    const history = Array.isArray(g.completionHistory)
      ? g.completionHistory
      : [];
    const firstDate = history[0]?.date || g.completionDate || "";
    return sum + (String(firstDate).startsWith(year) ? 1 : 0);
  }, 0);
}
function gtSessionTypeName(type) {
  return type === "extra"
    ? "Conteúdo extra"
    : type === "replay"
      ? "Rejogada"
      : "Campanha principal";
}
function gtSessionIcon(type) {
  return type === "extra" ? "✦" : type === "replay" ? "↻" : "▶";
}
function gtFormatDateShort(value) {
  if (!value) return "Data não informada";
  const [y, m, d] = value.split("-");
  return `${d}/${m}/${y}`;
}
function gtModal(content, id = "gt-modal") {
  document.getElementById(id)?.remove();
  const wrap = document.createElement("div");
  wrap.id = id;
  wrap.className = "hours-modal-backdrop";
  wrap.innerHTML = content;
  wrap.addEventListener("click", (e) => {
    if (e.target === wrap) wrap.remove();
  });
  document.body.appendChild(wrap);
  return wrap;
}
function gtCloseModal(id = "gt-modal") {
  document.getElementById(id)?.remove();
}
function gtRefresh() {
  save();
  renderStats();
  if (currentPage === "dashboard") renderDashboard();
  if (currentPage === "library") renderList();
  if (currentPage === "backlog") renderBacklog();
  if (currentPage === "discover") renderDiscovery();
  if (currentPage === "stats") renderAnalytics();
  if (currentPage === "activity") renderActivity();
  if (document.getElementById("detail-view")?.classList.contains("active"))
    renderDetail();
}
function logSession(index = selected) {
  const g = games[index];
  if (!g) return;
  const history = Array.isArray(g.completionHistory) ? g.completionHistory : [];
  const canExtra = history.length > 0;
  const canReplay = history.length > 0;
  const defaultType =
    status(g) === "Fazendo extras"
      ? "extra"
      : status(g) === "Rejogando"
        ? "replay"
        : history.length
          ? "extra"
          : "campaign";
  const opts = [];
  if (!history.length)
    opts.push(
      `<option value="campaign" ${defaultType === "campaign" ? "selected" : ""}>Campanha principal
        </option>`,
    );
  if (canExtra)
    opts.push(
      `<option value="extra" ${defaultType === "extra" ? "selected" : ""}>Conteúdo extra / 100%
        </option>`,
    );
  if (canReplay)
    opts.push(
      `<option value="replay" ${defaultType === "replay" ? "selected" : ""}>Rejogada
        </option>`,
    );
  gtModal(
    `<div class="hours-modal" role="dialog" aria-modal="true" aria-labelledby="gt-session-title">
      <button class="hours-modal-close" type="button" onclick="gtCloseModal()">×
      </button>
      <div class="hours-modal-kicker">DIÁRIO DE JOGO
      </div>
      <h3 id="gt-session-title">Registrar sessão
      </h3>
      <p>Adicione o tempo desta jogatina. O GameTrack atualiza o total do jogo e seu histórico de atividade.
      </p>
      <form id="gt-session-form">
      <div class="gt-modal-grid">
      <div class="gt-form-field full">
      <label>Jogo
      </label>
      <input value="${escapeHtml(g.title)}" disabled>
      </div>
      <div class="gt-form-field">
      <label for="gt-session-type">Tipo de sessão
      </label>
      <select id="gt-session-type">${opts.join("")}
      </select>
      </div>
      <div class="gt-form-field">
      <label for="gt-session-date">Data
      </label>
      <input id="gt-session-date" type="date" value="${gtDateToday()}" required>
      </div>
      <div class="gt-form-field">
      <label for="gt-session-hours">Horas
      </label>
      <input id="gt-session-hours" type="number" min="0" max="24" step="0.25" value="1" required>
      </div>
      <div class="gt-form-field">
      <label for="gt-session-minutes">Minutos adicionais
      </label>
      <select id="gt-session-minutes">
      <option value="0">0 min
      </option>
      <option value="15">15 min
      </option>
      <option value="30">30 min
      </option>
      <option value="45">45 min
      </option>
      </select>
      </div>
      <div class="gt-form-field full">
      <label for="gt-session-note">Anotação da sessão (opcional)
      </label>
      <textarea id="gt-session-note" maxlength="280" placeholder="Ex.: avancei até o segundo capítulo...">
      </textarea>
      </div>
      </div>
      <div class="modal-actions">
      <button type="button" class="gt-secondary-btn" onclick="gtCloseModal()">Cancelar
      </button>
      <button class="gt-primary-btn" type="submit">Salvar sessão
      </button>
      </div>
      </form>
      </div>`,
  );
  document.getElementById("gt-session-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const type = document.getElementById("gt-session-type").value;
    const h = Math.max(
      0,
      Number(document.getElementById("gt-session-hours").value) || 0,
    );
    const m = Math.max(
      0,
      Number(document.getElementById("gt-session-minutes").value) || 0,
    );
    const minutes = Math.round(h * 60) + m;
    const date = document.getElementById("gt-session-date").value;
    const note = document.getElementById("gt-session-note").value.trim();
    if (minutes <= 0 || minutes > 1440) {
      alert("Informe um tempo maior que zero e de até 24 horas.");
      return;
    }
    if (!date) {
      alert("Informe a data da sessão.");
      return;
    }
    g.sessionLog = Array.isArray(g.sessionLog) ? g.sessionLog : [];
    if (type === "campaign") {
      if (history.length) {
        alert(
          "Este jogo já tem uma conclusão registrada. Para continuar, escolha conteúdo extra ou rejogada.",
        );
        return;
      }
      g.played = format(hours(g.played || "0h") + minutes / 60);
      if (!g.startDate) g.startDate = date;
      g.firstPlayActive = true;
      if (["Não iniciado", "Pausado", "Desistiu"].includes(status(g)))
        g.status = "Em andamento";
      const estimate = gtParseHours(g.campaign);
      if (estimate > 0)
        g.progress = Math.min(
          99,
          Math.round((hours(g.played) / estimate) * 100),
        );
    } else if (type === "extra") {
      if (!history.length) {
        alert("Registre a primeira conclusão antes de adicionar extras.");
        return;
      }
      const instance = Math.max(1, history.length);
      g.extraByCompletion = g.extraByCompletion || {};
      g.extraByCompletion[String(instance)] = format(
        hours(g.extraByCompletion[String(instance)] || "0h") + minutes / 60,
      );
      g.extraPlayed = g.extraByCompletion[String(instance)];
      g.status = "Fazendo extras";
    } else {
      if (!history.length) {
        alert("Conclua o jogo antes de registrar uma rejogada.");
        return;
      }
      g.replayPlayed = format(hours(g.replayPlayed || "0h") + minutes / 60);
      g.status = "Rejogando";
    }
    g.sessionLog.push({ date, minutes, type, note, createdAt: Date.now() });
    if (g.sessionLog.length > 500) g.sessionLog = g.sessionLog.slice(-500);
    if (type === "campaign" && !g.startDate) g.startDate = date;
    gtCloseModal();
    gtRefresh();
  });
}
function gtOpenGoals() {
  gtModal(
    `<div class="hours-modal" role="dialog" aria-modal="true">
      <button class="hours-modal-close" onclick="gtCloseModal()" type="button">×
      </button>
      <div class="hours-modal-kicker">METAS PESSOAIS
      </div>
      <h3>Defina seu ritmo
      </h3>
      <p>Escolha metas realistas para acompanhar seu progresso. Você pode alterá-las quando quiser.
      </p>
      <form id="gt-goals-form">
      <div class="gt-modal-grid">
      <div class="gt-form-field">
      <label for="gt-goal-completions">Jogos para zerar no ano
      </label>
      <input id="gt-goal-completions" type="number" min="1" max="365" value="${gtGoals.yearlyCompletions}">
      </div>
      <div class="gt-form-field">
      <label for="gt-goal-hours">Horas por semana
      </label>
      <input id="gt-goal-hours" type="number" min="1" max="168" step="0.5" value="${gtGoals.weeklyHours}">
      </div>
      </div>
      <div class="modal-actions">
      <button type="button" class="gt-secondary-btn" onclick="gtCloseModal()">Cancelar
      </button>
      <button class="gt-primary-btn" type="submit">Salvar metas
      </button>
      </div>
      </form>
      </div>`,
  );
  document.getElementById("gt-goals-form").addEventListener("submit", (e) => {
    e.preventDefault();
    gtGoals.yearlyCompletions = Math.max(
      1,
      Number(document.getElementById("gt-goal-completions").value) || 12,
    );
    gtGoals.weeklyHours = Math.max(
      1,
      Number(document.getElementById("gt-goal-hours").value) || 5,
    );
    gtSaveGoals();
    gtCloseModal();
    renderDashboard();
  });
}
function gtPickCandidates(limit, genre, platform) {
  let list = games
    .map((g, i) => ({ g, i, hrs: gtParseHours(g.campaign) }))
    .filter((x) => status(x.g) === "Não iniciado");
  if (genre && genre !== "todos")
    list = list.filter((x) =>
      (x.g.genre || "")
        .toLocaleLowerCase("pt-BR")
        .includes(genre.toLocaleLowerCase("pt-BR")),
    );
  if (platform && platform !== "todas")
    list = list.filter((x) => (x.g.platform || "Não informado") === platform);
  if (limit > 0) list = list.filter((x) => x.hrs > 0 && x.hrs <= limit);
  const rank = { Alta: 3, Média: 2, Baixa: 1 };
  const active = games.find((g) =>
    ["Em andamento", "Rejogando", "Fazendo extras"].includes(status(g)),
  );
  const genresOf = (g) =>
    String(g?.genre || "")
      .split("·")
      .map((v) => v.trim().toLocaleLowerCase("pt-BR"))
      .filter(Boolean);
  const activeGenres = new Set(genresOf(active));
  const recentlyPlayed = new Set(
    gtSessionList()
      .slice(0, 8)
      .map((s) => s.gameTitle),
  );
  const scores = (x) => {
    const genreOverlap = genresOf(x.g).filter((v) =>
      activeGenres.has(v),
    ).length;
    const rating = Number(x.g.personalRating || x.g.userRating || 0);
    const metacritic = Number(
      String(x.g.metacritic || "").match(/\d+/)?.[0] || 0,
    );
    return (
      rank[priorityOf(x.g)] * 2 +
      genreOverlap * 1.8 +
      (recentlyPlayed.has(x.g.title) ? 0.5 : 0) +
      rating / 5 +
      metacritic / 100 +
      (x.hrs ? 0.15 : 0)
    );
  };
  list.sort((a, b) => scores(b) - scores(a));
  return list;
}
function gtRecommendationReason(pick) {
  const active = games.find((g) =>
    ["Em andamento", "Rejogando", "Fazendo extras"].includes(status(g)),
  );
  if (active) {
    const currentHours = gtParseHours(active.campaign),
      nextHours = pick.hrs;
    const currentGenres = String(active.genre || "")
      .split("·")
      .map((x) => x.trim().toLocaleLowerCase("pt-BR"))
      .filter(Boolean);
    const nextGenres = String(pick.g.genre || "")
      .split("·")
      .map((x) => x.trim())
      .filter(Boolean);
    const shared = nextGenres.find((x) =>
      currentGenres.includes(x.toLocaleLowerCase("pt-BR")),
    );
    if (currentHours && nextHours && nextHours < currentHours)
      return `Como ${active.title} tem uma campanha estimada em ${active.campaign}, ${pick.g.title} pode oferecer uma jornada mais breve (${pick.g.campaign}) e um intervalo entre campanhas longas.`;
    if (shared)
      return `A campanha de ${active.title} já está em andamento; ${pick.g.title} compartilha o estilo ${shared.toLowerCase()}, então pode agradar se você quiser continuar nessa linha em outra sessão.`;
    if (currentHours && nextHours && nextHours > currentHours)
      return `Se estiver a fim de trocar de ritmo depois de ${active.title}, ${pick.g.title} propõe uma jornada maior: cerca de ${pick.g.campaign}, contra ${active.campaign} da campanha atual.`;
    return `Para variar em relação a ${active.title}, ${pick.g.title} traz ${pick.g.genre || "uma proposta diferente"} e está marcado com prioridade ${priorityOf(pick.g).toLowerCase()} na sua fila.`;
  }
  const reasons = [];
  if (pick.hrs) {
    const queueHours = games
      .filter((g) => status(g) === "Não iniciado")
      .map((g) => gtParseHours(g.campaign))
      .filter(Boolean);
    const shortest = queueHours.length && pick.hrs <= Math.min(...queueHours);
    const longest = queueHours.length && pick.hrs >= Math.max(...queueHours);
    if (shortest)
      reasons.push(
        `é uma das campanhas mais curtas da fila (${pick.g.campaign})`,
      );
    else if (longest)
      reasons.push(
        `oferece uma campanha mais longa (${pick.g.campaign}) para mergulhar por mais tempo`,
      );
  }
  const genres = String(pick.g.genre || "")
    .split("·")
    .map((x) => x.trim())
    .filter(Boolean);
  if (genres[0]) reasons.push(`combina ${genres.slice(0, 2).join(" e ")}`);
  const rating = Number(pick.g.personalRating || pick.g.userRating || 0);
  if (rating >= 4) reasons.push(`você já avaliou este jogo com ${rating}/5`);
  if (!reasons.length)
    reasons.push(
      "tem prioridade " +
        priorityOf(pick.g).toLowerCase() +
        " na sua fila e pode ser uma boa descoberta para agora",
    );
  return `${reasons[0].charAt(0).toUpperCase() + reasons[0].slice(1)}. A escolha considera o que você registrou na biblioteca; você pode ajustar os filtros para buscar outra experiência.`;
}
function openNextGamePicker() {
  const genres = [
    ...new Set(
      games
        .filter((g) => status(g) === "Não iniciado")
        .flatMap((g) =>
          String(g.genre || "")
            .split("·")
            .map((x) => x.trim())
            .filter(Boolean),
        ),
    ),
  ].sort((a, b) => a.localeCompare(b, "pt-BR"));
  const platforms = [
    ...new Set(
      games
        .filter((g) => status(g) === "Não iniciado")
        .map((g) => g.platform)
        .filter(Boolean),
    ),
  ].sort();
  gtModal(
    `<div class="hours-modal" role="dialog" aria-modal="true">
      <button class="hours-modal-close" onclick="gtCloseModal()" type="button">×
      </button>
      <div class="hours-modal-kicker">ESCOLHA INTELIGENTE
      </div>
      <h3>Qual será sua próxima aventura?
      </h3>
      <p>Conte quanto tempo você tem e que tipo de jogo está a fim de jogar. Vou filtrar sua fila e explicar por que a sugestão combina com seu momento.
      </p>
      <form id="gt-pick-form">
      <div class="gt-modal-grid">
      <div class="gt-form-field">
      <label for="gt-pick-time">Tempo disponível
      </label>
      <select id="gt-pick-time">
      <option value="0">Sem limite
      </option>
      <option value="5">Até 5 horas
      </option>
      <option value="10">Até 10 horas
      </option>
      <option value="20">Até 20 horas
      </option>
      <option value="40">Até 40 horas
      </option>
      </select>
      </div>
      <div class="gt-form-field">
      <label for="gt-pick-genre">Gênero / estilo
      </label>
      <select id="gt-pick-genre">
      <option value="todos">Qualquer estilo
      </option>${genres
        .map(
          (g) => `<option value="${escapeHtml(g)}">${escapeHtml(g)}
      </option>`,
        )
        .join("")}
      </select>
      </div>
      <div class="gt-form-field full">
      <label for="gt-pick-platform">Plataforma
      </label>
      <select id="gt-pick-platform">
      <option value="todas">Qualquer plataforma
      </option>${platforms
        .map(
          (p) => `<option value="${escapeHtml(p)}">${escapeHtml(p)}
      </option>`,
        )
        .join("")}
      </select>
      </div>
      </div>
      <div id="gt-pick-result">
      </div>
      <div class="modal-actions">
      <button class="gt-secondary-btn" type="button" onclick="gtCloseModal()">Fechar
      </button>
      <button class="gt-primary-btn" type="submit">Encontrar jogo
      </button>
      </div>
      </form>
      </div>`,
  );
  document.getElementById("gt-pick-form").addEventListener("submit", (e) => {
    e.preventDefault();
    gtShowPickResult();
  });
}
function gtShowPickResult() {
  const limit = Number(document.getElementById("gt-pick-time").value) || 0,
    genre = document.getElementById("gt-pick-genre").value,
    platform = document.getElementById("gt-pick-platform").value;
  const hasFilters = limit > 0 || genre !== "todos" || platform !== "todas";
  const candidates = gtPickCandidates(limit, genre, platform);
  const root = document.getElementById("gt-pick-result");
  if (!root) return;
  if (!candidates.length) {
    root.innerHTML =
      '<div class="empty-state" style="margin-top:15px">Não encontrei jogos com esses critérios. Ajuste os filtros ou adicione novos títulos à sua fila.</div>';
    return;
  }
  const pool = hasFilters
    ? candidates.slice(0, Math.min(4, candidates.length))
    : candidates.slice(0, Math.min(8, candidates.length));
  const pick = pool[Math.floor(Math.random() * pool.length)];
  const reason = gtRecommendationReason(pick);
  root.innerHTML = `<div class="gt-recommendation">
    <small>SUGESTÃO PARA SUA PRÓXIMA JOGATINA
    </small>
    <h4>${escapeHtml(pick.g.title)}
    </h4>
    <p>${escapeHtml(pick.g.genre || "Gênero não informado")} · ${escapeHtml(pick.g.campaign || "Duração a confirmar")} de campanha · prioridade ${priorityOf(pick.g)}
    </p>
    <div class="gt-recommendation-why">
    <strong>Por que esta sugestão?
    </strong>
    <p>${escapeHtml(reason)}
    </p>
    </div>
    <div class="gt-inline-actions">
    <button type="button" class="gt-primary-btn" onclick="gtCloseModal();selectGame(${pick.i})">Ver jogo
    </button>
    <button type="button" class="gt-secondary-btn" onclick="gtShowPickResult()">Sortear outra opção
    </button>
    </div>
    </div>`;
}
function gtRenderRecentSessions(limit = 4) {
  const sessions = gtSessionList().slice(0, limit);
  if (!sessions.length)
    return '<div class="empty-state">Suas sessões registradas aparecerão aqui. Abra um jogo e use “Registrar sessão” para começar seu diário.</div>';
  return sessions
    .map(
      (s) =>
        `<div class="gt-session-row">
          <div class="gt-session-icon">${gtSessionIcon(s.type)}
          </div>
          <div class="gt-session-main">
          <strong>${escapeHtml(s.gameTitle)}
          </strong>
          <small>${gtSessionTypeName(s.type)} · ${gtFormatDateShort(s.date)}${s.note ? " · " + escapeHtml(s.note) : ""}
          </small>
          </div>
          <div class="gt-session-duration">${format((Number(s.minutes) || 0) / 60)}
          </div>
          </div>`,
    )
    .join("");
}
function renderDashboard() {
  const root = document.getElementById("dashboard-view");
  if (!root) return;
  const active = games.find((g) =>
    ["Em andamento", "Rejogando", "Fazendo extras"].includes(status(g)),
  );
  const activeIndex = active ? games.indexOf(active) : -1;
  const featuredGame = active || games[0];
  const featuredIndex = featuredGame ? games.indexOf(featuredGame) : -1;
  const featuredAppId =
    featuredGame &&
    (featuredGame.steamAppId || steamCoverIds[featuredGame.title]);
  const featuredScene =
    featuredGame &&
    (featuredGame.cinematicImageUrl ||
      (featuredAppId
        ? `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/${featuredAppId}/header.jpg`
        : gameImage(featuredGame)));
  const queue = games
    .filter((g) => status(g) === "Não iniciado")
    .sort(
      (a, b) =>
        ({ Alta: 0, Média: 1, Baixa: 2 })[priorityOf(a)] -
        { Alta: 0, Média: 1, Baixa: 2 }[priorityOf(b)],
    )
    .slice(0, 4);
  const done = completedCount(),
    backlog = backlogCount(),
    totalHours = totalHoursAll();
  const yearlyDone = gtYearCompletions(),
    yearGoal = gtGoals.yearlyCompletions || 12,
    weekly = gtWeeklyHours(),
    weeklyGoal = gtGoals.weeklyHours || 5;
  const yearPct = Math.min(100, Math.round((yearlyDone / yearGoal) * 100)),
    weekPct = Math.min(100, Math.round((weekly / weeklyGoal) * 100));
  const activityCount = gtSessionList().length;
  root.innerHTML = `<div class="dash-welcome">
    <div class="welcome-main">${featuredScene ? `<img class="gt-dashboard-scene" src="${escapeHtml(featuredScene)}" alt="" loading="lazy" onerror="this.remove()">` : ""}
    <div class="brand-kicker">${featuredGame ? `EM JOGO · ${escapeHtml(featuredGame.title)}` : "SUA JORNADA, SEU RITMO"}
    </div>
    <h2>Menos tempo organizando. 
    <span>Mais tempo jogando.
    </span>
    </h2>
    <p>Sua fila está aqui para ajudar, não para virar obrigação. Acompanhe suas campanhas, registre suas sessões e escolha o próximo jogo que combina com seu momento.
    </p>
    <div class="gt-inline-actions">
    <button class="control primary" onclick="openNextGamePicker()">✦ Encontrar meu próximo jogo
    </button>${
      featuredIndex >= 0
        ? `<button class="control" onclick="selectGame(${featuredIndex})">Ver jogo em destaque ↗
    </button>`
        : ""
    }
    </div>
    </div>
    <div class="weekly-goal">
    <div class="weekly-goal-top">
    <span>OBJETIVO DO ANO
    </span>
    <button class="text-link" onclick="gtOpenGoals()">Editar metas
    </button>
    </div>
    <div class="goal-ring" style="--goal:${yearPct}%">
    <strong>${yearPct}%
    </strong>
    </div>
    <p>${yearlyDone} de ${yearGoal} jogos concluídos em ${new Date().getFullYear()}
    </p>
    <div class="gt-goal-grid">
    <div class="gt-goal">
    <small>Horas na semana
    </small>
    <strong>${weekly.toFixed(1).replace(".", ",")}h / ${weeklyGoal}h
    </strong>
    <div class="bar">
    <span style="width:${weekPct}%">
    </span>
    </div>
    </div>
    <div class="gt-goal">
    <small>Sessões registradas
    </small>
    <strong>${activityCount}
    </strong>
    <span class="gt-chip">diário de jogo
    </span>
    </div>
    </div>
    </div>
    </div>
 
    <div class="stat-grid">
    <div class="stat-card">
    <div class="stat-top">
    <span>NA BIBLIOTECA
    </span>
    <span class="stat-symbol">▤
    </span>
    </div>
    <div class="stat-value">${games.length}
    </div>
    <div class="stat-foot">Jogos na sua coleção
    </div>
    </div>
    <div class="stat-card">
    <div class="stat-top">
    <span>NA FILA
    </span>
    <span class="stat-symbol">◷
    </span>
    </div>
    <div class="stat-value">${backlog}
    </div>
    <div class="stat-foot">Esperando sua vez
    </div>
    </div>
    <div class="stat-card">
    <div class="stat-top">
    <span>JOGOS ZERADOS
    </span>
    <span class="stat-symbol">✓
    </span>
    </div>
    <div class="stat-value">${done}
    </div>
    <div class="stat-foot">${games.length ? Math.round((done / games.length) * 100) : 0}% da biblioteca
    </div>
    </div>
    <div class="stat-card">
    <div class="stat-top">
    <span>TEMPO TOTAL
    </span>
    <span class="stat-symbol">◴
    </span>
    </div>
    <div class="stat-value">${escapeHtml(format(totalHours))}
    </div>
    <div class="stat-foot">Campanhas, extras e rejogadas
    </div>
    </div>
    </div>
 
    <div class="dash-columns">
    <div class="dash-panel">
    <div class="panel-title-row">
    <h3>Continue de onde parou
    </h3>
    <button class="text-link" onclick="navigateTo('library')">Ver biblioteca →
    </button>
    </div>${
      active
        ? `<div class="continue-card">
   <div class="continue-art">${gameImage(active) ? `<img src="${escapeHtml(gameImage(active))}" alt="Capa de ${escapeHtml(active.title)}" onerror="this.style.display='none'">` : ""}
   </div>
   <div class="continue-info">
   <small>${status(active) === "Fazendo extras" ? "CONTEÚDO EXTRA" : status(active) === "Rejogando" ? "REJOGANDO" : "JOGANDO AGORA"}
   </small>
   <h4>${escapeHtml(active.title)}
   </h4>
   <p>${escapeHtml(active.genre || "")} · ${escapeHtml(active.played || "0h")} registrados
   </p>
   <div class="continue-actions">
   <button onclick="selectGame(${activeIndex})">Abrir jornada
   </button>
   <button onclick="logSession(${activeIndex})">＋ Registrar sessão
   </button>
   </div>
   </div>
   </div>`
        : `<div class="empty-state">Nenhum jogo em andamento. Escolha um título da sua fila para começar uma nova jornada.
   </div>`
    }
    </div>
    <div class="dash-panel">
    <div class="panel-title-row">
    <h3>Próximos da fila
    </h3>
    <button class="text-link" onclick="navigateTo('backlog')">Ver minha fila →
    </button>
    </div>${
      queue.length
        ? `<div class="queue-list">${queue
            .map(
              (
                g,
                i,
              ) => `<div class="queue-item" onclick="selectGame(${games.indexOf(g)})">
   <span class="queue-rank">0${i + 1}
   </span>
   <div style="min-width:0">
   <strong>${escapeHtml(g.title)}
   </strong>
   <small>${escapeHtml(g.campaign || "Duração não informada")} · ${escapeHtml(g.genre || "")}
   </small>
   </div>
   <span class="queue-priority">${priorityOf(g)}
   </span>
   </div>`,
            )
            .join("")}
   </div>`
        : '<div class="empty-state">Sua fila está vazia. Adicione jogos para planejar suas próximas aventuras.</div>'
    }
    </div>
    </div>
 
    <div class="gt-block">
    <div class="gt-block-head">
    <h3>Últimas sessões
    </h3>
    <button class="text-link" onclick="navigateTo('activity')">Ver diário completo →
    </button>
    </div>${gtRenderRecentSessions(4)}
    </div>`;
}
function renderBacklog() {
  const root = document.getElementById("backlog-view");
  if (!root) return;
  const q = (document.getElementById("search")?.value || "")
    .trim()
    .toLocaleLowerCase("pt-BR");
  let arr = games.filter(
    (g) =>
      status(g) === "Não iniciado" &&
      (String(g.title) + " " + String(g.genre) + " " + String(g.platform || ""))
        .toLocaleLowerCase("pt-BR")
        .includes(q),
  );
  if (backlogPriority !== "todas")
    arr = arr.filter((g) => priorityOf(g) === backlogPriority);
  if (gtBacklogTime !== "todos") {
    const max = Number(gtBacklogTime);
    arr = arr.filter((g) => {
      const h = gtParseHours(g.campaign);
      return h > 0 && h <= max;
    });
  }
  if (gtBacklogPlatform !== "todas")
    arr = arr.filter(
      (g) => (g.platform || "Não informada") === gtBacklogPlatform,
    );
  const rank = { Alta: 0, Média: 1, Baixa: 2 };
  arr.sort((a, b) =>
    backlogSort === "az"
      ? a.title.localeCompare(b.title, "pt-BR")
      : backlogSort === "short"
        ? gtParseHours(a.campaign) - gtParseHours(b.campaign)
        : backlogSort === "long"
          ? gtParseHours(b.campaign) - gtParseHours(a.campaign)
          : rank[priorityOf(a)] - rank[priorityOf(b)] ||
            gtParseHours(a.campaign) - gtParseHours(b.campaign),
  );
  const all = games.filter((g) => status(g) === "Não iniciado"),
    estimated = all.reduce((sum, g) => sum + gtParseHours(g.campaign), 0),
    high = all.filter((g) => priorityOf(g) === "Alta").length;
  const platforms = [
    ...new Set(all.map((g) => g.platform).filter(Boolean)),
  ].sort();
  root.innerHTML = `<div class="backlog-hero">
    <div>
    <div class="brand-kicker">PRÓXIMAS AVENTURAS
    </div>
    <h2>Sua fila, sob controle.
    </h2>
    <p>Organize sua fila por prioridade, duração e plataforma — e escolha o que jogar de acordo com seu tempo.
    </p>
    <div class="gt-inline-actions">
    <button class="gt-primary-btn" onclick="openNextGamePicker()">✦ Me ajude a escolher
    </button>
    <button class="gt-secondary-btn" onclick="addGame()">＋ Adicionar jogo
    </button>
    </div>
    </div>
    <div style="text-align:right">
    <div class="backlog-number">${all.length}
    </div>
    <div class="brand-kicker">JOGOS PENDENTES
    </div>
    <div class="gt-chip" style="margin-top:9px">${high} com prioridade alta
    </div>
    </div>
    </div>
 
    <div class="backlog-filters">
    <select class="priority-select" onchange="backlogPriority=this.value;renderBacklog()">
    <option value="todas" ${backlogPriority === "todas" ? "selected" : ""}>Todas as prioridades
    </option>
    <option value="Alta" ${backlogPriority === "Alta" ? "selected" : ""}>Prioridade alta
    </option>
    <option value="Média" ${backlogPriority === "Média" ? "selected" : ""}>Prioridade média
    </option>
    <option value="Baixa" ${backlogPriority === "Baixa" ? "selected" : ""}>Prioridade baixa
    </option>
    </select>
    <select class="priority-select" onchange="gtBacklogTime=this.value;renderBacklog()">
    <option value="todos">Qualquer duração
    </option>
    <option value="5" ${gtBacklogTime === "5" ? "selected" : ""}>Até 5 horas
    </option>
    <option value="10" ${gtBacklogTime === "10" ? "selected" : ""}>Até 10 horas
    </option>
    <option value="20" ${gtBacklogTime === "20" ? "selected" : ""}>Até 20 horas
    </option>
    <option value="40" ${gtBacklogTime === "40" ? "selected" : ""}>Até 40 horas
    </option>
    </select>
    <select class="priority-select" onchange="gtBacklogPlatform=this.value;renderBacklog()">
    <option value="todas">Todas as plataformas
    </option>${platforms
      .map(
        (
          p,
        ) => `<option value="${escapeHtml(p)}" ${gtBacklogPlatform === p ? "selected" : ""}>${escapeHtml(p)}
   </option>`,
      )
      .join("")}
    </select>
    <select class="priority-select" onchange="backlogSort=this.value;renderBacklog()">
    <option value="prioridade" ${backlogSort === "prioridade" ? "selected" : ""}>Prioridade + duração
    </option>
    <option value="short" ${backlogSort === "short" ? "selected" : ""}>Menor campanha
    </option>
    <option value="long" ${backlogSort === "long" ? "selected" : ""}>Maior campanha
    </option>
    <option value="az" ${backlogSort === "az" ? "selected" : ""}>Nome: A a Z
    </option>
    </select>
    <span style="font-size:10px;color:#8494ad;margin-left:auto">${arr.length} encontrados · aproximadamente ${Math.round(estimated)}h de campanha na fila
    </span>
    </div>
 
    <div class="backlog-list">${
      arr
        .map((g) => {
          const i = games.indexOf(g),
            img = gameImage(g);
          return `<div class="backlog-row" onclick="selectGame(${i})">
         <div class="backlog-row-art">${img ? `<img src="${escapeHtml(img)}" alt="" onerror="this.style.display='none'">` : escapeHtml(initials(g.title))}
         </div>
         <div class="backlog-row-content">
         <strong>${escapeHtml(g.title)}
         </strong>
         <small>${escapeHtml(g.genre || "Gênero não informado")} · ${escapeHtml(g.campaign || "Duração a confirmar")} · ${escapeHtml(g.platform || "Plataforma não informada")}
         </small>
         <span class="priority-label priority-${priorityOf(g) === "Alta" ? "alta" : priorityOf(g) === "Média" ? "media" : "baixa"}">Prioridade ${priorityOf(g)}
         </span>
         </div>
         <button class="gt-secondary-btn" onclick="event.stopPropagation();startGame(${i})">▶ Iniciar
         </button>
         </div>`;
        })
        .join("") ||
      '<div class="empty-state">Nenhum jogo corresponde aos filtros. Experimente ampliar os critérios.</div>'
    }
    </div>`;
}
function renderActivity() {
  const root = document.getElementById("activity-view");
  if (!root) return;
  const all = gtSessionList();
  const filtered =
    gtActivityFilter === "30"
      ? all.filter((s) => {
          const d = new Date((s.date || gtDateToday()) + "T00:00:00");
          return Date.now() - d.getTime() <= 30 * 86400000;
        })
      : all;
  const sum = filtered.reduce((a, s) => a + (Number(s.minutes) || 0), 0);
  const dateGroups = {};
  filtered.forEach((s) => (dateGroups[s.date || "sem-data"] ??= []).push(s));
  root.innerHTML = `<div class="section-heading">
    <div>
    <div class="brand-kicker">DIÁRIO DE JOGO
    </div>
    <h2>Seu histórico de sessões
    </h2>
    <p>Veja quando jogou, em qual título e quanto tempo dedicou.
    </p>
    </div>
    <span class="gt-chip">${filtered.length} sessões · ${format(sum / 60)}
    </span>
    </div>
    <div class="gt-activity-filters">
    <button class="filter ${gtActivityFilter === "todas" ? "active" : ""}" onclick="gtActivityFilter='todas';renderActivity()">Todo o histórico
    </button>
    <button class="filter ${gtActivityFilter === "30" ? "active" : ""}" onclick="gtActivityFilter='30';renderActivity()">Últimos 30 dias
    </button>
    <button class="gt-secondary-btn" onclick="navigateTo('library')">Abrir biblioteca
    </button>
    </div>
    <div class="gt-activity-list">${
      filtered.length
        ? filtered
            .map(
              (s) => `<div class="gt-activity-card">
    <div class="gt-activity-date">${s.date === "sem-data" ? "—" : s.date.split("-").slice(1).reverse().join("/")}
    </div>
    <div class="gt-activity-info">
    <strong>${escapeHtml(s.gameTitle)}
    </strong>
    <small>${gtSessionTypeName(s.type)} · ${gtFormatDateShort(s.date)}${s.note ? " · " + escapeHtml(s.note) : ""}
    </small>
    </div>
    <div class="gt-activity-hours">${format((Number(s.minutes) || 0) / 60)}
    </div>
    </div>`,
            )
            .join("")
        : '<div class="empty-state">Nenhuma sessão registrada ainda. Use “Registrar sessão” na ficha de um jogo para iniciar seu diário.</div>'
    }
    </div>`;
}
function renderAnalytics() {
  const root = document.getElementById("stats-view");
  if (!root) return;
  const done = completedCount(),
    backlog = backlogCount(),
    total = games.length,
    totalTime = totalHoursAll(),
    sessions = gtSessionList(),
    sessionHours = sessions.reduce(
      (s, x) => s + (Number(x.minutes) || 0) / 60,
      0,
    ),
    doneTime = games
      .filter((g) => status(g) === "Zerado")
      .reduce((sum, g) => sum + totalHoursForGame(g), 0);
  const rated = games.filter((g) => Number(g.userRating) > 0),
    avg = rated.length
      ? rated.reduce((s, g) => s + Number(g.userRating), 0) / rated.length
      : 0;
  const groups = [
    ["Zerados", done],
    [
      "Em andamento",
      games.filter((g) =>
        ["Em andamento", "Rejogando", "Fazendo extras"].includes(status(g)),
      ).length,
    ],
    ["Fila", backlog],
    [
      "Pausados / abandonados",
      games.filter((g) => ["Pausado", "Desistiu"].includes(status(g))).length,
    ],
  ];
  const max = Math.max(1, ...groups.map((x) => x[1]));
  const genres = {};
  games.forEach((g) => {
    const name =
      (g.genre || "Não informado").split("·")[0].trim() || "Não informado";
    genres[name] = (genres[name] || 0) + 1;
  });
  const topGenres = Object.entries(genres)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6),
    maxGenre = Math.max(1, ...topGenres.map((x) => x[1]));
  const byPlatform = {};
  games.forEach((g) => {
    const p = g.platform || "Não informada";
    byPlatform[p] = (byPlatform[p] || 0) + 1;
  });
  const platforms = Object.entries(byPlatform)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5),
    maxPlatform = Math.max(1, ...platforms.map((x) => x[1]));
  const now = new Date(),
    months = [];
  for (let n = 5; n >= 0; n--) {
    const d = new Date(now.getFullYear(), now.getMonth() - n, 1);
    months.push({
      year: d.getFullYear(),
      month: d.getMonth(),
      label: d.toLocaleDateString("pt-BR", { month: "short" }),
      hours: 0,
      done: 0,
    });
  }
  sessions.forEach((s) => {
    if (!s.date) return;
    const [y, m] = s.date.split("-").map(Number),
      found = months.find((x) => x.year === y && x.month === m - 1);
    if (found) found.hours += (Number(s.minutes) || 0) / 60;
  });
  games.forEach((g) => {
    const dates = (
      Array.isArray(g.completionHistory) ? g.completionHistory : []
    )
      .map((r) => r.date)
      .filter(Boolean);
    if (!dates.length && g.completionDate) dates.push(g.completionDate);
    dates.forEach((value) => {
      const [y, m] = value.split("-").map(Number),
        found = months.find((x) => x.year === y && x.month === m - 1);
      if (found) found.done++;
    });
  });
  const maxMonth = Math.max(1, ...months.map((m) => m.hours));
  const mostPlayed = games
    .slice()
    .sort((a, b) => totalHoursForGame(b) - totalHoursForGame(a))[0];
  root.innerHTML = `<div class="stat-grid">
    <div class="stat-card">
    <div class="stat-top">
    <span>JOGOS ZERADOS
    </span>
    <span class="stat-symbol">✓
    </span>
    </div>
    <div class="stat-value">${done}
    </div>
    <div class="stat-foot">${total ? Math.round((done / total) * 100) : 0}% da biblioteca
    </div>
    </div>
    <div class="stat-card">
    <div class="stat-top">
    <span>TEMPO TOTAL
    </span>
    <span class="stat-symbol">◴
    </span>
    </div>
    <div class="stat-value">${escapeHtml(format(totalTime))}
    </div>
    <div class="stat-foot">Inclui campanha, extras e rejogadas
    </div>
    </div>
    <div class="stat-card">
    <div class="stat-top">
    <span>SESSÕES REGISTRADAS
    </span>
    <span class="stat-symbol">▤
    </span>
    </div>
    <div class="stat-value">${sessions.length}
    </div>
    <div class="stat-foot">${escapeHtml(format(sessionHours))} no diário
    </div>
    </div>
    <div class="stat-card">
    <div class="stat-top">
    <span>NOTA MÉDIA
    </span>
    <span class="stat-symbol">★
    </span>
    </div>
    <div class="stat-value">${rated.length ? avg.toFixed(1).replace(".", ",") + "/5" : "—"}
    </div>
    <div class="stat-foot">${rated.length} jogos avaliados
    </div>
    </div>
    </div>
    <div class="analytics-grid">
    <div class="analytics-panel">
    <h3>Distribuição da biblioteca
    </h3>
    <p>Como seus jogos estão organizados por status.
    </p>
    <div class="chart-list">${groups
      .map(
        ([name, value]) => `<div class="chart-row">
    <span>${name}
    </span>
    <div class="chart-track">
    <div class="chart-fill" style="width:${(value / max) * 100}%">
    </div>
    </div>
    <strong>${value}
    </strong>
    </div>`,
      )
      .join("")}
    </div>
    </div>
    <div class="analytics-panel">
    <h3>Seus gêneros mais comuns
    </h3>
    <p>Primeiro gênero informado em cada jogo.
    </p>
    <div class="chart-list">${topGenres
      .map(
        ([name, value]) => `<div class="chart-row">
    <span>${escapeHtml(name)}
    </span>
    <div class="chart-track">
    <div class="chart-fill" style="width:${(value / maxGenre) * 100}%">
    </div>
    </div>
    <strong>${value}
    </strong>
    </div>`,
      )
      .join("")}
    </div>
    </div>
    <div class="analytics-panel">
    <h3>Tempo registrado por mês
    </h3>
    <p>As sessões cadastradas no diário nos últimos seis meses.
    </p>
    <div class="chart-months">${months
      .map(
        (m) => `<div class="month-col">
    <strong>${m.hours.toFixed(1).replace(".", ",")}h
    </strong>
    <div class="month-bar-wrap">
    <div class="month-bar" style="height:${Math.max(2, (m.hours / maxMonth) * 100)}%">
    </div>
    </div>
    <small>${m.label}
    </small>
    </div>`,
      )
      .join("")}
    </div>
    </div>
    <div class="analytics-panel">
    <h3>Plataformas
    </h3>
    <p>Distribuição dos títulos por plataforma cadastrada.
    </p>
    <div class="chart-list">${platforms
      .map(
        ([name, value]) => `<div class="chart-row">
    <span>${escapeHtml(name)}
    </span>
    <div class="chart-track">
    <div class="chart-fill" style="width:${(value / maxPlatform) * 100}%">
    </div>
    </div>
    <strong>${value}
    </strong>
    </div>`,
      )
      .join("")}
    </div>
    <div class="insight-strip">
    <span class="insight-chip">Na fila: 
    <b>${backlog}
    </b>
    </span>
    <span class="insight-chip">Tempo médio por concluído: 
    <b>${done ? format(doneTime / done) : "—"}
    </b>
    </span>
    </div>
    </div>
    </div>`;
}
function renderProfile() {
  const root = document.getElementById("profile-view");
  if (!root) return;
  const totalTime = totalHoursAll(),
    done = completedCount(),
    rated = games.filter((game) => Number(game.userRating) > 0),
    average = rated.length
      ? rated.reduce((sum, game) => sum + Number(game.userRating), 0) /
        rated.length
      : 0;
  const genreCounts = {};
  games.forEach((game) =>
    String(game.genre || "")
      .split("·")
      .map((name) => name.trim())
      .filter(Boolean)
      .forEach((name) => (genreCounts[name] = (genreCounts[name] || 0) + 1)),
  );
  const favoriteGenres = Object.entries(genreCounts)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "pt-BR"))
    .slice(0, 5);
  const statusRows = [
    ["Concluídos", games.filter((game) => status(game) === "Zerado").length],
    [
      "Em andamento",
      games.filter((game) =>
        ["Em andamento", "Rejogando", "Fazendo extras"].includes(status(game)),
      ).length,
    ],
    [
      "Minha fila",
      games.filter((game) => status(game) === "Não iniciado").length,
    ],
    [
      "Pausados ou abandonados",
      games.filter((game) => ["Pausado", "Desistiu"].includes(status(game)))
        .length,
    ],
  ];
  const spotlight = games
    .slice()
    .sort((a, b) => totalHoursForGame(b) - totalHoursForGame(a))[0];
  const recent = gtSessionList().slice(0, 4);
  const awardEntries = games.reduce(
    (sum, game) => sum + (game.gameAwards || []).length,
    0,
  );
  root.innerHTML = `<div class="profile-hero">
    <div>
    <div class="brand-kicker">SEU RETRATO DE JOGADOR
    </div>
    <h2>Uma coleção que conta histórias.
    </h2>
    <p>Um resumo feito a partir dos jogos, das sessões e das notas que você registrou.
    </p>
    </div>
    </div>
    <div class="stat-grid profile-stat-grid">
    <div class="stat-card">
    <div class="stat-top">NA COLEÇÃO
    </div>
    <div class="stat-value">${games.length}
    </div>
    <div class="stat-foot">jogos registrados
    </div>
    </div>
    <div class="stat-card">
    <div class="stat-top">TEMPO JOGADO
    </div>
    <div class="stat-value">${escapeHtml(format(totalTime))}
    </div>
    <div class="stat-foot">campanhas, extras e rejogadas
    </div>
    </div>
    <div class="stat-card">
    <div class="stat-top">CONCLUÍDOS
    </div>
    <div class="stat-value">${done}
    </div>
    <div class="stat-foot">${games.length ? Math.round((done / games.length) * 100) : 0}% da biblioteca
    </div>
    </div>
    <div class="stat-card">
    <div class="stat-top">NOTA PESSOAL MÉDIA
    </div>
    <div class="stat-value">${rated.length ? average.toFixed(1).replace(".", ",") + "/5" : "—"}
    </div>
    <div class="stat-foot">${rated.length} jogos avaliados
    </div>
    </div>
    </div>
    <div class="profile-columns">
    <section class="analytics-panel">
    <h3>Sua biblioteca por jornada
    </h3>
    <div class="profile-status-list">${statusRows
      .map(
        ([label, count]) => `<div>
    <span>${label}
    </span>
    <strong>${count}
    </strong>
    </div>`,
      )
      .join("")}
    </div>
    </section>
    <section class="analytics-panel">
    <h3>Gêneros que aparecem mais
    </h3>
    <p>Contagem dos gêneros informados nos jogos da sua coleção.
    </p>
    <div class="profile-genres">${
      favoriteGenres
        .map(
          ([name, count], index) => `<span>
    <i>${String(index + 1).padStart(2, "0")}
    </i>${escapeHtml(name)}
    <b>${count}
    </b>
    </span>`,
        )
        .join("") ||
      "<p>Os gêneros aparecerão aqui quando forem informados na biblioteca.</p>"
    }
    </div>
    </section>
    <section class="analytics-panel profile-activity">
    <h3>Últimas sessões
    </h3>${
      recent
        .map(
          (session) => `<div class="gt-session-row">
    <div class="gt-session-icon">${gtSessionIcon(session.type)}
    </div>
    <div class="gt-session-main">
    <strong>${escapeHtml(session.gameTitle)}
    </strong>
    <small>${gtFormatDateShort(session.date)} · ${gtSessionTypeName(session.type)}
    </small>
    </div>
    <div class="gt-session-duration">${format((Number(session.minutes) || 0) / 60)}
    </div>
    </div>`,
        )
        .join("") ||
      "<p>Seu diário ainda está vazio. Registre uma sessão na ficha de qualquer jogo.</p>"
    }
    <button class="gt-secondary-btn" type="button" onclick="navigateTo('activity')">Abrir histórico
    </button>
    </section>
    <section class="analytics-panel profile-spotlight">
    <h3>Jogo com mais tempo registrado
    </h3>${
      spotlight
        ? `<button type="button" class="profile-game" onclick="selectGame(${games.indexOf(spotlight)})">
    <span class="profile-game-title">${escapeHtml(spotlight.title)}
    </span>
    <span>${escapeHtml(spotlight.genre || "Gênero não informado")}
    </span>
    <strong>${escapeHtml(format(totalHoursForGame(spotlight)))}
    </strong>
    </button>`
        : "<p>Adicione um jogo para começar seu perfil.</p>"
    }
    <p>${awardEntries} reconhecimentos oficiais registrados nas fichas da sua coleção.
    </p>
    </section>
    </div>`;
}
// A ficha do jogo recebe um botão de registro rápido e seu diário individual.
const gtRenderDetailBase = renderDetail;
renderDetail = function () {
  gtRenderDetailBase();
  const g = games[selected];
  if (!g) return;
  const detail = document.getElementById("detail");
  if (!detail) return;
  const actions = detail.querySelector(".actions");
  if (actions && !actions.querySelector(".gt-log-session"))
    actions.insertAdjacentHTML(
      "afterbegin",
      `<button class="action gt-log-session" onclick="logSession(${selected})">＋ Registrar sessão
        </button>`,
    );
  const sessions = (Array.isArray(g.sessionLog) ? g.sessionLog : [])
    .slice()
    .sort((a, b) => (b.date || "").localeCompare(a.date || ""))
    .slice(0, 5);
  const existing = detail.querySelector(".gt-game-sessions");
  if (existing) existing.remove();
  detail.insertAdjacentHTML(
    "beforeend",
    `<div class="gt-block gt-game-sessions">
      <div class="gt-block-head">
      <h3>Diário deste jogo
      </h3>
      <span>${(g.sessionLog || []).length} sessões
      </span>
      </div>${
        sessions.length
          ? sessions
              .map(
                (s) => `<div class="gt-session-row">
      <div class="gt-session-icon">${gtSessionIcon(s.type)}
      </div>
      <div class="gt-session-main">
      <strong>${gtSessionTypeName(s.type)}
      </strong>
      <small>${gtFormatDateShort(s.date)}${s.note ? " · " + escapeHtml(s.note) : ""}
      </small>
      </div>
      <div class="gt-session-duration">${format((Number(s.minutes) || 0) / 60)}
      </div>
      </div>`,
              )
              .join("")
          : '<div class="empty-state">Você ainda não registrou sessões para este jogo.</div>'
      }
      </div>
      <div class="gt-block">
      <div class="gt-block-head">
      <h3>Sua avaliação
      </h3>
      <span>Nota pessoal
      </span>
      </div>
      <div class="gt-rating">${[1, 2, 3, 4, 5]
        .map(
          (
            n,
          ) => `<button type="button" title="Nota ${n} de 5" onclick="gtRateGame(${selected},${n})">${Number(g.userRating) >= n ? "★" : "☆"}
      </button>`,
        )
        .join("")}
      <span style="font-size:11px;color:#a4b1c8;margin-left:7px">${g.userRating ? g.userRating + "/5" : "Ainda não avaliado"}
      </span>
      </div>${
        g.userReview
          ? `<p style="font-size:11px;color:#a2b1c9;line-height:1.6;margin:10px 0 0">${escapeHtml(g.userReview)}
      </p>`
          : ""
      }
      </div>`,
  );
};
function gtRateGame(index, rating) {
  const g = games[index];
  if (!g) return;
  g.userRating = rating;
  save();
  renderStats();
  if (currentPage === "stats") renderAnalytics();
  renderDetail();
}
// Edição ampliada: nota pessoal e avaliação textual passam a fazer parte da ficha.
editGame = function (index = selected) {
  const g = games[index];
  if (!g) return;
  const modal = document.createElement("div");
  modal.id = "edit-game-modal";
  modal.className = "hours-modal-backdrop";
  modal.innerHTML = `<div class="hours-modal" role="dialog" aria-modal="true">
    <button class="hours-modal-close" type="button" onclick="document.getElementById('edit-game-modal')?.remove()">×
    </button>
    <div class="hours-modal-kicker">PERSONALIZAR JOGO
    </div>
    <h3>Editar informações
    </h3>
    <p>Complete os dados para manter sua biblioteca organizada e registrar sua opinião sobre o jogo.
    </p>
    <form id="edit-game-form">
    <div class="gt-modal-grid">
    <div class="gt-form-field full">
    <label>Nome
    </label>
    <input name="title" required maxlength="100" value="${escapeHtml(g.title)}">
    </div>
    <div class="gt-form-field">
    <label>Gênero
    </label>
    <input name="genre" value="${escapeHtml(g.genre || "")}">
    </div>
    <div class="gt-form-field">
    <label>Plataforma
    </label>
    <select name="platform">${[
      "PC",
      "PlayStation",
      "Xbox",
      "Nintendo Switch",
      "Mobile",
      "Outra",
    ]
      .map(
        (x) => `<option ${g.platform === x ? "selected" : ""}>${x}
    </option>`,
      )
      .join("")}
    </select>
    </div>
    <div class="gt-form-field">
    <label>Prioridade
    </label>
    <select name="priority">${["Alta", "Média", "Baixa"]
      .map(
        (x) => `<option ${priorityOf(g) === x ? "selected" : ""}>${x}
    </option>`,
      )
      .join("")}
    </select>
    </div>
    <div class="gt-form-field">
    <label>Estimativa da campanha
    </label>
    <input name="campaign" value="${escapeHtml(g.campaign || "")}">
    </div>
    <div class="gt-form-field">
    <label>Estimativa com extras
    </label>
    <input name="extras" value="${escapeHtml(g.extras || "")}">
    </div>
    <div class="gt-form-field">
    <label>Nota pessoal (1 a 5)
    </label>
    <select name="userRating">
    <option value="0">Ainda não avaliado
    </option>${[1, 2, 3, 4, 5]
      .map(
        (
          n,
        ) => `<option value="${n}" ${Number(g.userRating) === n ? "selected" : ""}>${n} de 5
    </option>`,
      )
      .join("")}
    </select>
    </div>
    <div class="gt-form-field full">
    <label>Link da Steam ou loja oficial
    </label>
    <input name="sourceUrl" type="url" value="${escapeHtml(g.sourceUrl || "")}" placeholder="https://store.steampowered.com/app/...">
    </div>
    <div class="gt-form-field full">
    <label>Trailer do YouTube
    </label>
    <input name="trailerUrl" type="url" value="${escapeHtml(g.trailerUrl || "")}" placeholder="https://youtu.be/...">
    </div>
    <div class="gt-form-field">
    <label>Link da capa (opcional)
    </label>
    <input name="coverUrl" type="url" value="${escapeHtml(g.coverUrl || "")}" placeholder="https://...">
    </div>
    <div class="gt-form-field full">
    <label>Minha avaliação / impressão
    </label>
    <textarea name="userReview" maxlength="600" placeholder="O que achou da história, jogabilidade, dificuldade...">${escapeHtml(g.userReview || "")}
    </textarea>
    </div>
    <div class="gt-form-field full">
    <label>Minhas observações
    </label>
    <textarea name="notes" maxlength="1000" placeholder="Anotações, objetivos, DLCs, colecionáveis...">${escapeHtml(g.notes || "")}
    </textarea>
    </div>
    </div>
    <div class="modal-actions">
    <button class="gt-secondary-btn" type="button" onclick="document.getElementById('edit-game-modal')?.remove()">Cancelar
    </button>
    <button class="gt-primary-btn" type="submit">Salvar alterações
    </button>
    </div>
    </form>
    </div>`;
  document.body.appendChild(modal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.remove();
  });
  document.getElementById("edit-game-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget),
      name = String(d.get("title") || "").trim();
    if (
      games.some(
        (x, j) =>
          j !== index &&
          x.title.toLocaleLowerCase("pt-BR") ===
            name.toLocaleLowerCase("pt-BR"),
      )
    ) {
      alert("Já existe um jogo com esse nome.");
      return;
    }
    Object.assign(g, {
      title: name,
      genre: String(d.get("genre") || "").trim(),
      platform: String(d.get("platform") || "PC"),
      priority: String(d.get("priority") || "Média"),
      campaign: String(d.get("campaign") || "A confirmar").trim(),
      extras: String(d.get("extras") || "A confirmar").trim(),
      userRating: Number(d.get("userRating")) || 0,
      userReview: String(d.get("userReview") || "").trim(),
      coverUrl: String(d.get("coverUrl") || "").trim(),
      sourceUrl: String(d.get("sourceUrl") || "").trim(),
      trailerUrl: String(d.get("trailerUrl") || "").trim(),
      notes: String(d.get("notes") || "").trim(),
    });
    modal.remove();
    save();
    renderStats();
    if (currentPage === "dashboard") renderDashboard();
    if (currentPage === "library") renderList();
    if (currentPage === "backlog") renderBacklog();
    if (currentPage === "discover") renderDiscovery();
    if (currentPage === "stats") renderAnalytics();
    if (document.getElementById("detail-view")?.classList.contains("active"))
      renderDetail();
  });
};
// Página de atividade entra na navegação sem quebrar as quatro áreas anteriores.
const gtNavigateBase = navigateTo;
navigateTo = function (page) {
  gtNavigateBase(page);
  if (page === "activity") {
    document.getElementById("page-kicker").textContent = "DIÁRIO DE JOGO";
    document.getElementById("page-title").textContent = "Atividade";
    document.getElementById("page-description").textContent =
      "Um registro das suas sessões e do tempo dedicado a cada jogo.";
    document.getElementById("search").style.visibility = "hidden";
    renderActivity();
  }
  if (page === "discover") {
    document.getElementById("page-kicker").textContent =
      "PARA SUA PRÓXIMA AVENTURA";
    document.getElementById("page-title").textContent = "Descobrir jogos";
    document.getElementById("page-description").textContent =
      "Ideias da loja Steam que ainda não estão na sua biblioteca.";
    document.getElementById("search").style.visibility = "hidden";
    renderDiscovery();
  }
};
// Contador de sessões no menu.
const gtRenderStatsBase = renderStats;
renderStats = function () {
  gtRenderStatsBase();
  const el = document.getElementById("nav-session-count");
  if (el) el.textContent = gtSessionList().length;
};
// Backup da versão atual também inclui metas pessoais, mantendo compatibilidade com JSONs antigos.
exportLibrary = function () {
  const payload = {
    app: "GameTrack",
    version: 2,
    exportedAt: new Date().toISOString(),
    goals: gtGoals,
    games,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    }),
    url = URL.createObjectURL(blob),
    a = document.createElement("a");
  a.href = url;
  a.download = "gametrack-backup.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
importLibrary = function (event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const raw = JSON.parse(reader.result),
        list = Array.isArray(raw) ? raw : raw.games;
      if (
        !Array.isArray(list) ||
        !list.every((g) => g && typeof g.title === "string")
      )
        throw new Error("Arquivo inválido");
      if (
        !confirm(
          `Importar ${list.length} jogos? A biblioteca atual será substituída.`,
        )
      )
        return;
      games = list.map((g, i) =>
        normalizeGameRecord({
          ...g,
          sessionLog: Array.isArray(g.sessionLog) ? g.sessionLog : [],
          order: String(i + 1).padStart(3, "0"),
        }),
      );
      if (raw && raw.goals && typeof raw.goals === "object") {
        gtGoals = { ...gtGoals, ...raw.goals };
        gtSaveGoals();
      }
      selected = 0;
      save();
      renderStats();
      navigateTo("dashboard");
      alert("Biblioteca importada com sucesso.");
    } catch (e) {
      alert(
        "Não foi possível importar. Selecione um backup JSON válido do GameTrack.",
      );
    }
  };
  reader.readAsText(file);
  event.target.value = "";
};
// Primeira renderização da camada nova.
renderStats();
renderDashboard();
renderBacklog();
renderAnalytics();

let gtDiscoveryCategory = "top_sellers";
const gtDiscoveryCategories = [
  ["top_sellers", "Mais vendidos"],
  ["new_releases", "Lançamentos"],
  ["coming_soon", "A caminho"],
];
function gtNormalizeTitle(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt-BR")
    .replace(/[^a-z0-9]/g, "");
}
async function renderDiscovery() {
  const root = document.getElementById("discover-view");
  if (!root) return;
  root.innerHTML = `<div class="discovery-heading">
    <div>
    <div class="brand-kicker">LOJA STEAM · SUGESTÕES
    </div>
    <h2>Um jogo novo para conhecer
    </h2>
    <p>Explore títulos populares, lançamentos e jogos a caminho. Ao adicionar, os dados disponíveis na Steam preenchem a ficha automaticamente.
    </p>
    </div>
    </div>
    <div class="discovery-tabs">${gtDiscoveryCategories
      .map(
        ([
          key,
          label,
        ]) => `<button type="button" class="filter ${gtDiscoveryCategory === key ? "active" : ""}" onclick="gtDiscoveryCategory='${key}';renderDiscovery()">${label}
    </button>`,
      )
      .join("")}
    </div>
    <div class="discovery-note">As sugestões vêm das vitrines públicas da Steam. Gênero, descrição, desenvolvedora, lançamento, capa e vídeo vêm da ficha da loja quando disponíveis; duração e premiações não são inferidas.
    </div>
    <div id="discovery-results" class="discovery-grid">
    <div class="empty-state">Buscando sugestões na Steam…
    </div>
    </div>
    <p class="discovery-source">Dados e imagens fornecidos pela 
    <a href="https://store.steampowered.com/" target="_blank" rel="noopener noreferrer">Steam Store
    </a>.
    </p>`;
  const results = root.querySelector("#discovery-results");
  try {
    const data = await gtSteamApi("featured"),
      group = data?.[gtDiscoveryCategory],
      items = Array.isArray(group?.items) ? group.items : [];
    const filtered = items
      .filter(
        (item) =>
          !games.some(
            (game) =>
              (Number(game.steamAppId) &&
                Number(game.steamAppId) === Number(item.id)) ||
              gtNormalizeTitle(game.title) === gtNormalizeTitle(item.name),
          ),
      )
      .slice(0, 18);
    if (!filtered.length) {
      results.innerHTML =
        '<div class="empty-state">Não encontrei títulos novos nesta vitrine agora. Tente outra categoria mais tarde.</div>';
      return;
    }
    results.innerHTML = filtered
      .map(
        (item) =>
          `<article class="discovery-card">
            <a href="https://store.steampowered.com/app/${Number(item.id)}/" target="_blank" rel="noopener noreferrer" class="discovery-cover-link" aria-label="Abrir ${escapeHtml(item.name)} na Steam">
            <img src="${escapeHtml(item.header_image || "")}" alt="Capa de ${escapeHtml(item.name)}" loading="lazy" onerror="this.style.opacity='.2'">
            </a>
            <div class="discovery-card-body">
            <div class="discovery-card-kicker">${gtDiscoveryCategories.find((x) => x[0] === gtDiscoveryCategory)?.[1] || "Steam"}
            </div>
            <h3>${escapeHtml(item.name)}
            </h3>
            <div class="discovery-price">${item.discount_percent ? `-${Number(item.discount_percent)}% · ` : ""}${item.final_formatted ? escapeHtml(item.final_formatted) : "Ver preço na Steam"}
            </div>
            <div class="discovery-card-actions">
            <a href="https://store.steampowered.com/app/${Number(item.id)}/" target="_blank" rel="noopener noreferrer">Ver na loja ↗
            </a>
            <button type="button" class="gt-primary-btn" onclick="addGameFromSteam(${Number(item.id)})">＋ Adicionar à fila
            </button>
            </div>
            </div>
            </article>`,
      )
      .join("");
  } catch (error) {
    results.innerHTML =
      '<div class="empty-state">Para carregar as sugestões da Steam, execute <code>node server.js</code> na pasta do projeto e abra <code>http://127.0.0.1:3000</code>. No site da Vercel, publique também a pasta <code>api</code>.</div>';
  }
}
async function addGameFromSteam(appId) {
  const id = Number(appId);
  if (!Number.isInteger(id) || id <= 0) return;
  if (games.some((game) => Number(game.steamAppId) === id)) {
    alert("Esse jogo já está na sua biblioteca.");
    renderDiscovery();
    return;
  }
  const button = [...document.querySelectorAll(".discovery-card button")].find(
    (node) => node.getAttribute("onclick") === `addGameFromSteam(${id})`,
  );
  if (button) {
    button.disabled = true;
    button.textContent = "Buscando ficha…";
  }
  try {
    const data = await gtSteamApi("details", { id });
    if (!data) throw new Error("Sem ficha pública");
    const genres = Array.isArray(data.genres)
      ? data.genres
          .map((x) => x.description)
          .filter(Boolean)
          .slice(0, 3)
      : [];
    const game = normalizeGameRecord({
      title: data.name || "Jogo da Steam",
      genre: genres.join(" · ") || "A confirmar",
      platform: "PC",
      priority: "Média",
      campaign: "A confirmar",
      extras: "A confirmar",
      played: "0h",
      status: "Não iniciado",
      progress: 0,
      steamAppId: id,
      sourceUrl: "https://store.steampowered.com/app/" + id + "/",
      steamTrailerUrl:
        data.movies?.[0]?.webm?.max || data.movies?.[0]?.webm?.["480"] || "",
      coverUrl: data.header_image || "",
      headerImage: data.header_image || "",
      description: String(data.short_description || "")
        .replace(/<[^>]*>/g, " ")
        .trim(),
      developer: Array.isArray(data.developers)
        ? data.developers.join(", ")
        : "",
      publisher: Array.isArray(data.publishers)
        ? data.publishers.join(", ")
        : "",
      releaseDate: data.release_date?.date || "",
      metacritic: data.metacritic?.score
        ? `${data.metacritic.score}/100 (Metacritic · PC)`
        : "A confirmar",
      metacriticPlatform: "PC",
      gameAwards: [],
      lookupStatus: "Dados consultados na Steam Store",
      order: String(games.length + 1).padStart(3, "0"),
    });
    if (
      games.some(
        (existing) =>
          gtNormalizeTitle(existing.title) === gtNormalizeTitle(game.title),
      )
    ) {
      alert("Esse jogo já está na sua biblioteca.");
      renderDiscovery();
      return;
    }
    games.push(game);
    save();
    renderStats();
    renderDiscovery();
  } catch (error) {
    if (button) {
      button.disabled = false;
      button.textContent = "＋ Adicionar à fila";
    }
    alert(
      "Não foi possível carregar a ficha desse jogo na Steam neste momento.",
    );
  }
}
const gtDetailRenderBase = renderDetail;
renderDetail = function () {
  gtDetailRenderBase();
  const game = games[selected],
    detail = document.getElementById("detail");
  if (!game || !detail || detail.querySelector(".gt-steam-description")) return;
  const hero = detail.querySelector(".game-detail-hero"),
    description = game.description
      ? escapeHtml(game.description)
      : "Sinopse não cadastrada. Use “Editar informações” para adicionar uma loja oficial.";
  const source = /^https:\/\//i.test(game.sourceUrl || "")
    ? `<a href="${escapeHtml(game.sourceUrl)}" target="_blank" rel="noopener noreferrer">Loja oficial ↗
      </a>`
    : "";
  const trailer = /^https:\/\//i.test(game.trailerUrl || "")
    ? `<a href="${escapeHtml(game.trailerUrl)}" target="_blank" rel="noopener noreferrer">Trailer ↗
      </a>`
    : "";
  const node = document.createElement("div");
  node.className = "gt-steam-description";
  node.innerHTML = `<div class="section">Sobre este jogo
    </div>
    <div class="award">${description}
    </div>${
      game.developer || game.releaseDate
        ? `<small>${game.developer ? `Desenvolvido por ${escapeHtml(game.developer)}` : ""}${game.releaseDate ? ` · Lançamento: ${escapeHtml(game.releaseDate)}` : ""}
    </small>`
        : ""
    }
    <div class="gt-game-links">${source}${trailer}
    </div>`;
  if (hero) hero.insertAdjacentElement("afterend", node);
  else detail.prepend(node);
};
