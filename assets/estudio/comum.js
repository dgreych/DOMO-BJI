"use strict";
const el = (id) => document.getElementById(id);
const money = (n) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
function output(text) {
  el("resultado").textContent = text;
}
function watch(render) {
  document.querySelector("main").addEventListener("input", render);
  render();
}
function quantities(selector, draw) {
  const counts = [];
  document.querySelectorAll(selector).forEach((row, i) => {
    const plus = row.querySelector("[data-add]");
    const minus = row.querySelector("[data-remove]");
    const display = row.querySelector("output");
    function change(delta) {
      counts[i] = (counts[i] || 0) + delta;
      display.textContent = counts[i];
      minus.disabled = !counts[i];
      plus.disabled = counts[i] >= 20;
    }
    change(0);
    plus.addEventListener("click", () => {
      change(1);
      draw(counts);
    });
    minus.addEventListener("click", () => {
      change(-1);
      draw(counts);
    });
  });
  draw(counts);
}
