const nav = document.getElementById("navegacao");
const menu = document.getElementById("menu");
const compact = window.matchMedia("(max-width: 730px)");
function setMenu(open) {
  nav.hidden = compact.matches && !open;
  menu.hidden = !compact.matches;
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
}
setMenu(false);
menu.addEventListener("click", () => setMenu(nav.hidden));
nav.addEventListener("click", () => setMenu(false));
compact.addEventListener("change", () => setMenu(false));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && compact.matches && !nav.hidden) {
    setMenu(false);
    menu.focus();
  }
});
const filters = document.querySelector(".filtros");
if (filters) {
  const projects = Array.from(document.querySelectorAll("[data-tipo]"));
  const select = document.createElement("select");
  select.className = "filtro-compacto";
  select.setAttribute("aria-label", "Filtrar por tipo de trabalho");
  for (const button of filters.querySelectorAll("button")) {
    const value = button.dataset.filtro;
    select.add(new Option(value === "Todos" ? "Todos os tipos" : value, value));
  }
  select.addEventListener("change", () => filterBy(select.value));
  filters.after(select);
  filters.hidden = false;
  function filterBy(name) {
    select.value = name;
    let count = 0;
    for (const button of filters.querySelectorAll("button")) {
      button.setAttribute("aria-pressed", String(button.dataset.filtro === name));
    }
    for (const item of projects) {
      item.hidden = name !== "Todos" && name !== item.dataset.tipo;
      if (!item.hidden) count++;
    }
    document.getElementById("contagem").textContent = count + (count === 1 ? " projeto" : " projetos");
  }
  filters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filtro]");
    if (button) filterBy(button.dataset.filtro);
  });
  window.addEventListener("hashchange", () => {
    const anchor = document.getElementById(location.hash.slice(1));
    if (anchor?.hidden) {
      filterBy("Todos");
      anchor.scrollIntoView();
    }
  });
}
