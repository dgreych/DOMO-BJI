"use strict";
let cart;
function bill(items) {
  cart = items;
  const plates = Array.from(document.querySelectorAll(".linha"));
  const total = items.reduce((sum, q, i) => sum + q * [38, 42, 48, 19][i], 0);
  const order = plates
    .map((p, i) => (items[i] ? items[i] + " × " + p.querySelector("h3").textContent : ""))
    .filter(Boolean);
  output(
    order.join("\n") +
      (order.length ? "\n" : "") +
      "Total " +
      money(total) +
      "\nPor pessoa " +
      money(total / Number(el("pessoas").value)),
  );
}
quantities(".linha", bill);
el("pessoas").onchange = () => bill(cart);
el("vegetal").onchange = () =>
  document.querySelectorAll('[data-tipo="carne"]').forEach((i) => (i.hidden = el("vegetal").checked));
