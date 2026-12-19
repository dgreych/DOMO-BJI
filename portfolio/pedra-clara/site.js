"use strict";
const now = new Date();
const today = [
  now.getFullYear(),
  String(now.getMonth() + 1).padStart(2, "0"),
  String(now.getDate()).padStart(2, "0"),
].join("-");
el("entrada").min = el("saida").min = today;
watch(() => {
  const a = el("entrada"),
    b = el("saida"),
    n = (b.valueAsNumber - a.valueAsNumber) / 86400000;
  if (!a.value || !b.value) return output("Escolha as duas datas para calcular o total.");
  if (n <= 0) return output("A saída precisa ser depois da chegada.");
  if (a.value < today) return output("Escolha uma chegada de hoje em diante.");
  const rate = el("hospedes").value === "3" ? 400 : 320;
  output(n + (n === 1 ? " diária" : " diárias") + " × " + money(rate) + " = " + money(n * rate));
});
