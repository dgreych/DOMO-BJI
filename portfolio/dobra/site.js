"use strict";
watch(() => {
  const n = Number(el("tiragem").value),
    cost =
      Number(el("papel").value) *
      Number(el("formato").value) *
      (el("verso").checked ? 1.45 : 1) *
      (n >= 500 ? 0.85 : 1);
  const total = 35 + n * cost;
  output(n + " impressos\n" + money(total) + "\n" + money(total / n) + " por unidade");
});
