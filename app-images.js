(function () {
  // Prepara o painel sem exibi-lo; a abertura fica sob controle do botão Entrar.

  const previousRenderDashboard = renderDashboard;
  renderDashboard = function () {
    previousRenderDashboard();
    const root = document.getElementById("dashboard-view");
    if (!root) return;
    const active = games.find((g) =>
      ["Em andamento", "Rejogando", "Fazendo extras"].includes(status(g)),
    );
    const activeIndex = active ? games.indexOf(active) : -1;
    const hero = root.querySelector(".welcome-main");
    if (hero) {
      hero.classList.add("home-welcome");
      hero.innerHTML = `<div class="home-kicker">Sua biblioteca, no seu ritmo</div>
        <h2>O que você quer jogar hoje?</h2>
        <p>Continue uma aventura, encontre algo novo ou registre o tempo da sua última jogatina. Tudo começa por aqui.</p>
        <div class="home-actions">
          <button type="button" class="control primary" onclick="openNextGamePicker()">Escolher um jogo</button>
          <button type="button" class="control" onclick="addGame()">Adicionar à biblioteca</button>
          ${active ? `<button type="button" class="control" onclick="logSession(${activeIndex})">Registrar sessão</button>` : `<button type="button" class="control" onclick="navigateTo('backlog')">Ver minha fila</button>`}
        </div>`;
    }
    const statDestinations = ["library", "backlog", "stats", "activity"];
    const statLabels = [
      "Abrir biblioteca",
      "Ver minha fila",
      "Ver estatísticas",
      "Abrir histórico",
    ];
    root.querySelectorAll(".stat-card").forEach((card, index) => {
      const page = statDestinations[index];
      if (!page) return;
      card.classList.add("home-clickable");
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");
      card.setAttribute("aria-label", statLabels[index]);
      card.title = statLabels[index];
      card.addEventListener("click", () => navigateTo(page));
      card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          navigateTo(page);
        }
      });
    });
    root.querySelectorAll(".queue-item").forEach((item) => {
      item.setAttribute("role", "button");
      item.setAttribute("tabindex", "0");
      item.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          item.click();
        }
      });
    });
    if (typeof gtBindCoverImages === "function") gtBindCoverImages(root);
  };

  // Texto inicial e navegação em português simples, sem siglas na identidade.
  const heading = document.getElementById("page-title");
  if (heading) heading.textContent = "Início";
  const desc = document.getElementById("page-description");
  if (desc) desc.textContent = "Escolha o que jogar e acompanhe seu progresso.";
  if (typeof navigateTo === "function") navigateTo("dashboard");
})();
