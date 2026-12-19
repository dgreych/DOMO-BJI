"use strict";
const files = ["sala", "casa", "luz"];
const captions = ["Sala de concreto e madeira", "Fachada aberta para o jardim", "Leitura junto à janela"];
const titles = ["Casa Pátio", "Casa Ipê", "Solar"];
const notes = [
  "112 m² · Concreto aparente e marcenaria clara. Uma mesa comprida aproxima a cozinha da sala.",
  "238 m² · Os planos de vidro acompanham o jardim. As áreas de encontro se abrem para a varanda.",
  "64 m² · A luz chega da lateral. Poltronas baixas preservam a vista e o canto de leitura recebe o sol da manhã.",
];
const saved = new Set();
let current = 0;
function show(i) {
  current = i;
  const img = document.querySelector(".arq img");
  img.src = "../../assets/estudio/fotos/" + files[i] + ".webp";
  img.alt = captions[i];
  el("nome").textContent = titles[i];
  el("texto").textContent = notes[i];
  document.querySelectorAll("[data-obra]").forEach((b, j) => b.setAttribute("aria-pressed", i === j));
  el("guardar").textContent = saved.has(i) ? "Remover referência −" : "Guardar referência +";
  output(
    saved.size
      ? "Meu briefing · " + [...saved].map((j) => titles[j]).join(" / ")
      : "Selecione as referências que quer levar para a conversa.",
  );
}
document.querySelectorAll("[data-obra]").forEach((b, i) => (b.onclick = () => show(i)));
el("guardar").onclick = () => {
  saved.has(current) ? saved.delete(current) : saved.add(current);
  show(current);
};
show(0);
