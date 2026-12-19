"use strict";
let cart;
function receipt(q) {
  cart = q;
  const first = el("hora").options[0];
  first.disabled = !!q[2];
  if (q[2] && el("hora").value === "7") el("hora").value = "9";
  const items = ["Pão da casa", "Croissant", "Multigrãos"]
    .map((s, i) => (q[i] ? q[i] + " × " + s : ""))
    .filter(Boolean);
  output(
    (items.join("\n") || "Sacola vazia") +
      "\nTotal " +
      money(q[0] * 24 + q[1] * 12 + q[2] * 28) +
      "\nRetirada das " +
      el("hora").selectedOptions[0].textContent,
  );
}
quantities(".linha", receipt);
el("hora").onchange = () => receipt(cart);
