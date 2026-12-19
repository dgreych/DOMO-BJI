"use strict";
watch(() => {
  const f = Number(el("flores").value),
    size = Number(el("porte").value);
  document.querySelector(".cartao img").src =
    "../../assets/estudio/fotos/" + (f ? "rosas" : "flores") + ".webp";
  output(
    el("flores").selectedOptions[0].textContent +
      " · " +
      size * 5 +
      " hastes · " +
      money([58, 72][f] * size) +
      "\n" +
      (el("bilhete").value.trim() || "Um cartão à espera das suas palavras."),
  );
});
