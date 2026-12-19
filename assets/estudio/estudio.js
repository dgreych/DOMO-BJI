const rotator = document.querySelector(".destaques");
if (rotator) {
  const slides = Array.from(rotator.querySelectorAll(".slide"));
  const controls = rotator.querySelector(".trocas");
  controls.hidden = false;
  let active = 0;
  controls.addEventListener("click", (event) => {
    const button = event.target.closest("[data-passo]");
    if (!button) return;
    slides[active].hidden = true;
    active = (active + Number(button.dataset.passo) + slides.length) % slides.length;
    slides[active].hidden = false;
  });
}

const filters = document.querySelector(".filtros");
if (filters) {
  const projects = Array.from(document.querySelectorAll("[data-tipo]"));
  filters.hidden = false;
  function filterBy(name) {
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
