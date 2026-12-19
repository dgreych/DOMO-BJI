"use strict";
const parts = {
  freio: "Freios · conferir pastilhas e discos ou sapatas e aros",
  marcha: "Transmissão · verificar cabo, corrente e câmbio",
  roda: "Rodas · verificar alinhamento, raios e cubos",
  rotina: "Revisão geral · inspeção completa e orçamento",
};
watch(() => {
  const list = [...document.querySelectorAll(":checked[type=checkbox]")].map((i) => parts[i.value]);
  output(el("tipo").value + "\n" + (list.join("\n") || "Marque um ou mais itens para montar a ficha."));
});
