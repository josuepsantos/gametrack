function gtIntroImageFallback(img) {
  if (!img || !img.closest) return;
  if (!img.dataset.triedAlt && img.dataset.alt) {
    img.dataset.triedAlt = "1";
    img.src = img.dataset.alt;
    return;
  }
  const poster = img.closest(".gt-poster");
  if (poster) poster.classList.add("is-fallback");
  img.remove();
}
function enterProject() {
  const intro = document.getElementById("gt-intro");
  const workspace = document.getElementById("workspace");
  if (!workspace) return;
  // Evita cliques duplicados, mas nunca bloqueia a entrada só porque o painel já está preparado.
  if (intro && intro.dataset.entering === "true") return;
  if (intro) {
    intro.dataset.entering = "true";
    intro.classList.add("is-leaving");
  }
  const revealWorkspace = () => {
    if (intro && intro.isConnected) intro.remove();
    workspace.classList.add("visible");
    if (typeof navigateTo === "function") navigateTo("dashboard");
  };
  if (intro) window.setTimeout(revealWorkspace, 650);
  else revealWorkspace();
}
