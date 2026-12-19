"use strict";
const buttons = [...document.querySelectorAll("[data-aula]")];
function draw() {
  const picked = buttons.filter((b) => b.getAttribute("aria-pressed") === "true");
  output(
    picked.map((b) => b.firstElementChild.textContent + " · " + b.lastElementChild.textContent).join("\n") ||
      "Toque em uma aula para incluir na semana.",
  );
  for (const b of buttons)
    b.hidden = el("periodo").value !== "todos" && b.dataset.grupo !== el("periodo").value;
}
for (const b of buttons)
  b.onclick = () => {
    b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true");
    draw();
  };
watch(draw);
