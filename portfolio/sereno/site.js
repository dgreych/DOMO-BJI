"use strict";
let remain, interval, until;
function format() {
  el("tempo").textContent = [Math.floor(remain / 60), remain % 60]
    .map((v) => String(v).padStart(2, "0"))
    .join(":");
}
function stop() {
  clearInterval(interval);
  interval = null;
}
function reset() {
  stop();
  const m = +el("metodo").value,
    g = +el("gramas").value;
  remain = [180, 240, 150][m];
  format();
  el("iniciar").textContent = "Iniciar";
  el("iniciar").disabled = !el("gramas").validity.valid || !g;
  if (el("iniciar").disabled) {
    output("Use uma quantidade inteira entre 5 e 100 g.");
    el("passo").textContent = "";
    return;
  }
  output(g + " g de café · " + g * [16, 14, 15][m] + " ml de água");
  el("passo").textContent = [
    "Comece com " + g * 2 + " ml, aguarde 30 segundos e complete em movimentos circulares.",
    "Misture café e água. Ao terminar, pressione o êmbolo devagar.",
    "Umedeça o filtro. Despeje a água aos poucos, mantendo o pó coberto.",
  ][m];
}
el("iniciar").onclick = () => {
  if (interval) {
    stop();
    el("iniciar").textContent = "Retomar";
    return;
  }
  if (!remain) reset();
  until = Date.now() + remain * 1000;
  el("iniciar").textContent = "Pausar";
  interval = setInterval(() => {
    remain = Math.max(0, Math.ceil((until - Date.now()) / 1000));
    format();
    if (!remain) {
      stop();
      el("iniciar").textContent = "Repetir";
      el("passo").textContent = "Tempo concluído. Sirva seu café.";
    }
  }, 150);
};
el("reiniciar").onclick = reset;
watch(reset);
